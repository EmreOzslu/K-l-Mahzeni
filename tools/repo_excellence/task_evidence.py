#!/usr/bin/env python3
"""Immutable read snapshots and SHA-bound work cards, independent of write claims.

A read snapshot never writes a remote lock or exposes file contents. Readers
consume pinned Git blobs, not a mutable checkout. Existing Git-CAS claims still
govern every write. A task card is not an approval, merge or deploy command.
"""
from __future__ import annotations
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata
import coordination as c

ID=re.compile(r"^[A-Z0-9][A-Z0-9_.-]{0,31}$")
SAFE_SHA=re.compile(r"^[0-9a-f]{40}$")
TEST_ID=re.compile(r"^[A-Za-z0-9_.-]{1,100}$")
MAX_SCOPE=16
MAX_PATHS=20_000


def normalized(p):
    if not isinstance(p,str):raise ValueError("path must be string")
    p=unicodedata.normalize("NFC",p)
    if len(p)>180 or not p or p.startswith("/") or any(x in p for x in "\\*?[]:") or any(ord(x)<32 for x in p):
        raise ValueError("unsafe path")
    if any(x in ("",".","..") or x.casefold()==".git" for x in p.split("/")):
        raise ValueError("unsafe path")
    return p


def scopes(paths):
    if not 1<=len(paths)<=MAX_SCOPE:raise ValueError("scope count out of range")
    out=sorted(set(normalized(x) for x in paths))
    if len({p.casefold() for p in out})!=len(out):raise ValueError("case collision")
    return out


def inside(path,scope):
    x,y=path.casefold(),scope.casefold()
    return x==y or x.startswith(y+"/")


def read_snapshot(repo,ref,paths):
    ref_sha=c.sha(repo,ref)
    requested=scopes(paths)
    rows=c.git(repo,"ls-tree","-rz",ref_sha,"--",*[":(literal)"+p for p in requested]).stdout.split(b"\0")
    if len(rows)>MAX_PATHS+1:raise ValueError("snapshot path budget exceeded")
    entries=[]
    for item in rows:
        if not item:continue
        meta,path=item.split(b"\t",1);mode,kind,oid=meta.decode().split(" ")
        path=path.decode("utf-8","strict")
        if kind!="blob" or mode not in ("100644","100755"): raise ValueError("non-regular tracked path")
        entries.append({"path":path,"mode":mode,"blob":oid})
    if not entries or any(not any(inside(x["path"],p) for x in entries) for p in requested):
        raise ValueError("scope missing in pinned tree")
    entries.sort(key=lambda x:x["path"])
    digest=hashlib.sha256(json.dumps(entries,ensure_ascii=False,sort_keys=True,separators=(",",":")).encode()).hexdigest()
    return {"schema":1,"mode":"immutable_read","commit":ref_sha,"scopes":requested,
            "entries":entries,"manifest_sha256":digest,"writes":0}


def validate_snapshot(repo,report):
    if report.get("schema")!=1 or report.get("mode")!="immutable_read":raise ValueError("snapshot schema")
    expected=read_snapshot(repo,report["commit"],report["scopes"])
    return report==expected


def make_card(repo,base,task,write_paths,criteria,required):
    if not ID.fullmatch(task):raise ValueError("invalid task ID")
    if not criteria or len(criteria)>20 or any(not isinstance(x,str) or not x.strip() or len(x)>250 or any(ord(c)<32 for c in x) for x in criteria):
        raise ValueError("invalid acceptance criteria")
    if not required or len(required)>50 or any(not TEST_ID.fullmatch(x) for x in required):
        raise ValueError("invalid test IDs")
    return {"schema":1,"task":task,"base":c.sha(repo,base),"write_paths":scopes(write_paths),
            "acceptance":criteria,"required_suites":sorted(set(required)),"approval":"not_granted"}


