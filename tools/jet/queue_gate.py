#!/usr/bin/env python3
"""Single-publisher admission and strict agent-scope checks; never pushes."""
import argparse
import json
from pathlib import Path
import subprocess
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "repo_excellence"))
import coordination as c
import merge_candidate as mc
import serial_queue as sq


def reject(reason):
    return {"ready": False, "reason": reason}


def changed(repo, *args):
    return {p.decode("utf-8", "surrogateescape") for p in
            c.git(repo, "diff", "--name-only", "--no-renames", "-z", *args).stdout.split(b"\0") if p}


def covers(path, scope):
    p, s = c.hybrid.key(path), c.hybrid.key(scope)
    return p == s or p.startswith(s + "/")


def ownership(repo, main, branch, locks, agent, include_worktree=False):
    plan = c.analyze(repo, main, branch, locks)
    _, claims = c.hybrid.read_claims(plan["locks_sha"], repo)
    own = [claims[x] for x in plan["branch_claims"] if claims[x]["agent"] == agent]
    scopes = sorted({s for claim in own for s in claim["paths"]})
    # Only the named agent's claims count, not all claims on a branch.
    outside = sorted(p for p in plan["pending_paths"] if not any(covers(p, s) for s in scopes))
    blockers = [f for f in plan["flags"] if f != "active_branch_claim"]
    if include_worktree:
        actual = c.git(repo, "symbolic-ref", "-q", "HEAD", allowed=(0, 1)).stdout.decode().strip()
        expected = branch.removeprefix("refs/remotes/origin/").removeprefix("origin/").removeprefix("refs/heads/")
        if actual != "refs/heads/" + expected or c.sha(repo, "HEAD") != plan["branch"]:
            blockers += ["wrong_worktree_branch"]
        dirty = changed(repo, "HEAD")
        dirty |= {p.decode("utf-8", "surrogateescape") for p in c.git(
            repo, "ls-files", "--others", "--exclude-standard", "-z").stdout.split(b"\0") if p}
        outside = sorted(set(outside) | {p for p in dirty if not any(covers(p, q) for q in scopes)})
    if not scopes:
        blockers += ["agent_has_no_branch_claim"]
    if outside:
        blockers += ["scope_violation"]
    return {"ready": not blockers, "agent": agent, "scopes": scopes, "outside": outside,
            "blockers": sorted(set(blockers)), "main": plan["main"],
            "branch": plan["branch"], "locks_sha": plan["locks_sha"]}


def admission(state, repo, main, locks):
    # The transaction in the CLI serializes readers and invalidates stale leases.
    result = sq.readiness(state, repo, main, locks, remote=True)
    if not result["ready"]:
        return result
    row = sq.first(state)
    e = row["evidence"]
    if e.get("blockers") or not e.get("candidate_sha"):
        return reject("missing_candidate_or_blocked")
    required = {tuple(cmd) for cmd in mc.TESTS}
    checks = e.get("checks", [])
    if not checks or any(x.get("rc") != 0 for x in checks) or not required <= {tuple(x.get("command", [])) for x in checks}:
        return reject("missing_or_failed_checks")
    candidate = c.sha(repo, e["candidate_sha"])
    if candidate != e["candidate_sha"]:
        return reject("candidate_not_exact_sha")
    tree = c.git(repo, "rev-parse", candidate + "^{tree}").stdout.decode().strip()
    parents = c.git(repo, "show", "-s", "--format=%P", candidate).stdout.decode().split()
    if tree != e["candidate_tree"] or parents != [e["main"], e["branch"]]:
        return reject("candidate_tree_or_parents_mismatch")
    plan = c.analyze(repo, main, row["ref"], locks)
    if any(f != "active_branch_claim" for f in plan["flags"]):
        return reject("current_scope_or_conflict")
    if set(plan["pending_paths"]) != changed(repo, e["main"], candidate) - c.GENERATED:
        return reject("candidate_source_scope_mismatch")
    if bool(plan["branch_claims"]) != bool(e.get("claim_preserved_ready")):
        return reject("claim_preservation_mismatch")
    if not c.lease(repo, e, main, row["ref"], locks):
        return reject("lease_changed_during_admission")
    # The exact SHA is the only eligible object; still recheck remote before push.
    return {**result, "candidate_sha": candidate, "locks_sha": e["locks_sha"],
            "ready": True, "publish_authorized": False}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--repo", type=Path, default=c.ROOT)
    p.add_argument("--main", default="origin/main")
    p.add_argument("--locks", default="origin/ops/ajan-kilitleri")
    subs = p.add_subparsers(dest="cmd", required=True)
    own = subs.add_parser("ownership")
    own.add_argument("branch")
    own.add_argument("--agent", required=True)
    own.add_argument("--worktree", action="store_true")
    gate = subs.add_parser("admission")
    gate.add_argument("--queue", type=Path, required=True)
    a = p.parse_args()
    try:
        if a.cmd == "ownership":
            result = ownership(a.repo, a.main, a.branch, a.locks, a.agent, a.worktree)
        else:
            with sq.transaction(a.queue) as state:
                result = admission(state, a.repo, a.main, a.locks)
    except (OSError, ValueError, RuntimeError, KeyError, TypeError, c.hybrid.GuardError, subprocess.TimeoutExpired) as exc:
        result = reject(str(exc))
    print(json.dumps(result, ensure_ascii=True, indent=2))
    return 0 if result["ready"] else 2


if __name__ == "__main__":
    sys.exit(main())
