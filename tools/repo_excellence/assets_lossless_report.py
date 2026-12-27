#!/usr/bin/env python3
"""Fail closed on actual browser mismatch; stage evidence only."""
import argparse,json
from pathlib import Path
def report(m,b):
    if m["release"]!=b["release"] or m["schema"]!=1 or b["schema"]!=1:raise ValueError("release/schema mismatch")
    candidates={r["path"]:r for r in m["rows"] if r["status"]=="candidate"}
    if len(candidates)!=m["candidates"] or len(candidates)!=b["candidate_count"]:raise ValueError("candidate identity")
    profiles={x["profile"]:x for x in b["profiles"]}
    if set(profiles)!={"webgl","webgl2"} or len(profiles)!=len(b["profiles"]):raise ValueError("both exact profiles required")
    rejects={p:[] for p in candidates};metrics={};total_channels=total_views=0
    for profile,p in profiles.items():
        if p["status"]!="measured" or p.get("revision")!="147":raise ValueError("actual vendor profile unavailable")
        rows={r["path"]:r for r in p["rows"]}
        if set(rows)!=set(candidates) or len(rows)!=len(p["rows"]):raise ValueError("render rows incomplete/duplicated")
        metrics[profile]={"views":0,"channels":0,"different":0,"gl_errors":0,"console_errors":len(p.get("console_errors",[]))}
        for path,r in rows.items():
            views=r.get("views",[])
            if r["status"]!="measured" or len(views)!=10:rejects[path].append(profile+": incomplete render");continue
            if p.get("console_errors"):rejects[path].append(profile+": console errors")
            if any(v["different"] or v["max"] for v in views):rejects[path].append(profile+": different pixels")
            if any(v.get("source_gl") or v.get("candidate_gl") for v in views):rejects[path].append(profile+": GL error")
            for v in views:
                metrics[profile]["views"]+=1;metrics[profile]["channels"]+=v["channels"];metrics[profile]["different"]+=v["different"]
                metrics[profile]["gl_errors"]+=len(v.get("source_gl",[]))+len(v.get("candidate_gl",[]))
    accepted=[r for p,r in candidates.items() if not rejects[p] and r["candidate"]["rgba_exact"] and r["source_bytes"]>r["candidate"]["bytes"] and r["source_gzip9"]>r["candidate"]["gzip9"]]
    def sums(rs):return {"count":len(rs),"source_bytes":sum(r["source_bytes"] for r in rs),"candidate_bytes":sum(r["candidate"]["bytes"] for r in rs),
      "raw_saved":sum(r["source_bytes"]-r["candidate"]["bytes"] for r in rs),"gzip_saved":sum(r["source_gzip9"]-r["candidate"]["gzip9"] for r in rs)}
    return {"schema":1,"release":m["release"],"vendor_sha256":b["vendor_sha256"],"inventory":m["inventory"],"scoped":m["scoped"],"candidate_results":sums(list(candidates.values())),
      "exact_browser_candidates":sums(accepted),"meaningful_100B_candidates":sums([r for r in accepted if r["source_bytes"]-r["candidate"]["bytes"]>=100]),"metrics":metrics,
      "decisions":[{"path":p,"source_sha256":r["source_sha256"],"candidate_sha256":r["candidate"]["sha256"],
         "raw_saved":r["source_bytes"]-r["candidate"]["bytes"],"gzip_saved":r["source_gzip9"]-r["candidate"]["gzip9"],"browser_exact":not rejects[p],"reject_reasons":rejects[p]} for p,r in candidates.items()],
      "runtime_adoptions":0,"scope":"isolated Chrome SwiftShader, no physical-device/gameplay/FPS/CDN claims; candidates not installed"}
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--manifest",type=Path,required=True);p.add_argument("--browser",type=Path,required=True);p.add_argument("--json",type=Path,required=True);a=p.parse_args()
    d=report(json.loads(a.manifest.read_text()),json.loads(a.browser.read_text()));a.json.write_text(json.dumps(d,indent=2)+"\n")
if __name__=="__main__":main()
