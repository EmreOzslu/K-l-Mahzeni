#!/usr/bin/env python3
"""Read-only deployment transition audit and temporary-package rollback rehearsal."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile

import artifact_integrity as ai

ROOT = Path(__file__).resolve().parents[2]
SHA = re.compile(r"[a-f0-9]{40}")
CONFIGS = {kind: f"ops/cloudflare/{kind}.wrangler.jsonc" for kind in ("demo", "beta")}
ALLOWLISTS = {kind: f"ops/cloudflare/{kind}.assets" for kind in ("demo", "beta")}
STATE_KEYS = {"d1_databases", "durable_objects", "migrations", "kv_namespaces", "r2_buckets",
              "queues", "services", "pipelines", "workflows", "hyperdrive", "vectorize", "analytics_engine_datasets"}
SERVER_PREFIX = "ops/cloudflare/"


def sha_ref(root, sha):
    if not isinstance(sha, str) or not SHA.fullmatch(sha):
        raise ValueError("full_commit_sha_required")
    resolved = subprocess.run(["git", "-C", str(root), "rev-parse", "--verify", sha + "^{commit}"],
                              capture_output=True, text=True, check=True).stdout.strip()
    if resolved != sha:
        raise ValueError("commit_identity_mismatch")
    return sha


def git_read(root, sha, path):
    p = subprocess.run(["git", "-C", str(root), "show", f"{sha}:{path}"], capture_output=True, check=True)
    return p.stdout


def strip_jsonc_comments(text):
    # Preserve strings (URLs, e.g. https://) and reject malformed unterminated comments.
    out, i, quoted, escaped = [], 0, False, False
    while i < len(text):
        ch = text[i]
        if quoted:
            out.append(ch)
            if escaped:
                escaped = False
            elif ch == "\\":
                escaped = True
            elif ch == '"':
                quoted = False
            i += 1
            continue
        if ch == '"':
            quoted = True
            out.append(ch)
            i += 1
        elif text.startswith("//", i):
            j = text.find("\n", i + 2)
            if j < 0:
                break
            out.append("\n")
            i = j + 1
        elif text.startswith("/*", i):
            j = text.find("*/", i + 2)
            if j < 0:
                raise ValueError("unterminated_jsonc_comment")
            out.append(" ")
            i = j + 2
        else:
            out.append(ch)
            i += 1
    return "".join(out)


def parse_config(data):
    obj = json.loads(strip_jsonc_comments(data.decode("utf-8")), object_pairs_hook=unique_keys)
    if not isinstance(obj, dict) or not isinstance(obj.get("name"), str) or not isinstance(obj.get("assets"), dict):
        raise ValueError("invalid_worker_config")
    return obj


def unique_keys(pairs):
    obj = {}
    for k, v in pairs:
        if k in obj:
            raise ValueError("duplicate_config_key")
        obj[k] = v
    return obj


def parse_allowlist(data):
    lines = [line for line in data.decode().splitlines() if line.strip()]
    if len(set(lines)) != len(lines):
        raise ValueError("duplicate_allowlist_path")
    for name in lines:
        ai.valid_rel(name)
    if not lines:
        raise ValueError("empty_allowlist")
    return set(lines)


def config_delta(old, new):
    keys = set(old) | set(new)
    changed = sorted(k for k in keys if old.get(k) != new.get(k))
    stateful = sorted(k for k in changed if k in STATE_KEYS)
    route = sorted(k for k in changed if k in {
        "name", "assets", "main", "routes", "workers_dev", "preview_urls", "compatibility_flags",
        "compatibility_date", "triggers", "keep_vars", "vars"})
    return {"changed_config_keys": changed, "stateful_changed_keys": stateful,
            "route_or_runtime_changed_keys": route, "state_compatibility_proven": False,
            "worker_identity_changed": old["name"] != new["name"]}


def d1_bindings(conf):
    values = conf.get("d1_databases", [])
    if not isinstance(values, list):
        raise ValueError("invalid_d1_bindings")
    out = {}
    for row in values:
        if not isinstance(row, dict) or not isinstance(row.get("binding"), str) or not isinstance(row.get("database_id"), str):
            raise ValueError("invalid_d1_binding")
        if row["binding"] in out:
            raise ValueError("duplicate_d1_binding")
        out[row["binding"]] = row["database_id"]
    return out


def boundary_check(demo, beta):
    # Compare IDs in memory, never emit IDs or variable values.
    d, b = d1_bindings(demo), d1_bindings(beta)
    return {"different_workers": demo["name"] != beta["name"],
            "demo_has_no_saves": "SAVES" not in d,
            "beta_saves_binding": "SAVES" in b,
            "asks_shared": "ASKS" in d and "ASKS" in b and d["ASKS"] == b["ASKS"],
            "beta_saves_not_shared_with_demo": bool(b.get("SAVES")) and b["SAVES"] not in d.values(),
            "beta_worker_first": beta.get("assets", {}).get("run_worker_first") is True,
            "preview_urls_disabled": demo.get("preview_urls") is False and beta.get("preview_urls") is False}


def classify(changed, configs, allowlists):
    deltas = {kind: config_delta(configs[kind][0], configs[kind][1]) for kind in CONFIGS}
    bounds = [boundary_check({k: configs[k][i] for k in CONFIGS}["demo"],
                             {k: configs[k][i] for k in CONFIGS}["beta"]) for i in (0, 1)]
    reviewed = {k: {"added_allowlist_entries": len(allowlists[k][1]-allowlists[k][0]),
                    "removed_allowlist_entries": len(allowlists[k][0]-allowlists[k][1]),
                    "changed_allowlisted_files": len(changed & (allowlists[k][0] | allowlists[k][1]))}
                for k in ALLOWLISTS}
    server_changes = sorted(p for p in changed if p.startswith(SERVER_PREFIX) and
                            p not in set(CONFIGS.values()) | set(ALLOWLISTS.values()))
    sql_changes = [p for p in server_changes if p.lower().endswith((".sql", ".sqlite", ".db")) or "/migration" in p.lower()]
    stateful_risk = bool(sql_changes) or any(d["stateful_changed_keys"] for d in deltas.values())
    boundary_ok = all(all(x.values()) for x in bounds)
    release_workflow_change = ".github/workflows/km-beta-stage.yml" in changed
    route_risk = bool(server_changes) or release_workflow_change or any(d["changed_config_keys"] for d in deltas.values())
    package_changed = any(any(row.values()) for row in reviewed.values()) or bool(server_changes)
    if not boundary_ok or any(d["worker_identity_changed"] for d in deltas.values()):
        decision = "block_worker_boundary_or_identity_review"
    elif stateful_risk:
        decision = "block_until_data_schema_backup_and_compatibility_proven"
    elif route_risk:
        decision = "review_worker_code_and_access_before_rollback"
    else:
        decision = "local_transition_candidate_only"
    return {"decision": decision, "worker_configs": deltas, "boundary_old": bounds[0],
            "boundary_new": bounds[1], "allowlist_changes": reviewed,
            "server_file_change_count": len(server_changes), "sql_or_migration_change_count": len(sql_changes),
            "release_workflow_changed": release_workflow_change,
            "package_content_change_candidate": package_changed,
            "live_safe": False, "deployment_attempted": False,
            "next_checks": ["verify actual Worker version IDs and both live release SHAs",
                            "verify staged artifacts and demo/beta access separation",
                            "verify backward-compatible persisted data; code rollback never restores D1 or DO data",
                            "verify rollback target availability and retain approved previous artifacts",
                            "publish/rollback only with separate owner authorization"]}


def audit_refs(root, old, new):
    old, new = sha_ref(root, old), sha_ref(root, new)
    diff = subprocess.run(["git", "-C", str(root), "diff", "--name-only", "-z", old, new, "--"],
                          capture_output=True, check=True).stdout.decode()
    changed = {p for p in diff.split("\0") if p}
    configs = {kind: (parse_config(git_read(root, old, path)), parse_config(git_read(root, new, path)))
               for kind, path in CONFIGS.items()}
    allowlists = {kind: (parse_allowlist(git_read(root, old, path)), parse_allowlist(git_read(root, new, path)))
                  for kind, path in ALLOWLISTS.items()}
    result = classify(changed, configs, allowlists)
    result.update({"old_commit": old, "new_commit": new, "changed_file_count": len(changed)})
    return result


def checked_release(root, manifest, expected):
    result = ai.verify_manifest(root, manifest, expected, exact=True)
    version_path = ai.resolve_artifact(root, "version.json")
    version = json.loads(version_path.read_text(encoding="utf-8"))
    if result["outcome"] != "pass" or not isinstance(version, dict) or version.get("release") != expected:
        raise ValueError("release_package_identity_or_hash_mismatch")
    if set(version) - {"release"}:
        raise ValueError("unexpected_version_metadata")
    return result


def rehearse(old_dir, old_manifest, old_sha, new_dir, new_manifest, new_sha):
    if old_sha == new_sha:
        raise ValueError("distinct_release_ids_required")
    old = checked_release(old_dir, old_manifest, old_sha)
    new = checked_release(new_dir, new_manifest, new_sha)
    # A temporary pointer emulates code/artifact version selection only. No network,
    # databases, deployment, symlinks or writes into either release directory.
    with tempfile.TemporaryDirectory(prefix="ash-rollback-rehearsal-") as temp:
        active = Path(temp) / "active.json"
        observed = []
        for sha, directory, manifest in ((old_sha, old_dir, old_manifest),
                                         (new_sha, new_dir, new_manifest),
                                         (old_sha, old_dir, old_manifest)):
            temp_file = active.with_suffix(".tmp")
            temp_file.write_text(json.dumps({"release": sha}) + "\n")
            temp_file.replace(active)
            checked_release(directory, manifest, sha)
            observed.append(json.loads(active.read_text())["release"])
    return {"outcome": "pass" if observed == [old_sha, new_sha, old_sha] else "fail",
            "observed_sequence": observed, "old_artifacts": old["artifact_count"], "new_artifacts": new["artifact_count"],
            "scope": "isolated local immutable artifact/version pointer only",
            "data_rollback_tested": False, "worker_version_rollback_tested": False,
            "live_deployment_attempted": False}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest="action", required=True)
    a = sub.add_parser("audit")
    a.add_argument("--root", type=Path, default=ROOT)
    a.add_argument("--old", required=True)
    a.add_argument("--new", required=True)
    b = sub.add_parser("rehearse")
    for name in ("old", "new"):
        b.add_argument("--"+name+"-dir", required=True, type=Path)
        b.add_argument("--"+name+"-manifest", required=True, type=Path)
        b.add_argument("--"+name+"-sha", required=True)
    a = p.parse_args()
    try:
        if a.action == "audit":
            result = audit_refs(a.root, a.old, a.new)
            code = 2 if result["decision"].startswith("block") else 0
        else:
            result = rehearse(a.old_dir, json.loads(a.old_manifest.read_text()), a.old_sha,
                              a.new_dir, json.loads(a.new_manifest.read_text()), a.new_sha)
            code = 0 if result["outcome"] == "pass" else 1
        print(json.dumps(result, indent=2))
        return code
    except (ValueError, TypeError, OSError, subprocess.SubprocessError) as exc:
        # Do not emit config/credential data or command stderr.
        print(json.dumps({"outcome":"fail","reason": type(exc).__name__}))
        return 1


if __name__ == "__main__":
    sys.exit(main())
