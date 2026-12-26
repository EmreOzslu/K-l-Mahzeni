#!/usr/bin/env python3
"""Full, SHA-bound quantization metadata candidate gate.

No repository/runtime mutation, no remote writes, no automatic expansion of the
previous explicit allowlist. Writes only independent candidate/evidence files.
"""
import argparse, hashlib, importlib.util, json, os, re, subprocess, tempfile
from pathlib import Path

SHA=re.compile(r'^[0-9a-f]{64}$')
COMMIT=re.compile(r'^[0-9a-f]{40}$')
ALLOWED_PATH=re.compile(r'^assets/[A-Za-z0-9_./+-]+\.glb$')
FORMAT='MESH_PRIMITIVE_ATTRIBUTES_ACCESSOR_INVALID_FORMAT'
EXT='KHR_mesh_quantization'


def load(path):
    return json.loads(Path(path).read_text('utf-8'))


def digest(path):
    with Path(path).open('rb') as f:
        return hashlib.file_digest(f,'sha256').hexdigest()


def git_head(root):
    h=subprocess.check_output(['git','-C',str(root),'rev-parse','HEAD'],text=True).strip()
    if not COMMIT.fullmatch(h): raise ValueError('exact checkout SHA required')
    return h


def atomic_json(path,data,forbidden=()):
    path=Path(path).resolve()
    if any(path.is_relative_to(Path(root).resolve()) for root in forbidden):
        raise ValueError('write evidence only outside source/staging roots')
    path.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.NamedTemporaryFile(mode='w',dir=path.parent,encoding='utf-8',delete=False) as f:
        name=Path(f.name)
        try:
            json.dump(data,f,ensure_ascii=False,sort_keys=True,indent=2);f.write('\n')
            f.flush();os.fsync(f.fileno())
        except Exception:
            name.unlink(missing_ok=True)
            raise
    os.replace(name,path)


def path_ok(n):
    return isinstance(n,str) and bool(ALLOWED_PATH.fullmatch(n)) and all(x not in ('','.','..') for x in n.split('/'))


def rows_by_path(rows,label):
    if not isinstance(rows,list):raise ValueError(label+' list required')
    out={}
    for row in rows:
        p=row.get('path')
        if not path_ok(p) or p in out:raise ValueError(label+' invalid/duplicate asset path')
        out[p]=row
    return out


def read_model(root,n):
    root=Path(root).resolve();p=root/n
    if not path_ok(n) or p.is_symlink() or not p.is_file() or not p.resolve().is_relative_to(root):
        raise ValueError('missing/unsafe tracked GLB: '+str(n))
    return p


def rebind(root,base,diagnostic,expected_count=41):
    """Retest same SHA-bound historical set; no new path may enter implicitly."""
    root=Path(root).resolve();head=git_head(root)
    if base.get('schema')!=1 or not COMMIT.fullmatch(str(base.get('release',''))):raise ValueError('invalid prior allowlist')
    rows=rows_by_path(base.get('entries'),'prior allowlist')
    d=rows_by_path(diagnostic.get('rows'),'official source diagnosis')
    if len(rows)!=expected_count:raise ValueError('unexpected prior allowlist size')
    tracked=set(subprocess.check_output(['git','-C',str(root),'ls-files','-z']).decode().split('\0'))
    rebound=[]
    for n,prior in sorted(rows.items()):
        if n not in tracked or n not in d:raise ValueError('untracked/undiagnosed previous path: '+n)
        h=prior.get('sha256');old=prior.get('errors');row=d[n]
        if not SHA.fullmatch(str(h)) or type(old) is not int or old<=0:raise ValueError('invalid prior row')
        if digest(read_model(root,n))!=h or row.get('sha256')!=h:
            raise ValueError('source bytes changed; new independent review required: '+n)
        if row.get('truncated') or row.get('errors')!=old or row.get('codes')!={FORMAT:old}:
            raise ValueError('prior diagnosis changed; no automatic candidate: '+n)
        rebound.append({'path':n,'sha256':h,'errors':old})
    return {'schema':1,'release':head,'previous_release':base['release'],'entries':rebound,
            'scope':'Same explicit original SHA/path/error set. No automatic expansion.'}


