#!/usr/bin/env python3
"""Compare two offline asset inventory manifests; enrich them with bounded runtime evidence."""
import argparse, collections, hashlib, json, re, subprocess, unicodedata
from pathlib import Path

HEX=re.compile(r'^[0-9a-f]{64}$')
COMMIT=re.compile(r'^[0-9a-f]{40}$')
def path_ok(path):
    return isinstance(path,str) and path.startswith(('assets/','docs/art/')) and '\\' not in path and all(
        p not in ('','.','..') and not p.startswith('.') for p in path.split('/'))
def entries(manifest):
    if manifest.get('schema')!=1 or not isinstance(manifest.get('entries'),list):raise ValueError('invalid inventory schema')
    out={}
    for row in manifest['entries']:
        path=row.get('path')
        if not path_ok(path) or path in out or not HEX.fullmatch(str(row.get('sha256',''))) or type(row.get('bytes')) is not int or row['bytes']<0:
            raise ValueError('invalid or duplicate inventory entry')
        out[path]=row
    return out
def runtime_info(trace,release=None):
    if trace is None:return {'observed':set(),'scope':None,'complete':False}
    if trace.get('schema')!=1 or not COMMIT.fullmatch(str(trace.get('release',''))):raise ValueError('invalid runtime trace')
    if release is None:raise ValueError("expected runtime release required")
    if trace["release"]!=release:raise ValueError('runtime trace release mismatch')
    observed=trace.get('observed_paths',[])
    if not isinstance(observed,list) or any(not path_ok(n) or not n.startswith('assets/') for n in observed):raise ValueError('invalid runtime path')
    # A trace is evidence only when at least one 2xx response confirms each claim.
    actual={x.get('path') for x in trace.get('responses',[]) if type(x.get('status')) is int and 200<=x['status']<300}
    if set(observed)!=actual or any(not path_ok(n) for n in actual):raise ValueError('runtime paths not backed by 2xx evidence')
    summary=trace.get('summary',{})
    return {'observed':actual,'scope':{'release':trace['release'],'scenarios':trace.get('scenarios',{}),'summary':summary},
        'complete':not bool(trace.get('page_errors') or summary.get('asset_http_error_responses') or trace.get('failed_requests'))}
