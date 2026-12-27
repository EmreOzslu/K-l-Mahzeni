#!/usr/bin/env python3
"""Actual runtime-lane evidence and conservative ready-image candidate guard."""
import argparse,json
from pathlib import Path
def summarize(v,a,a2,b,c):
    if any(x["schema"]!=1 for x in (v,a,a2,b)) or len({v["release"],a["release"],a2["release"],b["release"],c["release"]})!=1:raise ValueError("release/schema")
    if c["path"]!="src/js/dunya/22_assets.js" or b["candidate_sha"]!=c["candidateSha"] or a["candidate_sha"] is not None or a2["candidate_sha"] is not None:raise ValueError("source identity")
    if any(x["source_hashes"]["src/js/dunya/22_assets.js"]!=c["originalSha"] for x in (a,a2,b)) or v["source_sha256"]["src/js/dunya/22_assets.js"]!=c["originalSha"]:raise ValueError("source hash drift")
    p=v["scenarios"]["priority"]
    if not(p["waiting"]==9 and p["samePBRTexture"] and p["afterDeclare"]==1 and p["legacyOnly"]==0 and p["both"]==2 and p["sixActive"]==6 and p["GLBwhilePBR"]==2 and p["witchNewOnly"]==0 and p["texturesReady"] and p["atlasReady"] and p["active"]==p["queue"]==0 and p["manager"]=={"start":9,"end":9,"error":0}):raise ValueError("virtual lane invariant")
    results=[x["result"] for x in (a,a2,b)]
    signatures=[x["signature"] for x in results]
    if signatures[0]!=signatures[1] or signatures[0]!=signatures[2] or len(signatures[0])!=9 or len({x["rawPixels"] for x in results})!=1:raise ValueError("decoded pixel or texture signature mismatch")
    for r in results:
        x=r["preGate"];y=r["after"];z=r["atGate"]
        if r["errors"] or x["active"]!=0 or x["queue"]!=9 or x["pbrStarts"]!=0 or not(x["rawImageShared"] and x["rawSourceShared"] and x["atlasReady"]) or x["svgReady"] or not r["afterSvg"]["ready"] or r["afterSvg"]["event"]!="load":
            raise ValueError("native title/atlas/svg gate")
        if z["active"]!=6 or z["queue"]!=3 or y["active"] or y["queue"] or y["counts"]["error"] or y["counts"]["start"]!=y["counts"]["end"] or not all(y[k] for k in ("rawImageShared","rawSourceShared","uvIndependent","sameDimensions","allReady","reuse")) or y["pbrSourceSameAsRaw"]:raise ValueError("native lifecycle/ownership")
    if results[0]["after"]["pbrImageSameAsRaw"] or results[1]["after"]["pbrImageSameAsRaw"] or not results[2]["after"]["pbrImageSameAsRaw"]:raise ValueError("native image reuse")
    order=[[x["u"] for x in r["after"]["pbrStarts"]] for r in results]
    if order[0]!=order[1] or order[2]!=[u for u in order[0] if "rough_linen_diff" not in u] or any(max(x["active"] for x in r["after"]["pbrStarts"])!=6 for r in results):raise ValueError("native FIFO/cap")
    def http(d):
        raw=[x for x in d["http"] if "rough_linen_diff" in x["url"]]
        rt=[x for x in d["result"]["resourceEntries"] if "rough_linen_diff" in x["url"]]
        if len(raw)!=len(rt) or len({x["sha256"] for x in raw})!=1:raise ValueError("raw HTTP identity")
        return {"allRequests":len(d["http"]),"responsePayloadBytes":sum(x["bytes"] for x in d["http"]),"roughLinenRequests":len(raw),"roughLinenBodyBytes":sum(x["bytes"] for x in raw),
            "roughLinenResourceTransferBytes":sum(x["transferSize"] for x in rt),"roughLinenResourceEncodedBytes":sum(x["encodedBodySize"] for x in rt)}
    h=[http(x) for x in (a,a2,b)]
    if h[0]!=h[1] or h[0]["roughLinenRequests"]!=2 or h[2]["roughLinenRequests"]!=1 or h[0]["allRequests"]-h[2]["allRequests"]!=1:raise ValueError("native network dedup not proved")
    return {"schema":1,"release":v["release"],"source_candidate":c,"virtual":v,"native":{
      "originalA1":a["result"],"originalA2":a2["result"],"candidateB":b["result"],"http":[*h],
      "pixel_signatures_equal":True,"rgba_channels_per_profile":sum(x["width"]*x["height"]*4 for x in signatures[0]),"http_body_saved":h[0]["roughLinenBodyBytes"]-h[2]["roughLinenBodyBytes"],
      "resource_transfer_saved":h[0]["roughLinenResourceTransferBytes"]-h[2]["roughLinenResourceTransferBytes"],"native_error_count":0},
      "runtime_adoptions":0,"scope":"real native DOM images and HTTP loopback no-store; PBR lane only, no browser global priority, CDN/no-cache guarantee, WebGL upload/physical FPS/full-game claims"}
def main():
 p=argparse.ArgumentParser(description=__doc__)
 for k in ("virtual","a1","a2","b","candidate","json"):p.add_argument("--"+k,type=Path,required=True)
 a=p.parse_args();a.json.write_text(json.dumps(summarize(*(json.loads(x.read_text()) for x in (a.virtual,a.a1,a.a2,a.b,a.candidate))),indent=2)+"\n")
if __name__=="__main__":main()
