#!/usr/bin/env python3
"""Convert a local R200 runner result into a minimal, safe, seed-pinned handoff."""
import argparse, json, re, subprocess
from pathlib import Path
from context_pack import git
RUNNER='tools/repo_excellence/test_runner.cjs'
SHA=re.compile(r'[a-f0-9]{40}')
ID=re.compile(r'R200-[A-Za-z0-9-]{1,100}')
def handoff(report, root):
    if type(report) is not dict or report.get('schema')!=1 or type(report.get('seed')) is not int or not 0<=report['seed']<=0xffffffff:
        raise ValueError('invalid report')
    rev=report.get('commit')
    if type(rev) is not str or not SHA.fullmatch(rev): raise ValueError('invalid commit')
    local=git(root,'rev-parse','HEAD').strip()
    clean=not git(root,'status','--porcelain')
    source_exact=local==rev==report.get('commit_after') and clean and report.get('worktree_clean') is True
    registry=json.loads(subprocess.check_output(['node','-e',f"console.log(JSON.stringify(require('./{RUNNER}').suites.map(s=>[s.id,s.mode])))"],cwd=root,text=True,timeout=10))
    registry=dict(registry)
    results=report.get('results')
    if type(results) is not list or len(results)>500: raise ValueError('invalid results')
    cases=[]; seen=set()
    for r in results:
        if type(r) is not dict: raise ValueError('invalid case')
        sid=r.get('id')
        if not isinstance(sid,str) or not ID.fullmatch(sid) or sid not in registry or sid in seen or r.get('mode')!=registry[sid] or r.get('status') not in ('passed','failed'):
            raise ValueError('invalid suite case')
        seen.add(sid)
        if r['status']=='failed':
            argv=['node',RUNNER,'--suite',sid,'--seed',str(report['seed'])]
            if registry[sid]=='browser': argv+=['--include-browser']
            cases.append({'suite':sid,'mode':registry[sid],'argv':argv})
    if report.get('failed')!=len(cases) or report.get('passed')!=len(results)-len(cases): raise ValueError('inconsistent totals')
    return {'schema':'jet-failure-handoff-v1','commit':rev,'seed':report['seed'],'cases':cases,'ready_exact_source':source_exact,
            'requirement':'check out the reviewed commit in a clean separate worktree before replay; never run automatically',
            'limits':'same seed does not establish deterministic browser timing or reproduce a failure; diagnostic logs omitted'}
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('report',type=Path);p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]);a=p.parse_args()
    with a.report.open('rb') as f: raw=f.read(2_000_001)
    if len(raw)>2_000_000: p.error('oversized report')
    try: result=handoff(json.loads(raw),a.root)
    except (ValueError,OSError,subprocess.SubprocessError): p.error('invalid or unavailable report')
    print(json.dumps(result,indent=2))
if __name__=='__main__': main()
