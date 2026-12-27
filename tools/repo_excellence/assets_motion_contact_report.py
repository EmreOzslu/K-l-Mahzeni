#!/usr/bin/env python3
"""Aggregate original motion bank diagnostics; worst-clip p95 is not pooled percentile."""
import argparse,json,math
from pathlib import Path
FIELDS=("quat","pelvis","footPre","footPost","horizontal","groundLiftDifference","contactCodecError","sourceTargetError","packedTargetError","sourceWindowDrift","packedWindowDrift","codecWindowIncrementalDrift")
def combine(clips,field):
    rows=[(x["name"],x[field]) for x in clips if x[field]["n"]]
    if not rows:return {"samples":0,"max":None,"worstClip":None,"worstClipP95":None,"pooledRMS":None}
    if any(not all(math.isfinite(d[k]) for k in ("max","p95","rms")) for _,d in rows):raise ValueError("nonfinite metric")
    worst=max(rows,key=lambda x:x[1]["max"]);n=sum(d["n"] for _,d in rows)
    return {"samples":n,"max":worst[1]["max"],"worstClip":worst[0],"worstClipP95":max(d["p95"] for _,d in rows),
      "pooledRMS":math.sqrt(sum(d["rms"]**2*d["n"] for _,d in rows)/n)}
def summarize(d):
    if d["schema"]!=1:raise ValueError("schema")
    classes={x["cls"]:x for x in d["classes"]}
    if set(classes)!={"sovalye","cadi"} or len(classes)!=len(d["classes"]):raise ValueError("missing class")
    expected={"sovalye":39,"cadi":38}
    result={}
    for cls,c in classes.items():
        r=c["clips"]
        if len(r)!=expected[cls] or len({x["name"] for x in r})!=len(r):raise ValueError("clip coverage")
        if any(x["nonfinite"] for x in r):raise ValueError("nonfinite pose")
        if any(x["samples"]!=round(x["seconds"]*d["thresholds"]["hz"])+1 for x in r):raise ValueError("sample coverage")
        windows=[{"clip":x["name"],**w} for x in r for w in x["authoredContactWindows"]]
        if any(w["endTick"]-w["startTick"]<d["thresholds"]["minContactTicks"] for w in windows):raise ValueError("invalid contact window")
        result[cls]={"clips":len(r),"bank":c["bank"],"bytes":c["bytes"],"stored_keys":sum(x["keys"] for x in r),"dense_samples":sum(x["samples"] for x in r),
           "contact_windows":len(windows),"contact_seconds":sum(w["duration"] for w in windows),"clips_without_qualifying_contact_window":sum(not x["authoredContactWindows"] for x in r),
           "windows_over_5mm_incremental_drift":sum(w["codecIncrementalDrift"]>.005 for w in windows),
           "windows_over_10mm_incremental_drift":sum(w["codecIncrementalDrift"]>.01 for w in windows),
           "worst_contact_windows":sorted(windows,key=lambda x:-x["codecIncrementalDrift"])[:10],
           "minBallYAfterGroundCorrection":min(x["minBallYAfterGroundCorrection"] for x in r),"metrics":{k:combine(r,k) for k in FIELDS},
           "clip_metrics":[{"name":x["name"],"samples":x["samples"],"keys":x["keys"],"contactWindows":len(x["authoredContactWindows"]),
            "maxLocalAngle":x["quat"]["max"],"maxPelvis":x["pelvis"]["max"],"maxFootPost":x["footPost"]["max"],"maxContactCodecError":x["contactCodecError"]["max"],"maxCodecWindowIncrementalDrift":x["codecWindowIncrementalDrift"]["max"]} for x in r]}
    return {"schema":1,"release":d["release"],"hashes":d["hashes"],"thresholds":d["thresholds"],"classes":result,"runtime_adoptions":0,
     "scope":"full weight stationary root CPU on real authored GLB rig, dense source and actual runtime sample/floor clamp; not physical foot sole/contact, locomotion/terrain/IK blending or actual game frame proof"}
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--raw",type=Path,required=True);p.add_argument("--json",type=Path,required=True);a=p.parse_args()
    a.json.write_text(json.dumps(summarize(json.loads(a.raw.read_text())),indent=2)+"\n")
if __name__=="__main__":main()
