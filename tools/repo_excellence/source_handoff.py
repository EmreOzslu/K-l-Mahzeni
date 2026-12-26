#!/usr/bin/env python3
"""Create a concise, factual handoff/release-note draft from two explicit Git commits.
Read-only; never commit, publish, run tests, or infer gameplay claims from filenames.
"""

import argparse
import collections
import json
import pathlib
import posixpath
import re
import subprocess
import sys
import urllib.parse

SCHEMA = 1
GENERATED = {
    "index.html",
    "editor/index.html",
    "docs/oto/CHANGELOG.md",
    "docs/oto/HOOKS.md",
    "docs/oto/MODULES.md",
}
LINK = re.compile(r"!?\[[^\]\n]*\]\(\s*(?:<([^>\n]+)>|([^\s)]+))[^)\n]*\)")
SHA = re.compile(r"^[0-9a-f]{40}(?:[0-9a-f]{24})?$")


def git(root, *args, allowed=(0,)):
    p = subprocess.run(["git", "-C", str(root), *args], capture_output=True, timeout=30)
    if p.returncode not in allowed:
        raise ValueError("git command failed: " + args[0])
    return p.stdout


def resolve(root, ref):
    sha = (
        git(root, "rev-parse", "--verify", "--end-of-options", ref + "^{commit}")
        .decode()
        .strip()
    )
    if not SHA.fullmatch(sha):
        raise ValueError("Invalid commit")
    return sha


def changes(raw):
    fields = raw.split(b"\0")
    rows = []
    i = 0
    while i < len(fields) and fields[i]:
        st = fields[i].decode("ascii")
        i += 1
        if not re.fullmatch(r"[ACDMRTUXB][0-9]*", st):
            raise ValueError("Invalid Git status")
        if i >= len(fields) or not fields[i]:
            raise ValueError("Missing changed path")
        old = fields[i].decode("utf-8", "surrogateescape")
        i += 1
        if st[0] in "RC":
            if i >= len(fields) or not fields[i]:
                raise ValueError("Missing rename/copy destination")
            new = fields[i].decode("utf-8", "surrogateescape")
            i += 1
        else:
            new = old
        rows.append(
            {"status": st, "old_path": old if st[0] in "DRC" else None, "path": new}
        )
    return rows


def domain(path):
    if path in GENERATED:
        return "generated"
    if path.startswith("src/js/"):
        return "game-js"
    if path.startswith("src/css/") or path == "src/style.css":
        return "ui-css"
    if path.startswith("src/"):
        return "game-other"
    if path.startswith(("ops/", "firestore.rules")):
        return "server"
    if path.startswith("android/"):
        return "android"
    if path.startswith("assets/"):
        return "assets"
    if path.startswith(".github/workflows/"):
        return "ci"
    if path.startswith("tools/tests/") or re.search(
        r"(?:^|/)(?:test_|[^/]+_test\.|[^/]+\.test\.)", path
    ):
        return "tests"
    if path.startswith("tools/"):
        return "tools"
    if path.startswith("docs/") or path.endswith(".md"):
        return "docs"
    if path.startswith("vendor/"):
        return "vendor"
    return "other"


def docs_links(text, rel, tree):
    result = []
    fence = None
    for line_no, line in enumerate(text.splitlines(), 1):
        marker = re.match(r"^\s*(`{3,}|~{3,})", line)
        if marker:
            mark = marker.group(1)
            if not fence:
                fence = mark[0]
            elif fence == mark[0]:
                fence = None
            continue
        if fence:
            continue
        # Ignore inline code rather than reporting examples as real links.
        line = re.sub(r"`+[^`\n]*`+", "", line)
        for m in LINK.finditer(line):
            raw = m.group(1) or m.group(2)
            u = urllib.parse.urlsplit(raw)
            if u.scheme or u.netloc or not u.path or u.path.startswith("/"):
                continue
            target = posixpath.normpath(
                posixpath.join(posixpath.dirname(rel), urllib.parse.unquote(u.path))
            )
            if target == ".." or target.startswith("../"):
                continue
            if (
                target in tree
                or target == "."
                or any(p.startswith(target.rstrip("/") + "/") for p in tree)
            ):
                state = "present"
            else:
                state = "missing_candidate"
            result.append(
                {"doc": rel, "line": line_no, "path": target, "status": state}
            )
    return result


