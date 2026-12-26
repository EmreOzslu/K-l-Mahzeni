#!/usr/bin/env python3
"""Verify release identity and artifact integrity without uploading or logging in."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import re
import sys
import urllib.error
import urllib.request

SHA=re.compile(r"^[a-f0-9]{40}$")
PUBLIC_VERSION="https://kul-mahzeni.shy-hat-b0af.workers.dev/version.json"
READY="https://kul-mahzeni.shy-hat-b0af.workers.dev/request/ready"
PROTECTED_READY="https://kul-mahzeni-beta.shy-hat-b0af.workers.dev/request/ready"
SIGNIN="https://kul-mahzeni-beta.shy-hat-b0af.workers.dev/signin.html"
MAX_RESPONSE=1024*256

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):return None

def fetch(url):
    opener=urllib.request.build_opener(NoRedirect())
    req=urllib.request.Request(url,headers={"User-Agent":"Ashbelow-Repo-Excellence/1","Cache-Control":"no-cache"})
    try:
        with opener.open(req,timeout=15) as p:return p.status,p.read(MAX_RESPONSE+1)
    except urllib.error.HTTPError as exc:return exc.code,exc.read(MAX_RESPONSE+1)

def version_sha(data):
    if len(data)>MAX_RESPONSE:raise ValueError("version response too large")
    j=json.loads(data)
    if not isinstance(j,dict):raise ValueError("invalid version")
    values={j[k] for k in ("release","sha","commit") if isinstance(j.get(k),str)}
    if len(values)!=1 or not SHA.fullmatch(next(iter(values))):raise ValueError("invalid or conflicting SHA")
    return next(iter(values))

def live(expected,transport=fetch):
    if not SHA.fullmatch(expected):raise ValueError("expected full Git SHA")
    status,body=transport(PUBLIC_VERSION)
    actual=version_sha(body) if status==200 else None
    ready_status,ready=transport(READY)
    signin_status,_=transport(SIGNIN)
    protected_status,_=transport(PROTECTED_READY)
    try:
        doc=json.loads(ready) if ready_status==200 and len(ready)<=MAX_RESPONSE else {}
        ready_ok=isinstance(doc,dict) and (doc.get("ready") is True or doc.get("status")=="ready")
    except (ValueError,TypeError):ready_ok=ready_status==200 and ready.strip()==b"ready"
    return {"expected":expected,"public_version":actual,"version_match":actual==expected,
            "public_http":status,"demo_ready_http":ready_status,"demo_ready":ready_ok,
            "beta_protected_http":protected_status,"beta_protected":protected_status in (401,403),
            "beta_signin_http":signin_status,"beta_signin":signin_status==200,
            "apk":"not_checked","authenticated_gameplay":"not_checked","writes":0,
            "pass":actual==expected and ready_ok and signin_status==200 and protected_status in (401,403)}

def manifest(root):
    root=Path(root).resolve()
    if not root.is_dir():raise ValueError("artifact directory not found")
    rows=[]
    for path in sorted(root.rglob("*")):
        if path.is_symlink():raise ValueError("symlink not allowed in artifact")
        if path.is_file():
            h=hashlib.sha256()
            with path.open("rb") as f:
                for block in iter(lambda:f.read(1024*1024),b""):h.update(block)
            rows.append({"path":path.relative_to(root).as_posix(),"size":path.stat().st_size,"sha256":h.hexdigest()})
    return rows

def verify_manifest(root,expected):
    rows=manifest(root)
    return {"match":rows==expected,"files":len(rows),"expected_files":len(expected)}
def main():
    p=argparse.ArgumentParser(description=__doc__);s=p.add_subparsers(dest="cmd",required=True)
    a=s.add_parser("live");a.add_argument("expected")
    a=s.add_parser("manifest");a.add_argument("directory",type=Path)
    a=s.add_parser("verify");a.add_argument("directory",type=Path);a.add_argument("manifest",type=Path)
    a=p.parse_args()
    try:
        result=live(a.expected) if a.cmd=="live" else manifest(a.directory) if a.cmd=="manifest" else verify_manifest(a.directory,json.loads(a.manifest.read_text()))
        print(json.dumps(result,ensure_ascii=False,indent=2))
        return 2 if isinstance(result,dict) and not result.get("pass",result.get("match",False)) else 0
    except (ValueError,OSError,TypeError,urllib.error.URLError) as exc:
        print("Dur: "+type(exc).__name__,file=sys.stderr);return 2
if __name__=="__main__":sys.exit(main())
