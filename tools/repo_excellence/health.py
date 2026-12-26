#!/usr/bin/env python3
"""Read-only repo health snapshot. Offline by default; missing evidence stays UNKNOWN.
No source code, env vars, commit messages, usernames, local path names outside repo, or logs are exported.
"""

import argparse
import collections
import datetime as dt
import json
import pathlib
import re
import subprocess
import sys

SCHEMA = 1
SHA = re.compile(r"^[0-9a-f]{40}(?:[0-9a-f]{24})?$")
MAX_JSON = 32 * 1024 * 1024


def git(root, *args, ok=(0,)):
    p = subprocess.run(["git", "-C", str(root), *args], capture_output=True, timeout=45)
    if p.returncode not in ok:
        raise ValueError("git command failed: " + args[0])
    return p.stdout


def json_file(path):
    if not path:
        return None
    p = pathlib.Path(path)
    if p.stat().st_size > MAX_JSON:
        raise ValueError("JSON evidence exceeds size budget")
    value = json.loads(p.read_bytes())
    if not isinstance(value, dict):
        raise ValueError("JSON evidence must be an object")
    return value


def valid_sha(value):
    return isinstance(value, str) and bool(SHA.fullmatch(value))


def take_source(doc):
    if doc is None:
        return {"status": "UNKNOWN"}
    if doc.get("schema") != 1 or doc.get("kind") != "ash-source-audit":
        raise ValueError("unexpected source report schema")
    src = doc.get("summary", {})
    metrics = {
        k: src[k]
        for k in (
            "modules",
            "skipped",
            "global_symbols",
            "events",
            "global_writes",
            "wrappers",
            "replacement_candidates",
            "exact_copy_groups",
            "cycles",
            "high_issues",
            "review_issues",
        )
        if type(src.get(k)) is int and src[k] >= 0
    }
    return {
        "status": "MEASURED",
        "metrics": metrics,
        "scope": "static audit; no runtime proof",
    }


def take_live(doc, main):
    if doc is None:
        return {"status": "UNKNOWN", "reason": "No captured version.json supplied"}
    candidates = [
        doc.get(k) for k in ("sha", "commit", "git_sha", "commit_sha", "version")
    ]
    present = {v for v in candidates if valid_sha(v)}
    if len(present) != 1:
        raise ValueError("live version expected exactly one unambiguous full SHA")
    actual = present.pop()
    return {
        "status": "MATCH" if actual == main else "MISMATCH" if main else "UNKNOWN",
        "sha": actual,
        "scope": "supplied snapshot, freshness not verified",
    }


def take_claims(doc):
    if doc is None:
        return {"status": "UNKNOWN"}
    if doc.get("version") != 1 or not isinstance(doc.get("claims"), dict):
        raise ValueError("unexpected claims schema")
    entries = doc["claims"]
    for v in entries.values():
        if (
            not isinstance(v, dict)
            or not isinstance(v.get("paths"), list)
            or not all(isinstance(path, str) and path for path in v["paths"])
        ):
            raise ValueError("invalid claim paths")
    groups = collections.Counter()
    for v in entries.values():
        for path in v["paths"]:
            groups[path.split("/")[0]] += 1
    return {
        "status": "CAPTURED",
        "claim_count": len(entries),
        "scope_counts": dict(sorted(groups.items())),
        "scope": "snapshot, liveness not verified",
    }


def take_runs(doc):
    if doc is None:
        return {"status": "UNKNOWN"}
    # Accept GitHub workflow_runs collection only; don't copy names, logs or actors.
    rows = doc.get("workflow_runs")
    if not isinstance(rows, list):
        raise ValueError("workflow_runs array required")
    counts = collections.Counter()
    for r in rows:
        if not isinstance(r, dict):
            raise ValueError("invalid workflow row")
        s = r.get("status")
        c = r.get("conclusion")
        key = (
            c
            if s == "completed"
            and c
            in (
                "success",
                "failure",
                "cancelled",
                "skipped",
                "timed_out",
                "action_required",
                "neutral",
                "stale",
                "startup_failure",
            )
            else s
            if s in ("queued", "in_progress", "pending", "waiting", "requested")
            else "unknown"
        )
        counts[key] += 1
    return {
        "status": "CAPTURED",
        "returned_runs": len(rows),
        "outcomes": dict(sorted(counts.items())),
        "scope": "supplied page only; not necessarily current HEAD",
    }


