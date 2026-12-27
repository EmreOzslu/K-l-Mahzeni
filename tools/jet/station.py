#!/usr/bin/env python3
"""Safe, shared-object task worktrees and one entry point to the existing release gate."""
import argparse, json, os, re, subprocess, sys
from pathlib import Path

ROOT=Path(__file__).resolve().parents[2]
def git(root,*args):
    return subprocess.check_output(["git","-C",str(root),*args],text=True).strip()
def valid_branch(name):
    if not re.fullmatch(r"(?:dot|codex|claude|jet)/[A-Za-z0-9][A-Za-z0-9._-]{0,79}",name) or name.endswith(".") or ".." in name:
        raise ValueError("Use a unique task branch: jet/task-name")
    return name

def worktree(root, parent, branch, base):
    branch=valid_branch(branch)
    parent=Path(parent).resolve()
    if not parent.is_dir():
        raise ValueError("Existing workspace parent required")
    sha=git(root,"rev-parse","--verify",base+"^{commit}")
    path=parent/branch.replace("/","-")
    if path.exists(): raise ValueError("Destination exists; no checkout overwritten")
    subprocess.run(["git","-C",str(root),"worktree","add","-b",branch,str(path),sha],check=True)
    head=git(path,"rev-parse","HEAD")
    assert head==sha
    return {"path":str(path),"branch":branch,"base":sha,"git_common_dir":git(path,"rev-parse","--path-format=absolute","--git-common-dir"),"shared_objects":True}

def station(root, message, execute=False, main=False):
    branch=valid_branch(git(root,"branch","--show-current"))
    if not message.strip(): raise ValueError("Commit message required")
    if not os.environ.get("KM_CLAIM"): raise ValueError("KM_CLAIM required")
    if main and os.environ.get("KM_PUBLISH_MAIN")!="1":
        raise ValueError("Main requires the assigned publisher")
    command=["bash","tools/ship.sh",message,"--full","--perf","--main" if main else "--nomain"]
    report={"branch":branch,"head":git(root,"rev-parse","HEAD"),"command":command,"execute":execute,"main":main,"guard":"Existing full ship gates; no bypass"}
    print(json.dumps(report,ensure_ascii=False))
    if execute: subprocess.run(command,cwd=root,check=True)
    return report

def cli():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--repo",type=Path,default=ROOT)
    sub=p.add_subparsers(dest="cmd",required=True)
    w=sub.add_parser("worktree");w.add_argument("branch");w.add_argument("--parent",required=True);w.add_argument("--base",default="origin/main")
    s=sub.add_parser("deliver");s.add_argument("message");s.add_argument("--execute",action="store_true");s.add_argument("--main",action="store_true")
    a=p.parse_args()
    try:
        root=a.repo.resolve()
        if a.cmd=="worktree":print(json.dumps(worktree(root,a.parent,a.branch,a.base),ensure_ascii=False))
        else:station(root,a.message,a.execute,a.main)
    except (ValueError,subprocess.SubprocessError,AssertionError) as e:
        print("JET: "+str(e),file=sys.stderr);return 2
    return 0
if __name__=="__main__":sys.exit(cli())
