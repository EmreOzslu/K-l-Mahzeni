#!/usr/bin/env python3
"""Read-only inventory and local-link audit of every tracked Markdown document.

Use immutable Git blobs, not worktree files; no external URL is opened.
Historical documents may intentionally point at removed files. The report is
advisory and never automatically rewrites or deletes anything.
"""
from __future__ import annotations
import argparse
from collections import Counter
import hashlib
from pathlib import Path
import json
import re
import subprocess
import sys
import tempfile
from urllib.parse import urlsplit,unquote

ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/"tools"))
import repo_links

SHA=re.compile(r"^[0-9a-f]{40}$")
DOC_EXT={".md",".markdown"}
ANCHOR_EXT=DOC_EXT|{".html",".htm"}
MAX_BLOB=24*1024*1024


def git(repo,*args):
    import os
    r=subprocess.run(["git","-C",str(repo),*args],capture_output=True,timeout=90,
                     env={**os.environ,"GIT_NO_REPLACE_OBJECTS":"1","GIT_TERMINAL_PROMPT":"0"})
    if r.returncode:
        raise ValueError("Git snapshot unavailable")
    return r.stdout


def audit(repo,sha):
    repo=Path(repo).resolve()
    if not SHA.fullmatch(sha) or git(repo,"rev-parse","--verify",sha+"^{commit}").decode().strip()!=sha:
        raise ValueError("exact commit SHA required")
    entries={}
    dirs={""}
    for row in git(repo,"ls-tree","-rz",sha).split(b"\0"):
        if not row:continue
        header,name=row.split(b"\t",1)
        mode,kind,oid=header.decode().split()
        path=name.decode("utf-8","strict")
        if path in entries or path.startswith("/") or any(s in ("",".","..") for s in path.split("/")):
            raise ValueError("invalid tree path")
        entries[path]=(mode,kind,oid)
        parts=path.split("/")
        dirs.update("/".join(parts[:i]) for i in range(1,len(parts)))
    def text(name):
        mode,kind,oid=entries[name]
        if kind!="blob" or mode not in ("100644","100755"):
            raise ValueError("not regular tracked blob")
        data=git(repo,"cat-file","blob",oid)
        if len(data)>MAX_BLOB:raise ValueError("blob too large")
        if hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()!=oid:raise ValueError("blob hash mismatch")
        return data.decode("utf-8","strict")
    docs=sorted(n for n in entries if Path(n).suffix.lower() in DOC_EXT)
    results=Counter();categories=Counter();issues=[];skipped=[]
    anchor_cache={}
    with tempfile.TemporaryDirectory(prefix="ash-doc-anchors-") as td:
        def anchors(name):
            if name not in anchor_cache:
                q=Path(td)/("anchor"+Path(name).suffix.lower())
                q.write_text(text(name),encoding="utf-8")
                anchor_cache[name]=repo_links.anchors(q)
            return anchor_cache[name]
        def resolve(doc,raw):
            try:uri=urlsplit(raw)
            except ValueError:return "malformed",None
            if uri.scheme or uri.netloc or uri.path.startswith("/") or not raw:
                return "external_or_root_skipped",None
            parts=doc.split("/")[:-1]
            for item in unquote(uri.path).split("/"):
                if item in ("","."):continue
                if item=="..":
                    if not parts:return "outside_repo",None
                    parts.pop()
                else:parts.append(item)
            target=doc if not uri.path else "/".join(parts)
            if target not in entries and target not in dirs:
                return "missing_or_case",target
            if target in entries and entries[target][0] not in ("100644","100755"):
                return "nonregular_target",target
            if uri.fragment and target in entries and Path(target).suffix.lower() in ANCHOR_EXT:
                anchor=unquote(uri.fragment).split(":~:")[0]
                try:
                    if anchor and anchor not in anchors(target):return "anchor_missing",target
                except (ValueError,UnicodeError):return "anchor_unavailable",target
            return "valid",target
        for doc in docs:
            try:content=text(doc)
            except (ValueError,UnicodeError):
                skipped.append(doc);continue
            _,links,_=repo_links.parse(content);results["scanned_docs"]+=1
            for line,raw in sorted(set(links)):
                state,target=resolve(doc,raw);results[state]+=1
                if state not in ("valid","external_or_root_skipped"):
                    group="archive_or_research" if doc.startswith(("docs/arsiv/","docs/ashengine/","docs/fikir/")) else "other"
                    categories[group]+=1
                    # Only local target path, never raw query text, external
                    # URL, or document content. Avoid unbounded notes.
                    issues.append({"doc":doc,"line":line,"state":state,"target":target,"category":group})
    return {"schema":1,"commit":sha,"tracked_markdown":len(docs),"counts":dict(results),
            "issue_categories":dict(categories),"issues":issues,"skipped_docs":skipped,
            "external_requests":0,"writes":0,"automatic_repair":False}


def compare_issues(base,head):
    def counts(row):
        return Counter((x["doc"],x["state"],x["target"] or "") for x in row["issues"])
    old,new=counts(base),counts(head)
    added=[{"doc":doc,"state":state,"target":target,"count":n}
           for (doc,state,target),n in sorted((new-old).items())]
    hard={"missing_or_case","outside_repo","nonregular_target","malformed"}
    return {"base":base["commit"],"added":added,
            "new_path_errors":sum(x["count"] for x in added if x["state"] in hard),
            "new_anchor_reviews":sum(x["count"] for x in added if x["state"] not in hard),
            "incomplete":bool(base["skipped_docs"] or head["skipped_docs"])}


def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--repo",type=Path,default=ROOT)
    p.add_argument("--sha",required=True);p.add_argument("--out",type=Path)
    p.add_argument("--base");p.add_argument("--gate",action="store_true")
    a=p.parse_args()
    try:
        x=audit(a.repo,a.sha)
        if a.gate and not a.base:raise ValueError("gate requires exact baseline SHA")
        if a.base:x["comparison"]=compare_issues(audit(a.repo,a.base),x)
        if a.out:
            with a.out.open("x",encoding="utf-8") as f:json.dump(x,f,ensure_ascii=False,indent=2)
        print(json.dumps({k:v for k,v in x.items() if k not in ("issues","skipped_docs")},ensure_ascii=False))
    except (OSError,ValueError,UnicodeError) as e:
        print("Documentation audit:",type(e).__name__,file=sys.stderr);return 2
    return int(a.gate and (x["comparison"]["new_path_errors"] or x["comparison"]["incomplete"])!=0)

if __name__=="__main__":
    sys.exit(main())