def handoff(root, base, head, limit=100):
    root = pathlib.Path(root).resolve()
    a = resolve(root, base)
    b = resolve(root, head)
    # One explicit tree-to-tree comparison. The caller decides whether base is the merged ancestor.
    rows = changes(
        git(root, "diff", "--name-status", "-z", "--find-renames", a, b, "--")
    )
    counts = collections.Counter()
    groups = collections.defaultdict(list)
    docs = []
    risk = set()
    for row in rows:
        d = domain(row["path"])
        counts[d] += 1
        groups[d].append(row)
        # A rename can cross boundaries. Include old domain in risk, not in change count.
        risks = {d, domain(row["old_path"]) if row["old_path"] else d}
        risk.update(
            x
            for x in risks
            if x
            in (
                "game-js",
                "game-other",
                "server",
                "android",
                "assets",
                "vendor",
                "ui-css",
                "ci",
            )
        )
        if row["status"][0] != "D" and row["path"].endswith(".md") and d != "generated":
            docs.append(row["path"])
    tracked = {
        p.decode("utf-8", "surrogateescape")
        for p in git(root, "ls-tree", "-rz", "--name-only", b).split(b"\0")
        if p
    }
    references = []
    doc_skips = []
    for doc in sorted(set(docs))[:limit]:
        if doc.startswith(("docs/arsiv/", "docs/oto/")):
            doc_skips.append({"doc": doc, "reason": "archive/generated"})
            continue
        raw = git(root, "show", b + ":" + doc)
        if len(raw) > 1024 * 1024:
            doc_skips.append({"doc": doc, "reason": "size budget"})
            continue
        try:
            references.extend(docs_links(raw.decode("utf8"), doc, tracked))
        except UnicodeDecodeError:
            doc_skips.append({"doc": doc, "reason": "invalid UTF-8"})
    missing = [x for x in references if x["status"] == "missing_candidate"]
    return {
        "schema": SCHEMA,
        "kind": "ash-source-handoff",
        "base": a,
        "head": b,
        "scope": "exact Git tree diff, no source changes; draft only",
        "changed_paths": len(rows),
        "domain_counts": dict(sorted(counts.items())),
        "groups": {k: v[:limit] for k, v in sorted(groups.items())},
        "per_group_limit": limit,
        "groups_truncated": sorted(k for k, v in groups.items() if len(v) > limit),
        "review_domains": sorted(risk),
        "docs": {
            "changed_markdown": len(docs),
            "scanned": min(len(set(docs)), limit) - len(doc_skips),
            "skips": doc_skips,
            "links_found": len(references),
            "missing_link_candidates": missing[:limit],
            "missing_total": len(missing),
            "partial": len(set(docs)) > limit or bool(doc_skips),
        },
        "test_status": "NOT_RUN",
        "release_status": "NOT_PUBLISHED",
        "limits": [
            "Changed filenames indicate review scope, not functional behavior.",
            "Markdown link check covers inline local paths in changed docs only; anchors, reference-style links and external URLs not validated.",
            "Runtime behavior/test and release proof must be attached separately.",
        ],
    }


def markdown(doc):
    o = [
        "# Ashbelow · Devir / sürüm notu taslağı",
        "",
        f"`{doc['base'][:12]}` → `{doc['head'][:12]}` · {doc['changed_paths']} değişen yol.",
        "",
        "| Alan | Dosya |",
        "|---|---:|",
    ]
    for d, n in doc["domain_counts"].items():
        o.append(f"| {d} | {n} |")
    sample = []
    for d in sorted(doc["groups"], key=lambda x: (x not in doc["review_domains"], x)):
        for row in doc["groups"][d][:3]:
            if len(sample) >= 12:
                break
            safe = row["path"].replace("`", "'").replace("\n", " ").replace("\r", " ")
            sample.append(f"- {row['status']} `{safe}` ({d})")
    if sample:
        o += ["", "Değişen önemli yollar (en fazla 12; tümü JSON raporunda):", *sample]
    o += [
        "",
        "İnceleme alanları: " + (", ".join(doc["review_domains"]) or "yok"),
        f"Değişen belgelere ait {doc['docs']['links_found']} yerel bağlantı; {doc['docs']['missing_total']} şüpheli hedef.",
        "",
        "**Test:** çalıştırılmadı. **Yayın:** bu araç yayın yapmaz.",
        "Davranış, cihaz FPS veya kayıt güvenliği bu farktan çıkarılamaz.",
        "",
    ]
    return "\n".join(o)


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root", default=pathlib.Path(__file__).resolve().parents[2])
    p.add_argument("--base", required=True)
    p.add_argument("--head", default="HEAD")
    p.add_argument("--limit", type=int, default=100)
    p.add_argument("--markdown", action="store_true")
    p.add_argument("--out")
    a = p.parse_args(argv)
    try:
        if not 1 <= a.limit <= 500:
            raise ValueError("limit must be 1..500")
        d = handoff(a.root, a.base, a.head, a.limit)
        result = (
            markdown(d)
            if a.markdown
            else json.dumps(d, indent=2, ensure_ascii=True) + "\n"
        )
        if a.out:
            with open(a.out, "x", encoding="utf8") as f:
                f.write(result)
        else:
            print(result, end="")
        return 0
    except (ValueError, OSError, subprocess.SubprocessError) as err:
        print("handoff failed: " + str(err), file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
