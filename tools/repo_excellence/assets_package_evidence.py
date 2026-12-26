#!/usr/bin/env python3
"""Local release package allowlist + source-byte + generated SHA verification."""
import argparse, hashlib, json, re, subprocess
from pathlib import Path, PurePosixPath

SHA=re.compile(r'^[0-9a-f]{40}$')
SPLIT=re.compile(r'^game-([0-9a-f]{16})\.(js|css)$')
STUDIO=('editor/animasyon.html','editor/animasyon.css','editor/animasyon.js',
        'vendor/three-r147/build/three.min.js','vendor/three-r147/examples/js/loaders/GLTFLoader.min.js')
ACCOUNT=('signin.html','signin.css','signin.mjs','save-scope.js','gameplay-save.mjs','gameplay-save-canonical.mjs','client.mjs')
CLASSES='arbalet avci bekci cadi dansci rahibe rahip sovalye'.split()
RAW={'.blend','.blend1','.psd','.kra','.xcf','.fbx','.bvh','.mov','.avi','.keystore','.pem','.key'}
DEMO_FORBIDDEN=('assets/snd/','assets/vo/','assets/varlik/','assets/ui/bestiary/','editor/','vendor/','signin-art/')
def sha(path):
    with path.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def safe(name):
    return isinstance(name,str) and bool(name) and not name.startswith('/') and '\\' not in name and all(
        p not in ('','.','..') and not p.startswith('.') for p in name.split('/'))
def review_paths(root,kind):
    rows=(root/f'ops/cloudflare/{kind}.assets').read_text('utf-8').splitlines()
    if not rows or len(rows)!=len(set(rows)) or any(not safe(n) for n in rows):raise ValueError('invalid reviewed list')
    if kind=='beta' and any(not n.startswith('assets/') for n in rows):raise ValueError('beta manifest contains non-asset source')
    if kind=='demo' and 'demo/index.html' not in rows:raise ValueError('demo index absent from reviewed list')
    sources={}
    for n in rows:
        if n=='demo/index.html':continue
        if kind=='demo' and (n=='index.html' or n.startswith(DEMO_FORBIDDEN)):raise ValueError('demo list contains private path '+n)
        sources[n]=n
    sources['km-version.js']='ops/cloudflare/km-version.js'
    if kind=='beta':
        for n in ('manifest.webmanifest','icon-192.png','icon-512.png','assets/ui/brorest-fener.webp',*STUDIO):sources[n]=n
        for n in ACCOUNT:sources[n]='ops/cloudflare/account/'+n
        for i in range(1,11):sources[f'assets/ui/bestiary/folio-{i}.webp']=f'ops/cloudflare/account/bestiary-art/folio-{i}.webp'
        sources['signin-art/wordmark.svg']='assets/ashbelow-wordmark.svg'
        for cls in CLASSES:sources[f'signin-art/class-{cls}.webp']=f'assets/intro/class-{cls}.webp'
    return sources
def stage_files(stage):
    if not stage.is_dir() or stage.is_symlink():raise ValueError('stage is not a regular directory')
    rows={};errors=[]
    for p in sorted(stage.rglob('*')):
        n=p.relative_to(stage).as_posix()
        if p.is_symlink() or not safe(n):
            errors.append({'path':n,'check':'unsafe file path'});continue
        if not p.is_file():continue
        if p.stat().st_size<=0:errors.append({'path':n,'check':'empty file'})
        if p.suffix.lower() in RAW or n.startswith(('docs/','src/','tools/','ops/')) or p.name in ('ks.txt','.env'):
            errors.append({'path':n,'check':'raw/private source leak'})
        rows[n]={'bytes':p.stat().st_size,'sha256':sha(p)}
    return rows,errors
def read_text(path,max_size=30*1024*1024):
    if not path.is_file() or path.is_symlink() or path.stat().st_size>max_size:raise ValueError('missing/unsafe/oversized generated file')
    return path.read_text('utf-8')
