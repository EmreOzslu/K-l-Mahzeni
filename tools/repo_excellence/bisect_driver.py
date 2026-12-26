#!/usr/bin/env python3
"""Reproducible, local-only Git bisect over explicit revisions in an isolated worktree."""
from __future__ import annotations
import argparse
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import time
import coordination as c

PROFILES={
    "build":("tools/build.py",["python3","tools/build.py","--verify","--check"]),
    "build-fixtures":("tools/tests/build_verify_test.py",["python3","tools/tests/build_verify_test.py"]),
    "repo-links":("tools/tests/repo_links_test.py",["python3","tools/tests/repo_links_test.py"]),
}


def probe(repo,profile,timeout):
    path,command=PROFILES[profile]
    if not (Path(repo)/path).is_file():return 125
    # Environment allowlist, never pass CI secret/token variables to historical code.
    env={k:v for k,v in os.environ.items() if k in ("PATH","LANG","LC_ALL","TZ","SYSTEMROOT")}
    env.update(PYTHONDONTWRITEBYTECODE="1",GIT_TERMINAL_PROMPT="0")
    try:
        p=subprocess.run(command,cwd=repo,env=env,capture_output=True,timeout=timeout)
        return p.returncode if p.returncode in (0,1) else 125
    except (OSError,subprocess.TimeoutExpired):return 125


def bisect(repo,good_ref,bad_ref,profile,timeout=90,max_commits=300):
    good,bad=c.sha(repo,good_ref),c.sha(repo,bad_ref)
    if good==bad or c.git(repo,"merge-base","--is-ancestor",good,bad,allowed=(0,1)).returncode:
        raise ValueError("good must be strict bad ancestor")
    count=int(c.git(repo,"rev-list","--count",f"{good}..{bad}").stdout)
    if not 1<=count<=max_commits:raise ValueError("candidate range too large")
    result={"good":good,"bad":bad,"profile":profile,"range_commits":count,"good_rc":None,"bad_rc":None,
            "first_bad":None,"status":"unresolved","seconds":0}
    t=time.monotonic()
    with tempfile.TemporaryDirectory(prefix="km-bisect-") as tmp:
        wd=Path(tmp)/"probe"
        c.git(repo,"worktree","add","--detach",str(wd),good,timeout=180)
        try:
            result["good_rc"]=probe(wd,profile,timeout)
            c.git(wd,"checkout","--detach",bad,timeout=120)
            result["bad_rc"]=probe(wd,profile,timeout)
            if result["good_rc"]!=0 or result["bad_rc"]!=1:
                result["status"]="endpoints_not_qualified";return result
            c.git(wd,"bisect","start",bad,good)
            # Git only receives our fixed, fully specified local test driver.
            p=c.git(wd,"bisect","run",sys.executable,str(Path(__file__).resolve()),"_probe",profile,str(timeout),
                    allowed=(0,1,2,3,4,5,125,128),timeout=min(1800,(count+3)*timeout+60))
            # Do not parse arbitrary output as a found commit. Git's bisect
            # bad ref plus explicit completion status must agree.
            raw=p.stdout.decode("utf-8","replace")
            if p.returncode==0 and ("is the first bad commit" in raw or "is the first 'bad' commit" in raw):
                found=c.sha(wd,"refs/bisect/bad")
                if c.git(repo,"merge-base","--is-ancestor",good,found,allowed=(0,1)).returncode==0 and c.git(repo,"merge-base","--is-ancestor",found,bad,allowed=(0,1)).returncode==0:
                    result.update(first_bad=found,status="found")
                else:result["status"]="invalid_result"
            elif "only 'skip'ped commits left to test" in raw or "could be any of" in raw:
                result["status"]="ambiguous_skipped"
            else:result["status"]="inconclusive"
            return result
        finally:
            c.git(wd,"bisect","reset",allowed=(0,1,128))
            c.git(repo,"worktree","remove","--force",str(wd),timeout=180)
            result["seconds"]=round(time.monotonic()-t,3)


def main():
    if len(sys.argv)==4 and sys.argv[1]=="_probe":
        return probe(Path.cwd(),sys.argv[2],int(sys.argv[3]))
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--repo",type=Path,default=c.ROOT);p.add_argument("--good",required=True);p.add_argument("--bad",required=True)
    p.add_argument("--profile",choices=sorted(PROFILES),required=True);p.add_argument("--timeout",type=int,default=90)
    a=p.parse_args()
    try:
        if not 1<=a.timeout<=300:raise ValueError("timeout 1..300")
        r=bisect(a.repo,a.good,a.bad,a.profile,a.timeout)
        print(json.dumps(r,indent=2))
        return 0 if r["status"]=="found" else 2
    except (ValueError,RuntimeError,subprocess.TimeoutExpired) as e:
        print("Dur: "+str(e),file=sys.stderr);return 2
if __name__=="__main__":sys.exit(main())
