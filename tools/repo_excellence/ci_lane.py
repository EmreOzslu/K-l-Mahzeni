#!/usr/bin/env python3
"""R200-D/I: read-only CI evidence, reproducibility, targeted/full test selection and opt-in scanners."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile
import time

DEFAULT_ROOT = Path(__file__).resolve().parents[2]
GENERATED = ("index.html", "editor/index.html", "editor/manifest.webmanifest")
WATCH = ("src/", "vendor/", "tools/build.py", "assets/")
ACTION = re.compile(r"^\s*(?:-\s*)?uses:\s*['\"]?([^\s#'\"]+)", re.M)
SHA = re.compile(r"^[a-f0-9]{40}$")


def digest(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def git(root, *args):
    return subprocess.run(["git", "-C", str(root), *args], check=True, text=True, capture_output=True).stdout.strip()


def run(root, command, timeout=600, env=None, capture=False):
    start = time.monotonic()
    try:
        result = subprocess.run(command, cwd=root, text=True, capture_output=True,
                                timeout=timeout, env=env)
        out = result.stdout + result.stderr
        row = {"command": command[0:3], "exit": result.returncode,
               "seconds": round(time.monotonic() - start, 3),
               "outcome": "pass" if result.returncode == 0 else "fail"}
        if capture:
            row["output"] = out  # trusted internal build/test output only
    except (FileNotFoundError, subprocess.TimeoutExpired) as exc:
        row = {"command": command[0:3], "exit": 124 if isinstance(exc, subprocess.TimeoutExpired) else 127,
               "seconds": round(time.monotonic() - start, 3), "outcome": "not_run" if isinstance(exc, FileNotFoundError) else "fail"}
    return row


def changed_paths(root, base=None):
    if not base:
        for candidate in ("origin/main", "HEAD^"):
            try:
                base = git(root, "merge-base", "HEAD", candidate)
                break
            except subprocess.CalledProcessError:
                pass
    # NUL splitting handles spaces and newlines in paths safely.
    tracked = git(root, "diff", "--name-only", "-z", base or "HEAD").split("\0")
    untracked = git(root, "ls-files", "--others", "--exclude-standard", "-z").split("\0")
    return sorted(set(filter(None, tracked + untracked)))


def generated_output(path):
    return path in GENERATED or path.startswith(("assets/snd/", "assets/ui/gomulu/", "docs/oto/"))


def build_manifest(root):
    paths = set(GENERATED)
    for subdir in ("assets/snd", "assets/ui/gomulu"):
        d = root / subdir
        if d.exists():
            paths.update(p.relative_to(root).as_posix() for p in d.rglob("*") if p.is_file())
    return {rel: {"sha256": digest(root / rel), "bytes": (root / rel).stat().st_size}
            for rel in sorted(paths) if (root / rel).is_file()}


def verify(root):
    before = git(root, "status", "--porcelain=v1", "--untracked-files=all")
    hashes = build_manifest(root)
    row = run(root, [sys.executable, "tools/build.py", "--verify", "--check"], capture=True)
    output = row.pop("output", "").strip().splitlines()
    row["summary"] = output[-6:]
    after = git(root, "status", "--porcelain=v1", "--untracked-files=all")
    row["checkout_unchanged"] = before == after and hashes == build_manifest(root)
    row["manifest"] = {key: value for key, value in hashes.items() if key in GENERATED}
    if not row["checkout_unchanged"]:
        row["outcome"], row["exit"] = "fail", 1
    return row


def repro(root, ref="HEAD"):
    # Archive tracked inputs once, then unpack into two independent fresh directories.
    # This is explicitly a committed-ref test, not a test of uncommitted files.
    sha = git(root, "rev-parse", "--verify", ref + "^{commit}")
    rows, manifests = [], []
    with tempfile.TemporaryDirectory(prefix="ash-repro-") as tmp:
        tar_path = Path(tmp) / "source.tar"
        subprocess.run(["git", "-C", str(root), "archive", "--format=tar", "-o", str(tar_path), sha], check=True)
        for seed in ("11", "23"):
            dest = Path(tmp) / seed
            dest.mkdir()
            with tarfile.open(tar_path) as archive:
                archive.extractall(dest, filter="data")
            env = dict(os.environ, PYTHONHASHSEED=seed, PYTHONDONTWRITEBYTECODE="1", TZ="UTC")
            row = run(dest, [sys.executable, "tools/build.py", "--check"], env=env, capture=True)
            output = row.pop("output", "").strip().splitlines()
            row["summary"] = output[-5:]
            row["python_hash_seed"] = seed
            rows.append(row)
            manifests.append(build_manifest(dest))
    keys = set(manifests[0]) | set(manifests[1])
    differing = sorted(k for k in keys if manifests[0].get(k) != manifests[1].get(k))
    committed = {}
    for rel in GENERATED:
        result = subprocess.run(["git", "-C", str(root), "show", f"{sha}:{rel}"], capture_output=True)
        if result.returncode == 0:
            committed[rel] = hashlib.sha256(result.stdout).hexdigest()
    stale = sorted(k for k, v in committed.items() if manifests[0].get(k, {}).get("sha256") != v)
    good = all(row["outcome"] == "pass" for row in rows) and not differing and not stale
    return {"ref": sha, "outcome": "pass" if good else "fail", "runs": rows,
            "count": len(keys), "different": differing, "stale_committed": stale,
            "manifest": manifests[0]}


def workflow_audit(root, base=None):
    changed = set(changed_paths(root, base))
    rows = []
    for path in sorted((root / ".github/workflows").glob("*.y*ml")):
        rel = path.relative_to(root).as_posix()
        s = path.read_text(encoding="utf-8")
        refs = [m.group(1) for m in ACTION.finditer(s)]
        unpinned = [ref for ref in refs if not ref.startswith("./") and
                    (ref.startswith("docker://") and "@sha256:" not in ref or
                     not ref.startswith("docker://") and not SHA.fullmatch(ref.rpartition("@")[2]))]
        external_target = bool(re.search(r"\bpull_request_target\b", s) and "actions/checkout@" in s)
        explicit_permissions = bool(re.search(r"^permissions:\s*", s, re.M))
        rows.append({"path": rel, "changed": rel in changed, "action_count": len(refs),
                     "unpinned_refs": unpinned, "explicit_permissions": explicit_permissions,
                     "pull_request_target_checkout_review": external_target})
    # Existing workflows are advisory because ownership is separate; enforce only the new R200 gate.
    enforced = [row for row in rows if row["path"] == ".github/workflows/repo-excellence-200.yml"]
    bad = [row["path"] for row in enforced if row["unpinned_refs"] or not row["explicit_permissions"]
           or row["pull_request_target_checkout_review"]]
    return {"outcome": "fail" if bad else "pass", "workflow_count": len(rows),
            "blocking": bad, "workflows": rows}


def generated_only_changes(root, base=None):
    changed = changed_paths(root, base)
    direct = [path for path in changed if path in GENERATED]
    source = [path for path in changed if path.startswith(WATCH) and not generated_output(path)]
    return {"outcome": "fail" if direct and not source else "pass",
            "changed_derived": direct, "changed_source": source}


def selection(root, base=None, full=False, web=False, execute=False):
    files = changed_paths(root, base)
    # Existing tools/dene.py is authoritative; inspect its plan before invoking.
    # Files deleted by a PR remain in this explicit list.
    argv = [sys.executable, "tools/dene.py", *files, *(["--hepsi"] if full else [])]
    planned = run(root, argv + ["--liste"], capture=True)
    listing = planned.pop("output", "").splitlines()
    plan = [line for line in listing if line.startswith(("tools/tests/", "[web] tools/tests/"))]
    p = {"outcome": planned["outcome"], "changed": files, "planned": plan,
         "critical_always": any(p.startswith(WATCH) for p in files), "executed": False,
         "full_non_browser": full, "browser_opt_in": web}
    if execute and planned["outcome"] == "pass":
        r = run(root, argv + (["--web"] if web else []), timeout=1800, capture=True)
        lines = r.pop("output", "").splitlines()
        p.update(r, executed=True, summary=lines[-20:],
                 quarantined=[l for l in lines if l.startswith(("~ kararsız", "· eskiden kırmızı"))])
        if p["quarantined"] and r["outcome"] == "pass":
            p["outcome"] = "review"
    return p


def scanner_json(root, command, kind):
    """Parse counts without retaining raw scanner report contents or snippets."""
    start = time.monotonic()
    env = dict(os.environ, SEMGREP_SEND_METRICS="off", SYFT_CHECK_FOR_APP_UPDATE="false")
    try:
        proc = subprocess.run(command, cwd=root, text=True, capture_output=True,
                              timeout=300, env=env)
        row = {"exit": proc.returncode, "seconds": round(time.monotonic() - start, 3),
               "outcome": "pass" if proc.returncode == 0 else "fail"}
        try:
            report = json.loads(proc.stdout)
        except ValueError:
            row["outcome"] = "review" if proc.returncode == 0 else "fail"
            row["reason"] = "json_report_unavailable"
            return row
        if kind == "osv-scanner":
            manifests = report.get("results", [])
            packages = [package for manifest in manifests for package in manifest.get("packages", [])]
            row["manifests"] = len(manifests)
            row["packages"] = len(packages)
            row["findings"] = sum(len(package.get("vulnerabilities", [])) for package in packages)
            if not packages and row["outcome"] == "pass":
                row["outcome"], row["reason"] = "review", "no_packages_reported"
        else:
            row["findings"] = len(report.get("results", []))
            row["parse_errors"] = len(report.get("errors", []))
            if row["parse_errors"] and row["outcome"] == "pass":
                row["outcome"] = "review"
        if row["findings"]:
            row["outcome"] = "fail"
        return row
    except subprocess.TimeoutExpired:
        return {"outcome": "fail", "exit": 124, "reason": "timeout"}
    except FileNotFoundError:
        return {"outcome": "not_run", "exit": 127, "reason": "tool_not_installed"}


def scanners(root, output):
    # No reports containing possible secrets, source snippets or raw findings are printed or uploaded.
    # Tools must be explicitly installed by the maintainer in the controlled toolchain first.
    commands = {
        "actionlint": ["actionlint"],
        "gitleaks": ["gitleaks", "git", ".", "--redact=100", "--no-banner"],
        "osv-scanner": ["osv-scanner", "scan", "source", "--recursive", "--all-packages", "--format=json", "."],
        "semgrep": ["semgrep", "scan", "--config", str(Path(__file__).with_name("semgrep.yml")),
                    "--error", "--metrics", "off", "--quiet", "--json", "--exclude", ".venv",
                    "--exclude", "node_modules", "--exclude", "qa_out", "src", "ops", "tools"],
        "syft": ["syft", "dir:.", "--exclude", "./.git/**", "--exclude", "./**/node_modules/**",
                 "--exclude", "./**/.venv/**", "--exclude", "./qa_out/**",
                 "-o", "cyclonedx-json=" + str(output / "sbom.cdx.json")],
    }
    rows = {}
    for name, cmd in commands.items():
        if shutil.which(cmd[0]) is None:
            rows[name] = {"outcome": "not_run", "reason": "tool_not_installed"}
            continue
        if name in ("osv-scanner", "semgrep"):
            rows[name] = scanner_json(root, cmd, name)
        else:
            rows[name] = run(root, cmd, timeout=300, env=dict(os.environ,
                             SYFT_CHECK_FOR_APP_UPDATE="false", SEMGREP_SEND_METRICS="off"))
    # CodeQL needs an initialized CI database; not falsely counted by this scanner.
    rows["codeql"] = {"outcome": "not_run", "reason": "separate_ci_database_needed"}
    valid = rows.get("syft", {}).get("outcome") == "pass" and (output / "sbom.cdx.json").is_file()
    if valid:
        try:
            sbom = json.loads((output / "sbom.cdx.json").read_text(encoding="utf-8"))
            rows["syft"]["component_count"] = len(sbom.get("components", []))
            rows["syft"]["format"] = sbom.get("bomFormat")
            if not rows["syft"]["component_count"]:
                rows["syft"]["outcome"] = "review"
        except (OSError, ValueError):
            rows["syft"]["outcome"] = "fail"
    return rows


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root", type=Path, default=DEFAULT_ROOT)
    p.add_argument("--base")
    p.add_argument("--repro", action="store_true")
    p.add_argument("--run-selected", action="store_true")
    p.add_argument("--full", action="store_true")
    p.add_argument("--web", action="store_true")
    p.add_argument("--scan", action="store_true")
    p.add_argument("--output", type=Path)
    args = p.parse_args(argv)
    root = args.root.resolve()
    report = {"schema": 1, "sha": git(root, "rev-parse", "HEAD"),
              "python": sys.version.split()[0]}
    start = time.monotonic()
    report["build"] = verify(root)
    report["generated"] = generated_only_changes(root, args.base)
    report["workflow"] = workflow_audit(root, args.base)
    report["selection"] = selection(root, args.base, args.full, args.web, args.run_selected)
    if args.repro:
        report["repro"] = repro(root)
    else:
        report["repro"] = {"outcome": "not_run", "reason": "opt_in"}
    if args.scan:
        if not args.output:
            p.error("--scan requires --output")
        args.output.mkdir(parents=True, exist_ok=True)
        report["scanners"] = scanners(root, args.output.resolve())
    outcomes = [report[key]["outcome"] for key in ("build", "generated", "workflow", "selection", "repro")]
    report["seconds"] = round(time.monotonic() - start, 3)
    report["outcome"] = "fail" if "fail" in outcomes else "review" if "review" in outcomes else "pass"
    report["scans_gated"] = args.scan
    if args.scan:
        states = [row["outcome"] for row in report["scanners"].values()]
        if "fail" in states:
            report["outcome"] = "fail"
        elif "not_run" in states or "review" in states:
            report["outcome"] = "review" if report["outcome"] != "fail" else "fail"
    if args.output:
        args.output.mkdir(parents=True, exist_ok=True)
        (args.output / "ci-lane.json").write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(json.dumps({k: report[k] for k in ("sha", "outcome", "seconds", "scans_gated")}))
    return 1 if report["outcome"] == "fail" else 2 if report["outcome"] == "review" else 0


if __name__ == "__main__":
    sys.exit(main())