def load_module(root,key,name):
    f=Path(root)/'tools/repo_excellence'/name
    spec=importlib.util.spec_from_file_location(key,f);mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
    return mod


def preflight(root,stage,allow,proof,validator,expected_count=41):
    root=Path(root).resolve();stage=Path(stage).resolve();head=git_head(root)
    if stage.is_relative_to(root) or not stage.is_dir():raise ValueError('candidate directory must be independent')
    if allow.get('schema')!=1 or allow.get('release')!=head or proof.get('release')!=head:
        raise ValueError('candidate proof/allowlist release differs from checkout')
    a=rows_by_path(allow.get('entries'),'allowlist');p=rows_by_path(proof.get('candidates'),'proof')
    v=rows_by_path(validator.get('rows'),'official candidate validation')
    actual={f.relative_to(stage).as_posix() for f in stage.rglob('*') if f.is_file()}
    if len(a)!=expected_count or proof.get('approved')!=len(a) or set(a)!=set(p) or set(a)!=set(v) or set(a)!=actual:
        raise ValueError('candidate set must equal explicit 41-path set, no missing/additional file')
    if validator.get('files')!=len(a) or validator.get('errorCount')!=0 or validator.get('errorFiles')!=0 or validator.get('truncatedFiles')!=0:
        raise ValueError('official validator must report all approved files and zero errors/truncation')
    parser=load_module(root,'quant_probe','assets_quantization_probe.py')
    pairs=[];bound=[]
    for n in sorted(a):
        x,y,z=a[n],p[n],v[n];orig=read_model(root,n);cand=read_model(stage,n)
        h=digest(orig);ch=digest(cand)
        if h!=x['sha256'] or h!=y.get('source_sha') or ch!=y.get('candidate_sha') or ch!=z.get('sha256') or y.get('previous_errors')!=x.get('errors'):
            raise ValueError('source/candidate/proof SHA mismatch: '+n)
        if z.get('errors')!=0 or z.get('truncated') or not y.get('all_nonjson_chunks_equal') or not y.get('non_declaration_json_equal'):
            raise ValueError('candidate structural proof failed: '+n)
        # Recompute exact candidate bytes from original, not merely trust evidence booleans.
        regenerated,ev=parser.add_extension(orig.read_bytes())
        if hashlib.sha256(regenerated).hexdigest()!=ch or not ev['all_nonjson_chunks_equal'] or not ev['non_declaration_json_equal']:
            raise ValueError('candidate not exact deterministic metadata-only output: '+n)
        pairs.append((n,orig,cand));bound.append({'path':n,'source_sha256':h,'candidate_sha256':ch,
            'original_errors':x['errors'],'candidate_errors':0,'candidate_warnings':z.get('warnings',0),
            'binary_exact':True,'non_declaration_json_exact':True})
    return pairs,bound


def completed_visual(row):
    frames=row.get('results')
    if row.get('pass') is not True or row.get('pageErrors') or row.get('bonesEqual') is not True or not isinstance(frames,list) or len(frames)!=4:return False
    # Required scenario coverage, not just any four rows.
    if {(r.get('pose'),r.get('angle')) for r in frames}!={(0,.35),(0,2.2),(1,.35),(1,2.2)}:return False
    return all(r.get('differentChannels')==0 and r.get('maxDelta')==0 and r.get('nonBackground',0)>20 and r.get('matrixExact') is True
       and isinstance(r.get('draws'),list) and len(r['draws'])==2 and r['draws'][0]>0 and r['draws'][0]==r['draws'][1]
       and isinstance(r.get('triangles'),list) and len(r['triangles'])==2 and r['triangles'][0]>0 and r['triangles'][0]==r['triangles'][1]
       and r.get('gl')==[0,0] for r in frames)


