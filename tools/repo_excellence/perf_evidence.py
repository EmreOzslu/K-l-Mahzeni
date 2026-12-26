#!/usr/bin/env python3
"""Offline diagnostics for existing Ashbelow X632 CSV and X1050 device reports.

No production URL, accounts, raw labels or hardware identifiers. Never infer
physical device FPS from browser submissions. Comparisons are diagnostic, not
a release gate; use tools/perf_gate.py for repeatable host A/A+A/B decisions.
"""
import argparse
import csv
import json
import math
import statistics
import sys
from pathlib import Path

KEYS = ("p50", "p95", "p99", "max")
DEVICE_ENUMS = {
    "device": {"ipad", "phone-ios", "phone-android", "tablet-android", "pc", "unknown"},
    "browser": {"android-app", "edge", "chromium", "firefox", "safari", "other"},
    "scene": {"dungeon", "town", "other"},
    "quality": {"low", "mid", "high", "ultra", "auto", "other"},
    "sampleStatus": {"sparse", "sparse-delayed", "delayed", "normal"},
}
STATS = ("frameIntervalMs", "cpuMs", "gameLogicMs", "preparationMs", "domMs",
         "renderCpuMs", "gpuMs", "canvasDpr", "estimatedSceneDpr", "targetHz",
         "inputAcceptedMs", "inputToFirstDrawMs", "audioDecodeMs")
# Suggested CPU sub-budget only. Never add per-phase p95s; percentiles may be
# different frames; CPU and GPU overlap, render CPU is not presentation.
BUDGET_MS = {"cpuMs": 6.0, "gameLogicMs": 2.5, "preparationMs": 1.5,
             "domMs": 1.0, "renderCpuMs": 2.0, "gpuMs": 12.0}
FIELDS = ("kare", "asama", "aralik_ms", "islemci_ms", "mantik_ms",
          "hazirlik_ms", "dom_ms", "cizim_ms", "gpu_ms", "tampon_dpr",
          "sahne_olcek", "sahne_taban", "hedef_hz")
CSV_METRICS = {"aralik_ms":"frameIntervalMs","islemci_ms":"cpuMs",
               "mantik_ms":"gameLogicMs","hazirlik_ms":"preparationMs",
               "dom_ms":"domMs","cizim_ms":"renderCpuMs","gpu_ms":"gpuMs"}


def number(value, name, *, minimum=0, maximum=1e9, nullable=False):
    if nullable and value is None:
        return None
    if type(value) not in (int, float) or not math.isfinite(value) or not minimum <= value <= maximum:
        raise ValueError("Invalid numeric field: " + name)
    return value


def count(value, name, n=36000):
    if type(value) is not int or not 0 <= value <= n:
        raise ValueError("Invalid counter: " + name)
    return value


def normalize_stats(value, name):
    if not isinstance(value, dict):
        raise ValueError("Missing stats: " + name)
    n = count(value.get("n"), name+".n")
    out = {"n":n}
    vals = [number(value.get(k), name+"."+k, nullable=n==0) for k in KEYS]
    if n and vals != sorted(vals):
        raise ValueError("Unordered percentiles: " + name)
    if not n and any(v is not None for v in vals):
        raise ValueError("Non-empty percentiles with no samples: " + name)
    out.update(zip(KEYS, vals))
    return out


def stats(samples):
    a = sorted(samples)
    if not a:
        return {"n":0, **dict.fromkeys(KEYS)}
    n = len(a)
    return {"n":n, **{k:round(a[math.ceil(n*q)-1],3) for k,q in zip(KEYS,(.5,.95,.99,1))}}


def budget_flags(s):
    return [k for k,v in BUDGET_MS.items() if s.get(k) and s[k]["n"]>=30 and s[k]["p95"]>v and
            (k!="gpuMs" or s[k]["n"]>=.8*s["frameIntervalMs"]["n"])]


