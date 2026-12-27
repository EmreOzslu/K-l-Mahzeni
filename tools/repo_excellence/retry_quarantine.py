#!/usr/bin/env python3
"""Strict offline retry/quarantine review receipts. Never executes or suppresses tests."""
from __future__ import annotations

import argparse
from collections import defaultdict
from datetime import datetime, timedelta, timezone
import hashlib
import json
from pathlib import Path
import re
import sys

SHA = re.compile(r"^[a-f0-9]{40}$")
DIGEST = re.compile(r"^[a-f0-9]{64}$")
ID = re.compile(r"^[A-Za-z0-9_.-]{1,100}$")
MODES = {"host", "browser", "synthetic-game"}
SCOPE = "local synthetic; browser != physical device"
MAX_FILE = 8 * 1024 * 1024
MAX_REPORTS = 128
MAX_TOTAL = 64 * 1024 * 1024
MAX_ROWS = 10000
MAX_ENTRIES = 10000
KIND = "ashbelow-quarantine-review-v1"
ENTRY_KEYS = {"commit", "seed", "suite", "mode", "opened_at", "expires_at", "reason", "evidence"}


def require(ok, label):
    if not ok:
        raise ValueError(label)


def bounded_json(path, max_bytes=MAX_FILE):
    with Path(path).open("rb") as f:
        raw = f.read(max_bytes + 1)
    require(len(raw) <= max_bytes, "oversized evidence")
    def unique(pairs):
        d = {}
        for k, v in pairs:
            require(k not in d, "duplicate JSON key")
            d[k] = v
        return d
    def constant(_):
        raise ValueError("non-finite JSON value")
    return json.loads(raw, object_pairs_hook=unique, parse_constant=constant), len(raw)


def stamped(text):
    require(isinstance(text, str) and len(text) in range(20, 41), "invalid time")
    require("T" in text, "timestamp must include time")
    try:
        t = datetime.fromisoformat(text.replace("Z", "+00:00"))
        require(t.tzinfo is not None, "timestamp requires timezone")
        return t.astimezone(timezone.utc)
    except (ValueError, OverflowError) as exc:
        raise ValueError("invalid timezone timestamp") from exc


def stamp(t):
    return t.isoformat(timespec="microseconds").replace("+00:00", "Z")


def valid_id(value, regexp):
    return isinstance(value, str) and regexp.fullmatch(value) is not None


def uint32(value):
    return type(value) is int and 0 <= value <= 0xffffffff


def replay_command(suite, seed, mode):
    return (f"node tools/repo_excellence/test_runner.cjs --suite {suite} --seed {seed}"
            + (" --include-browser" if mode == "browser" else ""))


def canonical_digest(metadata):
    # Only bounded metadata. No stdout, diagnostics, personal data or raw secrets.
    raw = json.dumps(metadata, sort_keys=True, separators=(",", ":"), ensure_ascii=True).encode()
    return hashlib.sha256(raw).hexdigest()


def normalized(report):
    require(isinstance(report, dict), "report object required")
    require(type(report.get("schema")) is int and report["schema"] == 1, "unknown runner schema")
    commit = report.get("commit")
    seed = report.get("seed")
    require(valid_id(commit, SHA) and uint32(seed), "full revision and uint32 seed required")
    require(report.get("worktree_clean") is True and report.get("commit_after") == commit,
            "unchanged clean checkout provenance required; legacy/dirty reports not qualified")
    require(report.get("scope") == SCOPE, "unexpected test scope")
    started = stamp(stamped(report.get("started")))
    rows = report.get("results")
    require(isinstance(rows, list) and 0 < len(rows) <= MAX_ROWS, "empty or oversized suite rows")
    out = {}
    for row in rows:
        require(isinstance(row, dict), "suite object required")
        ident, mode, status = row.get("id"), row.get("mode"), row.get("status")
        require(valid_id(ident, ID) and ident not in out, "invalid or duplicate suite")
        require(isinstance(mode, str) and mode in MODES, "invalid suite mode")
        require(status in ("passed", "failed"), "unknown result status")
        require(row.get("replay") == replay_command(ident, seed, mode), "replay identity differs")
        result_exit = row.get("exit")
        if status == "passed":
            require(type(result_exit) is int and result_exit == 0, "passing suite must have exit 0")
        elif result_exit is not None:
            require(type(result_exit) is int, "invalid failed exit")
        out[ident] = {"mode": mode, "status": status}
    passed = sum(r["status"] == "passed" for r in out.values())
    failed = len(out) - passed
    require(type(report.get("passed")) is int and report["passed"] == passed and
            type(report.get("failed")) is int and report["failed"] == failed, "status totals differ")
    metadata = {"commit": commit, "seed": seed, "started": started, "rows": out}
    return metadata, canonical_digest(metadata)


def observe(reports):
    require(isinstance(reports, list) and 0 < len(reports) <= MAX_REPORTS, "report count")
    unique = {}
    observations = defaultdict(list)
    modes = {}
    for report in reports:
        meta, digest = normalized(report)
        ident = (meta["commit"], meta["seed"], meta["started"])
        if ident in unique:
            require(unique[ident] == digest, "contradictory duplicate timestamp receipt")
            continue
        unique[ident] = digest
        for suite, row in meta["rows"].items():
            key = (meta["commit"], meta["seed"], suite)
            previous = modes.setdefault(key, row["mode"])
            require(previous == row["mode"], "same revision/seed/suite has contradictory mode")
            observations[(*key, row["mode"])].append({"started": meta["started"], "digest": digest, "status": row["status"]})
    return observations, len(unique)


