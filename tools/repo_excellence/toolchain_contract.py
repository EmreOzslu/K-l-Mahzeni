#!/usr/bin/env python3
"""Exact scoped Repo Excellence toolchain contract; does not install or activate tools."""
import argparse, json, re, subprocess, sys, tomllib
from pathlib import Path
import yaml
R='tools/repo_excellence/'
PINS={'node':'24.24.0','python':'3.12.16','uv':'0.13.15'}

def inspect(root):
 root=Path(root);m=tomllib.loads((root/(R+'mise.toml')).read_text())['tools'];p=tomllib.loads((root/(R+'pyproject.toml')).read_text());l=tomllib.loads((root/(R+'uv.lock')).read_text());wf=yaml.safe_load((root/'.github/workflows/repo-excellence-200.yml').read_text());steps=wf['jobs']['quality']['steps'];pins={}
 for s in steps:
  u=s.get('uses','');a=s.get('with',{})
  if u.startswith('actions/setup-node@'):pins['node']=a.get('node-version')
  if u.startswith('actions/setup-python@'):pins['python']=a.get('python-version')
 locked={x['name']:x['version'] for x in l['package'] if 'version' in x};declared={}
 for v in p['project']['dependencies']:
  x=re.fullmatch(r'([a-zA-Z0-9_.-]+)==([0-9][a-zA-Z0-9.+-]*)',v)
  if x:declared[x.group(1)]=x.group(2)
 issues=[]
 if m!=PINS:issues.append('mise_pins_changed')
 for k in ('node','python'):
  if pins.get(k)!=m.get(k):issues.append('quality_workflow_'+k+'_drift')
 if len(declared)!=len(p['project']['dependencies']):issues.append('unpinned_dependency')
 for k,v in declared.items():
  if locked.get(k)!=v:issues.append('lock_mismatch:'+k)
 # Distinct legacy build workflow intentional; reusable contract must preserve same major.
 for name in ('check','repo-integrity-reusable'):
  raw=yaml.safe_load((root/f'.github/workflows/{name}.yml').read_text());c=[s.get('with',{}).get('node-version') for j in raw['jobs'].values() for s in j.get('steps',[]) if s.get('uses','').startswith('actions/setup-node@')]
  if c!=['20']:issues.append(name+'_node_major_drift')
 return {'scope':'repo-excellence developer toolchain; legacy build check intentionally Node20','mise_pins':m,'quality_workflow':pins,'direct_python_dependencies':declared,'lock_versions':{k:locked.get(k) for k in declared},'issues':issues,'pass':not issues}

def runtime():
 got={};cmds={'node':['node','--version'],'python':[sys.executable,'--version'],'uv':['uv','--version']}
 for k,cmd in cmds.items():
  try:
   r=subprocess.run(cmd,capture_output=True,text=True,timeout=10,check=True);m=re.search(r'\d+\.\d+\.\d+(?:[a-z][a-z0-9.]*)?',r.stdout+' '+r.stderr);got[k]=m.group() if m else None
  except (OSError,subprocess.SubprocessError):got[k]=None
 return got

def report(root,check_runtime=False):
 r=inspect(root);r['runtime_checked']=check_runtime
 if check_runtime:
  r['runtime']=runtime();r['runtime_issues']=[k for k,v in PINS.items() if r['runtime'].get(k)!=v];r['pass'] &= not r['runtime_issues']
 return r

def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--check-runtime',action='store_true');p.add_argument('--out',type=Path);a=p.parse_args();r=report(a.root,a.check_runtime);s=json.dumps(r,indent=2)+'\n';print(s,end='');
 if a.out:a.out.write_text(s)
 return int(not r['pass'])
if __name__=='__main__':raise SystemExit(main())
