#!/usr/bin/env python3
"""Bounded, read-only corroboration of canonical documentation at one Git commit.
Identifies exact repeated prose, explicit role URL variants, three.js version claims, and local paths.
All discrepancies are review candidates, not inferred factual contradictions.
"""

import argparse
import collections
import hashlib
from html.parser import HTMLParser
import json
import pathlib
import posixpath
import re
import sys
import unicodedata
import urllib.parse

import source_handoff

ROOT = pathlib.Path(__file__).resolve().parents[2]
CANONICAL = {
    "README.md",
    "README.tr.md",
    "AGENTS.md",
    "CLAUDE.md",
    "GEMINI.md",
    "docs/AGENT_QUICK.md",
    "docs/WEB_RELEASE.md",
}
PREFIXES = ("docs/studyo/", "tools/repo_excellence/")
VERSION = re.compile(r"\bthree\.js\s*(?:\*\*)?r(\d+)\b", re.I)
MDLINK = re.compile(r"!?\[([^\]\n]+)\]\(\s*(?:<([^>\n]+)>|([^\s)]+))[^)\n]*\)")


def folded(text):
    return "".join(
        c
        for c in unicodedata.normalize("NFKD", text.casefold())
        if not unicodedata.combining(c)
    ).replace("ı", "i")


def role(label):
    label = folded(label)
    if any(
        x in label
        for x in ("play the demo", "demoyu oyna", "public demo", "herkese acik demo")
    ):
        return "demo"
    if any(x in label for x in ("play in browser", "tarayicida oyna")):
        return "browser_beta"
    if any(x in label for x in ("owner preview", "sahip onizlemesi")):
        return "owner_preview"
    if any(x in label for x in ("approval dashboard", "onay paneli")):
        return "approval_dashboard"
    return None


def public_target(url):
    try:
        u = urllib.parse.urlsplit(url)
    except ValueError:
        return None
    if u.scheme not in ("http", "https") or not u.hostname or u.username or u.password:
        return None
    # Suppress query/fragment, which might contain credentials or owner state.
    return u.scheme.lower() + "://" + u.netloc.lower() + (u.path or "/")