def manifest_entries(manifest, observations, now):
    require(isinstance(manifest, dict) and set(manifest) == {"schema", "kind", "review_only", "entries"},
            "unexpected manifest fields")
    require(type(manifest["schema"]) is int and manifest["schema"] == 1 and manifest["kind"] == KIND
            and manifest["review_only"] is True, "manifest must be review-only")
    rows = manifest["entries"]
    require(isinstance(rows, list) and len(rows) <= MAX_ENTRIES, "invalid manifest entries")
    out = {}
    for row in rows:
        require(isinstance(row, dict) and set(row) == ENTRY_KEYS, "unknown manifest entry fields")
        commit, seed, suite, mode = (row[k] for k in ("commit", "seed", "suite", "mode"))
        require(valid_id(commit, SHA) and uint32(seed) and valid_id(suite, ID)
                and isinstance(mode, str) and mode in MODES, "invalid manifest identity")
        key = (commit, seed, suite, mode)
        require(key not in out and key in observations, "duplicate or unknown manifest identity")
        require(row["reason"] == "mixed_same_revision_seed_review", "manifest reason must be review-only")
        opened, expires = stamped(row["opened_at"]), stamped(row["expires_at"])
        require(opened <= now and opened < expires <= opened + timedelta(days=30), "invalid review expiry")
        proof = row["evidence"]
        require(isinstance(proof, list) and len(proof) == 2
                and all(valid_id(x, DIGEST) for x in proof) and len(set(proof)) == 2, "two distinct evidence receipts required")
        receipts = {v["digest"]: v for v in observations[key]}
        require(all(d in receipts for d in proof), "review evidence does not belong to exact identity")
        require({receipts[d]["status"] for d in proof} == {"passed", "failed"}, "review needs mixed evidence")
        require(all(stamped(receipts[d]["started"]) <= opened for d in proof), "review proof after opening")
        out[key] = "expired_review" if expires <= now else "active_review"
    return out


def empty_manifest():
    return {"schema": 1, "kind": KIND, "review_only": True, "entries": []}


def classify(reports, manifest, now):
    obs, unique = observe(reports)
    reviewed = manifest_entries(manifest, obs, now)
    rows = []
    proposals = []
    for (commit, seed, suite, mode), receipts in sorted(obs.items()):
        receipts.sort(key=lambda r: r["started"])
        statuses = {r["status"] for r in receipts}
        red = "failed" in statuses
        mixed = len(statuses) > 1
        status = "mixed_requires_investigation" if mixed else "consistent_failure" if red and len(receipts)>1 else "failure" if red else "passed"
        key = (commit, seed, suite, mode)
        entry = {"commit": commit, "seed": seed, "suite": suite, "mode": mode,
                 "status": status, "observations": len(receipts), "failed_observations": sum(r["status"] == "failed" for r in receipts),
                 "review": reviewed.get(key, "not_reviewed"), "suppressed": False}
        if red:
            entry["explicit_retry_command"] = replay_command(suite, seed, mode)
        if mixed and key not in reviewed and all(stamped(r["started"]) <= now for r in receipts):
            proof = [next(r["digest"] for r in receipts if r["status"] == s) for s in ("passed", "failed")]
            proposals.append({"commit": commit, "seed": seed, "suite": suite, "mode": mode,
                              "opened_at": stamp(now), "expires_at": stamp(now + timedelta(days=7)),
                              "reason": "mixed_same_revision_seed_review", "evidence": proof})
        rows.append(entry)
    return {"schema": 1, "kind": "ashbelow-retry-quarantine-review-v1", "unique_runs": unique,
            "suite_observations": sum(r["observations"] for r in rows), "tests": rows,
            "mixed_count": sum(r["status"] == "mixed_requires_investigation" for r in rows),
            "has_failure": any(r["failed_observations"] for r in rows),
            "automatic_retry": False, "automatic_quarantine": False, "suppressed_failures": 0,
            "review_manifest_proposals": proposals,
            "limits": "clean revision/seed/mode/replay identity, not proof of identical browser/host environment"}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("reports", nargs="+", type=Path)
    parser.add_argument("--manifest", type=Path, default=Path(__file__).with_name("quarantine_review.json"))
    parser.add_argument("--as-of", required=True, help="Explicit ISO timezone timestamp, no implicit expiry clock.")
    a = parser.parse_args(argv)
    try:
        require(len(a.reports) <= MAX_REPORTS, "too many reports")
        total = 0
        reports = []
        for path in a.reports:
            report, n = bounded_json(path, min(MAX_FILE, MAX_TOTAL-total))
            total += n
            reports.append(report)
        manifest, _ = bounded_json(a.manifest)
        result = classify(reports, manifest, stamped(a.as_of))
        print(json.dumps(result, indent=2))
        return 2 if result["has_failure"] else 0
    except (OSError, ValueError, TypeError, KeyError, OverflowError) as exc:
        # Only fixed validator messages are logged; malformed raw JSON may contain
        # sensitive fields. Do not echo source paths or offending values.
        print("Quarantine review blocked: invalid evidence/provenance/manifest.", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
