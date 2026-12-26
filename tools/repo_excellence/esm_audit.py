#!/usr/bin/env python3
"""Actual dependency-cruiser + Knip, limited to explicit Cloudflare ESM roots.
Copies tracked JS files into a temporary isolated project. No runtime import, no game writes.
"""

import argparse
import collections
import json
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parents[2]
TOOL_DIR = pathlib.Path(__file__).resolve().parent / "esm_tools"
VERSIONS = {"depcruise": "18.9.1", "knip": "6.58.0"}
PREFIXES = ("ops/cloudflare/", "tools/ash-descent/")
ENTRY = [
    "ops/cloudflare/assemble.mjs",
    "ops/cloudflare/request.mjs",
    "ops/cloudflare/init-beta-config.mjs",
    "ops/cloudflare/split-page.mjs",
    "ops/cloudflare/account/firebase-worker.mjs",
    "ops/cloudflare/account/patch-game.mjs",
    "ops/cloudflare/account/signin.mjs",
    "ops/cloudflare/account/client.mjs",
    "ops/cloudflare/account/gameplay-save.mjs",
    "ops/cloudflare/account/gameplay-save-canonical.mjs",
]
TEST = re.compile(r"(?:\.test\.|checks\.mjs$)")
RULES = {
    "forbidden": [
        {
            "name": "no-circular",
            "severity": "error",
            "from": {"path": "^ops/cloudflare/"},
            "to": {"circular": True},
        },
        {
            "name": "no-unresolved",
            "severity": "error",
            "from": {"path": "^ops/cloudflare/"},
            "to": {"couldNotResolve": True},
        },
        {
            "name": "runtime-must-not-import-tests",
            "severity": "error",
            "from": {
                "path": "^ops/cloudflare/",
                "pathNot": r"(?:\.test\.|checks\.mjs$)",
            },
            "to": {"path": r"(?:\.test\.|checks\.mjs$)"},
        },
        {
            "name": "account-must-not-import-release-entry",
            "severity": "error",
            "from": {"path": "^ops/cloudflare/account/"},
            "to": {"path": r"^ops/cloudflare/(?:assemble|init-beta-config)\.mjs$"},
        },
    ],
    "options": {
        "doNotFollow": {"path": "node_modules"},
        "exclude": {"path": "(^|/)(out-[^/]+|node_modules)/"},
    },
}


def run(cwd, cmd, timeout=90):
    p = subprocess.run(
        [str(x) for x in cmd], cwd=cwd, capture_output=True, text=True, timeout=timeout
    )
    return p.returncode, p.stdout, p.stderr


def tracked(root):
    p = subprocess.run(
        [
            "git",
            "-C",
            str(root),
            "ls-files",
            "-z",
            "--",
            "ops/cloudflare",
            "tools/ash-descent",
        ],
        capture_output=True,
        check=True,
        timeout=30,
    )
    names = []
    for raw in p.stdout.split(b"\0"):
        if not raw:
            continue
        name = raw.decode("utf8")
        path = pathlib.PurePosixPath(name)
        if any(p.startswith("out-") or p == "node_modules" for p in path.parts):
            continue
        if name.startswith(PREFIXES) and path.suffix in (".js", ".mjs", ".cjs"):
            names.append(name)
    return sorted(set(names))


def copy_scope(root, dst, names):
    for name in names:
        rel = pathlib.PurePosixPath(name)
        if rel.is_absolute() or ".." in rel.parts or not name.startswith(PREFIXES):
            raise ValueError("scope escape")
        f = root.joinpath(*rel.parts)
        if (
            not f.is_file()
            or f.is_symlink()
            or not f.resolve().is_relative_to(root.resolve())
        ):
            raise ValueError("missing/nonregular scoped source: " + name)
        if f.stat().st_size > 8 * 1024 * 1024:
            raise ValueError("scoped source exceeds size budget: " + name)
        out = dst.joinpath(*rel.parts)
        out.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(f, out)