def clean_device(raw):
    if not isinstance(raw, dict) or raw.get("schema") != "ashbelow-device-report-v1" or raw.get("source") != "browser-render-timing":
        raise ValueError("Expected X1050 browser-render-timing schema v1")
    if raw.get("hardwareVerified") is not False:
        raise ValueError("Physical device attestation cannot come from a browser report")
    clean = {}
    for key, allowed in DEVICE_ENUMS.items():
        value = raw.get(key)
        if not isinstance(value, str) or value not in allowed:
            raise ValueError("Invalid enum: " + key)
        clean[key] = value
    release = raw.get("release")
    if release is not None and (not isinstance(release,str) or len(release)!=40 or any(c not in "abcdef0123456789" for c in release)):
        raise ValueError("Invalid release SHA")
    clean["release"] = release
    if type(raw.get("gpuSoftware")) is not bool:
        raise ValueError("Missing GPU software flag")
    clean["gpuSoftware"] = raw["gpuSoftware"]
    clean["elapsedMs"] = number(raw.get("elapsedMs"),"elapsedMs",minimum=1)
    clean["refreshIntervalMs"] = number(raw.get("refreshIntervalMs"),"refreshIntervalMs",minimum=1,maximum=1000,nullable=True)
    metrics = {k:normalize_stats(raw.get(k),k) if raw.get(k) is not None else None for k in STATS}
    if any(metrics[k] is None for k in STATS if k!="gpuMs"):
        raise ValueError("Missing required metric group")
    n = count(raw.get("intervalSamples"),"intervalSamples")
    rendered = count(raw.get("renderedFrames"),"renderedFrames")
    if n != metrics["frameIntervalMs"]["n"] or rendered < n:
        raise ValueError("Frame accounting mismatch")
    l33 = count(raw.get("above33ms"),"above33ms",n)
    l50 = count(raw.get("above50ms"),"above50ms",l33)
    # C1 source uses 33.3ms, not a strict 33.0ms threshold.
    clean.update(intervalSamples=n, renderedFrames=rendered,
                 above33_3ms=l33, above50ms=l50,
                 rateAbove33_3ms=round(l33/n,6) if n else None,
                 rateAbove50ms=round(l50/n,6) if n else None,
                 metrics=metrics, budgetReview=budget_flags(metrics),
                 hardwareVerified=False, presentationFpsVerified=False)
    return clean


def diagnose_csv(stream):
    reader = csv.DictReader(stream)
    if tuple(reader.fieldnames or [])!=FIELDS:
        raise ValueError("Invalid X632 CSV header")
    groups=[]
    previous_label=None
    for index,row in enumerate(reader):
        if index>=36000 or None in row or any(row[k] is None for k in FIELDS):
            raise ValueError("Malformed or too large CSV")
        if row["kare"]!=str(index):
            raise ValueError("Non-consecutive frame indices")
        vals={}
        for key in FIELDS[2:]:
            try:
                v=None if row[key]=="" else float(row[key])
            except ValueError:
                raise ValueError("Invalid CSV number: "+key) from None
            vals[key]=number(v,key,nullable=key in {"gpu_ms","tampon_dpr","sahne_taban","hedef_hz"})
        # Stage labels may contain arbitrary text: only preserve their ordering.
        if previous_label != row["asama"]:
            previous_label=row["asama"]
            groups.append([])
        groups[-1].append(vals)
    if not groups:
        raise ValueError("Empty CSV")
    stages=[]
    for idx,group in enumerate(groups,1):
        # Match koReport632: stage boundary interval belongs to prior stage.
        kept=group[1:]
        metrics={name:stats([r[field] for r in kept if r[field] is not None and
                 (field!="aralik_ms" or r[field]>0)]) for field,name in CSV_METRICS.items()}
        frames=[r["aralik_ms"] for r in kept if r["aralik_ms"]>0]
        n=len(frames)
        stages.append({"stage":idx,"boundaryMs":group[0]["aralik_ms"],
                       "intervalSamples":n,"above33ms":sum(v>33 for v in frames),
                       "above33_3ms":sum(v>33.3 for v in frames),"above50ms":sum(v>50 for v in frames),
                       "estimatedSceneDpr":stats([r["tampon_dpr"]*r["sahne_olcek"] for r in kept if r["tampon_dpr"] and r["sahne_olcek"]>0]),
                       "metrics":metrics,"budgetReview":budget_flags(metrics)})
    return {"schema":"ashbelow-perf-csv-diagnostics-v1","stageCount":len(stages),
            "stages":stages,"hardwareVerified":False,"presentationFpsVerified":False,
            "decision":"DIAGNOSTIC_ONLY"}


