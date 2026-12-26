#!/usr/bin/env python3
"""Durable local serial candidate queue. No push/merge/deletion or lock release.

The queue stores only refs, SHA-bound evidence and state. A verified candidate
does not advance until actual main ref/tree is independently observed.
"""
from __future__ import annotations
import argparse
import contextlib
import fcntl
import json
import os
from pathlib import Path
import sys
import tempfile
import time
import coordination as c
import merge_candidate as mc

SCHEMA=1


@contextlib.contextmanager
def transaction(path):
    path=Path(path).resolve()
    path.parent.mkdir(parents=True,exist_ok=True)
    with open(str(path)+".lock","a+",encoding="utf-8") as lock:
        fcntl.flock(lock,fcntl.LOCK_EX)
        state=json.loads(path.read_text()) if path.exists() else {"version":SCHEMA,"entries":[]}
        if state.get("version")!=SCHEMA or not isinstance(state.get("entries"),list):
            raise ValueError("unknown queue schema")
        yield state
        fd,tmp=tempfile.mkstemp(prefix=path.name+".",dir=path.parent)
        try:
            with os.fdopen(fd,"w",encoding="utf-8") as f:
                json.dump(state,f,ensure_ascii=False,indent=2);f.write("\n");f.flush();os.fsync(f.fileno())
            os.replace(tmp,path)
        finally:
            if os.path.exists(tmp):os.unlink(tmp)


def find(state, ref):
    return next((x for x in state["entries"] if x["ref"]==ref),None)


def add(state,repo,ref):
    head=c.sha(repo,ref)
    current=find(state,ref)
    if current and current["state"]!="merged":
        if current["head"]!=head:raise ValueError("head moved; use refresh to invalidate prior evidence")
        return current
    if current:
        if current["head"]==head:raise ValueError("already merged")
        raise ValueError("merged ref was reused; enqueue a new ref")
    row={"ref":ref,"head":head,"state":"queued","added":int(time.time()),"evidence":None}
    state["entries"].append(row)
    return row


def refresh(state,repo,ref):
    row=find(state,ref)
    if not row or row["state"]=="merged":raise ValueError("candidate not active")
    row.update(head=c.sha(repo,ref),state="queued",evidence=None)
    return row


def withdraw(state,ref):
    row=find(state,ref)
    if not row or row["state"] in ("merged","withdrawn"):raise ValueError("candidate not active")
    row.update(state="withdrawn",evidence=None)
    return row


def first(state):
    return next((row for row in state["entries"] if row["state"] not in ("merged","withdrawn")),None)


def verify(state,repo,main_ref,locks_ref,remote=False,prepare=mc.prepare):
    row=first(state)
    if not row:raise ValueError("queue empty")
    if row["head"]!=c.sha(repo,row["ref"]):
        row.update(state="stale",evidence=None)
        return row
    result=prepare(repo,main_ref,row["ref"],locks_ref,True,remote)
    plan=result["plan"]
    # A local pass without remote verification cannot become merger-ready.
    verified=bool(result.get("passed") and result.get("candidate_tree") and result.get("candidate_sha"))
    row["state"]="verified" if verified else "blocked"
    row["evidence"]={"main":plan["main"],"branch":plan["branch"],"locks_sha":plan["locks_sha"],
                     "candidate_tree":result.get("candidate_tree"),"candidate_sha":result.get("candidate_sha"),
                     "remote_verified":bool(result.get("remote_verified")),"release_ready":bool(result.get("release_ready")),
                     "claim_preserved_ready":bool(result.get("claim_preserved_ready")),
                     "blockers":result.get("blockers",[]),"checks":result.get("checks",[])}
    return row


def readiness(state,repo,main_ref,locks_ref,remote=False):
    row=first(state)
    if not row:return {"ready":False,"reason":"queue_empty"}
    e=row["evidence"]
    if row["state"]!="verified" or not e:return {"ready":False,"reason":row["state"]}
    if not c.lease(repo,e,main_ref,row["ref"],locks_ref):
        row.update(state="stale",evidence=None)
        return {"ready":False,"reason":"lease_changed"}
    if not remote or not e["remote_verified"] or not (e["release_ready"] or e.get("claim_preserved_ready",False)):
        return {"ready":False,"reason":"remote_or_claim_unverified"}
    rb=row["ref"].removeprefix("refs/remotes/origin/").removeprefix("origin/").removeprefix("refs/heads/")
    for remote_ref,expected in (("refs/heads/main",e["main"]),("refs/heads/"+rb,e["branch"]),("refs/heads/ops/ajan-kilitleri",e["locks_sha"])):
        if mc.remote_ref(repo,remote_ref)!=expected:
            row.update(state="stale",evidence=None)
            return {"ready":False,"reason":"remote_lease_changed"}
    return {"ready":True,"ref":row["ref"],"head":e["branch"],"main":e["main"],"candidate_tree":e["candidate_tree"],"claim_preserved":bool(e.get("claim_preserved_ready",False))}


def record_merged(state,repo,main_ref,ref,remote=False):
    row=first(state)
    if not row or row["ref"]!=ref or row["state"]!="verified" or not row["evidence"]:
        raise ValueError("only the verified queue head may be recorded")
    e=row["evidence"];main=c.sha(repo,main_ref)
    if not remote or mc.remote_ref(repo,"refs/heads/main")!=main:
        raise ValueError("remote main not independently verified")
    tree=c.git(repo,"rev-parse",main+"^{tree}").stdout.decode().strip()
    if tree!=e["candidate_tree"]:raise ValueError("actual main tree differs from verified candidate")
    if any(c.git(repo,"merge-base","--is-ancestor",old,main,allowed=(0,1)).returncode for old in (e["main"],e["branch"])):
        raise ValueError("actual main does not preserve both ancestries")
    row.update(state="merged",merged_main=main)
    return row


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--queue",type=Path,required=True);p.add_argument("--repo",type=Path,default=c.ROOT)
    p.add_argument("--main",default="origin/main");p.add_argument("--locks",default="origin/ops/ajan-kilitleri")
    p.add_argument("--check-remote",action="store_true")
    s=p.add_subparsers(dest="cmd",required=True)
    for name in ("add","refresh","withdraw","record-merged"):s.add_parser(name).add_argument("ref")
    for name in ("list","verify-next","ready"):s.add_parser(name)
    a=p.parse_args()
    try:
        with transaction(a.queue) as state:
            if a.cmd=="list":result=state
            elif a.cmd=="add":result=add(state,a.repo,a.ref)
            elif a.cmd=="refresh":result=refresh(state,a.repo,a.ref)
            elif a.cmd=="withdraw":result=withdraw(state,a.ref)
            elif a.cmd=="verify-next":result=verify(state,a.repo,a.main,a.locks,a.check_remote)
            elif a.cmd=="ready":result=readiness(state,a.repo,a.main,a.locks,a.check_remote)
            else:result=record_merged(state,a.repo,a.main,a.ref,a.check_remote)
        print(json.dumps(result,ensure_ascii=False,indent=2))
        return 2 if (a.cmd=="ready" and not result["ready"]) or (a.cmd=="verify-next" and result["state"]!="verified") else 0
    except (ValueError,RuntimeError,c.hybrid.GuardError) as e:
        print("Dur: "+str(e),file=sys.stderr);return 2
if __name__=="__main__":sys.exit(main())
