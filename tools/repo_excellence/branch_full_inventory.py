#!/usr/bin/env python3
"""Classify all advertised heads using an already fetched immutable Git graph.

No fetch, push, merge, delete or claim release. Two remote snapshots bracket
the explicit fetch; a changing main/branch is never silently classified.
Source-different path counts ignore known generated outputs. Old divergent
branches require review; status/tree equality is not runtime equivalence.
"""
from __future__ import annotations
import argparse
from collections import Counter
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import unicodedata

SHA=re.compile(r"^[a-f0-9]{40}$")
GENERATED={"index.html","editor/index.html","docs/oto/CHANGELOG.md","docs/oto/HOOKS.md","docs/oto/MODULES.md"}


def read_refs(path):
    out={}
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        sha,sep,ref=line.partition("\t")
        if not sep or not SHA.fullmatch(sha) or not ref.startswith("refs/heads/") or ref in out:
            raise ValueError("invalid/duplicate observed head")
        out[ref]=sha
    if "refs/heads/main" not in out or "refs/heads/ops/ajan-kilitleri" not in out:
        raise ValueError("main/locks missing")
    return out


def git(repo,*args,allow=(0,),timeout=90):
    r=subprocess.run(["git","-C",str(repo),*args],capture_output=True,timeout=timeout,
                     env={**os.environ,"GIT_NO_REPLACE_OBJECTS":"1","GIT_NO_LAZY_FETCH":"1","GIT_TERMINAL_PROMPT":"0"})
    if r.returncode not in allow:raise ValueError("Git object unavailable: "+args[0])
    return r


def pathset(repo,a,b):
    return set(git(repo,"diff","--name-only","--no-renames","-z",a,b,"--").stdout.decode("utf8","strict").split("\0"))-GENERATED-{""}


def intersects(a,b):
    a,b=(unicodedata.normalize("NFC",q).casefold() for q in (a,b))
    return a==b or a.startswith(b+"/") or b.startswith(a+"/")


def collect(repo,before,after):
    if before.get("refs/heads/main")!=after.get("refs/heads/main") or before.get("refs/heads/ops/ajan-kilitleri")!=after.get("refs/heads/ops/ajan-kilitleri"):
        raise ValueError("main or lock changed; refresh both observed snapshots")
    main,locks=after["refs/heads/main"],after["refs/heads/ops/ajan-kilitleri"]
    shallow=git(repo,"rev-parse","--is-shallow-repository").stdout.decode().strip()=="true"
    if git(repo,"cat-file","-t",main).stdout.strip()!=b"commit":raise ValueError("main not available")
    lockdoc=json.loads(git(repo,"show",locks+":claims.json").stdout)
    if lockdoc.get("version")!=1 or not isinstance(lockdoc.get("claims"),dict):raise ValueError("lock schema")
    claims=lockdoc["claims"]
    if any(not isinstance(c.get("branch"),str) or not isinstance(c.get("paths"),list) or not all(isinstance(p,str) and p for p in c["paths"]) for c in claims.values()):raise ValueError("invalid lock record")
    main_tree=git(repo,"rev-parse",main+"^{tree}").stdout.decode().strip()
    cache={}
    rows=[]
    for ref in sorted(set(before)|set(after)):
        branch=ref.removeprefix("refs/heads/")
        cids=sorted(k for k,v in claims.items() if v["branch"]==branch)
        tip=after.get(ref)
        row={"branch":branch,"tip":tip,"claims":cids,"state":"unknown","ahead":None,"behind":None}
        if before.get(ref)!=tip or tip is None:
            row["state"]="changed_or_missing_ref"
        elif branch=="main":row.update(state="main",ahead=0,behind=0)
        elif branch=="ops/ajan-kilitleri":row["state"]="ops_registry"
        else:
            try:
                actual=git(repo,"rev-parse","--verify","refs/remotes/origin/"+branch,allow=(0,128))
                if actual.returncode or actual.stdout.decode().strip()!=tip or git(repo,"cat-file","-t",tip).stdout.strip()!=b"commit":
                    raise ValueError("local tracking ref differs")
                if tip not in cache:
                    base=git(repo,"merge-base",main,tip,allow=(0,1)).stdout.decode().strip()
                    if not base:
                        cache[tip]={"state":"unknown_shallow" if shallow else "unrelated_history"}
                    elif shallow and base!=tip:
                        cache[tip]={"state":"unknown_shallow"}
                    else:
                        behind,ahead=map(int,git(repo,"rev-list","--left-right","--count",main+"..."+tip).stdout.decode().split())
                        stamp=git(repo,"log","-1","--no-show-signature","--format=%cI",tip).stdout.decode().strip()
                        result={"ahead":ahead,"behind":behind,"tip_time":stamp}
                        if tip==main:result["state"]="exact_main"
                        elif base==tip and ahead==0:result["state"]="ancestor_review_archive"
                        elif git(repo,"rev-parse",tip+"^{tree}").stdout.decode().strip()==main_tree:result["state"]="same_tree_review"
                        else:
                            bc=pathset(repo,base,tip);mc=pathset(repo,base,main);diff=pathset(repo,main,tip)
                            pending=bc&diff
                            result.update(state="diverged_review" if ahead and behind else "ahead_requires_tests",
                                          pending_source_paths=sorted(pending),overlap_paths=sorted(pending&mc),
                                          equivalent_source_count=len(bc-pending))
                            if not pending:result["state"]="no_distinct_source_review"
                        cache[tip]=result
                row.update(cache[tip])
                pending=row.get("pending_source_paths",[])
                row["foreign_claims"]=sorted(k for k,v in claims.items() if k not in cids and any(intersects(p,q) for p in pending for q in v["paths"]))
            except (ValueError,subprocess.TimeoutExpired,UnicodeError):
                row["state"]="unknown_local_objects"
        rows.append(row)
    return {"schema":1,"main":main,"locks":locks,"shallow":shallow,"advertised":len(after),
            "counts":dict(Counter(x["state"] for x in rows)),"claims":len(claims),
            "missing_claim_branches":sorted(k for k,v in claims.items() if ("refs/heads/"+v["branch"]) not in after),
            "rows":rows,"automatic_merge":False,"automatic_delete":False,"automatic_release":False}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--repo",type=Path,required=True);p.add_argument("--before",type=Path,required=True)
    p.add_argument("--after",type=Path,required=True);p.add_argument("--out",type=Path,required=True)
    a=p.parse_args()
    try:
        x=collect(a.repo,read_refs(a.before),read_refs(a.after))
        with a.out.open("x",encoding="utf-8") as f:json.dump(x,f,ensure_ascii=False,indent=2)
        print(json.dumps({k:v for k,v in x.items() if k!="rows"},ensure_ascii=False))
    except (OSError,ValueError,UnicodeError,subprocess.TimeoutExpired) as e:
        print("Inventory stopped:",type(e).__name__,str(e)[:150],file=sys.stderr);return 2
    return 0

if __name__=="__main__":sys.exit(main())
