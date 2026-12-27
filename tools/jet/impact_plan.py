#!/usr/bin/env python3
"""Read-only dev test plan; never substitutes for a release gate."""
import argparse
import json
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path[:0] = [str(ROOT / "tools/repo_excellence"), str(ROOT / "tools")]
import ci_lane
import dene
import impact

CRITICAL = "tools/tests/critical_regression.cjs"


def plan(changed, report=None, depth=2):
    changed = sorted(set(changed))
    registry = dene.testler()
    reasons = []
    if report is not None:
        graph = impact.test_plan(ROOT, changed, report, depth)
        selected = graph["expanded_tests"]
        if graph["full_required"]:
            reasons.append("static graph incomplete or quick limit exceeded")
    else:
        selected = dene.ilgili(changed)
        reasons.append("no fresh dependency graph")
    if any(p.startswith(ci_lane.WATCH) for p in changed):
        selected = list(dict.fromkeys([CRITICAL, *selected]))
    if any(p.startswith(("ops/", ".github/", "tools/", "vendor/", "assets/"))
           or not p.startswith(("docs/", "src/js/")) for p in changed):
        reasons.append("build/runtime/tooling changes require broader validation")
    for path in changed:
        if not path.startswith("docs/") and not dene.ilgili([path]):
            reasons.append("no direct registered test: " + path)
    quick = [t for t in selected if t in registry and not registry[t][1]]
    browser = [t for t in selected if t in registry and registry[t][1]]
    if len(quick) > dene.EN_COK:
        reasons.append("quick registry cap exceeded; no tests silently dropped")
    return {"schema": 1, "changed": changed, "quick": quick, "browser": browser,
            "quick_first_batch": quick[:dene.EN_COK], "quick_remaining": quick[dene.EN_COK:],
            "unknown_tests": sorted(set(selected) - set(registry)),
            "broader_dev_validation": bool(reasons), "reasons": reasons,
            "release_full_gates_required": True, "executed": False}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base")
    parser.add_argument("--path", action="append")
    parser.add_argument("--graph", action="store_true", help="generate fresh AST graph locally")
    parser.add_argument("--depth", type=int, choices=range(4), default=2)
    args = parser.parse_args(argv)
    changed = args.path or ci_lane.changed_paths(ROOT, args.base)
    report = None
    graph_error = None
    if args.graph:
        try:
            report = json.loads(subprocess.check_output(
                ["node", str(ROOT / "tools/repo_excellence/source_audit.cjs")],
                cwd=ROOT, timeout=90))
        except (OSError, ValueError, subprocess.SubprocessError) as exc:
            graph_error = type(exc).__name__
    result = plan(changed, report, args.depth)
    if graph_error:
        result["graph_error"] = graph_error
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
