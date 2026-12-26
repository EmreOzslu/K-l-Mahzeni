#!/usr/bin/env python3
"""Translate generated game HTML line numbers into original numbered JS files, without editing HTML."""
import argparse
from bisect import bisect_right
from difflib import SequenceMatcher
import hashlib
import importlib
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[2]


def line_ranges(original, generated):
    """Compact generated-line to original-line ranges. Replaced multi-line spans are deliberately approximate."""
    a, b = original.split("\n"), generated.split("\n")
    if len(a) == len(b):
        return [{"generated": [1, len(b)], "source": [1, len(a)], "precision": "line"}]
    ranges = []
    for tag, a0, a1, b0, b1 in SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if b0 == b1:
            continue
        ranges.append({"generated": [b0 + 1, b1], "source": [a0 + 1, max(a0 + 1, a1)],
                       "precision": "line" if tag == "equal" else "approximate"})
    return ranges


def build_index(root):
    # Hook the real build's existing per-module transformation; never modify tracked generated HTML.
    sys.path.insert(0, str(root / "tools"))
    build = importlib.import_module("build")
    if Path(build.ROOT).resolve() != root.resolve():
        raise RuntimeError("the loaded builder belongs to another checkout")
    original_hook = build.hata_defteri
    modules = []

    def capture(path, text):
        result = original_hook(path, text)
        modules.append((Path(path).relative_to(root).as_posix(), build.read(path), result))
        return result

    try:
        build.hata_defteri = capture
        js, html = build.build(write_audio=False)
    finally:
        build.hata_defteri = original_hook
    raw = (root / "index.html").read_text(encoding="utf-8")
    if raw != html:
        raise RuntimeError("index.html stale; build.py --verify before source tracing")
    rebuilt = "\n".join(row[2] for row in modules)
    if rebuilt != js:
        raise RuntimeError("module trace does not reconstruct emitted JavaScript")
    at = html.find(js)
    if at < 0 or at != html.rfind(js):
        raise RuntimeError("ambiguous JavaScript location in emitted HTML")
    line = 1 + html[:at].count("\n")
    rows = []
    for rel, source, emitted in modules:
        size = emitted.count("\n") + 1
        rows.append({"path": rel, "html": [line, line + size - 1],
                     "ranges": line_ranges(source, emitted)})
        line += size
    return {"sha256": hashlib.sha256(html.encode()).hexdigest(), "module_count": len(rows),
            "modules": rows}


def locate(index, line):
    rows = index["modules"]
    starts = [row["html"][0] for row in rows]
    n = bisect_right(starts, line) - 1
    if n < 0 or line > rows[n]["html"][1]:
        return {"html_line": line, "outcome": "outside_game_js"}
    row = rows[n]
    local = line - row["html"][0] + 1
    for item in row["ranges"]:
        a, b = item["generated"]
        if a <= local <= b:
            lo, hi = item["source"]
            mapped = lo + local - a if item["precision"] == "line" else None
            return {"html_line": line, "path": row["path"], "source_line": mapped,
                    "source_range": [lo, hi] if mapped is None else None,
                    "precision": item["precision"], "outcome": "mapped"}
    return {"html_line": line, "path": row["path"], "outcome": "unmapped"}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root", type=Path, default=ROOT)
    p.add_argument("--line", type=int)
    p.add_argument("--out", type=Path)
    a = p.parse_args()
    index = build_index(a.root.resolve())
    if a.out:
        a.out.parent.mkdir(parents=True, exist_ok=True)
        a.out.write_text(json.dumps(index, indent=2), encoding="utf-8")
    if a.line is not None:
        print(json.dumps(locate(index, a.line)))
    else:
        print(json.dumps({k: index[k] for k in ("sha256", "module_count")}))


if __name__ == "__main__":
    main()
