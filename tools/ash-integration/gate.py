#!/usr/bin/env python3
"""Validate a managed Ash branch against a pinned lock registry and fresh main."""
import argparse
import json
import re
import sys
from preflight import git, inspect, paths, rev

PIN = re.compile(r'[a-f0-9]{40}')
TASK = re.compile(r'[A-Z0-9][A-Z0-9-]{1,70}')


def within(path, scope):
    p, q = path.casefold(), scope.casefold()
    return p == q or p.startswith(q + '/')


def scope_valid(path):
    return isinstance(path, str) and bool(path) and not any(
        part in ('', '.', '..') or any(ord(c) < 32 for c in part)
        for part in path.split('/')
    ) and '\\' not in path


def lock_claims(repo, lock):
    if not PIN.fullmatch(lock) or rev(repo, lock) != lock:
        raise ValueError('Pin the authoritative lock branch commit.')
    raw, _ = git(repo, 'show', lock + ':claims.json')
    def unique(pairs):
        values = {}
        for name, value in pairs:
            if name in values:
                raise ValueError('Duplicate lock key')
            values[name] = value
        return values
    claims = json.loads(raw, object_pairs_hook=unique)['claims']
    if not isinstance(claims, dict):
        raise ValueError('Malformed claims registry.')
    return claims


def run(repo, branch, upstream, head, lock):
    code = branch.removeprefix('ash/')
    if not branch.startswith('ash/') or not TASK.fullmatch(code):
        raise ValueError('Managed branch must be ash/TASK-CODE.')
    if not PIN.fullmatch(upstream) or not PIN.fullmatch(head):
        raise ValueError('Pin main and candidate to full SHAs.')
    claims = lock_claims(repo, lock)
    mine = claims.get(code)
    matches = [k for k,v in claims.items() if isinstance(v, dict) and v.get('branch') == branch]
    if not isinstance(mine, dict) or matches != [code]:
        raise ValueError('An active, unique claim matching the branch is required.')
    base = mine.get('base','')
    if not isinstance(base, str) or not PIN.fullmatch(base):
        raise ValueError('Claim base is invalid.')
    _, ancestor = git(repo,'merge-base','--is-ancestor',base,upstream,allow=(0,1))
    if ancestor:
        raise ValueError('Claim base is not an ancestor of current main.')
    common,_ = git(repo,'merge-base','--all',head,upstream)
    refs = common.decode('ascii').split()
    if len(refs) != 1:
        raise ValueError('No unique common ancestor.')
    result = inspect(repo,refs[0],upstream,head)
    candidate = paths(result['candidate']+result['staged']+result['unstaged']+result['untracked'])
    own = mine.get('paths')
    if not isinstance(own, list) or not 1 <= len(own) <= 8 or not all(scope_valid(x) for x in own):
        raise ValueError('Claim scope is malformed.')
    allowed = sorted(p for p in candidate if not any(within(p,path) for path in own))
    conflicting = set()
    for key, claim in claims.items():
        if key == code:
            continue
        if not isinstance(claim,dict) or not isinstance(claim.get('paths'),list) or not all(scope_valid(x) for x in claim['paths']):
            raise ValueError('Another scope is malformed; verify the registry.')
        for p in candidate:
            for q in claim['paths']:
                if within(p,q) or within(q,p):
                    conflicting.add((p,key,q))
    stale = refs[0] != upstream
    return dict(result, claim=code, lock=lock, out_of_scope=allowed,
                conflicting_claims=sorted(conflicting), stale_main=stale,
                ready=result['ready'] and not allowed and not conflicting and not stale)


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo', default='.')
    for name in ('branch','main','head','lock'):
        parser.add_argument('--'+name,required=True)
    a=parser.parse_args()
    try:
        report=run(a.repo,a.branch,a.main,a.head,a.lock)
    except (ValueError,KeyError,OSError) as e:
        print(json.dumps({'ready':False,'error':str(e)}))
        return 2
    print(json.dumps(report))
    return 0 if report['ready'] else 1

if __name__ == '__main__':
    sys.exit(main())
