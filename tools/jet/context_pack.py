#!/usr/bin/env python3
"""Bounded, local-only source context and likely dependencies for an agent."""
import argparse, json, os, re, subprocess
from pathlib import Path

def git(root, *args):
    return subprocess.run(['git','-C',str(root),*args], capture_output=True, text=True, check=True, timeout=20).stdout

def pack(root, path, symbols, base, budget):
    tracked=set(git(root,'ls-files','-z').split('\0'))
    if path not in tracked or not path.startswith(('src/','tools/','ops/','docs/')):
        raise ValueError('tracked repository path required')
    target=root/path
    if not target.is_file() or target.is_symlink() or target.stat().st_size>2_000_000:
        raise ValueError('regular source <= 2 MB required')
    lines=target.read_text(errors='replace').splitlines()
    lines=[line[:350] for line in lines]
    names=symbols or list(dict.fromkeys(re.findall(r'\b(?:function|class)\s+([A-Za-z_$][\w$]*)', '\n'.join(lines))))[:8]
    if any(not re.fullmatch(r'[A-Za-z_$][\w$]{0,100}',s) for s in names):
        raise ValueError('literal symbol identifiers required')
    excerpts=[]
    for n in names:
        rx=re.compile(r'(?<![\w$])'+re.escape(n)+r'(?![\w$])')
        hits=[i for i,l in enumerate(lines) if rx.search(l)]
        for i in hits[:2]:
            start=max(0,i-3); end=min(len(lines),i+5)
            excerpts.append({'symbol':n,'start':start+1,'lines':lines[start:end]})
    dependencies=[]
    if names:
        result=subprocess.run(['git','-C',str(root),'grep','-l','-F',*sum([['-e',n] for n in names],[]),'--','src','tools/tests','tools/repo_excellence','ops'],capture_output=True,text=True,timeout=20)
        if result.returncode not in (0,1): raise ValueError('dependency search failed')
        dependencies=[p for p in result.stdout.splitlines() if p!=path]
    tests=[p for p in dependencies if p.startswith('tools/') or re.search(r'(?:test|checks)\.',p)]
    source=[p for p in dependencies if p not in tests]
    claims=[]
    try:
        ref='origin/ops/ajan-kilitleri'
        index=json.loads(git(root,'show',ref+':claims.json'))
        for claim in index.get('claims',{}).values():
            if path in claim.get('paths',[]):
                claims.append({k:claim.get(k) for k in ('agent','branch','base')})
        claims_ref=git(root,'rev-parse',ref).strip()
    except (ValueError,subprocess.CalledProcessError): claims_ref=None
    change_base=git(root,'rev-parse','--verify',base+'^{commit}').strip()
    diff=git(root,'diff','--no-ext-diff','--no-textconv','--unified=1',change_base,'--',path)
    modules=root/'docs/oto/MODULES.md'
    module=[l[:500] for l in modules.read_text(errors='replace').splitlines() if '`'+Path(path).name+'`' in l][:1] if modules.exists() else []
    data={'schema':1,'head':git(root,'rev-parse','HEAD').strip(),'base':change_base,
          'dirty':bool(git(root,'status','--porcelain')),'path':path,'symbols':names,
          'claims_snapshot':claims_ref,'claimed_by':claims,'module_description':module,
          'dependency_candidates':source[:20],'test_candidates':tests[:20],'source_excerpts':excerpts[:12],
          'diff_excerpt':diff[:2000], 'limits':'literal references, not a complete call graph; claims snapshot may be stale; candidates are not test results'}
    def encoded(): return json.dumps(data, ensure_ascii=False, indent=2)
    while len(encoded().encode())>budget:
        for key in ('source_excerpts','dependency_candidates','test_candidates','module_description','claimed_by'):
            if data[key]: data[key].pop(); break
        else:
            if data['diff_excerpt']: data['diff_excerpt']=data['diff_excerpt'][:len(data['diff_excerpt'])//2]
            else: raise ValueError('budget too low for metadata')
    return data

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('path');p.add_argument('--symbol',action='append',default=[])
    p.add_argument('--base',default='HEAD');p.add_argument('--budget',type=int,default=6000);p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]);a=p.parse_args()
    if not 1024<=a.budget<=24000: p.error('budget must be 1024..24000 bytes')
    if a.base.startswith('-'): p.error('invalid base')
    print(json.dumps(pack(a.root,a.path,a.symbol,a.base,a.budget),ensure_ascii=False,indent=2))
if __name__=='__main__': main()
