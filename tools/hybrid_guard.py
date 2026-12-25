#!/usr/bin/env python3
"""Read-only integration preflight for two agents' branches. Fetch explicitly first.
A green report is not approval to merge: run tests and recheck main before publishing.
"""
import argparse
import collections
import json
import re
import subprocess
import sys
import unicodedata

GENERATED = {"index.html", "editor/index.html", "docs/oto/CHANGELOG.md",
             "docs/oto/HOOKS.md", "docs/oto/MODULES.md"}
RESERVATION = re.compile(r"docs/plan/sonek/(\d+)\.txt$")
MODULE = re.compile(r"(\d{3,})[a-z]?_.*\.js$")


class GuardError(Exception):
    pass


def git(*args, cwd=None, allowed=(0,)):
    r = subprocess.run(["git", *args], cwd=cwd, capture_output=True, timeout=60)
    if r.returncode not in allowed:
        raise GuardError(f"git {args[0]}: gerekli commit/dal bilgisi yok; fetch ve tekrar dene")
    return r


def rev(ref, cwd):
    return git("rev-parse", "--verify", "--end-of-options", ref + "^{commit}", cwd=cwd).stdout.decode().strip()


def tree(ref, cwd):
    result = {}
    for row in git("ls-tree", "-rz", ref, cwd=cwd).stdout.split(b"\0"):
        if not row:
            continue
        head, name = row.split(b"\t", 1)
        mode, kind, sha = head.decode().split()
        result[name.decode("utf-8", "surrogateescape")] = (mode, kind, sha)
    return result


def changed(base, tip):
    return {p for p in base.keys() | tip.keys() if base.get(p) != tip.get(p)}


def key(p):
    return unicodedata.normalize("NFC", p).casefold()


def intersects(a, b):
    a, b = key(a), key(b)
    return a == b or a.startswith(b + "/") or b.startswith(a + "/")


def suffixes(paths):
    m = collections.defaultdict(set)
    for p in paths:
        if p.startswith("src/js/x/"):
            match = MODULE.fullmatch(p.rsplit("/", 1)[-1])
            if match:
                m[match[1]].add(p)
    return m


def read_claims(ref, cwd):
    commit = rev(ref, cwd)
    try:
        doc = json.loads(git("show", commit + ":claims.json", cwd=cwd).stdout)
        if doc["version"] != 1 or not isinstance(doc["claims"], dict):
            raise ValueError("schema")
        for c in doc["claims"].values():
            if not isinstance(c["branch"], str) or not isinstance(c["paths"], list) or not all(isinstance(p, str) and p for p in c["paths"]):
                raise ValueError("schema")
    except (ValueError, KeyError, TypeError) as exc:
        raise GuardError("kilit şeması doğrulanamadı") from exc
    return commit, doc["claims"]


def inspect(main_ref, branch_ref, locks_ref="origin/ops/ajan-kilitleri", cwd=None):
    main, branch = rev(main_ref, cwd), rev(branch_ref, cwd)
    lock_sha, claims = read_claims(locks_ref, cwd)
    common = git("merge-base", main, branch, cwd=cwd, allowed=(0, 1)).stdout.decode().strip()
    if not common:
        raise GuardError("ortak ata yok; sığ geçmişi genişlet, kör birleştirme yapma")
    base, mt, bt = (tree(r, cwd) for r in (common, main, branch))
    mc, bc = changed(base, mt), changed(base, bt)
    source = bc - GENERATED
    identical = sorted(p for p in source if mt.get(p) == bt.get(p))
    pending = source - set(identical)
    overlaps = sorted(p for p in pending if p in mc)
    reservations = [p for p in overlaps if RESERVATION.fullmatch(p)]
    added = {p for p in pending if p not in base and p in bt}
    main_suffix = suffixes(mt)
    suffix_review = []
    for num, paths in sorted(suffixes(added).items(), key=lambda x: int(x[0])):
        # A new file using an established number is not necessarily wrong
        # (a multi-file module can grow); it needs explicit human/agent review.
        others = main_suffix.get(num, set()) - paths
        if others:
            suffix_review.append({"suffix": num, "main": sorted(others), "branch": sorted(paths)})
    aliases = collections.defaultdict(list)
    for p in mt:
        aliases[key(p)].append(p)
    case_aliases = [{"branch": p, "main": sorted(q for q in aliases[key(p)] if q != p)}
                    for p in sorted(added) if any(q != p for q in aliases[key(p)])]
    branch_name = branch_ref.removeprefix("refs/remotes/").removeprefix("origin/").removeprefix("refs/heads/")
    own, locks = [], []
    for name, claim in sorted(claims.items()):
        if claim["branch"] == branch_name:
            own.append(name)
        else:
            hits = sorted(p for p in pending if any(intersects(p, x) for x in claim["paths"]))
            if hits:
                locks.append({"claim": name, "paths": hits})
    flags = []
    if own: flags.append("active_branch_claim")
    if locks: flags.append("other_lock_overlap")
    if overlaps: flags.append("three_way_content_overlap")
    if reservations: flags.append("reservation_conflict")
    if suffix_review: flags.append("suffix_review")
    if case_aliases: flags.append("case_alias")
    if pending and all(RESERVATION.fullmatch(p) for p in pending): flags.append("reservation_only")
    if not pending:
        status = "already_in_main" if common == branch else "no_distinct_source"
    else:
        status = "review_required" if flags else "candidate_requires_tests"
    return {"main": main, "branch": branch, "base": common, "locks_sha": lock_sha,
            "status": status, "flags": flags, "source_changes": len(source),
            "equivalent_paths": identical, "pending_paths": sorted(pending),
            "generated_paths": sorted(bc & GENERATED), "overlap_paths": overlaps,
            "reservation_conflicts": reservations, "suffix_review": suffix_review,
            "case_aliases": case_aliases, "branch_claims": own, "other_claims": locks}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("branch", nargs="+", help="fetched local or remote-tracking refs")
    p.add_argument("--main", default="origin/main")
    p.add_argument("--locks", default="origin/ops/ajan-kilitleri")
    p.add_argument("--json", action="store_true")
    a = p.parse_args()
    blocked = False
    for branch in a.branch:
        try:
            r = inspect(a.main, branch, a.locks)
        except (GuardError, subprocess.TimeoutExpired) as exc:
            print(f"{branch}: {exc}", file=sys.stderr); blocked = True; continue
        if a.json:
            print(json.dumps(r, ensure_ascii=True))
        else:
            print(f"{branch}: {r['status']} · {len(r['pending_paths'])} farklı kaynak, "
                  f"{len(r['equivalent_paths'])} eşdeğer · {', '.join(r['flags']) or 'doğrudan çakışma sinyali yok'}")
            for item in r["suffix_review"]:
                print("  sonek", item["suffix"], "main:", ", ".join(item["main"]), "dal:", ", ".join(item["branch"]))
            for x in r["reservation_conflicts"]:
                print("  rezervasyon:", x)
            for x in r["other_claims"]:
                print("  kilit:", x["claim"], ", ".join(x["paths"][:5]))
        blocked |= r["status"] == "review_required"
    return 2 if blocked else 0


if __name__ == "__main__":
    sys.exit(main())
