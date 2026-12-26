#!/usr/bin/env python3
"""Summarize actual KTX2 visual/mip/fallback evidence without silently accepting loss."""
import argparse,collections,json,math
from pathlib import Path
PROFILES={"native-webgl2","forced-rgba-webgl2","native-webgl1"}

def summarize(manifest,browser):
    if manifest.get("release")!=browser.get("release") or manifest.get("schema")!=1 or browser.get("schema")!=1:
        raise ValueError("manifest/report release mismatch")
    orig=manifest["originals"];items=manifest["candidates"]
    expected={c["label"]:c for c in items}
    if len(expected)!=len(items) or any(not c.get("valid") or c.get("official_validate")!="pass" for c in items):
        raise ValueError("candidate identity/official validation incomplete")
    profiles={p["profile"]:p for p in browser["profiles"]}
    if len(profiles)!=len(browser["profiles"]) or set(profiles)!=PROFILES:raise ValueError("all 3 profiles required")
    profile_summary={}; p_rows={}; issues=[];candidate_visual=collections.defaultdict(list)
    for key,p in profiles.items():
        select=set(expected) if key!="native-webgl1" else {n for n,x in expected.items() if x["mips"] and x["orientation"]=="lower"}
        if p["status"]!="measured":
            issues.append({"profile":key,"check":"profile unavailable/failed"});continue
        rows={x["label"]:x for x in p["rows"]}
        if len(rows)!=len(p["rows"]) or set(rows)!=select:raise ValueError("missing/extra/duplicate candidate render row")
        p_rows[key]=rows
        srcGL=candGL=views=0;failed=[];bad=[]
        for n,row in rows.items():
            if row["status"]!="measured":failed.append(n);issues.append({"profile":key,"path":n,"check":"texture load failed"});continue
            c=expected[n];o=orig[c["source_key"]]
            if not all(row.get(k) for k in ("encoding_ok","mip_count_ok","mip_dimensions_ok","is_vendor_texture")):
                bad.append(n);issues.append({"profile":key,"path":n,"check":"texture metadata/runtime class mismatch"})
            required={(1,1),(4,1),(16,1)}|({(4,4)} if o["wrap"]=="repeat" else set())
            observed={(v["div"],v["repetition"]) for v in row["views"]}
            if observed!=required or len(row["views"])!=len(required):raise ValueError("incomplete mip render set: "+n)
            views+=len(row["views"])
            for v in row["views"]:
                srcGL+=len(v.get("source_gl_errors",[]));candGL+=len(v.get("candidate_gl_errors",[]))
                if o["alpha"] and (v.get("source_alpha_min") is None or v.get("source_alpha_min")>=v.get("source_alpha_max",-1)):
                    issues.append({"profile":key,"path":n,"check":"alpha source not visibly exercised"})
            candidate_visual[n].append((key,row))
        if srcGL: issues.append({"profile":key,"check":"source GL errors","count":srcGL})
        if candGL: issues.append({"profile":key,"check":"candidate GL errors","count":candGL})
        if p.get("console_errors"): issues.append({"profile":key,"check":"console/JS errors","count":len(p["console_errors"])})
        f=p.get("fallback",{})
        fallback_ok=(f.get("status")=="measured" and f.get("fallbackIsWebP") is True and f.get("withLoaderCompressed") is True
                     and f.get("requiredWithoutLoaderRejected") is True and f.get("sourceFlipY") is False and f.get("ktxFlipY") is False
                     and not f.get("comparison",{}).get("gl_errors"))
        if not fallback_ok:issues.append({"profile":key,"check":"vendor GLTF optional/required fallback not proved"})
        profile_summary[key]={"expected":len(select),"measured":len(rows)-len(failed),"plane_views":views,"failed":failed,
           "encoding_mip_class_mismatch":bad,"source_gl_errors":srcGL,"candidate_gl_errors":candGL,"console_errors":len(p.get("console_errors",[])),
           "formats":dict(collections.Counter(x.get("format") for x in rows.values() if x["status"]=="measured")),
           "actual_detected_support":p.get("detected"),"transcode_config":p.get("applied"),"fallback_pass":fallback_ok,
           "pbr_views":sum(len(v.get("views",[])) for v in p.get("pbr",[]) if v.get("status")=="measured")}
    source_bytes=sum(x["bytes"] for x in orig.values());source_gzip=sum(x["gzip9"] for x in orig.values())
    sizes=[];decisions=[]
    for codec in ("etc1s","uastc"):
        for mips in (False,True):
            selected=[c for c in items if c["codec"]==codec and c["mips"]==mips and c["orientation"]=="lower"]
            if {c["source_key"] for c in selected}!=set(orig):raise ValueError("missing full texture set")
            total=sum(c["bytes"] for c in selected);gz=sum(c["gzip9"] for c in selected)
            d={"codec":codec,"mips":mips,"source_bytes":source_bytes,"candidate_bytes":total,"source_gzip9":source_gzip,"candidate_gzip9":gz,
               "raw_change_percent":round((total/source_bytes-1)*100,2),"gzip_change_percent":round((gz/source_gzip-1)*100,2)}
            if mips:
                d["transfer_mip_buffers"]={}
                for profile,rows in p_rows.items():
                    ns=[rows.get(c["label"],{}) for c in selected]
                    if all(r.get("status")=="measured" for r in ns):
                        d["transfer_mip_buffers"][profile]={"transcoded_bytes":sum(r["decoded_mip_transfer_bytes"] for r in ns),
                            "original_rgba_chain_estimate_bytes":sum(r["original_rgba_mip_estimate"] for r in ns)}
            sizes.append(d)
    for n,c in sorted(expected.items()):
        o=orig[c["source_key"]];reasons=[]
        if c["orientation"]!="lower":reasons.append("orientation control, not standalone WebP replacement")
        if not c["mips"]:reasons.append("base-only cannot retain existing GPU mip chain")
        if c["gzip9"]>=o["gzip9"]:reasons.append("no gzip transfer gain")
        seen=candidate_visual.get(n,[])
        required=PROFILES if c["mips"] and c["orientation"]=="lower" else PROFILES-{"native-webgl1"}
        if {p for p,r in seen}!=required:reasons.append("incomplete browser evidence")
        for profile,row in seen:
            if row.get("gl_error_count"):reasons.append(profile+" GL error")
            if any((v.get("different_rgb_channels",0)>0 or v.get("alpha_rms",0)>0) for v in row["views"]):
                reasons.append(profile+" lossy pixel difference")
        # Even if a candidate meets offline criteria, physical-device/game visual approval is separate.
        decisions.append({"label":n,"eligible_for_runtime_replacement":False,"offline_reject_reasons":list(dict.fromkeys(reasons)),
                          "physical_device_and_gameplay_not_verified":True})
    return {"schema":1,"release":manifest["release"],"official_validated":len(items),"source_textures":len(orig),
        "profile_summary":profile_summary,"all_comparisons":{"plane_views":sum(x["plane_views"] for x in profile_summary.values()),
        "pbr_views":sum(x["pbr_views"] for x in profile_summary.values()),"vendor_gltf_fallback_cases":sum(x["fallback_pass"] for x in profile_summary.values())},
        "sizes":sizes,"issues":issues,"decisions":decisions,"runtime_adoptions":0,
        "scope":"No physical GPU memory/FPS or production integration. Transfer buffer bytes and original RGBA estimate are not GPU allocation."}
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--manifest",type=Path,required=True);p.add_argument("--browser",type=Path,required=True);p.add_argument("--json",type=Path,required=True);a=p.parse_args()
    d=summarize(json.loads(a.manifest.read_text()),json.loads(a.browser.read_text()))
    a.json.write_text(json.dumps(d,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
    print(json.dumps({k:d[k] for k in ("official_validated","profile_summary","all_comparisons","sizes","issues","runtime_adoptions")},ensure_ascii=False))
if __name__=="__main__":main()
