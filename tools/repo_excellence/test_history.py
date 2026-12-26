#!/usr/bin/env python3
"""Classify repeatable test evidence and selected/full coverage gaps. Never hides failures."""
from __future__ import annotations
import argparse
from datetime import datetime
from collections import defaultdict
import json
from pathlib import Path
import re
import sys

SHA=re.compile(r"^[a-f0-9]{40}$")
ID=re.compile(r"^[A-Za-z0-9_.-]{1,100}$")


def normalized(report):
    if report.get("schema")!=1 or not SHA.fullmatch(report.get("commit","")) or type(report.get("seed")) is not int:
        raise ValueError("unknown test report schema")
    if "worktree_clean" in report and (report["worktree_clean"] is not True or report.get("commit_after")!=report["commit"]):
        raise ValueError("report is not from an unchanged clean checkout")
    rows=report.get("results")
    if not isinstance(rows,list) or not rows or len(rows)>10000:raise ValueError("empty or oversized test results")
    out={}
    for r in rows:
        ident=r.get("id","");status=r.get("status")
        if not ID.fullmatch(ident) or ident in out or status not in ("passed","failed"):
            raise ValueError("invalid or duplicate test result")
        out[ident]=status
    if report.get("passed")!=sum(x=="passed" for x in out.values()) or report.get("failed")!=sum(x=="failed" for x in out.values()):
        raise ValueError("test status totals do not match")
    return report["commit"],report["seed"],out


def classify(reports):
    groups=defaultdict(lambda:defaultdict(set))
    observed=defaultdict(int)
    seen_runs={}
    for r in reports:
        commit,seed,rows=normalized(r)
        started=r.get("started")
        try:
            stamp=datetime.fromisoformat(started.replace("Z","+00:00"))
            if stamp.tzinfo is None:raise ValueError
        except (ValueError,AttributeError,TypeError):raise ValueError("classify requires ISO timestamp with timezone")
        run_key=(commit,seed,stamp.isoformat())
        if run_key in seen_runs:
            if seen_runs[run_key]!=rows:raise ValueError("contradictory duplicate run ID")
            continue
        seen_runs[run_key]=rows
        for ident,status in rows.items():
            key=(commit,seed)
            groups[key][ident].add(status)
            observed[(commit,seed,ident)]+=1
    out=[]
    for (commit,seed),tests in sorted(groups.items()):
        for ident,seen in sorted(tests.items()):
            n=observed[(commit,seed,ident)]
            label="mixed_same_sha_seed" if len(seen)>1 else ("consistent_failure" if "failed" in seen and n>1 else "failure" if "failed" in seen else "passed")
            out.append({"commit":commit,"seed":seed,"suite":ident,"observations":n,"status":label,
                        "quarantine_candidate":label=="mixed_same_sha_seed","suppressed":False})
    return {"schema":1,"tests":out,"mixed_count":sum(x["quarantine_candidate"] for x in out),
            "has_failure":any(x["status"]!="passed" for x in out),"unique_runs":len(seen_runs),"automatic_quarantine":False}


def compare(selected,full):
    a,seed_a,rows_a=normalized(selected);b,seed_b,rows_b=normalized(full)
    if (a,seed_a)!=(b,seed_b):raise ValueError("commit/seed mismatch")
    missed=sorted(set(rows_b)-set(rows_a));extra=sorted(set(rows_a)-set(rows_b))
    discrepant=sorted(i for i in set(rows_a)&set(rows_b) if rows_a[i]!=rows_b[i])
    missed_fail=sorted(i for i in missed if rows_b[i]=="failed")
    return {"commit":a,"seed":seed_a,"selected_count":len(rows_a),"reference_count":len(rows_b),
            "omitted_reference":missed,"selected_not_in_reference":extra,"missed_reference_failures":missed_fail,
            "same_scope_disagreements":discrepant,"selection_evidence_complete":not(extra or missed_fail or discrepant),
            "reference_is_supplied_report_only":True}


def main():
    p=argparse.ArgumentParser(description=__doc__);s=p.add_subparsers(dest="command",required=True)
    c=s.add_parser("classify");c.add_argument("reports",nargs="+",type=Path)
    x=s.add_parser("compare");x.add_argument("selected",type=Path);x.add_argument("full",type=Path)
    a=p.parse_args()
    try:
        if a.command=="classify":
            result=classify([json.loads(x.read_text()) for x in a.reports])
            exitcode=2 if result["has_failure"] else 0
        else:
            result=compare(json.loads(a.selected.read_text()),json.loads(a.full.read_text()))
            exitcode=2 if not result["selection_evidence_complete"] else 0
        print(json.dumps(result,indent=2));return exitcode
    except (TypeError,KeyError,ValueError) as e:print("Dur: "+str(e),file=sys.stderr);return 2

if __name__=="__main__":sys.exit(main())