def take_prs(doc):
    if doc is None:
        return {"status": "UNKNOWN"}
    rows = doc.get("pull_requests")
    if not isinstance(rows, list):
        raise ValueError("pull_requests array required")
    if any(
        not isinstance(r, dict) or r.get("state") not in ("open", "closed")
        for r in rows
    ):
        raise ValueError("invalid PR row")
    return {
        "status": "CAPTURED",
        "returned_prs": len(rows),
        "open_count": sum(r["state"] == "open" for r in rows),
        "scope": "supplied page only, freshness not verified",
    }


def snapshot(
    root,
    *,
    source=None,
    live=None,
    claims=None,
    workflows=None,
    prs=None,
    main_ref="refs/remotes/origin/main",
):
    root = pathlib.Path(root).resolve()
    head = git(root, "rev-parse", "HEAD").decode().strip()
    if not valid_sha(head):
        raise ValueError("invalid HEAD SHA")
    main = (
        git(root, "rev-parse", "--verify", "--quiet", main_ref + "^{commit}", ok=(0, 1))
        .decode()
        .strip()
    )
    main = main if valid_sha(main) else None
    # Git tree, not working filesystem: deterministic metrics and no traversal of ignored/local secrets.
    rows = git(root, "ls-tree", "-rlz", head).split(b"\0")
    count = collections.Counter()
    sizes = collections.Counter()
    docs = collections.Counter()
    workflows_count = 0
    for row in rows:
        if not row:
            continue
        meta, raw = row.split(b"\t", 1)
        mode, ty, obj, size = meta.decode().split()
        p = raw.decode("utf-8", "surrogateescape")
        if ty != "blob" or not size.isdigit():
            continue
        bucket = p.split("/")[0] if "/" in p else "(root)"
        count[bucket] += 1
        sizes[bucket] += int(size)
        if p.startswith("docs/"):
            docs[p.split("/")[1] if len(p.split("/")) > 2 else "(root)"] += 1
        if p.startswith(".github/workflows/") and p.endswith((".yml", ".yaml")):
            workflows_count += 1
    worktree = git(
        root, "status", "--porcelain=v1", "-z", "--untracked-files=no"
    ).split(b"\0")
    changed = 0
    i = 0
    while i < len(worktree):
        row = worktree[i]
        i += 1
        if not row:
            continue
        changed += 1
        if b"R" in row[:2] or b"C" in row[:2]:
            i += 1
    # Reference heads are local snapshots: don't conflate with GitHub PR status.
    refs = (
        git(
            root, "for-each-ref", "--format=%(objectname)", "refs/heads", "refs/remotes"
        )
        .decode()
        .splitlines()
    )
    debt = []
    source_ev = take_source(source)
    live_ev = take_live(live, main)
    claims_ev = take_claims(claims)
    run_ev = take_runs(workflows)
    pr_ev = take_prs(prs)
    if source_ev.get("metrics", {}).get("high_issues", 0):
        debt.append(
            {
                "risk": "high",
                "area": "source",
                "evidence": str(source_ev["metrics"]["high_issues"])
                + " high static findings",
                "next": "Review duplicate declarations and parse errors against the game; no automatic removal.",
            }
        )
    if live_ev["status"] == "MISMATCH":
        debt.append(
            {
                "risk": "high",
                "area": "release",
                "evidence": "supplied live SHA differs from locally observed main",
                "next": "Verify timestamp and release pipeline before deployment.",
            }
        )
    if changed:
        debt.append(
            {
                "risk": "review",
                "area": "worktree",
                "evidence": str(changed) + " tracked paths changed",
                "next": "Inspect pending edits before integration.",
            }
        )
    return {
        "schema": SCHEMA,
        "kind": "ash-repo-health",
        "captured_at": dt.datetime.now(dt.timezone.utc).isoformat(),
        "head_sha": head,
        "main_sha_local": main,
        "tree": {
            "file_count": sum(count.values()),
            "tracked_blob_bytes": sum(sizes.values()),
            "groups": {
                k: {"files": count[k], "bytes": sizes[k]} for k in sorted(count)
            },
            "docs_groups": dict(sorted(docs.items())),
            "workflow_files": workflows_count,
        },
        "tracked_changed_paths": changed,
        "local_ref_count": len(refs),
        "source": source_ev,
        "live": live_ev,
        "claims": claims_ev,
        "workflows": run_ev,
        "pull_requests": pr_ev,
        "technical_debt": debt,
        "limitations": [
            "Tracked blob bytes ≠ clone bytes or player download size.",
            "Unknown is not zero. Local refs may be stale.",
            "No external services contacted; supplied snapshots may be stale.",
            "No game files or Git refs changed. No real-device or security claim.",
        ],
    }