def tool_path(tools, name):
    p = tools / "node_modules" / ".bin" / name
    if not p.is_file():
        raise ValueError("install pinned ESM tools first: " + name)
    return p


def safe_rel(value):
    if not isinstance(value, str):
        return None
    if value.startswith(PREFIXES) and ".." not in pathlib.PurePosixPath(value).parts:
        return value
    return None


def group(name):
    if name.startswith("tools/ash-descent/"):
        return "test_support"
    if name in (
        "ops/cloudflare/assemble.mjs",
        "ops/cloudflare/init-beta-config.mjs",
        "ops/cloudflare/split-page.mjs",
        "ops/cloudflare/request.mjs",
    ):
        return "release_entry"
    if any(
        name.endswith("/" + f)
        for f in (
            "firebase-worker.mjs",
            "saves.mjs",
            "brorest.mjs",
            "v10-c5-routes.mjs",
            "economy1054.mjs",
            "generation_guard1057.mjs",
            "weekly1055.mjs",
        )
    ):
        return "worker_backend"
    if any(
        name.endswith("/" + f)
        for f in (
            "signin.mjs",
            "client.mjs",
            "gameplay-save.mjs",
            "gameplay-save-canonical.mjs",
            "save-scope.js",
        )
    ):
        return "client_sync"
    if name.endswith("/patch-game.mjs"):
        return "patch_entry"
    return "account_modules"


def architecture(dep):
    mods = {m["source"] for m in dep["modules"] if safe_rel(m.get("source"))}
    counts = collections.Counter(group(x) for x in mods)
    edges = collections.Counter()
    for m in dep["modules"]:
        source = m.get("source")
        if source not in mods:
            continue
        for d in m.get("dependencies", []):
            target = d.get("resolved")
            if target in mods:
                edges[(group(source), group(target))] += 1
    return {
        "groups": dict(sorted(counts.items())),
        "edges": [
            {"from": a, "to": b, "static_edges": n}
            for (a, b), n in sorted(edges.items())
        ],
        "scope": "reachable static ESM import edges only, not script execution, data flow, or deployment topology",
    }


def mermaid(a):
    names = {
        "test_support": "Test helpers",
        "release_entry": "Release entrypoints",
        "worker_backend": "Worker and account backend",
        "client_sync": "Account client/sync",
        "patch_entry": "Game patch entry",
        "account_modules": "Account patch modules",
    }
    out = [
        "%% Generated from scoped dependency-cruiser JSON; static import edges only",
        "flowchart LR",
    ]
    for group_id, n in a["groups"].items():
        out.append(f'  {group_id}["{names[group_id]} ({n})"]')
    for e in a["edges"]:
        # Self-edges are useful counts but misleading as architecture cycles. Render only intergroup arrows.
        if e["from"] != e["to"]:
            out.append(f"  {e['from']} -->|{e['static_edges']} static| {e['to']}")
    return "\n".join(out) + "\n"


