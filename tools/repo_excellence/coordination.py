#!/usr/bin/env python3
"""Fail-closed, local-only preflight for Kül Mahzeni parallel integrations.

Never pushes, deletes branches, releases claims, runs unreviewed code, or changes
the current checkout. Existing hybrid_guard.py remains authoritative for locks.
"""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))
import hybrid_guard as hybrid

GENERATED = hybrid.GENERATED
HUNK = re.compile(r"^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@", re.M)
# Heuristic declaration recognition, intentionally not an AST proof.
DECL = re.compile(r"^\s*(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(|^\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?(?:function\b|\([^;]*\)\s*=>|[A-Za-z_$][\w$]*\s*=>)|^\s*([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?function\b", re.M)


def git(repo, *args, allowed=(0,), timeout=90):
    p = subprocess.run(["git", "-C", str(repo), *args], capture_output=True, timeout=timeout)
    if p.returncode not in allowed:
        raise RuntimeError(f"git {args[0]} failed ({p.returncode})")
    return p


def sha(repo, ref):
    return git(repo, "rev-parse", "--verify", "--end-of-options", ref + "^{commit}").stdout.decode().strip()


def tree_digest(repo, ref):
    return hashlib.sha256(git(repo, "ls-tree", "-rz", ref).stdout).hexdigest()


def lines(repo, ref, path):
    p = git(repo, "show", f"{ref}:{path}", allowed=(0, 128))
    if p.returncode or b"\x00" in p.stdout:
        return []
    return p.stdout.decode("utf-8", "replace").splitlines()


def hunks(repo, base, tip, path):
    text = git(repo, "diff", "--no-ext-diff", "--no-renames", "--unified=0", base, tip, "--", path).stdout.decode("utf-8", "replace")
    return [(int(x), int(n) if n else 1) for x, n, _, _ in HUNK.findall(text)]


def overlap(a, b):
    x, n = a
    y, m = b
    # Insertions at equal or adjacent changed boundaries deserve review.
    return x <= y + max(1, m) and y <= x + max(1, n)


def changed_symbols(source, ranges):
    declarations = []
    for i, line in enumerate(source, 1):
        m = DECL.match(line)
        if m:
            declarations.append((i, next(g for g in m.groups() if g is not None)))
    found = set()
    for i, (start, symbol) in enumerate(declarations):
        end = declarations[i+1][0] if i+1 < len(declarations) else len(source)+1
        if any(overlap((start, end-start), h) for h in ranges):
            found.add(symbol)
    return sorted(found)


def patch_ids(repo, base, tip, limit=200):
    commits = git(repo, "rev-list", "--no-merges", f"{base}..{tip}", f"--max-count={limit+1}").stdout.decode().splitlines()
    result = {}
    for commit in commits[:limit]:
        # Generated output must never hide equal source patches.
        diff = git(repo, "show", "--pretty=format:", "--no-ext-diff", "--binary", commit, "--", ".", *[f":(exclude){x}" for x in sorted(GENERATED)]).stdout
        if not diff:
            continue
        p = subprocess.run(["git", "patch-id", "--stable"], input=diff, capture_output=True, timeout=20)
        if p.returncode == 0 and p.stdout:
            result[p.stdout.decode().split()[0]] = commit
    return result, len(commits)>limit


