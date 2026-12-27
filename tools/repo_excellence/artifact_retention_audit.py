#!/usr/bin/env python3
"""Read-only Actions upload-artifact retention policy, no deletion or settings changes."""
from __future__ import annotations
import argparse
from collections import Counter
import json
from pathlib import Path
import re
import workflow_security as ws

ROOT=Path(__file__).resolve().parents[2]
ACTION='actions/upload-artifact'
DAYS=re.compile(r'[1-9][0-9]{0,2}')

def paths_of(value):
    if not isinstance(value,str):return None
    return sorted(x.strip() for x in value.splitlines() if x.strip())

def validate_policy(p):
    if p.get('schema')!=1 or type(p.get('default_max_days')) is not int or not 1<=p['default_max_days']<=7 or p.get('delete_artifacts') is not False or p.get('release_assets_out_of_scope') is not True:raise ValueError('invalid policy')
    exceptions=p.get('exceptions'); seen=set()
    if not isinstance(exceptions,list):raise ValueError('invalid exceptions')
    for e in exceptions:
        if not isinstance(e,dict) or not isinstance(e.get('workflow'),str) or not re.fullmatch(r'\.github/workflows/[A-Za-z0-9_.-]+\.ya?ml',e['workflow']) or not isinstance(e.get('job'),str) or not isinstance(e.get('artifact_name'),str) or not isinstance(e.get('paths'),list) or not e['paths'] or any(not isinstance(x,str) or not x or x.startswith('/') or '..' in x.split('/') or '*' in x or '${{' in x for x in e['paths']) or type(e.get('max_days')) is not int or not p['default_max_days']<e['max_days']<=30 or not isinstance(e.get('reason'),str) or not e['reason'].strip():raise ValueError('invalid exception')
        key=(e['workflow'],e['job'],e['artifact_name'],tuple(sorted(e['paths'])))
        if key in seen:raise ValueError('duplicate exception')
        seen.add(key)
    return p

def audit(files,policy):
    policy=validate_policy(policy);rows=[];issues=[];matched=set()
    for path,data in files.items():
        try:wf,loc=ws.load_workflow(data)
        except ws.ParseError:issues.append({'path':path,'rule':'workflow_parse_error'});continue
        for job_id,job in ws.mapping(wf.get('jobs')).items():
            if not isinstance(job,dict):continue
            for i,step in enumerate(job.get('steps',[])):
                if not isinstance(step,dict):continue
                ref=step.get('uses');
                if not isinstance(ref,str) or ref.split('@',1)[0]!=ACTION:continue
                arg=ws.mapping(step.get('with'));day=arg.get('retention-days');line=loc.get(('jobs',job_id,'steps',i,'uses'),1)
                rule=None;extra=None;kind='standard';n=None
                if not isinstance(day,str) or not DAYS.fullmatch(day):rule='retention_not_explicit_literal'
                else:
                    n=int(day)
                    if n>policy['default_max_days']:
                        for k,e in enumerate(policy['exceptions']):
                            if path==e['workflow'] and job_id==e['job'] and arg.get('name')==e['artifact_name'] and paths_of(arg.get('path'))==sorted(e['paths']) and n<=e['max_days']:
                                kind='documented_exception';matched.add(k);extra=k;break
                        else:rule='retention_exceeds_policy'
                row={'path':path,'job':ws.safe_id(job_id),'line':line,'days':n,'kind':kind,'exception_index':extra}
                rows.append(row)
                if rule:issues.append({'path':path,'job':ws.safe_id(job_id),'line':line,'rule':rule})
    unused=[i for i in range(len(policy['exceptions'])) if i not in matched]
    return {'workflow_count':len(files),'upload_steps':len(rows),'retention_distribution':dict(Counter(str(x['days']) if x['days'] is not None else 'nonliteral' for x in rows)), 'documented_exception_count':len(matched),'unused_exception_indexes_review':unused,'rows':rows,'issues':issues,'deletes':0,'downloads':0,'global_settings_changed':False,'scope':'static direct actions/upload-artifact steps only; release assets excluded'}

def main():
    ap=argparse.ArgumentParser();ap.add_argument('--root',type=Path,default=ROOT);ap.add_argument('--ref');ap.add_argument('--policy',type=Path,default=Path(__file__).with_name('artifact_retention_policy.json'));ap.add_argument('--out',type=Path);ap.add_argument('--gate',action='store_true');a=ap.parse_args();r=audit(ws.workflow_files(a.root,a.ref),json.loads(a.policy.read_text()));r['source_ref']=a.ref or 'worktree';text=json.dumps(r,indent=2)+'\n';print(text,end='');
    if a.out:a.out.write_text(text)
    return int(a.gate and bool(r['issues']))
if __name__=='__main__':raise SystemExit(main())
