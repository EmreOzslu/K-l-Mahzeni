#!/usr/bin/env python3
"""Read-only candidate pinning plan for reviewed official GitHub Action release tags."""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile

import workflow_security as ws

ROOT=Path(__file__).resolve().parents[2]
OFFICIAL={"actions/checkout","actions/setup-node","actions/setup-python","actions/setup-java",
          "actions/upload-artifact","actions/download-artifact","gradle/actions",
          "github/codeql-action","actions/cache","actions/setup-go"}
VERSION_TAG=re.compile(r"v[0-9]+(?:\.[0-9]+){0,2}")
SHA=re.compile(r"[a-f0-9]{40}")


def refs_from_git(output,tag):
    refs={}
    for line in output.splitlines():
        cols=line.split("\t")
        if len(cols)!=2 or not SHA.fullmatch(cols[0]):
            continue
        refs[cols[1]]=cols[0]
    plain=refs.get("refs/tags/"+tag)
    peeled=refs.get("refs/tags/"+tag+"^{}")
    branch=refs.get("refs/heads/"+tag)
    if not plain:
        return {"outcome":"no_release_tag"}
    commit=peeled or plain
    if branch and branch!=commit:
        return {"outcome":"ambiguous_branch_and_tag"}
    return {"outcome":"tag_resolved","commit":commit,"tag_kind":"annotated" if peeled else "lightweight"}


def resolve(repo,tag,check_commit=True):
    if repo not in OFFICIAL or not VERSION_TAG.fullmatch(tag):
        return {"outcome":"not_reviewed_official_release"}
    url="https://github.com/"+repo+".git"
    try:
        p=subprocess.run(["git","ls-remote",url,"refs/tags/"+tag,"refs/tags/"+tag+"^{}","refs/heads/"+tag],
                         capture_output=True,text=True,check=True,timeout=45)
        result=refs_from_git(p.stdout,tag)
        if result["outcome"]!="tag_resolved":
            return result
        sha=result["commit"]
        if check_commit:
            # Verify the advertised object is a commit in the exact official upstream, not a tag/blob.
            with tempfile.TemporaryDirectory(prefix="ash-pin-verify-") as tmp:
                subprocess.run(["git","init","--bare","-q",tmp],capture_output=True,check=True,timeout=10)
                subprocess.run(["git","-C",tmp,"fetch","--depth=1","--filter=blob:none","--no-tags",url,sha],
                               capture_output=True,check=True,timeout=75)
                kind=subprocess.run(["git","-C",tmp,"cat-file","-t",sha],capture_output=True,text=True,check=True).stdout.strip()
                got=subprocess.run(["git","-C",tmp,"rev-parse","FETCH_HEAD"],capture_output=True,text=True,check=True).stdout.strip()
                if kind!="commit" or got!=sha:
                    return {"outcome":"official_commit_verification_failed"}
            result["outcome"]="verified_official_commit"
        else:
            result["outcome"]="tag_only_not_commit_verified"
        return result
    except (OSError,subprocess.SubprocessError):
        return {"outcome":"upstream_lookup_failed"}


def uses_entries(path,data):
    wf,loc=ws.load_workflow(data)
    rows=[]
    for jid,job in ws.mapping(wf.get("jobs")).items():
        if not isinstance(job,dict):continue
        base=("jobs",jid)
        items=[(base+("uses",),job.get("uses"))]
        if isinstance(job.get("steps"),list):
            items.extend((base+("steps",i,"uses"),step.get("uses"))
                         for i,step in enumerate(job["steps"]) if isinstance(step,dict))
        for key,ref in items:
            if not isinstance(ref,str):continue
            kind,name,pinned=ws.action_kind(ref)
            if pinned or kind=="local":continue
            action,_,tag=ref.rpartition("@")
            repo="/".join(action.split("/")[:2])
            row={"workflow":path,"line":loc.get(key,1),"job":ws.safe_id(jid)}
            if kind=="external" and name and repo in OFFICIAL and VERSION_TAG.fullmatch(tag):
                row.update(action=name,repo=repo,tag=tag,ref=ref)
            else:
                row.update(outcome="manual_unreviewed_reference")
            rows.append(row)
    return rows


def make_plan(files,resolver=resolve):
    rows=[]
    verified={}
    for path,data in sorted(files.items()):
        rows.extend(uses_entries(path,data))
    for row in rows:
        if "repo" not in row:continue
        key=(row["repo"],row["tag"])
        if key not in verified:
            verified[key]=resolver(*key)
        row.update(verified[key])
        if row["outcome"]=="verified_official_commit":
            row["candidate"]=row["action"]+"@"+row["commit"]
            row["official_release_ref"]="https://github.com/"+row["repo"]+"/tree/"+row["tag"]
    return {"scope":"read-only candidates; no existing workflow edits or merges",
            "workflow_count":len(files),"mutable_reference_count":len(rows),
            "verified_reference_count":sum("candidate" in r for r in rows),
            "distinct_upstream_tags":len(verified),"candidates":rows}


def render(files,plan):
    output=dict(files)
    by_file={}
    for row in plan["candidates"]:
        if "candidate" in row:
            by_file.setdefault(row["workflow"],[]).append(row)
    for path,rows in by_file.items():
        lines=files[path].decode().splitlines(keepends=True)
        for row in rows:
            n=row["line"]-1
            # Refuse inline map / alias / multiline or any ambiguous value.
            old=re.escape(row["ref"])
            pat=re.compile(r"^(\s*(?:-\s*)?uses:\s*)(['\"]?)"+old+r"\2(?=\s*(?:#|$))")
            text,count=pat.subn(lambda m:m.group(1)+m.group(2)+row["candidate"]+m.group(2),lines[n],count=1)
            if count!=1:
                raise ValueError("unsafe_scalar_rewrite")
            lines[n]=text
        output[path]="".join(lines).encode()
    return output


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root",type=Path,default=ROOT)
    p.add_argument("--out",type=Path,required=True)
    p.add_argument("--actionlint",type=Path)
    a=p.parse_args()
    files=ws.workflow_files(a.root)
    report=make_plan(files)
    candidate=render(files,report)
    report["new_policy_blocks_after_candidate"]=len(ws.compare(ws.audit_tree(files),ws.audit_tree(candidate)))
    report["candidate_workflows_changed"]=sum(candidate[k]!=v for k,v in files.items())
    if a.actionlint:
        with tempfile.TemporaryDirectory(prefix="ash-pin-lint-") as t:
            root=Path(t)
            paths=[]
            for name,data in candidate.items():
                dest=root/name;dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(data);paths.append(str(dest))
            p=subprocess.run([str(a.actionlint.resolve()),"-shellcheck=","-pyflakes=",*paths],cwd=root,capture_output=True,timeout=60)
            report["candidate_actionlint_exit"]=p.returncode
    with a.out.open("x",encoding="utf-8") as out:
        json.dump(report,out,indent=2);out.write("\n")
    print(json.dumps({k:report[k] for k in ("workflow_count","mutable_reference_count","verified_reference_count","distinct_upstream_tags","new_policy_blocks_after_candidate","candidate_workflows_changed")}))
    return 1 if report["new_policy_blocks_after_candidate"] or report.get("candidate_actionlint_exit",0) else 0


if __name__=="__main__":
    sys.exit(main())
