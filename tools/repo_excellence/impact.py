#!/usr/bin/env python3
"""Plan impacted tests with AST reverse edges and the existing dene.py selector."""
import argparse
from collections import defaultdict, deque
import json
from pathlib import Path
import sys

import ci_lane

ROOT = Path(__file__).resolve().parents[2]


def affected(report, changed, depth=2):
    if report.get("schema") != 1 or report.get("kind") != "ash-source-audit":
        raise ValueError("source audit schema not supported")
    mods = {m["file"]: m for m in report["modules"]}
    reverse = defaultdict(set)
    for path, mod in mods.items():
        for dep in mod.get("dependencies", []):
            reverse[dep["file"]].add(path)
    q = deque((path, 0) for path in changed)
    levels = dict(q)
    while q:
        path, distance = q.popleft()
        if distance >= depth:
            continue
        for dependent in sorted(reverse[path]):
            if dependent not in levels:
                levels[dependent] = distance + 1
                q.append((dependent, distance + 1))
    frontier = {p for path, distance in levels.items() if distance == depth
                for p in reverse[path] if p not in levels}
    unknown = sorted(p for p in changed if p.startswith("src/js/") and p not in mods)
    return {"candidate_paths": sorted(levels, key=lambda k: (levels[k], k)),
            "depth": depth, "levels": levels, "beyond_depth": sorted(frontier),
            "unknown_changed_js": unknown,
            "full_required": bool(frontier or unknown or report.get("skipped")),
            "scope": "static symbol reverse edges; dynamic references not guaranteed"}


def test_plan(root, changed, report, depth):
    result = affected(report, changed, depth)
    sys.path.insert(0, str(root / "tools"))
    import dene
    if Path(dene.ROOT).resolve() != root.resolve():
        raise RuntimeError("loaded dene.py from another checkout")
    tests = dene.testler()
    direct = dene.ilgili(changed)
    via_graph = dene.ilgili(result["candidate_paths"])
    critical = "tools/tests/critical_regression.cjs"
    if any(p.startswith(ci_lane.WATCH) for p in changed):
        direct = list(dict.fromkeys([critical, *direct]))
        via_graph = list(dict.fromkeys([critical, *via_graph]))
    quick = [t for t in via_graph if t in tests and not tests[t][1]]
    web = [t for t in via_graph if t in tests and tests[t][1]]
    result.update({"direct_tests": direct, "expanded_tests": via_graph,
                   "new_tests": sorted(set(via_graph) - set(direct)),
                   "quick": quick, "browser": web, "quick_cap": dene.EN_COK,
                   "beyond_quick_cap": quick[dene.EN_COK:]})
    if result["beyond_quick_cap"]:
        result["full_required"] = True
    return result


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root", type=Path, default=ROOT)
    p.add_argument("--source", required=True, type=Path)
    p.add_argument("--base")
    p.add_argument("--depth", default=2, type=int, choices=(0, 1, 2, 3))
    p.add_argument("--path", action="append")
    p.add_argument("--out", type=Path)
    a = p.parse_args()
    root = a.root.resolve()
    changed = a.path or ci_lane.changed_paths(root, a.base)
    r = test_plan(root, changed, json.loads(a.source.read_text()), a.depth)
    if a.out:
        a.out.parent.mkdir(parents=True, exist_ok=True)
        a.out.write_text(json.dumps(r, indent=2, ensure_ascii=False), encoding="utf-8")
    print(json.dumps({"changed": len(changed), "paths": len(r["candidate_paths"]),
                      "tests": len(r["expanded_tests"]), "added": len(r["new_tests"]),
                      "full_required": r["full_required"], "executed": False}))


if __name__ == "__main__":
    main()
