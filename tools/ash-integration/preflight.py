#!/usr/bin/env python3
"""Read-only Git preflight. Main must be a caller-verified local commit."""
import argparse
import json
import os
import subprocess
import sys

def git(repo, *args, allow=(0,)):
    cmd=['git','--no-optional-locks','-c','core.fsmonitor=false','-C', repo,*args]
    r=subprocess.run(cmd,stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=False,
                     env={**os.environ,'GIT_TERMINAL_PROMPT':'0','GIT_NO_LAZY_FETCH':'1'})
    if r.returncode not in allow:
        raise ValueError(r.stderr.decode(errors='replace').strip() or 'Git preflight failed')
    return r.stdout,r.returncode

def rev(repo, name):
    s,_=git(repo,'rev-parse','--verify','--end-of-options',name+'^{commit}')
    return s.decode('ascii').strip()

def changes(data):
    fields=data.split(b'\0')
    if fields.pop()!=b'':raise ValueError('Unterminated Git status')
    out=[]
    i=0
    while i<len(fields):
        code=fields[i].decode('ascii')
        n=2 if code.startswith(('R','C')) else 1
        names=fields[i+1:i+1+n]
        if not code or len(names)!=n or not all(names):raise ValueError('Invalid Git status')
        out.append({'status':code,'paths':[os.fsdecode(p) for p in names]})
        i+=n+1
    return out

def paths(rows):
    return {p for row in rows for p in row['paths']}

def collisions(left,right):
    right=set(right)
    ancestors={}
    for p in sorted(right):
        bits=p.split('/')
        for i in range(1,len(bits)):
            ancestors.setdefault('/'.join(bits[:i]),[]).append(p)
    out=set()
    for p in left:
        if p in right:out.add((p,p))
        for q in ancestors.get(p,()):out.add((p,q))
        bits=p.split('/')
        for i in range(1,len(bits)):
            q='/'.join(bits[:i])
            if q in right:out.add((p,q))
    return sorted(out)

def inspect(repo, base, main, candidate_ref="HEAD"):
    top,_=git(repo,'rev-parse','--show-toplevel')
    repo=os.fsdecode(top.removesuffix(b'\n'))
    base_ref,main_ref=base,main
    base,head,main=(rev(repo,x) for x in (base,candidate_ref,main))
    if head!=rev(repo,'HEAD'):
        raise ValueError('Candidate must be the checked-out HEAD to inspect local changes')
    for name,tip in [('HEAD',head),('main',main)]:
        _,code=git(repo,'merge-base','--is-ancestor',base,tip,allow=(0,1))
        if code:raise ValueError(f'Base is not an ancestor of {name}; revalidate commits')
    common,_=git(repo,'merge-base','--all',head,main)
    if common.decode('ascii').split()!=[base]:
        raise ValueError('Base is not the unique current merge base of HEAD and supplied main')
    def diff(*args):
        raw,_=git(repo,'diff','--no-ext-diff','--no-textconv','--ignore-submodules=none',
                  '--name-status','-z','--find-renames',*args,'--')
        return changes(raw)
    candidate=diff(base,head)
    incoming=diff(base,main)
    staged=diff('--cached',head)
    unstaged=diff()
    raw,_=git(repo,'ls-files','--others','--exclude-standard','-z','--')
    untracked=[{'status':'?','paths':[os.fsdecode(p)]} for p in raw.split(b'\0') if p]
    unresolved_raw,_=git(repo,'ls-files','--unmerged','-z','--')
    dirty=bool(staged or unstaged or untracked or unresolved_raw)
    overlaps=collisions(paths(candidate+staged+unstaged+untracked),paths(incoming))
    if (base,head,main)!=(rev(repo,base_ref),rev(repo,'HEAD'),rev(repo,main_ref)) or head!=rev(repo,candidate_ref):
        raise ValueError('A Git ref changed during preflight; rerun against pinned commits')
    return dict(base=base,head=head,main=main,candidate=candidate,incoming=incoming,
                staged=staged,unstaged=unstaged,untracked=untracked,
                unmerged=bool(unresolved_raw),dirty=dirty,overlap=overlaps,
                ready=not dirty and not overlaps)

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--repo',default='.')
    ap.add_argument('--base',required=True)
    ap.add_argument('--head',default='HEAD')
    ap.add_argument('--main','--upstream',dest='upstream',required=True)
    a=ap.parse_args()
    try:
        r=inspect(a.repo,a.base,a.upstream,a.head)
    except (ValueError,OSError) as e:
        print(json.dumps({'ready':False,'error':str(e)}))
        return 2
    print(json.dumps(r))
    return 0 if r['ready'] else 1

if __name__=='__main__':sys.exit(main())