def delta(base,current,trace=None,base_trace=None,release=None,base_release=None,repo_root=None):
    a,b=entries(base),entries(current)
    rt=runtime_info(trace,release);prior=runtime_info(base_trace,base_release)
    added=sorted(b.keys()-a.keys());removed=sorted(a.keys()-b.keys());changed=sorted(n for n in a.keys()&b.keys() if a[n]['sha256']!=b[n]['sha256'])
    changed_or_new=set(added+changed)
    errors=[];review=[]
    for n in sorted(changed_or_new):
        e=b[n]
        if e.get("id")!="ash:"+unicodedata.normalize("NFC",n):errors.append({"path":n,"check":"wrong stable asset ID"})
        if e.get('glb',{}).get('errors'):errors.append({'path':n,'check':'new/changed GLB structural errors'})
        if e.get('budget_excess'):errors.append({'path':n,'check':'new/changed budget exceeds policy','details':e['budget_excess']})
        origin=e.get('provenance',{}).get('status')
        if n.startswith('assets/') and origin not in {'recorded','metadata-exempt'}:
            errors.append({'path':n,'check':'new/changed provenance not detailed','status':origin})
        if n in changed and 'glb' in a[n] and 'glb' in e:
            for k in ('rig_signature','primitive_signature','clip_signature'):
                if a[n]['glb'].get(k)!=e['glb'].get(k):
                    review.append({'path':n,'check':k+' changed; same-pose/load gate required'})
    missing=set(current.get('missing_literal_candidates',[]))
    for n in removed:
        if n in missing or n in rt['observed']:
            errors.append({'path':n,'check':'removed asset still referenced in candidate'})
        elif n in prior['observed']:
            review.append({'path':n,'check':'removed asset observed in base runtime; review replacement'})
        else:
            review.append({'path':n,'check':'removed asset not proven unused; dynamic routes may remain'})
    for item in current.get('errors',[]):
        if item.get('path') in changed_or_new:
            errors.append({'path':item['path'],'check':'inventory: '+str(item.get('check'))})
    base_dupes={tuple(sorted(x['paths'])) for x in base.get('duplicate_groups',[])}
    for group in current.get('duplicate_groups',[]):
        paths=tuple(sorted(group['paths']))
        if paths not in base_dupes and changed_or_new.intersection(paths):
            review.append({'paths':list(paths),'check':'new intentionally duplicate or consolidate review'})
    rows=[];counts=collections.Counter()
    for n in sorted(b):
        status=b[n].get("reference",{}).get("status","nonruntime-documentation" if n.startswith("docs/art/") else "unknown-not-unused")
        if n in rt['observed']:status='observed-local-http-2xx'
        counts[status]+=1
        rows.append({'path':n,'id':b[n].get('id'),'evidence':status,'source':b[n].get('reference',{}).get('source',[])})
    outside=sorted(rt['observed']-b.keys());metadata=[]
    # The P1 inventory intentionally omitted ordinary .md/.txt/.csv and */index.json.
    # A real 2xx proves one was requested, not that it is absent. Verify it independently
    # against the exact local repository and record a fresh checksum; other unknowns fail.
    tracked=set()
    if repo_root is not None:
        repo_root=Path(repo_root).resolve()
        head=subprocess.check_output(['git','-C',str(repo_root),'rev-parse','HEAD'],text=True).strip()
        if head!=release:raise ValueError('metadata root release differs from runtime')
        tracked=set(subprocess.check_output(['git','-C',str(repo_root),'ls-files','-z']).decode().split('\0'))
    for n in outside:
        excluded=Path(n).suffix.lower() in {'.md','.txt','.csv'} or n.endswith('/index.json')
        f=repo_root/n if repo_root is not None else None
        if excluded and n in tracked and f.is_file() and not f.is_symlink() and f.resolve().is_relative_to(repo_root):
            with f.open('rb') as src:checksum=hashlib.file_digest(src,'sha256').hexdigest()
            metadata.append({'path':n,'bytes':f.stat().st_size,'sha256':checksum,'evidence':'observed-local-http-2xx-excluded-metadata'})
        else:errors.append({'path':n,'check':'observed request missing from candidate inventory'})
    return {'schema':1,'summary':{'before':len(a),'after':len(b),'added':len(added),'removed':len(removed),'changed':len(changed),
        'evidence_counts':dict(counts),'runtime_metadata':len(metadata),'gating_errors':len(errors),'review_candidates':len(review)},
        'added':added,'removed':removed,'changed':changed,'errors':errors,'review':review,'runtime_scope':rt['scope'],
        'runtime_complete':rt['complete'],'base_runtime_scope':prior['scope'],'evidence':rows,'runtime_metadata':metadata,'pass':not errors,
        'caution':'Not observed does not mean unused. Only tested scenarios count as runtime observation. Structural comparisons do not prove pixels/pose/physics.'}
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--base',type=Path,required=True);p.add_argument('--candidate',type=Path,required=True)
    p.add_argument('--runtime',type=Path);p.add_argument('--base-runtime',type=Path);p.add_argument('--release');p.add_argument('--base-release')
    p.add_argument('--repo-root',type=Path,help='exact current checkout for excluded metadata verification');p.add_argument('--json',type=Path);p.add_argument('--strict',action='store_true');a=p.parse_args()
    read=lambda v:json.loads(v.read_text('utf-8')) if v else None
    try:d=delta(read(a.base),read(a.candidate),read(a.runtime),read(a.base_runtime),a.release,a.base_release,a.repo_root)
    except (ValueError,TypeError,KeyError,OSError,subprocess.SubprocessError) as e:
        print(json.dumps({'pass':False,'error':str(e)[:200]},ensure_ascii=False));return 2
    if a.json:a.json.write_text(json.dumps(d,ensure_ascii=False,sort_keys=True,indent=2)+'\n',encoding='utf-8')
    print(json.dumps({k:d[k] for k in ('summary','runtime_complete','pass','errors','review')},ensure_ascii=False))
    return int(a.strict and not d['pass'])
if __name__=='__main__':raise SystemExit(main())
