#!/usr/bin/env python3
"""Deterministic SHA-256 manifest for explicitly selected web/APK release artifacts."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import stat
import sys

SHA = re.compile(r"[a-f0-9]{40}")
HASH = re.compile(r"[a-f0-9]{64}")


def valid_rel(text):
    if not isinstance(text, str) or "\0" in text or "\\" in text or ":" in text or text.startswith("/"):
        raise ValueError("unsafe_artifact_path")
    path = PurePosixPath(text)
    if not path.parts or any(part in (".", "..") for part in text.split("/")) or path.as_posix() != text:
        raise ValueError("unsafe_artifact_path")
    if any(ord(c) < 32 for c in text):
        raise ValueError("unsafe_artifact_path")
    return path.parts


def resolve_artifact(root, name):
    parts = valid_rel(name)
    path = root
    for part in parts:
        path = path / part
        info = path.lstat()
        if stat.S_ISLNK(info.st_mode):
            raise ValueError("symlink_artifact")
    if not stat.S_ISREG(path.lstat().st_mode):
        raise ValueError("artifact_not_regular")
    if not path.resolve().is_relative_to(root.resolve()):
        raise ValueError("unsafe_artifact_path")
    return path


def file_info(path):
    h = hashlib.sha256()
    size = 0
    with path.open("rb") as file:
        for chunk in iter(lambda: file.read(1024 * 1024), b""):
            h.update(chunk)
            size += len(chunk)
    return {"bytes": size, "sha256": h.hexdigest()}


def distinct_paths(names):
    if not names:
        raise ValueError("empty_artifact_list")
    folded = set()
    for name in names:
        valid_rel(name)
        if name.casefold() in folded:
            raise ValueError("duplicate_artifact_path")
        folded.add(name.casefold())


def make_manifest(root, source_sha, names):
    if not isinstance(source_sha, str) or not SHA.fullmatch(source_sha):
        raise ValueError("invalid_source_sha")
    distinct_paths(names)
    return {"schema": 1, "algorithm": "sha256", "source_commit": source_sha,
            "artifacts": [{"path": name, **file_info(resolve_artifact(root, name))}
                          for name in sorted(names)]}


def verify_manifest(root, document, expected_sha=None, exact=False):
    if not isinstance(document, dict) or document.get("schema") != 1 or document.get("algorithm") != "sha256":
        raise ValueError("manifest_schema")
    sha = document.get("source_commit")
    if not isinstance(sha, str) or not SHA.fullmatch(sha):
        raise ValueError("invalid_source_sha")
    if expected_sha is not None and (not SHA.fullmatch(expected_sha) or sha != expected_sha):
        raise ValueError("source_commit_mismatch")
    entries = document.get("artifacts")
    if not isinstance(entries, list) or not entries or not all(isinstance(e, dict) for e in entries):
        raise ValueError("invalid_artifacts")
    names = [row.get("path") for row in entries]
    distinct_paths(names)
    errors = []
    for row in entries:
        name = row["path"]
        if (not isinstance(row.get("bytes"), int) or isinstance(row["bytes"], bool)
                or row["bytes"] < 0 or not isinstance(row.get("sha256"), str)
                or not HASH.fullmatch(row["sha256"])):
            errors.append({"path": name, "reason": "invalid_entry"})
            continue
        try:
            path = resolve_artifact(root, name)
            actual = file_info(path)
        except FileNotFoundError:
            errors.append({"path": name, "reason": "missing"})
            continue
        except (OSError, ValueError):
            errors.append({"path": name, "reason": "unsafe_or_unreadable"})
            continue
        if actual != {"bytes": row["bytes"], "sha256": row["sha256"]}:
            errors.append({"path": name, "reason": "checksum_or_size_mismatch"})
    if exact:
        actual_names = set()
        for path in root.rglob("*"):
            if path.is_symlink() or path.is_file():
                actual_names.add(path.relative_to(root).as_posix())
        for name in sorted(actual_names - set(names)):
            errors.append({"path": name, "reason": "unlisted_artifact"})
    return {"outcome": "fail" if errors else "pass", "source_commit": sha,
            "artifact_count": len(entries), "total_bytes": sum(row["bytes"] for row in entries
              if isinstance(row.get("bytes"), int) and not isinstance(row["bytes"], bool)),
            "errors": errors, "exact_directory": exact}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest="action", required=True)
    make = sub.add_parser("create")
    make.add_argument("--root", required=True, type=Path)
    make.add_argument("--sha", required=True)
    make.add_argument("--file", required=True, action="append")
    make.add_argument("--out", required=True, type=Path)
    check = sub.add_parser("verify")
    check.add_argument("--root", required=True, type=Path)
    check.add_argument("--manifest", required=True, type=Path)
    check.add_argument("--expected-sha", required=True)
    check.add_argument("--exact-dir", action="store_true", help="Require dedicated staging directory with no extra files")
    a = p.parse_args()
    root = a.root.resolve(strict=True)
    try:
        if a.action == "create":
            manifest = make_manifest(root, a.sha, a.file)
            # Exclusive create: never overwrite an existing release file or manifest.
            with a.out.open("x", encoding="utf-8") as out:
                json.dump(manifest, out, indent=2, ensure_ascii=False)
                out.write("\n")
            print(json.dumps({"outcome": "created", "source_commit": a.sha, "artifact_count": len(a.file)}))
            return 0
        report = verify_manifest(root, json.loads(a.manifest.read_text()), a.expected_sha, a.exact_dir)
        print(json.dumps(report, ensure_ascii=False))
        return 0 if report["outcome"] == "pass" else 1
    except (OSError, ValueError) as exc:
        # Don't print filesystem exception paths or malformed input contents.
        print(json.dumps({"outcome": "fail", "reason": str(exc) if type(exc) is ValueError and re.fullmatch("[a-z_]+", str(exc)) else type(exc).__name__}))
        return 1


if __name__ == "__main__":
    sys.exit(main())
