#!/usr/bin/env python3
"""Rank a SHA-bound remote branch/claim snapshot; never merge, expire or delete.

Input is an explicit JSON snapshot: main, locks, all advertised refs, claims,
and optional comparisons obtained against exact base/head SHAs. Missing or
incomplete API evidence remains unknown; a clean comparison is not a test.
"""
import argparse
import json
import re
import sys
import unicodedata
from collections import Counter
from collections.abc import Mapping
from datetime import datetime

SHA = re.compile(r"^[0-9a-f]{40}$")
GENERATED = {"index.html", "editor/index.html", "docs/oto/CHANGELOG.md",
             "docs/oto/HOOKS.md", "docs/oto/MODULES.md"}


def key(path):
    return unicodedata.normalize("NFC", path).casefold()


def intersects(a, b):
    a, b = key(a), key(b)
    return a == b or a.startswith(b + "/") or b.startswith(a + "/")


def valid_sha(value):
    return isinstance(value, str) and bool(SHA.fullmatch(value))


def triage(data):
    main, locks, refs, claims, compares = (data[k] for k in
                                          ("main", "locks", "refs", "claims", "compares"))
    if not all(isinstance(x, Mapping) for x in (refs, claims, compares)):
        raise ValueError("snapshot mapping missing")
    if not valid_sha(main) or not valid_sha(locks) or refs.get("main") != main or refs.get("ops/ajan-kilitleri") != locks:
        raise ValueError("snapshot main/lock refs mismatch")
    if any(not isinstance(b, str) or not valid_sha(s) for b,s in refs.items()):
        raise ValueError("invalid advertised ref")
    for code, c in claims.items():
        if not isinstance(c.get("branch"), str) or not c["branch"] or not isinstance(c.get("paths"), list) or not c["paths"] or not all(isinstance(p, str) and p and not p.startswith("/") and ".." not in p.split("/") for p in c["paths"]):
            raise ValueError("invalid claim: " + code)
    active = {c["branch"] for c in claims.values()}
    rows = []
    for b in sorted(active | (set(refs) - {"main", "ops/ajan-kilitleri"})):
        tip = refs.get(b)
        owner = sorted(k for k,c in claims.items() if c["branch"] == b)
        c = compares.get(b) or {}
        state = "uncompared"
        ahead = behind = None
        foreign = []
        outside = []
        files_complete = False
        tip_time = None
        ci = "unknown"
        if tip is None:
            state = "missing_ref_keep_claim"
        elif tip == main:
            state = "exact_main"
            ahead = behind = 0
        elif c and c.get("base_sha") == main and c.get("head_sha") == tip and valid_sha(c.get("merge_base")) and type(c.get("ahead")) is int and type(c.get("behind")) is int and min(c["ahead"],c["behind"]) >= 0:
            ahead, behind = c["ahead"], c["behind"]
            try:
                ts=datetime.fromisoformat(c.get("tip_time") or "")
                if ts.tzinfo is not None:
                    tip_time=ts.isoformat()
            except (ValueError,TypeError):
                pass
            states=c.get("workflow_states") or []
            if isinstance(states,list) and all(isinstance(w,Mapping) for w in states):
                if any(w.get("conclusion") in ("failure","timed_out","action_required","startup_failure") for w in states):
                    ci="failure_observed"
                elif any(w.get("status") != "completed" for w in states):
                    ci="pending_observed"
                elif states and all(w.get("conclusion") == "success" for w in states):
                    ci="success_observed_not_merge_gate"
            if ahead == 0 and c["merge_base"] == tip and c.get("status") in ("behind","identical"):
                state = "ancestor_review_archive"
            elif ahead > 0 and behind == 0 and c["merge_base"] == main and c.get("status") == "ahead":
                state = "ahead_requires_tests"
            elif ahead > 0 and behind > 0 and c.get("status") == "diverged" and c["merge_base"] not in (main,tip):
                state = "diverged_requires_review"
            # GitHub comparison file list caps at 300; never treat absence of
            # conflict in an incomplete list as clearance.
            paths = c.get("files")
            files_complete = (isinstance(paths,list) and len(paths) < 300 and
                              (ahead == 0 or bool(paths)) and not c.get("too_large") and
                              all(isinstance(p,str) and p for p in paths))
            if files_complete and ahead:
                source = set(paths) - GENERATED
                scopes = [p for k in owner for p in claims[k]["paths"]]
                outside = sorted(p for p in source if scopes and not any(key(p)==key(q) or key(p).startswith(key(q)+"/") for q in scopes))
                foreign = sorted(k for k,v in claims.items() if k not in owner and any(intersects(p,q) for p in source for q in v["paths"]))
        # Landing candidates with more distinct work and active overlaps need
        # investigation before older, completely merged branches. Never auto-land.
        rank = (0 if foreign or outside else 1 if state == "diverged_requires_review" else
                2 if state == "ahead_requires_tests" else 3 if owner and state in
                ("missing_ref_keep_claim","uncompared") else 4 if state in
                ("exact_main","ancestor_review_archive") else 5)
        rows.append({"branch":b,"tip":tip,"claims":owner,"state":state,"ahead":ahead,
                     "behind":behind,"tip_time":tip_time,"push_ci":ci,"files_complete":files_complete,"foreign_claims":foreign,
                     "outside_own_paths":outside,"review_priority":rank})
    rows.sort(key=lambda r:(r["review_priority"], {"failure_observed":0,"pending_observed":1,"unknown":2,"success_observed_not_merge_gate":3}[r["push_ci"]], -(r["ahead"] or 0), r["behind"] if r["behind"] is not None else 10**12,r["tip_time"] or "9999",r["branch"]))
    return {"main":main,"locks":locks,"advertised":len(refs),"claimed":len(claims),
            "states":dict(sorted(Counter(r["state"] for r in rows).items())),
            "claim_states":dict(sorted(Counter(r["state"] for r in rows if r["claims"]).items())),
            "rows":rows,"auto_merge":False,"auto_delete":False,"auto_release":False}


def cli():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("snapshot")
    parser.add_argument("--claimed-only",action="store_true")
    args=parser.parse_args()
    try:
        with open(args.snapshot,encoding="utf-8") as fp:
            out=triage(json.load(fp))
        if args.claimed_only:
            out["rows"]=[r for r in out["rows"] if r["claims"]]
        print(json.dumps(out,ensure_ascii=False,indent=2))
    except (OSError,ValueError,KeyError,TypeError,AttributeError) as exc:
        print("Invalid snapshot:",str(exc),file=sys.stderr)
        return 2
    return 0


if __name__=="__main__":
    sys.exit(cli())
