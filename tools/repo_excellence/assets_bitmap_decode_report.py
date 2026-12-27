#!/usr/bin/env python3
"""Conservative report of native image/bitmap parity and decode scheduling measurements."""
import argparse,json,statistics
from pathlib import Path
METHODS=("main-none","worker-none","main-default-color")
CASES=("flip-standalone-full","gltf-unflipped","linear-mips","repeat-mips","premultiplied","alpha-small-mips")
MODES=("html","main","worker")
def summarize(d):
    if d["schema"]!=1:raise ValueError("schema")
    expected={x["path"] for x in d["assets"]}
    if len(expected)!=len(d["assets"]):raise ValueError("duplicate asset")
    profiles={p["profile"]:p for p in d["profiles"]}
    if set(profiles)!={"webgl2","webgl"} or len(profiles)!=len(d["profiles"]):raise ValueError("all native graphics profiles required")
    result={};details=[]
    for profile,p in profiles.items():
        if p["status"]!="measured" or p["revision"]!="147":raise ValueError("native vendor profile missing")
        rows={r["path"]:r for r in p["rows"]}
        if len(rows)!=len(p["rows"]) or set(rows)!=expected:raise ValueError("missing/duplicate source")
        stats={m:{"views":0,"channels":0,"different":0,"max":0,"alphaDifferent":0,"gl_errors":0,"bad":[],"exact":0} for m in (*METHODS,"naive","repeat")}
        source_gl=repeat_gl=0
        for path,r in rows.items():
            if r["status"]!="measured":raise ValueError("source render failed: "+path)
            views={v["case"]:v for v in r["views"]}
            if set(views)!=set(CASES) or len(views)!=len(r["views"]):raise ValueError("missing/duplicate render case")
            for key,v in views.items():
                source_gl+=len(v["sourceGL"]);repeat_gl+=len(v["repeatGL"])
                for m in (*METHODS,"repeat",*(("naive",) if key==CASES[0] else ())):
                    if m not in v:raise ValueError("missing method")
                    x=v[m];s=stats[m];s["views"]+=1
                    if "error" in x:s["bad"].append([path,key,x["error"]]);continue
                    if m in METHODS and x.get("dimensions") is not True:raise ValueError("dimension mismatch")
                    for n in ("channels","different","alphaDifferent"):s[n]+=x[n]
                    s["max"]=max(s["max"],x["max"]);s["gl_errors"]+=len(x.get("gl",[]))
                    if not x["different"] and not x.get("gl",[]) and not v["sourceGL"] and not v["repeatGL"]:s["exact"]+=1
                    else:s["bad"].append([path,key,x["different"],x["max"],x.get("gl",[])])
                    if m in METHODS:details.append({"profile":profile,"path":path,"case":key,"method":m,**x})
        result[profile]={"status":"measured","fallback":p.get("fallback"),"main_supported":p["main_supported"],"worker_supported":p["worker_supported"],
           "console_errors":len(p.get("console_errors",[])),"source_gl_errors":source_gl,"repeat_gl_errors":repeat_gl,"comparisons":stats}
    timing=profiles["webgl2"].get("timing",[]);bymode={m:[] for m in MODES}
    for r in timing:
        if r.get("error") or r["images"]!=len(expected):raise ValueError("timing run failed")
        bymode[r["mode"]].append(r)
    if any({r["round"] for r in rs}!=set(range(6)) or len(rs)!=6 for rs in bymode.values()):raise ValueError("six balanced rounds required")
    t={}
    for m,rs in bymode.items():
        t[m]={k:{"median":statistics.median(r[k] for r in rs),"min":min(r[k] for r in rs),"max":max(r[k] for r in rs)} for k in ("elapsed_ms","sync_submit_ms","timer_gap_max_ms","raf_gap_max_ms")}
        t[m]["longtask_count"]=sum(len(r["longtasks_ms"]) for r in rs);t[m]["longtask_ms"]=sum(sum(r["longtasks_ms"]) for r in rs)
    wall={m:sum(r["elapsed_ms"]<h["elapsed_ms"] for r,h in zip(sorted(rs,key=lambda x:x["round"]),sorted(bymode["html"],key=lambda x:x["round"]))) for m,rs in bymode.items() if m!="html"}
    return {"schema":1,"release":d["release"],"vendor_sha256":d["vendor_sha256"],"credits_sha256":d["credits_sha256"],"assets":d["assets"],
       "profiles":result,"timing":t,"wall_faster_than_html_rounds":wall,"timing_raw":timing,"runtime_adoptions":0,
       "scope":"No physical device/game/FPS proof. HTML Image.decode already asynchronous; scheduling wall time and timer/RAF gaps are not CPU decode-thread duration."}
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--raw",required=True,type=Path);p.add_argument("--json",required=True,type=Path);a=p.parse_args()
    r=summarize(json.loads(a.raw.read_text()));a.json.write_text(json.dumps(r,indent=2)+"\n")
if __name__=="__main__":main()
