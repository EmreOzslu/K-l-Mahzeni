#!/usr/bin/env python3
"""Compact, revision-bound dashboard and local trend snapshots of Repo Excellence 200."""
from __future__ import annotations
import argparse
from collections import Counter
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import sys
import tempfile
from datetime import datetime,timezone
import coordination as c

ROW=re.compile(r"^\|\s*(\d+)\s*\|\s*([VEPB])\s*\|",re.M)
COUNTS=("V","E","P","B")
LIMIT=256
SHA=re.compile(r"^[0-9a-f]{40}$")


def ledger_counts(content):
    rows=[(int(n),s) for n,s in ROW.findall(content)]
    if len(rows)!=200 or sorted(n for n,_ in rows)!=list(range(1,201)):
        raise ValueError("ledger must contain exactly 200 unique numbered rows")
    cts=Counter(v for _,v in rows)
    headline=re.search(r"(\d+) doğrulanmış yeni uygulama/denetim; (\d+) mevcut; (\d+) kısmi; (\d+) bekliyor\.",content)
    if not headline or any(int(v)!=cts[k] for v,k in zip(headline.groups(),COUNTS)):
        raise ValueError("ledger headline count differs from row evidence")
    return {k:cts[k] for k in COUNTS}


def snapshot(repo,ref,security=None,test=None):
    sha=c.sha(repo,ref)
    body=c.git(repo,"show",sha+":docs/qa/REPO-EXCELLENCE-200.md").stdout
    cts=ledger_counts(body.decode())
    row={"schema":1,"commit":sha,"captured_at":datetime.now(timezone.utc).isoformat(),
         "ledger_sha256":hashlib.sha256(body).hexdigest(),"counts":cts,
         "verified":cts["V"]+cts["E"],"remaining":cts["P"]+cts["B"],"workflow_security":"UNKNOWN","tests":"UNKNOWN"}
    if security:
        # Attach only explicit commit-matched evidence.
        if security.get("source_commit")!=sha or security.get("kind")!="workflow-security-audit":
            raise ValueError("workflow evidence requires same source_commit")
        counts=security.get("issue_count",{})
        if any(type(counts.get(k,0)) is not int or counts.get(k,0)<0 for k in ("block","review")):raise ValueError("invalid workflow counts")
        row["workflow_security"]={k:counts.get(k,0) for k in ("block","review")}
    if test:
        from test_history import normalized
        if normalized(test)[0]!=sha:raise ValueError("test evidence not same commit")
        row["tests"]={"passed":test["passed"],"failed":test["failed"]}
    return row


def append(path,row):
    path=Path(path).resolve();path.parent.mkdir(parents=True,exist_ok=True)
    with open(str(path)+".lock","a+",encoding="utf-8") as file:
        fcntl.flock(file,fcntl.LOCK_EX)
        records=json.loads(path.read_text()) if path.exists() else []
        if not isinstance(records,list) or len(records)>LIMIT:raise ValueError("invalid history")
        previous=records[-1] if records else None
        if previous and previous["commit"]==row["commit"] and previous["ledger_sha256"]==row["ledger_sha256"] and previous["tests"]==row["tests"] and previous["workflow_security"]==row["workflow_security"]:
            return {"appended":False,"records":len(records),"delta":{k:0 for k in COUNTS}}
        if len(records)>=LIMIT:raise ValueError("history full; archive deliberately")
        records.append(row)
        fd,tmp=tempfile.mkstemp(prefix=path.name+".",dir=path.parent)
        try:
            with os.fdopen(fd,"w",encoding="utf-8") as f:
                json.dump(records,f,ensure_ascii=False,indent=2);f.write("\n");f.flush();os.fsync(f.fileno())
            os.replace(tmp,path)
        finally:
            if os.path.exists(tmp):os.unlink(tmp)
        return {"appended":True,"records":len(records),"delta":{k:row["counts"][k]-previous["counts"][k] for k in COUNTS} if previous else None}


def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--repo",type=Path,default=c.ROOT);p.add_argument("--ref",default="HEAD");p.add_argument("--history",type=Path)
    p.add_argument("--security",type=Path);p.add_argument("--test-report",type=Path)
    a=p.parse_args()
    try:
        row=snapshot(a.repo,a.ref,json.loads(a.security.read_text()) if a.security else None,json.loads(a.test_report.read_text()) if a.test_report else None)
        if a.history:row["trend"]=append(a.history,row)
        print(json.dumps(row,ensure_ascii=False,indent=2));return 0
    except (ValueError,RuntimeError,KeyError,TypeError) as e:print("Dur: "+str(e),file=sys.stderr);return 2
if __name__=="__main__":sys.exit(main())