def check_package(root,stage,kind,release,check_git=True):
    root=root.resolve();stage=stage.absolute()
    if not SHA.fullmatch(release):raise ValueError('full release SHA required')
    errors=[]
    if check_git:
        actual=subprocess.check_output(['git','-C',str(root),'rev-parse','HEAD'],text=True).strip()
        if actual!=release:errors.append({'check':'source HEAD differs from release'})
        if subprocess.check_output(['git','-C',str(root),'status','--porcelain','--untracked-files=no'],text=True).strip():
            errors.append({'check':'tracked source modifications'})
    sources=review_paths(root,kind)
    if check_git:
        tracked=set(subprocess.check_output(["git","-C",str(root),"ls-files","-z"]).decode().split("\0"))
        for n in sorted(set(sources.values())-tracked): errors.append({"path":n,"check":"reviewed source not tracked"})
    rows,scan_errors=stage_files(stage);errors.extend(scan_errors)
    generated={'index.html','version.json'}|({'_headers'} if kind=='demo' else set())
    html=''
    try: html=read_text(stage/'index.html')
    except (ValueError,OSError,UnicodeError):errors.append({'path':'index.html','check':'entry unreadable'})
    if release not in html or f'data-release="{release}"' not in html:
        errors.append({'path':'index.html','check':'HTML release binding missing'})
    if kind=='demo':
        if 'const KM2D=' not in html or 'd2v1:' not in html or 'KM_PRIVATE_SAVE_BOOTSTRAP' in html:
            errors.append({'path':'index.html','check':'demo isolation markers fail'})
        try:
            headers=read_text(stage/'_headers',100000)
            if '/version.json\n  Cache-Control: no-store' not in headers:errors.append({'path':'_headers','check':'version cache policy'})
        except (ValueError,OSError,UnicodeError):errors.append({'path':'_headers','check':'missing cache headers'})
        for n in rows:
            if n.startswith(DEMO_FORBIDDEN) or n in ACCOUNT:errors.append({'path':n,'check':'private path in demo'})
    else:
        if f'<meta name="km-release" content="{release}">' not in html or 'KM_PRIVATE_SAVE_BOOTSTRAP' not in html or 'd2v1:' in html:
            errors.append({'path':'index.html','check':'beta isolation markers fail'})
        refs=set(re.findall(r'(?:src|href)="/(game-[0-9a-f]{16}\.(?:js|css))"',html))
        if not refs or not any(n.endswith('.js') for n in refs):errors.append({'path':'index.html','check':'missing content-addressed split'})
        generated|=refs
        for n in refs:
            if n in rows and SPLIT.fullmatch(n)[1]!=rows[n]['sha256'][:16]:
                errors.append({'path':n,'check':'split filename hash mismatch'})
    try:
        value=json.loads(read_text(stage/'version.json',4096))
        if value!={'release':release}:errors.append({'path':'version.json','check':'exact release mismatch'})
    except (ValueError,OSError,UnicodeError):errors.append({'path':'version.json','check':'invalid version metadata'})
    expected=set(sources)|generated
    for n in sorted(expected-rows.keys()):errors.append({'path':n,'check':'missing reviewed/generated file'})
    for n in sorted(rows.keys()-expected):errors.append({'path':n,'check':'unexpected file outside release allowlist'})
    matching=0
    for n,source in sorted(sources.items()):
        if n not in rows:continue
        f=root/source
        if not safe(source) or not f.is_file() or f.is_symlink() or not f.resolve().is_relative_to(root):
            errors.append({'path':n,'check':'missing/unsafe source'});continue
        if rows[n]['bytes']!=f.stat().st_size or rows[n]['sha256']!=sha(f):
            errors.append({'path':n,'check':'staged source byte mismatch'});continue
        matching+=1
    return {'schema':1,'release':release,'kind':kind,'summary':{'files':len(rows),'bytes':sum(r['bytes'] for r in rows.values()),
       'expected_copied':len(sources),'copied_byte_equal':matching,'expected_generated':len(generated),'errors':len(errors)},
       'errors':errors,'manifest':[{'path':n,**v,'origin':sources.get(n,'generated')} for n,v in sorted(rows.items())],
       'pass':not errors,'scope':'Local static artifact only, no deployed access/security or signed APK assertion.'}
def verify_saved(stage,report):
    rows,errors=stage_files(stage);want={r['path']:{'bytes':r['bytes'],'sha256':r['sha256']} for r in report['manifest']}
    if len(want)!=len(report['manifest']):raise ValueError('duplicate manifest path')
    changed=sorted(n for n in set(rows)&set(want) if rows[n]!=want[n])
    return {'pass':not errors and rows==want,'changed':changed,'missing':sorted(set(want)-set(rows)),
            'unexpected':sorted(set(rows)-set(want)),'errors':errors,'files':len(rows)}
def main():
    p=argparse.ArgumentParser(description=__doc__);sub=p.add_subparsers(dest='mode',required=True)
    s=sub.add_parser('audit');s.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]);s.add_argument('--stage',type=Path,required=True)
    s.add_argument('--kind',choices=['demo','beta'],required=True);s.add_argument('--release',required=True);s.add_argument('--json',type=Path)
    v=sub.add_parser('verify');v.add_argument('--stage',type=Path,required=True);v.add_argument('--manifest',type=Path,required=True)
    a=p.parse_args()
    try:
        if a.mode=='audit':
            report=check_package(a.root,a.stage,a.kind,a.release)
            if a.json:
                if a.json.resolve().is_relative_to(a.stage.resolve()):raise ValueError("write evidence outside stage")
                a.json.write_text(json.dumps(report,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
            print(json.dumps({'release':report['release'],'kind':report['kind'],'pass':report['pass'],'summary':report['summary'],'errors':report['errors']},ensure_ascii=False))
        else:
            report=verify_saved(a.stage,json.loads(a.manifest.read_text('utf-8')));print(json.dumps(report,ensure_ascii=False))
        return int(not report['pass'])
    except (ValueError,OSError,UnicodeError,subprocess.SubprocessError) as e:
        print(json.dumps({'pass':False,'error':str(e)[:250]},ensure_ascii=False));return 2
if __name__=='__main__':raise SystemExit(main())