def compare(old, new):
    if old.get("schema") != SCHEMA or old.get("kind") != new.get("kind"):
        raise ValueError("health report schema mismatch")

    def change(a, b):
        return {
            k: b[k] - a[k]
            for k in sorted(a.keys() & b.keys())
            if type(a[k]) is int and type(b[k]) is int
        }

    return {
        "prior_head": old.get("head_sha"),
        "tree_delta": change(old.get("tree", {}), new["tree"]),
        "source_delta": change(
            old.get("source", {}).get("metrics", {}), new["source"].get("metrics", {})
        )
        if old.get("source", {}).get("status")
        == new.get("source", {}).get("status")
        == "MEASURED"
        else None,
    }


def markdown(doc):
    rows = [
        "# Ashbelow · Repo health",
        "",
        f"HEAD `{doc['head_sha']}` · local main `{doc['main_sha_local'] or 'UNKNOWN'}`",
        f"Tracked files: {doc['tree']['file_count']:,}; blob bytes: {doc['tree']['tracked_blob_bytes']:,}; workflows: {doc['tree']['workflow_files']}",
        "",
        "| Evidence | State |",
        "|---|---|",
    ]
    for k in ("source", "live", "claims", "workflows", "pull_requests"):
        rows.append(f"| {k} | {doc[k]['status']} |")
    rows += (
        ["", "## Technical debt"]
        + [
            f"- {d['risk']} • {d['area']}: {d['evidence']}. {d['next']}"
            for d in doc["technical_debt"]
        ]
        + ["", "## Limits"]
        + ["- " + x for x in doc["limitations"]]
    )
    if not doc["technical_debt"]:
        rows.append(
            "- No debt observations from supplied evidence; this does not establish correctness."
        )
    return "\n".join(rows) + "\n"


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root", default=pathlib.Path(__file__).resolve().parents[2])
    p.add_argument("--source")
    p.add_argument("--live")
    p.add_argument("--claims")
    p.add_argument("--workflows")
    p.add_argument("--prs")
    p.add_argument("--previous")
    p.add_argument("--markdown", action="store_true")
    p.add_argument("--out")
    a = p.parse_args(argv)
    try:
        r = snapshot(
            a.root,
            source=json_file(a.source),
            live=json_file(a.live),
            claims=json_file(a.claims),
            workflows=json_file(a.workflows),
            prs=json_file(a.prs),
        )
        if a.previous:
            r["comparison"] = compare(json_file(a.previous), r)
        result = (
            markdown(r)
            if a.markdown
            else json.dumps(r, indent=2, ensure_ascii=False) + "\n"
        )
        if a.out:
            with open(a.out, "x", encoding="utf-8") as out:
                out.write(result)
        else:
            print(result, end="")
        return 0
    except (ValueError, OSError, subprocess.SubprocessError) as e:
        print("health snapshot failed: " + str(e), file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