class HtmlLinks(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.anchor = None
        self.rows = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        line = self.getpos()[0]
        if tag == "a" and attrs.get("href"):
            self.anchor = {"url": attrs["href"], "line": line, "label": []}
        if tag == "img":
            if attrs.get("src"):
                self.rows.append({"url": attrs["src"], "line": line, "label": ""})
            if self.anchor and attrs.get("alt"):
                self.anchor["label"].append(attrs["alt"])

    def handle_data(self, data):
        if self.anchor:
            self.anchor["label"].append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self.anchor:
            row = self.anchor
            self.rows.append(
                {
                    "url": row["url"],
                    "line": row["line"],
                    "label": " ".join(row["label"]),
                }
            )
            self.anchor = None


def prose_lines(text):
    fence = None
    for i, line in enumerate(text.splitlines(), 1):
        m = re.match(r"^\s*(`{3,}|~{3,})", line)
        if m:
            ch = m.group(1)[0]
            if fence is None:
                fence = ch
            elif fence == ch:
                fence = None
            continue
        if fence:
            continue
        # Retain line numbers but strip code examples and HTML-only lines from prose comparisons.
        clean = re.sub(r"`+[^`\n]*`+", "", line)
        yield i, clean


def local_html(doc, row, tree, dirs):
    raw = row["url"]
    try:
        u = urllib.parse.urlsplit(raw)
    except ValueError:
        return None
    if u.scheme or u.netloc or not u.path or u.path.startswith("/"):
        return None
    target = posixpath.normpath(
        posixpath.join(posixpath.dirname(doc), urllib.parse.unquote(u.path))
    )
    if target == ".." or target.startswith("../"):
        return None
    return {
        "doc": doc,
        "line": row["line"],
        "path": target,
        "status": "present"
        if target in tree or target in dirs or target == "."
        else "missing_candidate",
    }


def analyze(documents, tree, limit=150):
    dirs = {str(parent) for f in tree for parent in pathlib.PurePosixPath(f).parents}
    roles = collections.defaultdict(list)
    versions = []
    duplicates = collections.defaultdict(list)
    links = []
    for doc, text in documents.items():
        lines = list(prose_lines(text))
        clean_by_line = dict(lines)
        nonfenced = "\n".join(
            clean_by_line.get(i, "") for i in range(1, len(text.splitlines()) + 1)
        )
        parser = HtmlLinks()
        parser.feed(nonfenced)
        links.extend(source_handoff.docs_links(text, doc, tree))
        for r in parser.rows:
            local = local_html(doc, r, tree, dirs)
            if local:
                links.append(local)
            key = role(r["label"])
            dst = public_target(r["url"])
            if key and dst:
                roles[key].append({"doc": doc, "line": r["line"], "target": dst})
        for line_no, line in lines:
            for m in MDLINK.finditer(line):
                label = m.group(1)
                url = m.group(2) or m.group(3)
                key = role(label)
                dst = public_target(url)
                if key and dst:
                    roles[key].append({"doc": doc, "line": line_no, "target": dst})
            for m in VERSION.finditer(line):
                versions.append(
                    {"doc": doc, "line": line_no, "revision": "r" + m.group(1)}
                )
            norm = " ".join(re.sub(r"^[*\-\s]+", "", line).strip().casefold().split())
            if (
                len(norm) >= 45
                and len(norm.split()) >= 7
                and not norm.startswith(("#", "<", "|", ">", "http"))
            ):
                h = hashlib.sha256(norm.encode()).hexdigest()
                duplicates[h].append({"doc": doc, "line": line_no})
    repeated = [
        {"sha256": h, "occurrences": r}
        for h, r in duplicates.items()
        if len({x["doc"] for x in r}) > 1
    ]
    repeated.sort(key=lambda r: (-len(r["occurrences"]), r["sha256"]))
    variants = []
    for name, occ in sorted(roles.items()):
        targets = sorted({o["target"] for o in occ})
        if len(targets) > 1:
            variants.append({"role": name, "targets": targets, "occurrences": occ})
    version_variants = sorted({v["revision"] for v in versions})
    missing = [link for link in links if link["status"] == "missing_candidate"]
    return {
        "schema": 1,
        "kind": "ash-docs-claim-audit",
        "scope": "canonical docs only; read-only claims and path comparison, external URLs not fetched",
        "summary": {
            "documents": len(documents),
            "local_links": len(links),
            "missing_local_candidates": len(missing),
            "repeated_prose_groups": len(repeated),
            "role_variants": len(variants),
            "three_revision_variants": len(version_variants),
        },
        "roles": dict(sorted(roles.items())),
        "role_variant_candidates": variants,
        "three_revision_claims": versions,
        "repeated_prose_candidates": repeated[:limit],
        "missing_local_candidates": missing[:limit],
        "limits": [
            "Exact normalized single lines only, not semantic contradictions or equivalent translations.",
            "URL roles from explicit labels only; redirects, ownership and live availability not checked. Query and fragment redacted.",
            "Archive and autogenerated docs excluded. Markdown reference-style links, anchor targets and inline-code/path claims incomplete.",
            "Candidates are not permission to delete or rewrite docs.",
        ],
    }


def scan(root, ref="HEAD", limit=150):
    root = pathlib.Path(root).resolve()
    head = source_handoff.resolve(root, ref)
    raw = source_handoff.git(root, "ls-tree", "-rz", "--name-only", head)
    tree = {p.decode("utf8") for p in raw.split(b"\0") if p}
    names = sorted(
        p
        for p in tree
        if p.endswith(".md") and (p in CANONICAL or p.startswith(PREFIXES))
    )
    documents = {}
    skips = []
    for name in names:
        raw = source_handoff.git(root, "show", head + ":" + name)
        if len(raw) > 1024 * 1024:
            skips.append({"doc": name, "reason": "size limit"})
            continue
        try:
            documents[name] = raw.decode("utf8")
        except UnicodeDecodeError:
            skips.append({"doc": name, "reason": "invalid UTF-8"})
    r = analyze(documents, tree, limit)
    r["head"] = head
    r["skips"] = skips
    return r


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root", default=ROOT)
    p.add_argument("--ref", default="HEAD")
    p.add_argument("--out")
    a = p.parse_args(argv)
    try:
        r = scan(a.root, a.ref)
        text = json.dumps(r, indent=2, ensure_ascii=True) + "\n"
        if a.out:
            with open(a.out, "x", encoding="utf8") as f:
                f.write(text)
            print(json.dumps(r["summary"]))
        else:
            print(text, end="")
        return 0
    except (ValueError, OSError) as e:
        print("docs audit failed: " + str(e), file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
