#!/usr/bin/env python3
"""Build and test the exact proposed merge in an isolated worktree; never deploy.
Default plan mode only reports. No branch/lock cleanup or network writes.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import time

import coordination as c

ROOT=c.ROOT

# Deliberately fixed commands; PR titles, paths and other data never enter a shell.
TESTS=[
    ["python3","tools/build.py","--verify","--check"],
    ["python3","tools/tests/build_verify_test.py"],
    ["python3","tools/tests/repo_links_test.py"],
    ["python3","tools/repo_links.py"],
]
GENERATE=["python3","tools/build.py","--check"]


def run(repo,command,seconds=300):
    started=time.monotonic()
    try:
        # Execute only the fixed local checks under a fresh HOME and an
        # allowlisted environment. Do not pass repository/Cloudflare/API
        # credentials or caller Python/Git hooks to candidate test code.
        # This is environment isolation, not a filesystem/network sandbox.
        with tempfile.TemporaryDirectory(prefix="km-r200-check-home-") as home:
            env={k:os.environ[k] for k in ("PATH","LANG","LC_ALL","LC_CTYPE","TZ","SYSTEMROOT") if k in os.environ}
            env.update(HOME=home,XDG_CONFIG_HOME=home,GIT_CONFIG_NOSYSTEM="1",
                       GIT_CONFIG_GLOBAL=os.devnull,GIT_TERMINAL_PROMPT="0",
                       PYTHONDONTWRITEBYTECODE="1",PYTHONNOUSERSITE="1")
            r=subprocess.run(command,cwd=repo,capture_output=True,text=True,timeout=seconds,env=env)
        return {"command":command,"rc":r.returncode,"seconds":round(time.monotonic()-started,3),
                "output_sha256":hashlib.sha256((r.stdout+"\n"+r.stderr).encode()).hexdigest()}
    except subprocess.TimeoutExpired:
        return {"command":command,"rc":124,"seconds":round(time.monotonic()-started,3),"timeout":True}


def remote_ref(repo,ref):
    p=c.git(repo,"ls-remote","--exit-code","--refs","origin",ref,timeout=45)
    rows=p.stdout.decode().splitlines()
    if len(rows)!=1 or rows[0].split("\t")[1]!=ref:
        raise RuntimeError("remote ref ambiguous")
    return rows[0].split("\t")[0]


def prepare(repo,main_ref,branch_ref,locks_ref,verify=False,remote=False):
    plan=c.analyze(repo,main_ref,branch_ref,locks_ref)
    # All other claims, path collisions and suffix ambiguities require review.
    # A submitting branch's valid own claim is preserved through exact merge.
    # The legacy unclaimed release_ready flag stays distinct from the safe
    # claim_preserved_ready path; neither authorizes publication.
    blockers=[x for x in plan["flags"] if x!="active_branch_claim"]
    out={"plan":plan,"blockers":blockers,"checks":[],"candidate_sha":None,"passed":False,
         "release_ready":False,"claim_preserved_ready":False,"remote_verified":False,"mode":"verify" if verify else "plan"}
    if not verify or blockers or not plan["needs_tests"]:
        return out
    main,branch=plan["main"],plan["branch"]
    with tempfile.TemporaryDirectory(prefix="km-r200-") as td:
        wd=Path(td)/"candidate"
        c.git(repo,"worktree","add","--detach",str(wd),main,timeout=180)
        try:
            p=c.git(wd,"-c","user.name=Ashbelow verification","-c","user.email=verification@example.invalid","merge","--no-commit","--no-ff",branch,allowed=(0,1),timeout=120)
            if p.returncode:
                conflicts=c.git(wd,"diff","--name-only","--diff-filter=U","-z").stdout.decode().split("\0")
                conflicts={x for x in conflicts if x}
                if not conflicts or not conflicts <= c.GENERATED:
                    out["blockers"].append("source_merge_conflict")
                    return out
                # Generated outputs are rebuilt from already merged sources.
                for path in sorted(conflicts):
                    c.git(wd,"checkout","--ours","--",path)
                    c.git(wd,"add","--",path)
                result=run(wd,GENERATE)
                out["checks"].append(result)
                if result["rc"]:
                    return out
            for command in TESTS:
                result=run(wd,command)
                out["checks"].append(result)
                if result["rc"]:
                    return out
            c.git(wd,"add","-u")
            out["candidate_tree"]=c.git(wd,"write-tree").stdout.decode().strip()
            out["candidate_sha"]=c.git(wd,"-c","user.name=Ashbelow verification","-c","user.email=verification@example.invalid",
                "commit-tree",out["candidate_tree"],"-p",main,"-p",branch,"-m","Repo Excellence verified candidate").stdout.decode().strip()
            out["passed"]=c.lease(repo,plan,main_ref,branch_ref,locks_ref)
            if remote:
                rb=branch_ref.removeprefix("refs/remotes/origin/").removeprefix("origin/").removeprefix("refs/heads/")
                out["remote_verified"]=all(remote_ref(repo,ref)==expected for ref,expected in [
                    ("refs/heads/main",main),("refs/heads/"+rb,branch),
                    ("refs/heads/ops/ajan-kilitleri",plan["locks_sha"])])
                out["passed"]=out["passed"] and out["remote_verified"]
            out["release_ready"]=out["passed"] and out["remote_verified"] and not plan["branch_claims"]
            out["claim_preserved_ready"]=out["passed"] and out["remote_verified"] and bool(plan["branch_claims"]) and plan["own_scope"]["status"]=="covered"
            return out
        finally:
            c.git(repo,"worktree","remove","--force",str(wd),timeout=180)


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("branch")
    p.add_argument("--repo",type=Path,default=ROOT)
    p.add_argument("--main",default="origin/main")
    p.add_argument("--locks",default="origin/ops/ajan-kilitleri")
    p.add_argument("--verify",action="store_true")
    p.add_argument("--check-remote",action="store_true")
    a=p.parse_args()
    try:
        result=prepare(a.repo,a.main,a.branch,a.locks,a.verify,a.check_remote)
        print(json.dumps(result,ensure_ascii=False,indent=2))
        return 0 if not a.verify or result["passed"] else 2
    except (RuntimeError,ValueError,c.hybrid.GuardError,subprocess.TimeoutExpired) as exc:
        print("Dur: "+str(exc),file=sys.stderr)
        return 2

if __name__=="__main__":
    sys.exit(main())
