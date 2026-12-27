#!/usr/bin/env python3
"""Strict shareable synthetic Health1015 failure card; never executes, uploads or accepts raw logs."""
import argparse, hashlib, json, re, subprocess, sys
from pathlib import Path

RUNNER="tools/tests/saglik1015_web.py"
MAX=4096
SHA=re.compile(r"[0-9a-f]{40}")
DIGEST=re.compile(r"[0-9a-f]{64}")
FIELDS={"schema","scope","revision","build_sha256","runner_sha256","mode","floor","seed","failure"}
FAILURES={"PAGE_ERROR_UPDATE_TELE","PAGE_ERROR_OTHER","ENEMY_INSTANCE_COUNT","RIG_STRETCH","RIG_DISPLACEMENT","ONSCREEN_CULL","ACTION_FAILURE","QUALITY_RECOVERY","PANEL_CAPTURE","REPEATED_SILENT_ERROR","HEALTH_GUARDIAN"}
def require(ok,what):
    if not ok: raise ValueError(what)
def unique(pairs):
    d={}
    for k,v in pairs:
        require(k not in d,"duplicate key")
        d[k]=v
    return d
def validate(card):
    require(type(card) is dict and set(card)==FIELDS,"card shape")
    require(card["schema"]=="ashbelow-qa-replay-card-v1" and card["scope"]=="synthetic-health1015","scope/schema")
    for k,pattern in (("revision",SHA),("build_sha256",DIGEST),("runner_sha256",DIGEST)):
        require(type(card[k]) is str and pattern.fullmatch(card[k]),"revision/hash")
    require(type(card["mode"]) is str and card["mode"] in ("mob","pc"),"mode")
    require(type(card["floor"]) is int and card["floor"]==(5 if card["mode"]=="mob" else 8),"floor/mode")
    require(type(card["seed"]) is int and 1<=card["seed"]<2**31,"seed")
    require(type(card["failure"]) is str and card["failure"] in FAILURES,"failure enum")
    return card
def read(path):
    with path.open("rb") as file: raw=file.read(MAX+1)
    require(len(raw)<=MAX,"card too large")
    return validate(json.loads(raw,object_pairs_hook=unique,parse_constant=lambda _:(_ for _ in ()).throw(ValueError("constant"))))
def git(root,*args):
    r=subprocess.run(["git","-C",str(root),*args],capture_output=True,check=False,timeout=30)
    return r.stdout if r.returncode==0 else None
def hash_bytes(data):return hashlib.sha256(data).hexdigest()
def local_hash(path):
    h=hashlib.sha256()
    with path.open("rb") as f:
        for block in iter(lambda:f.read(1024*1024),b""):h.update(block)
    return h.hexdigest()
def check(card,root):
    c=validate(card)
    head=git(root,"rev-parse","HEAD")
    if not head:return {"status":"UNKNOWN_NO_GIT"}
    if not git(root,"cat-file","-t",c["revision"])==b"commit\n":
        return {"status":"UNKNOWN_REVISION_UNAVAILABLE"}
    for path,key in (("index.html","build_sha256"),(RUNNER,"runner_sha256")):
        data=git(root,"show",c["revision"]+":"+path)
        if data is None:return {"status":"UNKNOWN_BLOB_UNAVAILABLE"}
        if hash_bytes(data)!=c[key]:return {"status":"REJECTED_CARD_HASH"}
    if head.decode().strip()!=c["revision"]:return {"status":"REJECTED_LOCAL_REVISION"}
    for path,key in (("index.html","build_sha256"),(RUNNER,"runner_sha256")):
        p=root/path
        if p.is_symlink() or not p.is_file() or local_hash(p)!=c[key]:return {"status":"REJECTED_LOCAL_BUILD"}
    status=git(root,"status","--porcelain=v1","--untracked-files=all")
    if status is None:return {"status":"UNKNOWN_LOCAL_STATUS"}
    if status:return {"status":"REJECTED_DIRTY_TREE"}
    # No automatic execution. Command arguments contain only validated enums/integers.
    return {"status":"READY_LOCAL_SYNTHETIC_QA","environment":{"KM_TOHUM":str(c["seed"])},"argv":["python3","-u",RUNNER,c["mode"],str(c["floor"])],"limits":"not physical FPS; same seed does not guarantee frame timing or reproduced failure"}
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("card",type=Path)
    p.add_argument("--root",type=Path,default=Path(__file__).resolve().parents[2])
    args=p.parse_args()
    try:
        c=read(args.card); result=check(c,args.root)
    except (ValueError, OSError, RecursionError, subprocess.TimeoutExpired):
        # Do not echo raw input, exceptional path or untrusted fields.
        result={"status":"REJECTED_INVALID_CARD"}
    print(json.dumps(result,sort_keys=True))
    return 0 if result["status"]=="READY_LOCAL_SYNTHETIC_QA" else 2
if __name__=="__main__":sys.exit(main())
