#!/usr/bin/env python3
"""Fail closed on nonidentical graph/equip/poses; host-only balanced timing."""
import argparse,json,statistics
from pathlib import Path
def summarize(e,v0,v1,b):
    r=e["rows"][0]
    if len(e["rows"])!=1 or r["source"]!="assets/hero/kiyamet.glb":raise ValueError("only approved armor")
    if r["sourceHash"]!=b["source_sha256"] or r["candidateHash"]!=b["candidate_sha256"]:raise ValueError("identity mismatch")
    for d,h in ((v0,r["sourceHash"]),(v1,r["candidateHash"])):
        if len(d["rows"])!=1 or d["rows"][0]["sha256"]!=h or d["errorCount"] or d["truncatedFiles"]:raise ValueError("official validator failure or mismatch")
    if not r["graphEqual"] or not r["allViewsEqual"] or r["badViews"]:raise ValueError("graph/view regression")
    eq=b["equips"]
    if set(eq)!={"A1","A2","B"}:raise ValueError("A/A/B required")
    for k,x in eq.items():
        if not all(x[n] for n in ("matches","restore","usedActualLoader")) or x["bones"]!=53 or x["console_errors"] or x["errors"] or len(x["views"])!=9:
            raise ValueError("actual equip gate failed: "+k)
        if any(v["gl"] or v["nonBackground"]<=20 or v["calls"]<=0 or v["triangles"]<=0 for v in x["views"]):raise ValueError("invalid render "+k)
    parity={k:{"geometry_equal":x["signature"]==eq["A1"]["signature"],"views_equal":sum(v==w for v,w in zip(x["views"],eq["A1"]["views"])),"views":len(x["views"])} for k,x in eq.items() if k!="A1"}
    timing={}
    if set(b["timings"])!={"forward","reverse"}:raise ValueError("timing order incomplete")
    for k,x in b["timings"].items():
        if not x["usedActualLoader"] or not x["noDecoderRequiredRejected"] or x["console_errors"] or len(x["decodedCalls"])!=r["compressedViews"] or x["model"]!=x["originalNoDecoder"]:
            raise ValueError("decoder integration mismatch "+k)
        if sum(c["count"]*c["stride"] for c in x["decodedCalls"])>=r["viewBytes"]:raise ValueError("raw view missing")
        by={m:[s for s in x["samples"] if s["key"]==m] for m in ("A1","A2","B")}
        if any(len(rs)!=12 or {s["round"] for s in rs}!=set(range(12)) or any(s["shape"]!=x["model"] for s in rs) for rs in by.values()):raise ValueError("timing shape/round mismatch")
        stats={m:{"median":statistics.median(s["parseMs"] for s in rs),"min":min(s["parseMs"] for s in rs),"max":max(s["parseMs"] for s in rs)} for m,rs in by.items()}
        stats["B_faster_than_A1_rounds"]=sum(s["parseMs"]<t["parseMs"] for s,t in zip(sorted(by["B"],key=lambda q:q["round"]),sorted(by["A1"],key=lambda q:q["round"])))
        stats["B_faster_than_A2_rounds"]=sum(s["parseMs"]<t["parseMs"] for s,t in zip(sorted(by["B"],key=lambda q:q["round"]),sorted(by["A2"],key=lambda q:q["round"])))
        timing[k]={"stats":stats,"warm":x["warm"],"decoded_calls":x["decodedCalls"],"shape":x["model"],"samples":x["samples"]}
    return {"schema":1,"release":b["release"],"source_sha256":r["sourceHash"],"candidate_sha256":r["candidateHash"],"hero_sha256":b["hero_sha256"],
       "emitted_index_sha256":b["emitted_index_sha256"],"emitted_scripts_sha256":b["emitted_scripts_sha256"],"glb_loader_sha256":b["glb_loader_sha256"],"gear_sha256":b["gear_sha256"],
       "codec":{"original_bytes":r["originalBytes"],"candidate_bytes":r["candidateBytes"],"original_gzip":r["originalGzip"],"candidate_gzip":r["candidateGzip"],"graph_equal":True,
        "view_count":r["viewCount"],"view_bytes":r["viewBytes"],"compressed_views":r["compressedViews"],"official_errors":[v0["errorCount"],v1["errorCount"]]},
       "equip_parity":parity,"offline_geometry_pixel_pass":all(v["geometry_equal"] and v["views_equal"]==v["views"] for v in parity.values()),"equips":eq,"timing":timing,"runtime_adoptions":0,
       "scope":"actual emitted r147 loader and exact gear source, transport fixture only; no full game/physical/web/APK/FPS claims"}
def main():
 p=argparse.ArgumentParser(description=__doc__)
 for flag in ("encode","validator-source","validator-candidate","browser","json"):p.add_argument("--"+flag,type=Path,required=True)
 a=p.parse_args();data=[json.loads(x.read_text()) for x in (a.encode,a.validator_source,a.validator_candidate,a.browser)];a.json.write_text(json.dumps(summarize(*data),indent=2)+"\n")
if __name__=="__main__":main()
