#!/usr/bin/env python3
"""Field-level diagnosis of synthetic C2 clocked replay, no runtime modifications."""
import json,os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/"tools/tests"))
import v10_c2_replay as c2

def diffs(a,b,path=(),out=None):
    if out is None:out=[]
    if len(out)>=24:return out
    if type(a)!=type(b):out.append((path,a,b))
    elif isinstance(a,dict):
        for k in sorted(a.keys()|b.keys()):
            if k not in a or k not in b:out.append((path+(k,),a.get(k),b.get(k)))
            else:diffs(a[k],b[k],path+(k,),out)
    elif isinstance(a,list):
        if len(a)!=len(b):out.append((path+("length",),len(a),len(b)))
        for i,(x,y) in enumerate(zip(a,b)):diffs(x,y,path+(i,),out)
    elif a!=b:out.append((path,a,b))
    return out

def main():
    # Keep capture & diff entirely in local memory; game state is synthetic.
    original=c2.checkpoints
    c2.checkpoints=lambda values:values
    trace=c2.fixture(ROOT,seed=85401,hero="cadi",clocked=True)
    chrome=os.getenv("KM_CHROMIUM") or os.getenv("KM_CHROME") or "/usr/bin/chromium"
    with sync_playwright() as p,p.chromium.launch(executable_path=chrome,args=["--no-sandbox","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as b:
        a=c2.run(b,ROOT,trace)
        b=c2.run(b,ROOT,trace,delay=3000)
    delta=c2.first_divergence(original(a),original(b))
    if delta:
        i=delta["checkpoint"]
        # Output only synthetic numeric/metadata state. No live player input.
        delta["fields"]=diffs(a[i]["state"],b[i]["state"]) if i<min(len(a),len(b)) else []
    print(json.dumps({"checkpoints":[len(a),len(b)],"first_divergence":delta},ensure_ascii=True))
    return int(delta is not None)
if __name__=="__main__":raise SystemExit(main())