def compare_device(a,b):
    reasons=[]
    for k in ("device","browser","scene","quality","gpuSoftware"):
        if a[k]!=b[k]: reasons.append("different "+k)
    for k in ("sampleStatus",):
        if a[k]!="normal" or b[k]!="normal": reasons.append("abnormal sampling")
    if min(a["intervalSamples"], b["intervalSamples"])<300:
        reasons.append("fewer than 300 intervals")
    if any(not 14000<=row["elapsedMs"]<=18000 for row in (a,b)):
        reasons.append("nonstandard sampling window")
    if abs(a["elapsedMs"]-b["elapsedMs"])>500:
        reasons.append("measurement windows differ")
    r1,r2=a["refreshIntervalMs"],b["refreshIntervalMs"]
    if r1 is None or r2 is None or abs(r1-r2)>.5:
        reasons.append("refresh interval missing/different")
    for key,tolerance in (("canvasDpr",.03),("estimatedSceneDpr",.03),("targetHz",.5)):
        aa,bb=(r["metrics"][key] for r in (a,b))
        # Compare quality distribution, not only quality label / median.
        if min(aa["n"],bb["n"])<30 or any(abs(aa[k]-bb[k])>tolerance for k in KEYS):
            reasons.append("missing/different "+key)
    x,y=a["metrics"]["frameIntervalMs"],b["metrics"]["frameIntervalMs"]
    deltas={k:round(y[k]-x[k],3) for k in KEYS if x[k] is not None and y[k] is not None}
    return {"decision":"NOT_COMPARABLE" if reasons else "DIAGNOSTIC_ONLY",
            "reasons":reasons,"frameDeltaMs":deltas,
            "sameSeedAndRouteVerified":False,"samePhysicalDeviceVerified":False,
            "presentationFpsVerified":False,
            "note":"C1 reports lack attested device and seed/route identity; never a performance release gate."}


def read_json(path):
    if path.stat().st_size>4*1024*1024:
        raise ValueError("JSON report exceeds size budget")
    return json.loads(path.read_text(encoding="utf-8"))


def main(argv=None):
    p=argparse.ArgumentParser(description=__doc__)
    sub=p.add_subparsers(dest="command",required=True)
    sub.add_parser("device").add_argument("report",type=Path)
    sub.add_parser("csv").add_argument("report",type=Path)
    c=sub.add_parser("compare");c.add_argument("before",type=Path);c.add_argument("after",type=Path)
    args=p.parse_args(argv)
    try:
        if args.command=="device": out=clean_device(read_json(args.report))
        elif args.command=="compare": out=compare_device(clean_device(read_json(args.before)),clean_device(read_json(args.after)))
        else:
            if args.report.stat().st_size>8*1024*1024: raise ValueError("CSV report exceeds size budget")
            with args.report.open(encoding="utf-8",newline="") as stream: out=diagnose_csv(stream)
        print(json.dumps(out,ensure_ascii=False,indent=2))
        return 2 if out.get("decision")=="NOT_COMPARABLE" else 0
    except (OSError,ValueError,TypeError,KeyError):
        # Invalid input can contain identifiers. Never echo arbitrary content/path.
        print("Geçersiz veya okunamayan ölçüm dosyası.",file=sys.stderr)
        return 2


if __name__=="__main__":
    raise SystemExit(main())
