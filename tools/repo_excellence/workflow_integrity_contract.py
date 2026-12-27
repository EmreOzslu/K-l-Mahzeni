#!/usr/bin/env python3
"""Read-only contract for the reusable integrity workflow and its manual local caller."""
import argparse
import json
from pathlib import Path
import re
import yaml

CHECK='.github/workflows/check.yml'
CALLEE='.github/workflows/repo-integrity-reusable.yml'
CALLER='.github/workflows/repo-integrity-manual.yml'
CHECKOUT='actions/checkout@11d5960a326750d5838078e36cf38b85af677262'
NODE='actions/setup-node@49933ea5288caeca8642d1e84afbd3f7d6820020'
GUARD='set -euo pipefail\nhead=$(git rev-parse --verify HEAD)\n[[ "$GITHUB_SHA" =~ ^[0-9a-f]{40}$ && "$head" == "$GITHUB_SHA" ]]\n'
COMMANDS=('python3 tools/build.py --verify --check','python3 tools/tests/build_verify_test.py','python3 tools/tests/repo_links_test.py','python3 tools/repo_links.py')

def load(p):return yaml.load(p.read_text('utf-8'),Loader=yaml.BaseLoader)
def verify(check,callee,caller):
    errors=[]
    def require(ok,code):
        if not ok:errors.append(code)
    require(set(callee)=={'name','on','permissions','jobs'},'callee_top_level_scope')
    require(callee.get('on')=={'workflow_call':''},'callee_trigger')
    require(caller.get('on')=={'workflow_dispatch':''},'caller_manual_only')
    require(set(caller)=={'name','on','permissions','concurrency','jobs'},'caller_top_level_scope')
    require(callee.get('permissions')==caller.get('permissions')=={'contents':'read'},'workflow_least_privilege')
    require(caller.get('concurrency')=={'group':'repo-integrity-manual-${{ github.ref }}','cancel-in-progress':'true'},'caller_concurrency')
    require(caller.get('jobs')=={'integrity':{'uses':'./'+CALLEE,'permissions':{'contents':'read'}}},'local_static_call')
    jobs=callee.get('jobs',{});require(set(jobs)=={'integrity'},'single_reusable_job')
    job=jobs.get('integrity',{});steps=job.get('steps',[])
    require(set(job)=={'runs-on','timeout-minutes','steps'} and job.get('runs-on')=='ubuntu-latest' and job.get('timeout-minutes')=='7','job_runner_contract')
    require(len(steps)==6,'exact_steps')
    if len(steps)!=6:return {'ok':False,'errors':errors,'exact_command_count':0}
    require(steps[0]=={'uses':CHECKOUT,'with':{'persist-credentials':'false'}},'checkout_scope')
    require(steps[1]=={'uses':NODE,'with':{'node-version':'20'}},'node_scope')
    require(steps[2]=={'name':'Exact caller commit','shell':'bash','run':GUARD},'sha_guard')
    check_steps=check.get('jobs',{}).get('check',{}).get('steps',[])
    check_runs=[s for s in check_steps if 'run' in s];run_steps=steps[3:]
    require(run_steps==check_runs,'check_run_step_parity')
    require(all(set(s)=={'name','run'} for s in run_steps),'run_scripts_scope')
    commands=tuple(x for s in run_steps for x in s.get('run','').strip().splitlines() if x)
    require(commands==COMMANDS,'fixed_command_allowlist')
    return {'ok':not errors,'errors':errors,'exact_command_count':len(commands),'manual_only':True,'secret_inputs':0,'runtime_workflow_dispatched':False}

def main():
    p=argparse.ArgumentParser();p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--candidate',type=Path);a=p.parse_args();root=a.root;candidate=a.candidate or root
    r=verify(load(root/CHECK),load(candidate/CALLEE),load(candidate/CALLER));print(json.dumps(r));return int(not r['ok'])
if __name__=='__main__':raise SystemExit(main())
