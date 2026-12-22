#!/usr/bin/env python3
"""Prepare a full static owner preview from a verified GitHub main ZIP."""
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import stat
import sys
import tempfile
from zipfile import ZipFile

zip_path, dist_arg, release = sys.argv[1:]
assert re.fullmatch('[0-9a-f]{40}', release), 'Expected full GitHub SHA'
dist = Path(dist_arg).resolve()
assert dist.name == 'dist' and (dist.parent / '.openai/hosting.json').is_file()
manifest = json.loads((dist.parent / '.openai/hosting.json').read_text())
assert manifest.get('static', {}).get('directory') == 'dist'
assert manifest.get('project_id') == 'appgprj_6b200374c1e08191b6e1460b31536c57'

with ZipFile(zip_path) as z, tempfile.TemporaryDirectory(prefix='ash-owner-') as td:
    assert z.comment.decode('ascii').strip() == release, 'GitHub ZIP does not match verified main'
    roots = {PurePosixPath(n).parts[0] for n in z.namelist()}
    assert len(roots) == 1
    root = roots.pop()
    stage = Path(td)
    def read(name, cap=25*1024**2):
        p = PurePosixPath(name)
        assert not p.is_absolute() and '..' not in p.parts
        item = z.getinfo(root+'/'+name)
        assert not item.is_dir() and not stat.S_ISLNK(item.external_attr >> 16)
        assert 0 < item.file_size <= cap, name
        return z.read(item)
    allowed = read('ops/cloudflare/beta.assets').decode().splitlines()
    assert len(allowed)>1000 and len(allowed)==len(set(allowed))
    for name in [*allowed,'icon-192.png','icon-512.png','manifest.webmanifest','og-beta1.jpg']:
        assert name.startswith('assets/') or '/' not in name
        assert not any(part.startswith('.') for part in PurePosixPath(name).parts)
        target = stage/name
        target.parent.mkdir(parents=True,exist_ok=True)
        target.write_bytes(read(name))
    for sfx in ['d04_ezme.ogg','e07_kalkan_kirilisi.ogg','e06_boss_yersarsintisi.mp3']:
        snd=(stage/'assets/heavy589'/sfx).read_bytes()
        assert len(snd)>1024
        print(sfx,hashlib.sha256(snd).hexdigest())
    html = read('index.html').decode()
    assert 'const KM2D=' not in html and 'heavy589' in html and len(html)>6_000_000
    assert html.count('</body>')==1 and html.count('</head>')==1
    html,n = re.subn(r"const FB5=\{apiKey:'[^']*',projectId:'[^']*'\};","const FB5={apiKey:'',projectId:''};",html)
    assert n == 1
    css='<style>#fr5acc,#bAcc{display:none!important}#km-site-build{margin:0 0 10px;color:#ceb582;font:600 12px system-ui,sans-serif;letter-spacing:.06em}</style>'
    html=html.replace('</head>',css+'</head>',1)
    start='<div class="ov" id="startO"><div>'
    assert html.count(start)==1
    html=html.replace(start,start+'<p id="km-site-build">ÖZEL WEB ÖNİZLEME · '+release[:8]+'</p>',1)
    html=html.replace('</body>','<script defer src="/km-version.js" data-release="'+release+'"></script>\n</body>')
    (stage/'index.html').write_text(html)
    (stage/'version.json').write_text(json.dumps({'release':release})+'\n')
    (stage/'km-version.js').write_bytes(read('ops/cloudflare/km-version.js'))
    import shutil
    assert not dist.is_symlink()
    shutil.copytree(stage,dist,dirs_exist_ok=True)
    for path in dist.rglob('*'):
        if path.is_file() and not (stage/path.relative_to(dist)).is_file():
            path.unlink()
    (dist.parent/'README.md').write_text('Ashbelow private browser deployment. Canonical game source: EmreOzslu/K-l-Mahzeni main.\nGame snapshot: '+release+'.\nOwner-only through the existing ChatGPT Sites audience.\n')
    print('Prepared',len([f for f in stage.rglob('*') if f.is_file()]),'files for',release)