def summary(bound,results):
    names=[r.get('label') for r in results]
    expected={x['path'] for x in bound}
    if len(names)!=len(set(names)) or not set(names)<=expected:raise ValueError('duplicate or unknown visual row')
    good=[r for r in results if completed_visual(r)]
    return {'expected_models':len(bound),'completed_models':len(results),'passed_models':len(good),'failed_models':len(results)-len(good),
            'expected_views':len(bound)*4,'passed_views':len(good)*4,'compared_rgba_channels_of_passed_views':len(good)*4*320*320*4,
            'official_zero_error_candidates':len(bound),'complete':set(names)==expected,'pass':set(names)==expected and len(good)==len(bound)}


def render_gate(root,stage,allow,proof,validator,chrome,out,batch=5,expected_count=41):
    if not 1<=batch<=41:raise ValueError('batch 1–41 only')
    pairs,bound=preflight(root,stage,allow,proof,validator,expected_count)
    visual=load_module(root,'visual_parity','assets_visual_parity.py')
    chrome=Path(chrome).resolve()
    if not chrome.is_file():raise ValueError('Chrome executable missing')
    results=[]
    doc={'schema':1,'release':allow['release'],'scope':'Offline explicit staged candidates. Real original r147 loader, SwiftShader, 320×320, 2 poses/2 cameras. Not game scene or device FPS.',
         'renderer_script_sha256':digest(Path(root)/'tools/repo_excellence/assets_visual_parity.py'),
         'chrome_sha256':digest(chrome),'official_bound':bound,'visual':results,'summary':summary(bound,results)}
    atomic_json(out,doc,(root,stage))
    for i in range(0,len(pairs),batch):
        # Restart after each small batch to bound WebGL memory and record real completed sets.
        results.extend(visual.run(Path(root),pairs[i:i+batch],str(chrome)))
        doc['summary']=summary(bound,results)
        atomic_json(out,doc,(root,stage))
        print('ASH FULLGATE '+json.dumps(doc['summary'],sort_keys=True),flush=True)
    return doc


def main():
    p=argparse.ArgumentParser(description=__doc__);s=p.add_subparsers(dest='cmd',required=True)
    r=s.add_parser('prepare');r.add_argument('--root',type=Path,required=True);r.add_argument('--base-allowlist',type=Path,required=True)
    r.add_argument('--diagnostic',type=Path,required=True);r.add_argument('--allowlist',type=Path,required=True);r.add_argument('--candidate-root',type=Path,required=True);r.add_argument('--proof',type=Path,required=True)
    g=s.add_parser('visual');g.add_argument('--root',type=Path,required=True);g.add_argument('--candidate-root',type=Path,required=True);g.add_argument('--allowlist',type=Path,required=True)
    g.add_argument('--proof',type=Path,required=True);g.add_argument('--validator',type=Path,required=True);g.add_argument('--chrome',type=Path,required=True);g.add_argument('--json',type=Path,required=True);g.add_argument('--batch',type=int,default=5)
    args=p.parse_args()
    if args.cmd=='prepare':
        d=load(args.diagnostic);a=rebind(args.root,load(args.base_allowlist),d)
        q=load_module(args.root,'quant_prepare','assets_quantization_probe.py')
        candidates=q.audit(args.root,d,args.candidate_root,a)
        atomic_json(args.allowlist,a,(args.root,args.candidate_root));atomic_json(args.proof,candidates,(args.root,args.candidate_root))
        print(json.dumps({'release':a['release'],'prepared':len(candidates['candidates']),'source_paths':len(a['entries'])}));return 0
    result=render_gate(args.root,args.candidate_root,load(args.allowlist),load(args.proof),load(args.validator),args.chrome,args.json,args.batch)
    return int(not result['summary']['pass'])
if __name__=='__main__':raise SystemExit(main())
