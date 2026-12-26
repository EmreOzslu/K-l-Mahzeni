#!/usr/bin/env python3
"""Revision-scoped commit hygiene and explicit-revert history audit.

Never changes history. Findings are review candidates, not proof of semantic
reintroduction. Generated output is excluded using the canonical hybrid guard.
"""
from __future__ import annotations
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path
import coordination as c

REVERT = re.compile(r"(?m)^This reverts commit ([0-9a-f]{40})\.$")
BRANCH = re.compile(r"^(?:dot|codex|claude|gemini|feat|fix|ash|ops|release)/[a-zA-Z0-9][a-zA-Z0-9._/-]*$")
WIP = re.compile(r"^(?:fixup!|squash!|amend!|WIP\b|temp\b|tmp\b)", re.I)


def lint_message(subject):
    failures = []
    if not subject.strip():
        failures.append("empty_subject")
    if len(subject) > 100:
        failures.append("subject_over_100")
    if WIP.search(subject):
        failures.append("unfinished_subject")
    if any(ord(x) < 32 or ord(x) == 127 for x in subject):
        failures.append("control_character")
    return failures


def patch_id(repo, commit):
    # A merge has no unique single-parent patch.
    parents = c.git(repo, "show", "-s", "--format=%P", commit).stdout.decode().split()
    if len(parents) > 1:
        return None
    diff = c.git(repo, "show", "--pretty=format:", "--no-ext-diff", "--binary", commit,
                 "--", ".", *[f":(exclude){x}" for x in sorted(c.GENERATED)]).stdout
    if not diff:
        return None
    p = subprocess.run(["git", "patch-id", "--stable"], input=diff, capture_output=True, timeout=20)
    if p.returncode:
        raise RuntimeError("patch-id failed")
    return p.stdout.decode().split()[0] if p.stdout else None


def audit(repo, base_ref, branch_ref, history_limit=100, candidate_limit=100):
    base, tip = c.sha(repo, base_ref), c.sha(repo, branch_ref)
    if c.git(repo, "merge-base", "--is-ancestor", base, tip, allowed=(0, 1)).returncode:
        raise ValueError("base must be candidate ancestor; rebase/merge review first")
    rows = c.git(repo, "rev-list", "--reverse", "--topo-order", f"--max-count={candidate_limit+1}",
                 f"{base}..{tip}").stdout.decode().splitlines()
    hist = c.git(repo, "rev-list", f"--max-count={history_limit+1}", base).stdout.decode().splitlines()
    shallow = c.git(repo, "rev-parse", "--is-shallow-repository").stdout.decode().strip() == "true"
    revert_hits, unresolved = [], []
    reverted = {}
    # Process an explicit "revert of a revert" conservatively; do not mark an
    # original patch benign unless all active explicit reversals are canceled.
    seen_reverts = {}
    negated = set()
    for commit in hist[:history_limit]:
        if commit in negated:
            continue
        body = c.git(repo, "show", "-s", "--format=%B", commit).stdout.decode("utf-8", "replace")
        for original in REVERT.findall(body):
            seen_reverts[commit] = original
            negated.add(original)
            target = c.git(repo, "cat-file", "-e", original+"^{commit}", allowed=(0,128))
            if target.returncode:
                unresolved.append({"revert":commit,"target":original})
                continue
            if c.git(repo,"merge-base","--is-ancestor",original,base,allowed=(0,1)).returncode:
                unresolved.append({"revert":commit,"target":original})
                continue
            pid = patch_id(repo, original)
            if pid:
                reverted.setdefault(pid, []).append({"revert":commit,"target":original})
    inspected=[]
    for commit in rows[:candidate_limit]:
        subject=c.git(repo,"show","-s","--format=%s",commit).stdout.decode("utf-8","replace").rstrip("\n")
        errs=lint_message(subject)
        # Reports deliberately omit raw commit subjects.
        inspected.append({"sha":commit,"subject_length":len(subject),"issues":errs})
        pid=patch_id(repo, commit)
        if pid in reverted:
            revert_hits.append({"candidate":commit,"prior_reverts":reverted[pid]})
    return {"base":base,"candidate":tip,"commits":inspected,
            "branch_format":bool(BRANCH.fullmatch(branch_ref.removeprefix("refs/remotes/origin/").removeprefix("origin/").removeprefix("refs/heads/"))),
            "reintroduction_candidates":revert_hits,"unresolved_revert_targets":unresolved,
            "history_shallow":shallow,"history_truncated":len(hist)>history_limit,
            "candidate_truncated":len(rows)>candidate_limit,
            "lint_pass":not any(row["issues"] for row in inspected) and len(rows)<=candidate_limit}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("branch");p.add_argument("--base",default="origin/main");p.add_argument("--repo",type=Path,default=c.ROOT);p.add_argument("--strict",action="store_true")
    p.add_argument("--history-limit",type=int,default=100)
    a=p.parse_args()
    try:
        if not 1<=a.history_limit<=500: raise ValueError("history-limit 1..500")
        result=audit(a.repo,a.base,a.branch,a.history_limit)
        print(json.dumps(result,ensure_ascii=False,indent=2))
        return 2 if a.strict and (not result["lint_pass"] or result["reintroduction_candidates"] or result["unresolved_revert_targets"] or result["history_truncated"] or result["history_shallow"]) else 0
    except (ValueError,RuntimeError,subprocess.TimeoutExpired) as e:
        print("Dur: "+str(e),file=sys.stderr);return 2
if __name__=="__main__":sys.exit(main())