def inspect_card(repo,card,tip,test_report,registry):
    if card.get("schema")!=1 or card.get("approval")!="not_granted":raise ValueError("invalid card")
    if not SAFE_SHA.fullmatch(card.get("base","")):raise ValueError("base must be full SHA")
    canonical=make_card(repo,card["base"],card["task"],card["write_paths"],card["acceptance"],card["required_suites"])
    if canonical!=card:raise ValueError("noncanonical card")
    base,head=card["base"],c.sha(repo,tip)
    if c.git(repo,"merge-base","--is-ancestor",base,head,allowed=(0,1)).returncode:raise ValueError("base not ancestor")
    diff=c.git(repo,"diff","--name-only","--no-renames","-z",base,head).stdout.decode().split("\0")
    changed=sorted(set(x for x in diff if x))
    bad=[x for x in changed if x not in c.GENERATED and not any(inside(x,p) for p in card["write_paths"])]
    # Legacy claim entries without a mode are always write claims.
    claim=registry.get("claims",{}).get(card["task"]) if registry.get("version")==1 else None
    branch=tip.removeprefix("refs/remotes/origin/").removeprefix("origin/").removeprefix("refs/heads/")
    claim_ok=bool(claim and claim.get("base")==base and claim.get("branch")==branch and
                  all(any(inside(p,q) for q in claim.get("paths",[])) for p in card["write_paths"]))
    evidence_ok=isinstance(test_report,dict) and test_report.get("schema")==1 and test_report.get("commit")==head
    if evidence_ok and "worktree_clean" in test_report:
        evidence_ok=test_report["worktree_clean"] is True and test_report.get("commit_after")==head
    results=test_report.get("results",[]) if evidence_ok else []
    passed=set()
    failed=set()
    if isinstance(results,list):
        for r in results:
            if not isinstance(r,dict) or not isinstance(r.get("id"),str):continue
            (passed if r.get("status")=="passed" else failed).add(r["id"])
    missing=sorted(set(card["required_suites"])-(passed-failed))
    return {"task":card["task"],"base":base,"head":head,"changed_count":len(changed),
            "outside_scope":bad,"claim_snapshot_matches":claim_ok,"test_report_sha_matches":evidence_ok,
            "missing_or_failed_suites":missing,"other_failed_suites":sorted(failed-set(card["required_suites"])),
            "evidence_complete":bool(changed and not bad and claim_ok and evidence_ok and not missing and not failed),
            "acceptance_requires_review":True,"approval":"not_granted","writes":0}


def load(path):
    return json.loads(Path(path).read_text())


def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--repo",type=Path,default=c.ROOT)
    sub=p.add_subparsers(dest="cmd",required=True)
    s=sub.add_parser("read");s.add_argument("ref");s.add_argument("--path",action="append",required=True)
    v=sub.add_parser("verify-read");v.add_argument("manifest",type=Path)
    a=sub.add_parser("card");a.add_argument("--task",required=True);a.add_argument("--base",required=True);a.add_argument("--scope",action="append",required=True);a.add_argument("--accept",action="append",required=True);a.add_argument("--suite",action="append",required=True)
    i=sub.add_parser("inspect-card");i.add_argument("card",type=Path);i.add_argument("--tip",required=True);i.add_argument("--test-report",type=Path,required=True);i.add_argument("--locks",type=Path,required=True)
    x=p.parse_args()
    try:
        if x.cmd=="read":r=read_snapshot(x.repo,x.ref,x.path)
        elif x.cmd=="verify-read":r={"valid":validate_snapshot(x.repo,load(x.manifest))}
        elif x.cmd=="card":r=make_card(x.repo,x.base,x.task,x.scope,x.accept,x.suite)
        else:r=inspect_card(x.repo,load(x.card),x.tip,load(x.test_report),load(x.locks))
        print(json.dumps(r,ensure_ascii=False,indent=2))
        return 2 if x.cmd=="verify-read" and not r["valid"] or x.cmd=="inspect-card" and not r["evidence_complete"] else 0
    except (ValueError,RuntimeError,KeyError,TypeError) as e:
        print("Dur: "+str(e),file=sys.stderr);return 2
if __name__=="__main__":sys.exit(main())
