#!/usr/bin/env python3
"""Generate exact, lock-content-addressed CI cache keys with separated trust scopes."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import tomllib

from artifact_integrity import distinct_paths, file_info, resolve_artifact

ROOT = Path(__file__).resolve().parents[2]
SHA = re.compile(r"[a-f0-9]{40}")
SLUG = re.compile(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,39}")
VERSION = re.compile(r"[0-9]+\.[0-9]+\.[0-9]+(?:[-+][0-9A-Za-z.-]+)?")
LOCK_NAMES = {"uv.lock", "package-lock.json", "pnpm-lock.yaml", "yarn.lock",
              "npm-shrinkwrap.json", "poetry.lock", "Pipfile.lock", "gradle.lockfile"}
REPO = "EmreOzslu/K-l-Mahzeni"


def trust_scope(event, ref, sha, repository=REPO, expected_repository=REPO):
    if not SHA.fullmatch(sha):
        raise ValueError("invalid_candidate_sha")
    if repository.casefold() == expected_repository.casefold() and ref == "refs/heads/main" and event in ("push", "workflow_dispatch"):
        return "trusted-main", True
    if event == "local":
        return "local-" + sha[:16], False
    return "untrusted-" + sha[:16], False


def toolchain_versions(root, path):
    config = tomllib.loads(resolve_artifact(root, path).read_text(encoding="utf-8"))
    tools = config.get("tools")
    if not isinstance(tools, dict) or not tools:
        raise ValueError("missing_tool_versions")
    if any(not isinstance(k, str) or not SLUG.fullmatch(k) or
           not isinstance(v, str) or not VERSION.fullmatch(v) for k, v in tools.items()):
        raise ValueError("floating_or_invalid_tool_version")
    return dict(sorted(tools.items()))


def runtime_versions(names):
    commands = {"node": ["node", "--version"], "python": [sys.executable, "--version"],
                "uv": ["uv", "--version"], "npm": ["npm", "--version"]}
    versions = {}
    for name in names:
        if name not in commands:
            continue
        try:
            p = subprocess.run(commands[name], capture_output=True, text=True, check=True, timeout=20)
            m = re.search(r"(?<![0-9])v?(\d+\.\d+\.\d+(?:[-+][\w.-]+)?)", p.stdout + p.stderr)
            if m:
                versions[name] = m.group(1)
        except (OSError, subprocess.SubprocessError):
            pass
    return versions


def make_key(root, locks, toolchain, *, purpose, runner_os, arch, event, ref, sha,
             repository=REPO, expected_repository=REPO, actual=None):
    if not all(isinstance(v, str) and SLUG.fullmatch(v) for v in (purpose, runner_os, arch)):
        raise ValueError("invalid_cache_scope_label")
    distinct_paths(locks)
    if any(Path(name).name not in LOCK_NAMES and not name.endswith(".lockfile") for name in locks):
        raise ValueError("not_a_known_lockfile")
    versions = toolchain_versions(root, toolchain)
    if actual is not None:
        mismatch = sorted(name for name, version in versions.items() if actual.get(name) != version)
        if mismatch:
            raise ValueError("runtime_version_mismatch")
    lock_entries = [{"path": name, **file_info(resolve_artifact(root, name))} for name in sorted(locks)]
    if any(row["bytes"] == 0 for row in lock_entries):
        raise ValueError("empty_lockfile")
    scope, save_allowed = trust_scope(event, ref, sha, repository, expected_repository)
    # No source SHA in trusted-main's content fingerprint; unchanged lockfiles survive a normal release.
    # The scope itself isolates untrusted runs to their candidate SHA.
    material = {"cache_schema": 1, "purpose": purpose, "runner_os": runner_os,
                "architecture": arch, "tools": versions, "locks": lock_entries,
                "toolchain": {"path": toolchain, **file_info(resolve_artifact(root, toolchain))}}
    fingerprint = hashlib.sha256(json.dumps(material, sort_keys=True, separators=(",", ":")).encode()).hexdigest()
    return {"key": f"ash-r200-v1-{scope}-{runner_os}-{arch}-{purpose}-{fingerprint}",
            "scope": scope, "save_allowed": save_allowed, "restore_keys": [],
            "runtime_checked": actual is not None, "fingerprint": fingerprint, **material}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root", type=Path, default=ROOT)
    p.add_argument("--lock", required=True, action="append")
    p.add_argument("--toolchain", default="tools/repo_excellence/mise.toml")
    p.add_argument("--purpose", required=True)
    p.add_argument("--os", required=True)
    p.add_argument("--arch", required=True)
    p.add_argument("--event", required=True)
    p.add_argument("--ref", required=True)
    p.add_argument("--sha", required=True)
    p.add_argument("--repository", default=REPO)
    p.add_argument("--expected-repository", default=REPO)
    p.add_argument("--verify-runtime", action="store_true")
    p.add_argument("--out", type=Path)
    a = p.parse_args()
    try:
        actual = runtime_versions(toolchain_versions(a.root, a.toolchain)) if a.verify_runtime else None
        result = make_key(a.root.resolve(), a.lock, a.toolchain, purpose=a.purpose, runner_os=a.os,
                          arch=a.arch, event=a.event, ref=a.ref, sha=a.sha, repository=a.repository,
                          expected_repository=a.expected_repository, actual=actual)
        if a.out:
            with a.out.open("x", encoding="utf-8") as f:
                json.dump(result, f, indent=2)
                f.write("\n")
        print(json.dumps({"key": result["key"], "save_allowed": result["save_allowed"],
                          "runtime_checked": result["runtime_checked"], "lock_count": len(result["locks"])}))
        return 0
    except (OSError, ValueError) as exc:
        reason = str(exc) if type(exc) is ValueError and re.fullmatch("[a-z_]+", str(exc)) else type(exc).__name__
        print(json.dumps({"outcome": "fail", "reason": reason}))
        return 1


if __name__ == "__main__":
    sys.exit(main())
