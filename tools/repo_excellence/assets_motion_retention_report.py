#!/usr/bin/env python3
"""Strict stage metrics and native visual guard; no full-game/physical adoption claim."""
import argparse,json,math
from pathlib import Path
METRICS=("quat","pelvis","weaponQuat","weaponPosition","foot","horizontal")
def report(m,full,visual,regen):
    if not(m["schema"]==full["schema"]==visual["schema"]==regen["schema"]==1) or m["release"]!=full["release"] or m["release"]!=regen["release"] or m["release"]!=visual["stageRelease"]:
        raise ValueError("identity mismatch")
    changed={x["path"]:x for x in regen["changed"]}
    required={"tools/sovalye_vurus/pisir.cjs","assets/hareket/vurus997.bin","assets/hareket/cadi1148.bin","src/js/x/997_sovalye_vurus.js","src/js/x/1148_cadi_buyu.js"}
    if set(changed)!=required or len(regen["changed"])!=5:raise ValueError("exact five regeneration paths required")
    cls={c["cls"]:c for c in m["classes"]}
    if set(cls)!={"sovalye","cadi"}:raise ValueError("both banks required")
    if m["addedBytes"]<=0 or m["addedBytes"]>m["targets"]["maxAdditionalBytes"]:raise ValueError("byte budget")
    frows={r["cls"]:r for r in full["rows"]}
    result={};targets=[];worsening=[];visual_summary={}
    for name,c in cls.items():
        rows=c["rows"];f=frows[name]
        ch=changed[c["candidateMeta"]["url"]]
        if ch["oldSha"]!=c["originalBankSha"] or ch["candidateSha"]!=c["candidateBankSha"]:raise ValueError("regeneration bank SHA mismatch")
        if f["unchangedRows"]!=sum(r["unchanged"] for r in rows) or f["retainedRecords"]!=sum(r["originalKeys"] for r in rows):raise ValueError("whole-bank counts")
        if len(rows)!=f["clips"] or not f["sourceIndexMetadataPreserved"] or f["wholeBankDifferent"] or f["retainedSampleMaxComponent"]>1e-12:raise ValueError("whole bank verification")
        if any(not r["originalRowsExact"] or not r["goalMet"] or r["candidate"]["nonfinite"] or r["original"]["nonfinite"] for r in rows):raise ValueError("retention/source validity")
        changes=[r for r in rows if r["addedTicks"]]
        oldw=[x for r in rows for x in r["original"]["contact"]];neww=[x for r in rows for x in r["candidate"]["contact"]]
        if len(oldw)!=len(neww):raise ValueError("contact coverage")
        for r in rows:
            for w,a,b in zip(r["windows"],r["original"]["contact"],r["candidate"]["contact"]):
                if b["drift"]>a["drift"]+1e-9 and not w["targeted"]:worsening.append([r["name"],w,b["drift"]-a["drift"]])
                if w["targeted"]:
                    if b["abs"]>m["targets"]["absoluteContactError"] or b["drift"]>m["targets"]["incrementalDrift"]:raise ValueError("target missed")
                    targets.append({"class":name,"clip":r["name"],**w,"before":a,"after":b})
        metrics={}
        for k in METRICS:
            a=max(r["original"][k]["max"] for r in rows);b=max(r["candidate"][k]["max"] for r in rows)
            if b>a+1e-8:raise ValueError("bank metric worsened "+k)
            metrics[k]={"originalMax":a,"candidateMax":b}
        result[name]={"clips":len(rows),"unchanged":sum(r["unchanged"] for r in rows),"added_keys":sum(len(r["addedTicks"]) for r in rows),
         "changed_clips":[{"name":r["name"],"ticks":r["addedTicks"],"original":{"keys":r["originalKeys"],"sha":r["originalSha"]},"candidate":{"keys":r["candidateKeys"],"sha":r["candidateSha"]}} for r in changes],
         "oldBank":c["originalMeta"],"newBank":c["candidateMeta"],"oldSha":c["originalBankSha"],"newSha":c["candidateBankSha"],
         "stationary_windows":len(oldw),"above_5mm_before":sum(w["drift"]>.005 for w in oldw),"above_5mm_after":sum(w["drift"]>.005 for w in neww),
         "maxWindowDriftBefore":max(w["drift"] for w in oldw),"maxWindowDriftAfter":max(w["drift"] for w in neww),"metrics":metrics,"wholeBank":f}
        v=visual["results"][name];by={mode:[x for x in v["rows"] if x["mode"]==mode] for mode in ("A1","A2","B")}
        if not(v["actualLoader"] and v["bones"]==53 and not v["consoleErrors"] and all(x["st"]==2 for x in v["loaded"])):raise ValueError("native loader/body")
        if any(x["invalid"] or x["gl"] or x["visible"]<20 or not math.isfinite(x["matrixMax"]) for x in v["rows"]):raise ValueError("invalid native render")
        if not by["A1"] or len(by["A1"])!=len(by["A2"]) or len(by["A1"])!=len(by["B"]):raise ValueError("native A/A/B coverage")
        for x,y,z in zip(by["A1"],by["A2"],by["B"]):
            if not(x["name"]==y["name"]==z["name"] and x["tick"]==y["tick"]==z["tick"] and x["matrixCount"]==y["matrixCount"]==z["matrixCount"] and x["draws"]==y["draws"]==z["draws"] and x["triangles"]==y["triangles"]==z["triangles"]):raise ValueError("native scene mismatch")
        if any(x["different"] or x["matrixDiff"] for x in by["A2"]):raise ValueError("native A/A unstable")
        if any((x["different"] or x["matrixDiff"]) and x["kind"] in ("retained-endpoint","unchanged-control") for x in by["B"]):raise ValueError("native control regressed")
        actual_keys={(x["name"],x["tick"]) for x in by["B"] if x["kind"]=="new-retention-key"}
        expected_keys={(r["name"],t) for r in changes for t in r["addedTicks"]}
        if actual_keys!=expected_keys:raise ValueError("visual key coverage")
        visual_summary[name]={"states":len(by["B"]),"native_frames":len(v["rows"]),"AA_equal":len(by["A2"]),"B_exact":sum(x["different"]==0 and x["matrixDiff"]==0 for x in by["B"]),
          "B_changed_pixels":sum(x["different"] for x in by["B"]),"added_keys_measured":len(actual_keys),"min_visible":min(x["visible"] for x in v["rows"]),"draws":sorted({x["draws"] for x in v["rows"]}),"triangles":sorted({x["triangles"] for x in v["rows"]})}
    if worsening or len(targets)!=5:raise ValueError("unexpected stationary regression or target coverage")
    if any(r["above_5mm_after"] for r in result.values()):raise ValueError("remaining targeted threshold")
    verified_urls={r["url"]:(r["bytes"],r["sha256"]) for r in visual["requests"]}
    expected_urls={"/"+info[k]["url"]+"?v="+info[k]["v"]:(info[k]["bytes"],info[sha]) for info in result.values() for k,sha in (("oldBank","oldSha"),("newBank","newSha"))}
    if verified_urls!=expected_urls:raise ValueError("native runtime URL/hash mismatch")
    return {"schema":1,"stageRelease":m["release"],"visualRelease":visual["visualRelease"],"thresholds":m["targets"],"originalBytes":m["originalBytes"],"addedBytes":m["addedBytes"],
      "classes":result,"targets_improved":targets,"visual":visual_summary,"visualRaw":visual,"regeneration":regen,"adoptions":0,
      "scope":"native emitted loader/sampler, stationary full-weight fixture on actual class body. Not full gameplay, weapon silhouette, physical floor/sole/IK/terrain/FPS proof."}
def main():
 p=argparse.ArgumentParser(description=__doc__)
 for k in ("manifest","full-bank","visual","regeneration","json"):p.add_argument("--"+k,required=True,type=Path)
 a=p.parse_args();a.json.write_text(json.dumps(report(*(json.loads(x.read_text()) for x in (a.manifest,a.full_bank,a.visual,a.regeneration))),indent=2)+"\n")
if __name__=="__main__":main()
