#!/usr/bin/env python3
"""Repeat exact native C2 synthetic replay across fresh local browser contexts.
Exit nonzero on any mismatch; never report a later matching run as a cure."""
import argparse,json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
from p5_replay_diagnose import c2,diffs

def prefix(actions,frames):
    if not 1<=frames<=120:raise ValueError("frame limit")
    if frames==120:return [dict(x) for x in actions]
    kept=[];remaining=frames
    for x in actions:
        if remaining<=0:break
        if x["op"] in ("move","step"):
            kept.append(dict(x,frames=min(x["frames"],remaining)))
            remaining-=kept[-1]["frames"]
        else:kept.append(dict(x))
    return kept

def expected_checkpoints(actions):
    return 1+sum(x["frames"] if x["op"] in ("move","step") else 1 for x in actions)

def complete(states,expected):
    return len(states)==expected and all(x["status"]=="OK" for x in states)

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--root",type=Path,default=c2.ROOT)
    ap.add_argument("--delays",type=int,nargs="+",default=[0,3000,1000,6000])
    ap.add_argument("--prefix-frame",type=int,default=120)
    ap.add_argument("--host-only",action="store_true")
    a=ap.parse_args()
    if not 2<=len(a.delays)<=6 or any(not 0<=d<=10000 for d in a.delays):ap.error("2-6 delays, each 0-10000ms")
    if not 1<=a.prefix_frame<=120:ap.error("prefix-frame 1-120")
    trace=c2.fixture(a.root,seed=85401,hero="cadi",clocked=True)
    trace["actions"]=prefix(trace["actions"],a.prefix_frame)
    c2.validate(trace,False)
    expected=expected_checkpoints(trace["actions"])
    if a.host_only:
        for frame in range(1,121):
            t=dict(trace,actions=prefix(c2.ACTIONS,frame))
            c2.validate(t,False)
            assert sum(x["frames"] for x in t["actions"] if "frames" in x)==frame
        assert expected_checkpoints(prefix(c2.ACTIONS,68))==70
        assert expected_checkpoints(prefix(c2.ACTIONS,120))==123
        assert complete([{"status":"OK"}],1)
        assert not complete([{"status":"ENGINE_EXCEPTION"}],1)
        assert not complete([],1)
        print("120 validated prefixes, terminal/incomplete guard PASS")
        return 0
    original=c2.checkpoints;c2.checkpoints=lambda values:values
    chrome=os.getenv("KM_CHROMIUM") or os.getenv("KM_CHROME") or "/usr/bin/chromium"
    ref=None
    with sync_playwright() as p,p.chromium.launch(executable_path=chrome,args=["--no-sandbox","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as b:
        for n,delay in enumerate(a.delays):
            states=c2.run(b,a.root,trace,delay=delay)
            checks=original(states)
            if ref is None:ref=states;refchecks=checks
            delta=c2.first_divergence(refchecks,checks)
            if delta:
                i=delta["checkpoint"]
                delta["fields"]=diffs(ref[i]["state"],states[i]["state"]) if i<min(len(ref),len(states)) else []
            print(json.dumps({"build":trace["build"],"seed":trace["seed"],"prefix_frame":a.prefix_frame,"run":n+1,"delay_ms":delay,"checkpoints":len(states),"first_divergence":delta},ensure_ascii=True),flush=True)
            if delta or not complete(states,expected):return 1
    return 0
if __name__=="__main__":raise SystemExit(main())