def drawio(a):
    """Uncompressed diagrams.net XML for the same observed static graph."""
    names = {
        "test_support": "Test helpers",
        "release_entry": "Release entrypoints",
        "worker_backend": "Worker and account backend",
        "client_sync": "Account client/sync",
        "patch_entry": "Game patch entry",
        "account_modules": "Account patch modules",
    }
    coordinates = {
        "release_entry": (30, 40),
        "worker_backend": (30, 175),
        "patch_entry": (30, 310),
        "client_sync": (30, 445),
        "account_modules": (430, 170),
        "test_support": (430, 420),
    }
    outer = ET.Element("mxfile", {"host": "app.diagrams.net", "compressed": "false"})
    diagram = ET.SubElement(
        outer,
        "diagram",
        {"name": "Scoped Cloudflare ESM imports", "id": "ash-esm-static"},
    )
    model = ET.SubElement(
        diagram,
        "mxGraphModel",
        {
            "dx": "960",
            "dy": "640",
            "grid": "1",
            "gridSize": "10",
            "page": "1",
            "pageWidth": "960",
            "pageHeight": "640",
        },
    )
    graph = ET.SubElement(model, "root")
    ET.SubElement(graph, "mxCell", {"id": "0"})
    ET.SubElement(graph, "mxCell", {"id": "1", "parent": "0"})
    for key, n in a["groups"].items():
        x, y = coordinates[key]
        cell = ET.SubElement(
            graph,
            "mxCell",
            {
                "id": key,
                "value": f"{names[key]} ({n})",
                "style": "rounded=1;whiteSpace=wrap;html=0;fillColor=#dae8fc;strokeColor=#6c8ebf;",
                "vertex": "1",
                "parent": "1",
            },
        )
        ET.SubElement(
            cell,
            "mxGeometry",
            {
                "x": str(x),
                "y": str(y),
                "width": "250",
                "height": "70",
                "as": "geometry",
            },
        )
    for i, edge in enumerate(a["edges"]):
        if edge["from"] == edge["to"]:
            continue
        cell = ET.SubElement(
            graph,
            "mxCell",
            {
                "id": f"edge{i}",
                "value": f"{edge['static_edges']} static imports",
                "style": "edgeStyle=orthogonalEdgeStyle;rounded=1;html=0;endArrow=block;",
                "edge": "1",
                "parent": "1",
                "source": edge["from"],
                "target": edge["to"],
            },
        )
        ET.SubElement(cell, "mxGeometry", {"relative": "1", "as": "geometry"})
    notice = ET.SubElement(
        graph,
        "mxCell",
        {
            "id": "scope",
            "value": "Static ESM imports only. Runtime browser/worker calls, build subprocesses, generated game scripts and storage are not represented.",
            "style": "text;html=0;whiteSpace=wrap;align=left;",
            "vertex": "1",
            "parent": "1",
        },
    )
    ET.SubElement(
        notice,
        "mxGeometry",
        {"x": "30", "y": "550", "width": "750", "height": "50", "as": "geometry"},
    )
    return ET.tostring(outer, encoding="unicode") + "\n"


