#!/usr/bin/env python3
"""Check relative Markdown and HTML links in the repository's handoff docs."""
import argparse
from collections import Counter
from functools import lru_cache
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urlsplit

DEFAULT_DOCS = (
    "README.md", "README.tr.md", "AGENTS.md", "editor/README.md",
    "docs/AGENT_QUICK.md", "docs/WEB_RELEASE.md", "docs/studyo/GITHUB_BAKIM.md",
    "docs/studyo/GITHUB_UC_HAT.md",
)
FENCE = re.compile(r"^ {0,3}(`{3,}|~{3,})(.*)$")
INLINE_CODE = re.compile(r"(`+).*?\1")
INLINE_LINK = re.compile(r"!?\[[^\]\n]*\]\(\s*(?:<([^<>\n]+)>|((?:[^\s()]|\([^\s()]*\))+))")
REFERENCE = re.compile(r"^ {0,3}\[[^\]\n]+\]:\s*(?:<([^<>]+)>|(\S+))")
HEADING = re.compile(r"^ {0,3}#{1,6}[ \t]+(.+?)\s*#*\s*$")
SETEXT = re.compile(r"^ {0,3}(?:=+|-+)\s*$")


class HtmlLinks(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links = []
        self.ids = set()
        self.ignore = []

    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style", "code", "pre"}:
            self.ignore.append(tag)
        if self.ignore:
            return
        for key, value in attrs:
            if value and key in {"href", "src"}:
                self.links.append((self.getpos()[0], value))
            if value and (key == "id" or (key == "name" and tag == "a")):
                self.ids.add(value)

    def handle_endtag(self, tag):
        if self.ignore and tag == self.ignore[-1]:
            self.ignore.pop()


def markdown_lines(content):
    fence = None
    for line in content.splitlines():
        match = FENCE.match(line)
        if match:
            marker, suffix = match.groups()
            if fence and marker[0] == fence[0] and len(marker) >= len(fence) and not suffix.strip():
                fence = None
                yield ""
                continue
            if not fence:
                fence = marker
                yield ""
                continue
        yield "" if fence else line


def strip_comments(s):
    return re.sub(r"<!--.*?-->", lambda x: "\n" * x.group(0).count("\n"), s, flags=re.S)


def parse(content):
    lines = list(markdown_lines(strip_comments(content)))
    clean = [INLINE_CODE.sub("", line) for line in lines]
    parser = HtmlLinks()
    parser.feed("\n".join(clean))
    links = parser.links
    for n, line in enumerate(clean, 1):
        matches = [(m[1] or m[2]) for m in INLINE_LINK.finditer(line)]
        if m := REFERENCE.match(line):
            matches.append(m[1] or m[2])
        links.extend((n, unescape(target)) for target in matches)
    return lines, links, parser


def slug(title):
    title = re.sub(r"!?\[([^\]]+)\]\([^)]*\)", r"\1", title)
    title = unescape(re.sub(r"<[^>]+>", "", title)).lower().strip()
    return re.sub(r"[^\w -]", "", title).replace(" ", "-")


def anchors(path):
    if path.suffix.lower() in {".html", ".htm"}:
        parser = HtmlLinks()
        parser.feed(path.read_text(encoding="utf-8"))
        return parser.ids
    lines, _, parser = parse(path.read_text(encoding="utf-8"))
    headings = []
    for i, line in enumerate(lines):
        if match := HEADING.match(line):
            headings.append(match[1])
        elif i and SETEXT.fullmatch(line) and lines[i-1].strip() and not HEADING.match(lines[i-1]):
            headings.append(lines[i-1])
    seen = Counter()
    context = set(parser.ids)
    # Explicit IDs are not auto-numbered; GitHub numbers Markdown headings.
    for title in headings:
        mark = slug(title)
        if not mark:
            continue
        n = seen[mark]
        candidate = mark if n == 0 else f"{mark}-{n}"
        while candidate in context:
            n += 1
            candidate = f"{mark}-{n}"
        seen[mark] = n+1
        context.add(candidate)
    return context


def make_checker(root):
    @lru_cache()
    def names(directory):
        return frozenset(p.name for p in directory.iterdir())

    @lru_cache()
    def cached_anchors(path):
        return anchors(path)

    def check(doc, raw):
        try:
            uri = urlsplit(raw)
        except ValueError:
            return "geçersiz adres"
        if uri.scheme or uri.netloc or uri.path.startswith("/") or not raw:
            return None  # deliberately no external HTTP or root-relative site paths
        parts = list(doc.relative_to(root).parts[:-1])
        for item in unquote(uri.path).split("/"):
            if item in {"", "."}:
                continue
            if item == "..":
                if not parts:
                    return "depo dışına çıkıyor"
                parts.pop()
            else:
                parts.append(item)
        target = doc if not uri.path else root
        if uri.path:
            for part in parts:
                if not target.is_dir() or part not in names(target):
                    return "hedef yok veya harf büyüklüğü farklı"
                target = target / part
                if not target.resolve().is_relative_to(root):
                    return "depo dışına çıkıyor"
        if not target.exists():
            return "hedef yok"
        if uri.fragment and target.is_file() and target.suffix.lower() in {".md", ".markdown", ".html", ".htm"}:
            anchor = unquote(uri.fragment).split(":~:", 1)[0]
            if anchor and anchor not in cached_anchors(target):
                return "başlık veya bağlantı işareti bulunamadı"
        return None
    return check


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    ap.add_argument("docs", nargs="*", default=DEFAULT_DOCS)
    args = ap.parse_args(argv)
    root = args.root.resolve()
    check = make_checker(root)
    count = errors = 0
    for name in args.docs:
        doc = (root / name).resolve()
        if not doc.is_relative_to(root) or not doc.is_file():
            print(f"{name}: belge bulunamadı veya depo dışında", file=sys.stderr)
            errors += 1
            continue
        _, links, _ = parse(doc.read_text(encoding="utf-8"))
        for line, target in sorted(set(links)):
            count += 1
            if error := check(doc, target):
                print(f"{name}:{line}: {error}: {target}", file=sys.stderr)
                errors += 1
    print(f"{len(args.docs)} belge · {count} bağlantı hedefi · {errors} hata")
    return int(bool(errors))


if __name__ == "__main__":
    raise SystemExit(main())
