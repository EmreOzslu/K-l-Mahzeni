#!/usr/bin/env python3
"""Redacted Gitleaks history audit: bounded scope, explicit commit coverage, no raw secret report."""
from __future__ import annotations

import argparse
from collections import Counter
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time

ROOT=Path(__file__).resolve().parents[2]
SHA=re.compile(r"[a-f0-9]{40}")
SAFE_RULE=re.compile(r"[A-Za-z0-9_-]{1,100}")
HIGH_RISK=(".github","ops/cloudflare","android","firestore.rules","editor/referans.js","src/js/ag",
           "docs/arsiv/HANDOFF.md","AGENTS.md","CLAUDE.md","GEMINI.md","README.md","README.tr.md",
           ".claude",".gitignore")
BROAD_TEXT=("src","tools","docs","editor","vendor",".github","android","ops","README.md","README.tr.md",
            "AGENTS.md","CLAUDE.md","GEMINI.md","firestore.rules","sw.js","manifest.webmanifest",".claude",
            ":(glob)**/.env*"," :(glob)assets/**/*.json".strip(),":(glob)assets/**/*.js",":(glob)assets/**/*.mjs",
            ":(glob)assets/**/*.txt",":(glob)assets/**/*.md",
            ":!src/js/veri",":!docs/oto",":!editor/index.html",
            *(":(exclude,glob)**/*."+ext for ext in ("png","webp","jpg","jpeg","gif","mp3","wav","ogg","mp4","webm",
                                                    "glb","gltf","fbx","blend","bin","pdf","zip","apk","woff","woff2","wasm")))
SCOPES={"high_risk":HIGH_RISK,"broad_text":BROAD_TEXT}


def git(root,*args,timeout=90):
    return subprocess.run(["git","-C",str(root),*args],capture_output=True,text=True,check=True,timeout=timeout).stdout.strip()


def safe_location(name):
    if not isinstance(name,str) or not name or name.startswith(("/","\\")) or len(name)>360:
        return "unreported_path"
    if any(ord(c)<32 for c in name) or ".." in Path(name).parts:
        return "unreported_path"
    return name


def summarize(raw):
    """Never return Secret, Match, Message, Description, Author, Email, raw fingerprint or raw lines."""
    if not isinstance(raw,list):
        raise ValueError("invalid_gitleaks_report")
    rules=Counter();files=Counter();commits=set();groups=Counter();examples={}
    for row in raw:
        if not isinstance(row,dict):continue
        rule=row.get("RuleID")
        rule=rule if isinstance(rule,str) and SAFE_RULE.fullmatch(rule) else "unknown_rule"
        file=safe_location(row.get("File"))
        revision=row.get("Commit")
        revision=revision[:12] if isinstance(revision,str) and SHA.fullmatch(revision) else None
        if revision:commits.add(revision)
        line=row.get("StartLine")
        line=line if isinstance(line,int) and not isinstance(line,bool) and 0<line<10**8 else None
        rules[rule]+=1;files[file]+=1;groups[(rule,file)]+=1
        examples.setdefault((rule,file),{"rule":rule,"path":file,"line":line,"commit":revision})
    return {"finding_occurrences":sum(rules.values()),"unique_rule_path_groups":len(groups),
            "distinct_reported_commits":len(commits),
            "rules":dict(sorted(rules.items())),
            "paths":dict(files.most_common(40)),
            "candidate_groups":[{**examples[key],"occurrences":count} for key,count in groups.most_common(40)],
            "candidate_group_limit":40,"raw_secret_fields_retained":False}


def coverage(root,sha,scope,max_commits=None):
    if not SHA.fullmatch(sha) or git(root,"rev-parse","--verify",sha+"^{commit}")!=sha:
        raise ValueError("full_commit_required")
    shallow=git(root,"rev-parse","--is-shallow-repository")=="true"
    reachable=int(git(root,"rev-list","--count",sha))
    args=["--full-history",sha]
    if max_commits is not None:
        args.insert(0,"--max-count="+str(max_commits))
    selected=int(git(root,"rev-list","--count",*args,"--",*SCOPES[scope]))
    return {"source_sha":sha,"reachable_main_commits":reachable,"shallow_repository":shallow,
            "selected_path_history_commits":selected,"scope":scope,"pathspec":list(SCOPES[scope]),
            "max_commits":max_commits,"full_reachable_path_history":not shallow and max_commits is None,
            "all_repository_paths_covered":False,"all_remote_branches_covered":False}


def audit(root,exe,sha,scope,timeout,max_commits=None):
    evidence=coverage(root,sha,scope,max_commits)
    args=[sha,"--full-history","--diff-merges=first-parent"]
    if max_commits is not None:args.insert(0,"--max-count="+str(max_commits))
    opts=" ".join([*args,"--",*SCOPES[scope]])
    start=time.monotonic()
    with tempfile.TemporaryDirectory(prefix="ash-redacted-history-") as t:
        report=Path(t)/"gitleaks.json"
        cmd=[str(exe),"git",str(root),"--redact=100","--no-banner","--no-color","--max-target-megabytes=4",
             "--report-format=json","--report-path="+str(report),"--log-opts="+opts]
        try:
            p=subprocess.run(cmd,cwd=root,capture_output=True,text=True,timeout=timeout)
            evidence["exit"]=p.returncode
            # Logs are intentionally not included. Never display stderr content.
            evidence["scanner_reported_commits"]=None
            m=re.search(r"(\d+) commits scanned",p.stdout+p.stderr)
            if m:evidence["scanner_reported_commits"]=int(m.group(1))
            if report.is_file():
                evidence.update(summarize(json.loads(report.read_text(encoding="utf-8"))))
            else:
                evidence["finding_occurrences"]=None
            evidence["scan_complete"]=p.returncode in (0,1) and report.is_file() and evidence["scanner_reported_commits"] is not None
            evidence["outcome"]="review_findings" if evidence["scan_complete"] and evidence.get("finding_occurrences") else "pass_scope_only" if evidence["scan_complete"] and p.returncode==0 else "incomplete"
        except (OSError,ValueError,subprocess.TimeoutExpired) as exc:
            evidence.update(scan_complete=False,outcome="incomplete",reason=type(exc).__name__)
    evidence["seconds"]=round(time.monotonic()-start,3)
    evidence["no_secret_values_in_evidence"]=True
    return evidence


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root",type=Path,default=ROOT)
    p.add_argument("--gitleaks",type=Path,required=True)
    p.add_argument("--sha",required=True)
    p.add_argument("--scope",required=True,choices=tuple(SCOPES))
    p.add_argument("--timeout",type=int,default=240)
    p.add_argument("--max-commits",type=int)
    p.add_argument("--out",type=Path,required=True)
    a=p.parse_args()
    if a.max_commits is not None and a.max_commits<1:
        p.error("--max-commits must be positive")
    result=audit(a.root.resolve(),a.gitleaks.resolve(),a.sha,a.scope,a.timeout,a.max_commits)
    with a.out.open("x",encoding="utf-8") as f:
        json.dump(result,f,indent=2);f.write("\n")
    print(json.dumps({k:result.get(k) for k in ("outcome","scope","reachable_main_commits","selected_path_history_commits","scanner_reported_commits","finding_occurrences","unique_rule_path_groups","seconds")}))
    return 0 if result["outcome"]=="pass_scope_only" else 2 if result["outcome"]=="review_findings" else 1


if __name__=="__main__":sys.exit(main())