def analyze(repo, main_ref, branch_ref, locks_ref, compare_patches=False):
    out = hybrid.inspect(main_ref, branch_ref, locks_ref, cwd=repo)
    base, main, branch = (out[k] for k in ("base", "main", "branch"))
    # Compare only changes that would actually land on main. A branch may
    # have merged concurrent main changes; those equal paths are not part
    # of its write scope. Read the same immutable lock snapshot, never a
    # moving ref, and treat an ancestor path as outside a nested claim.
    _, claims = hybrid.read_claims(out["locks_sha"], repo)
    own_scopes = [p for code in out["branch_claims"] for p in claims[code]["paths"]]
    def scope_covers(path, scope):
        p, q = hybrid.key(path), hybrid.key(scope)
        return p == q or p.startswith(q + "/")
    outside = sorted(p for p in out["pending_paths"]
                     if own_scopes and not any(scope_covers(p, q) for q in own_scopes))
    out["own_scope"] = {"claims": out["branch_claims"], "paths": sorted(set(own_scopes)),
                        "outside": outside, "status": "outside" if outside else
                        "covered" if own_scopes else "unclaimed"}
    if outside:
        out["flags"].append("own_claim_scope_violation")
        out["status"] = "review_required"
    detailed = []
    for path in out["overlap_paths"]:
        if path in GENERATED or not path.endswith((".js",".mjs",".cjs",".py",".css",".html",".json")):
            detailed.append({"path":path,"review":"binary_or_non_text"})
            continue
        mh, bh = hunks(repo,base,main,path), hunks(repo,base,branch,path)
        old = lines(repo,base,path)
        same_symbols = sorted(set(changed_symbols(old,mh)) & set(changed_symbols(old,bh))) if path.endswith((".js",".mjs",".cjs")) else []
        detailed.append({"path":path,"main_hunks":mh,"branch_hunks":bh,
                         "line_overlap":any(overlap(a,b) for a in mh for b in bh),
                         "possible_symbol_overlap":same_symbols})
    out["overlap_detail"] = detailed
    out["main_tree_sha256"] = tree_digest(repo,main)
    out["branch_tree_sha256"] = tree_digest(repo,branch)
    out["branch_age"] = git(repo,"show","-s","--format=%cI",branch).stdout.decode().strip()
    counts = git(repo,"rev-list","--left-right","--count",f"{main}...{branch}").stdout.decode().split()
    out["behind"],out["ahead"] = map(int,counts)
    # A clean merge tree is only syntactic proof. A conflict is actionable; never choose ours/theirs here.
    if out["pending_paths"]:
        p = git(repo,"merge-tree","--write-tree",main,branch,allowed=(0,1),timeout=120)
        first = p.stdout.decode("utf-8","replace").splitlines()
        out["merge_tree"] = {"clean":p.returncode==0,"tree":first[0] if first else None}
    if compare_patches:
        ma,mt=patch_ids(repo,base,main)
        br,bt=patch_ids(repo,base,branch)
        out["equivalent_source_patches"]=[{"main":ma[h],"branch":br[h]} for h in sorted(ma.keys()&br.keys())]
        out["patch_scan_truncated"]=mt or bt
    out["needs_tests"] = bool(out["pending_paths"])
    return out


def lease(repo, plan, main_ref, branch_ref, locks_ref):
    """A changed main, branch or lock snapshot invalidates earlier candidates."""
    return all(sha(repo,ref)==plan[field] for field,ref in (("main",main_ref),("branch",branch_ref),("locks_sha",locks_ref)))


def lock_inventory(repo, locks_ref, main_ref, refs_prefix="refs/remotes/origin/"):
    lock_sha, claims=hybrid.read_claims(locks_ref,repo)
    main=sha(repo,main_ref)
    out=[]
    for code,c in sorted(claims.items()):
        ref=refs_prefix+c["branch"]
        p=git(repo,"rev-parse","--verify","--end-of-options",ref+"^{commit}",allowed=(0,128))
        state="branch_not_fetched"
        tip=None
        if p.returncode==0:
            tip=p.stdout.decode().strip()
            if git(repo,"merge-base","--is-ancestor",tip,main,allowed=(0,1)).returncode==0:
                state="merged_review_release"
            else:
                state="unmerged_or_shallow_keep"
        # Metadata is advisory: old claims do not expire automatically.
        out.append({"code":code,"branch":c["branch"],"agent":c["agent"],
                    "paths":c["paths"],"tip":tip,"state":state,
                    "heartbeat":c.get("heartbeat"),"expires_at":c.get("expires_at")})
    return {"main":main,"locks_sha":lock_sha,"claims":out,"automatic_release":False}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--repo",type=Path,default=ROOT)
    p.add_argument("--main",default="origin/main")
    p.add_argument("--locks",default="origin/ops/ajan-kilitleri")
    sub=p.add_subparsers(dest="command",required=True)
    a=sub.add_parser("inspect");a.add_argument("branch",nargs="+");a.add_argument("--patch-ids",action="store_true")
    l=sub.add_parser("lease");l.add_argument("branch");l.add_argument("report",type=Path)
    sub.add_parser("locks")
    args=p.parse_args()
    try:
        if args.command=="locks":
            result=lock_inventory(args.repo,args.locks,args.main)
        elif args.command=="lease":
            report=json.loads(args.report.read_text())
            valid=lease(args.repo,report,args.main,args.branch,args.locks)
            print(json.dumps({"valid":valid},ensure_ascii=False))
            return 0 if valid else 2
        else:
            result=[analyze(args.repo,args.main,b,args.locks,args.patch_ids) for b in args.branch]
            if len(result)==1: result=result[0]
        print(json.dumps(result,ensure_ascii=False,indent=2))
        return 0
    except (RuntimeError,hybrid.GuardError,ValueError,KeyError,subprocess.TimeoutExpired) as exc:
        print("Dur: "+str(exc),file=sys.stderr);return 2

if __name__=="__main__":
    sys.exit(main())