def audit(root, tools=TOOL_DIR, entries=ENTRY, names=None):
    root = pathlib.Path(root).resolve()
    tools = pathlib.Path(tools).resolve()
    names = tracked(root) if names is None else sorted(set(names))
    if not all(x in names for x in entries):
        raise ValueError("missing configured ESM entrypoint")
    with tempfile.TemporaryDirectory(prefix="ash-esm-audit-") as tmp:
        dst = pathlib.Path(tmp)
        copy_scope(root, dst, names)
        (dst / "package.json").write_text(
            json.dumps(
                {
                    "name": "ashbelow-esm-scope",
                    "version": "0.0.0",
                    "private": True,
                    "type": "module",
                }
            )
        )
        (dst / "depcruise.config.cjs").write_text(
            "module.exports=" + json.dumps(RULES) + ";\n"
        )
        test_entries = sorted(n for n in names if TEST.search(n))
        knip_entries = sorted(
            set(
                entries
                + test_entries
                + [n for n in names if n == "tools/ash-descent/check.mjs"]
            )
        )
        config = {
            "entry": knip_entries,
            "project": ["ops/cloudflare/**/*.mjs", "tools/ash-descent/**/*.mjs"],
            "ignore": ["**/out-*/**", "**/node_modules/**"],
            "include": ["files", "exports", "duplicates", "unresolved"],
        }
        (dst / "knip.json").write_text(json.dumps(config))
        depbin = tool_path(tools, "depcruise")
        knipbin = tool_path(tools, "knip")
        version = {}
        for name, bin in [("depcruise", depbin), ("knip", knipbin)]:
            rc, stdout, _ = run(dst, [bin, "--version"])
            v = stdout.strip().split()[-1] if stdout.strip() else ""
            if rc or v != VERSIONS[name]:
                raise ValueError("unexpected ESM tool version: " + name)
            version[name] = v
        rc, stdout, _ = run(
            dst,
            [
                depbin,
                "--config",
                "depcruise.config.cjs",
                "--output-type",
                "json",
                *entries,
            ],
        )
        dep = json.loads(stdout)
        summary = dep.get("summary", {})
        errors = summary.get("error")
        violations = summary.get("violations")
        mods = dep.get("modules")
        if (
            type(errors) is not int
            or not isinstance(violations, list)
            or not isinstance(mods, list)
            or rc not in (0, summary.get("advisedExitCode", -1) % 256)
            or errors
            != sum(v.get("rule", {}).get("severity") == "error" for v in violations)
        ):
            raise ValueError("invalid dependency-cruiser result or tool failure")
        if not all(e in {m.get("source") for m in mods} for e in entries):
            raise ValueError("dependency-cruiser omitted entry root")
        krc, kout, _ = run(
            dst,
            [
                knipbin,
                "--config",
                "knip.json",
                "--reporter",
                "json",
                "--no-progress",
                "--no-suppressions",
            ],
        )
        kd = json.loads(kout)
        items = kd.get("issues")
        if not isinstance(items, list) or krc not in (0, 1):
            raise ValueError("invalid Knip result or tool failure")
        counts = collections.Counter()
        candidates = []
        for row in items:
            f = safe_rel(row.get("file"))
            for typ in ("files", "exports", "duplicates", "unresolved"):
                values = row.get(typ, [])
                if not isinstance(values, list):
                    raise ValueError("unexpected Knip issue format")
                counts[typ] += len(values)
                for v in values:
                    if f and isinstance(v, dict):
                        candidates.append(
                            {
                                "file": f,
                                "kind": typ,
                                "name": str(v.get("name", ""))[:160],
                                "line": v.get("line"),
                            }
                        )
        if bool(krc) != bool(sum(counts.values())):
            raise ValueError("Knip exit/result mismatch")
        deps = []
        for v in violations:
            if isinstance(v, dict):
                deps.append(
                    {
                        "rule": v.get("rule", {}).get("name"),
                        "from": safe_rel(v.get("from")),
                        "to": safe_rel(v.get("to")),
                        "severity": v.get("rule", {}).get("severity"),
                    }
                )
        return {
            "schema": 1,
            "kind": "ash-scoped-esm-audit",
            "versions": version,
            "scope": "explicit Cloudflare ESM production roots + Knip test roots; game concatenation excluded",
            "copied_source_files": len(names),
            "entrypoints": entries,
            "knip_entrypoints": knip_entries,
            "dependency_cruiser": {
                "exit_code": rc,
                "advised_exit_code": summary.get("advisedExitCode"),
                "modules": summary.get("totalCruised"),
                "dependencies": summary.get("totalDependenciesCruised"),
                "errors": errors,
                "rule_names": [r["name"] for r in RULES["forbidden"]],
                "violations": deps,
            },
            "knip": {
                "exit_code": krc,
                "status": "ADVISORY",
                "issue_counts": dict(sorted(counts.items())),
                "candidates": candidates,
            },
            "architecture": architecture(dep),
            "limits": [
                "No runtime code execution; static import only. Dynamic injection, patch templates, HTML and script globals may consume exports.",
                "Knip candidates are not unused proof; no auto deletion or package install in game.",
                "Temporary project excludes assets and local credentials. Only listed JS files copied.",
            ],
        }


def write_new(path, text):
    with open(path, "x", encoding="utf8") as f:
        f.write(text)


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root", default=ROOT)
    p.add_argument("--out")
    p.add_argument("--mermaid")
    p.add_argument("--drawio")
    p.add_argument("--gate", action="store_true")
    a = p.parse_args(argv)
    try:
        doc = audit(a.root)
        text = json.dumps(doc, indent=2, ensure_ascii=True) + "\n"
        if a.out:
            write_new(a.out, text)
        else:
            print(text, end="")
        if a.mermaid:
            write_new(a.mermaid, mermaid(doc["architecture"]))
        if a.drawio:
            write_new(a.drawio, drawio(doc["architecture"]))
        return 1 if a.gate and doc["dependency_cruiser"]["errors"] else 0
    except (ValueError, OSError, subprocess.SubprocessError) as e:
        print("ESM audit failed: " + str(e), file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
