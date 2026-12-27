#!/usr/bin/env python3
"""Compact numeric+native rig evidence; distinguish stock geometry/hierarchy from live binding."""
import argparse,json
from pathlib import Path
CLASSES=("sovalye","cadi");QUALITIES=("low","mid");SLOTS=("armor","helm","gloves","boots","belt")
def report(cpu,browser):
    if cpu["schema"]!=1 or browser["schema"]!=1:raise ValueError("schema")
    paths={f["path"]:f for f in cpu["files"]}
    if len(paths)!=len(cpu["files"]):raise ValueError("duplicate rig source")
    for p,s in browser["hero_requests"].items():
        if p in paths and s!=paths[p]["sha256"]:raise ValueError("browser/CPU asset drift "+p)
    files=[]
    for f in cpu["files"]:
        parts=f["parts"];errors=sum(x["badJoints"]+x["badWeights"]+x["nonfinitePositions"] for x in parts)
        maxerr=max(x["maxWeightError"] for x in parts)
        files.append({k:f[k] for k in ("cls","path","role","sha256","boneCount","nameEqual","hierarchyEqual","localEqual","inverseEqual")}|{"parts":len(parts),"vertices":sum(x["vertices"] for x in parts),"indices":sum(x["indices"] for x in parts),"badNumeric":errors,"maxWeightError":maxerr,
            "numeric_pass":f["boneCount"]==53 and f["nameEqual"] and f["inverseEqual"] and not errors and maxerr<=1e-5})
    merges={}
    for cls,rows in cpu["merge"].items():
        if {(x["slot"],x["rar"],x["v"]) for x in rows}!={(s,r,v) for s in SLOTS for r in range(7) for v in range(2)} or len(rows)!=70:raise ValueError("merge rows incomplete")
        merges[cls]={"cases":len(rows),"passed":sum(not x["errors"] and x["parts"]>0 for x in rows),"vertices":sum(x.get("vertices",0) for x in rows),"indices":sum(x.get("indices",0) for x in rows),"failures":[x for x in rows if x["errors"] or not x["parts"]]}
    actual={}
    for r in browser["rows"]:
        key=r["class"]+"/"+r["quality"]
        if key in actual:raise ValueError("duplicate runtime profile")
        if r["status"]!="measured":
            actual[key]={"status":"failed","error":r.get("error"),"errors":r["errors"]};continue
        reasons=[]
        for n in ("starter","equipped","repeated","restored","poses"):
            if n not in r:raise ValueError("missing runtime stage")
        for n in ("starter","restored"):
            s=r[n] if n=="starter" else r[n]["state"]
            if not(s["starter"] and s["starterSkirt"] and s["base"] and not s["oldBase"] and not s["oldArmor"] and all(not x["active"] and not x["flag"] for x in s["slots"].values())):reasons.append(n+" visibility")
        for n in ("equipped","repeated"):
            o=r[n];s=o["state"]
            if not(o["eqUntouched"] and s["bodyReference"] and s["oldReference"] and s["bones"]==53 and s["base"] and not s["oldBase"] and not s["bodyError"] and not s["armorError"]):reasons.append(n+" body/identity")
            if s["low"]!=(r["quality"]=="low") or s["quality"]!=r["quality"]:reasons.append(n+" quality mismatch")
            if set(o["slots"])!=set(SLOTS):reasons.append(n+" slots missing")
            for y,x in o["slots"].items():
                if x.get("missing") or not(x["sameSkeletonBindParent"] and x["indexInBounds"] and not x["bad"] and x["maxError"]<=1e-5 and x["active"] and not x["oldActive"] and s["slots"][y]["flag"] and x["sameMesh"] and x["sameGeometry"] and x["sameMaterial"]):reasons.append(n+" "+y+" contract")
            if o["dispose"]:reasons.append(n+" disposal")
        if r["restored"]["dispose"] or not r["restored"]["geometryRetained"]:reasons.append("restore ownership")
        p=r["poses"]
        if len(p)!=3 or [x["pose"] for x in p]!=[0,1,0]:raise ValueError("pose sequence")
        if any(x["bad"] or x["gl"] or x["draws"]<=0 or x["visible"]<=20 for x in p):reasons.append("nonfinite/invisible/GL pose")
        if p[1]["maxMove"]<=0 or p[1]["pixelDiff"]<=0:reasons.append("pose motion missing")
        if p[2]["maxMove"]>1e-6 or p[2]["pixelDiff"]!=0:reasons.append("pose reset not exact")
        if r["errors"]:reasons.append("page/shader errors")
        actual[key]={"status":"measured","pass":not reasons,"reasons":reasons,**{n:r[n] for n in ("starter","equipped","poses","repeated","restored","errors")}}
    return {"schema":1,"cpu_release":cpu["release"],"browser_release":browser["release"],"index_sha256":browser["index_sha256"],"source_sha256":cpu["source_sha256"],
      "numeric":{"files":len(files),"passed":sum(x["numeric_pass"] for x in files),"vertices":sum(x["vertices"] for x in files),"indices":sum(x["indices"] for x in files),"parts":sum(x["parts"] for x in files),"hierarchyLocalExact":sum(x["hierarchyEqual"] and x["localEqual"] for x in files),"rows":files},
      "merge":merges,"runtime":actual,"runtime_profiles_passed":sum(x.get("pass",False) for x in actual.values()),"runtime_profiles_expected":4,"adoptions":0,
      "scope":"synthetic game rig pose/visibility/ownership; no physical-device or geometric intersection/clipping proof"}
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--cpu",type=Path,required=True);p.add_argument("--browser",type=Path,required=True);p.add_argument("--json",type=Path,required=True);a=p.parse_args()
    a.json.write_text(json.dumps(report(json.loads(a.cpu.read_text()),json.loads(a.browser.read_text())),indent=2)+"\n")
if __name__=="__main__":main()
