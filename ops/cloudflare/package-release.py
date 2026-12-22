#!/usr/bin/env python3
"""Package only explicitly reviewed tracked file paths. No deploy/auth network work."""
import json, os, re, shutil, subprocess, sys, tempfile
from urllib.parse import urlsplit
from pathlib import Path, PurePosixPath
# The manifest and demo transforms use assertions as mandatory checks. Refuse
# interpreters configured to omit them rather than producing unchecked output.
if not __debug__:
 raise SystemExit('Release packaging requires Python assertions; unset PYTHONOPTIMIZE and omit -O/-OO.')
from demo_poster import apply_demo_poster
from demo_audio import apply_demo_audio
from demo_combat import apply_demo_combat
from demo_atlas import apply_demo_atlas
root, out, allow, kind, release=map(str,sys.argv[1:])
root, out, allow=map(Path,(root,out,allow))
assert kind in {'demo','beta'} and re.fullmatch('[a-f0-9]{40}',release)
if out.exists() or out.is_symlink():
 raise FileExistsError('Output directory must be fresh')
tracked=set(subprocess.check_output(['git','-C',str(root),'ls-files','-z']).decode().split('\0'))
rows=allow.read_text(encoding='utf-8').splitlines()
entry='demo/index.html' if kind=='demo' else 'index.html'
if entry not in rows:
 raise ValueError(f'{kind}: required entry missing from allowlist: {entry}')
permitted=('.glb','.gltf','.bin','.webp','.png','.jpg','.svg','.woff2','.mp3','.ogg','.wav','.js','.json','.wasm','.md','.txt','.webm','.mp4')
assert rows and len(set(rows))==len(rows)
assert not any('/' in n and n not in tracked for n in rows), 'Manifest has untracked path'
copies=[]
for name in rows:
 p=PurePosixPath(name)
 assert not p.is_absolute() and '..' not in p.parts and all(not c.startswith('.') for c in p.parts)
 assert name in tracked and ((name in {'demo/index.html','index.html','icon-192.png','icon-512.png','og-beta1.jpg','manifest.webmanifest','assets/ashcatalog/index.html'}) or (p.parts[0]=='assets' and p.suffix.lower() in permitted))
 if kind=='demo':
  assert name != 'index.html' and not name.startswith(('assets/vo/','assets/snd/','assets/varlik/')),name
 else: assert name!='demo/index.html'
 source=root/name
 assert not source.is_symlink() and source.is_file() and source.resolve().is_relative_to(root.resolve()),name
 size=source.stat().st_size
 if size == 0:
  raise ValueError(f'{kind}: reviewed release input is empty: {name}')
 assert size<=25*1024*1024,name
 copies.append((name,source))
# Render generated files off to the side. A failed transform must not leave
# an output path that appears ready or blocks a corrected retry.
output=out
output.parent.mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory(prefix='.'+output.name+'-',dir=output.parent) as staging:
 out=Path(staging)/'package'
 out.mkdir()
 for name,source in copies:
  dest=out/('index.html' if name=='demo/index.html' else name);dest.parent.mkdir(parents=True,exist_ok=True)
  shutil.copyfile(source,dest)
 main=out/'index.html'
 page=main.read_text(encoding='utf-8')
 if kind=='demo':
  assert 'const KM2D=' in page and 'd2v1:' in page, 'Demo gating marker missing'
  page=page.replace('<base href="/K-l-Mahzeni/">','<base href="/">')
  beta=os.getenv('KM_BETA_URL')
  if beta:
   u=urlsplit(beta)
   assert u.scheme=='https' and u.netloc and u.path in ('','/') and not any((u.password,u.username,u.query,u.fragment)), 'Use the confirmed beta HTTPS origin'
   beta='https://'+u.netloc+'/'
   assignment=re.compile(r'const \{url,endpoint,beta\}=(\{[^\n]*\});')
   hit=assignment.search(page)
   assert hit, 'Demo application configuration missing'
   next_config=json.dumps({'url':'', 'endpoint':'/request', 'beta':beta}, ensure_ascii=True)
   page,n=assignment.subn(lambda _: 'const {url,endpoint,beta}='+next_config+';',page)
   assert n==1
   page=page.replace(' https://kul-mahzeni-erisim.emreco.chatgpt.site/request;',';')
   page=page.replace("    blocked=el('a',lang('Başvuru formunu aç','Open application form'));","    if(!url)return;\n    blocked=el('a',lang('Başvuru formunu aç','Open application form'));").replace('Bağlantı kurulamadı. Tekrar dene veya formu aç.','Bağlantı kurulamadı. Tekrar dene.').replace('Could not connect. Try again or open the form.','Could not connect. Try again.')
  page=apply_demo_atlas(page,root)
  page=apply_demo_combat(page,root,out)
  page=apply_demo_poster(page,out)
  audio=Path(__file__).with_name('account')/'audio-wake.js'
  page=apply_demo_audio(page,audio.read_text(encoding='utf-8'))

 assert page.count('</body>')==1
 main.write_text(page.replace('</body>',f'<script defer src="/km-version.js" data-release="{release}"></script>\n</body>'),encoding='utf-8')
 shutil.copyfile(Path(__file__).with_name('km-version.js'),out/'km-version.js')
 (out/'version.json').write_text(json.dumps({'release':release})+'\n',encoding='utf-8')
 (out/'_headers').write_text('/version.json\n  Cache-Control: no-store\n/\n  Cache-Control: no-cache\n/index.html\n  Cache-Control: no-cache\n',encoding='utf-8')
 if output.exists() or output.is_symlink():
  raise FileExistsError('Output directory must be fresh')
 out.rename(output)
