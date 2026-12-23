#!/usr/bin/env python3
"""Local read-only Android release inventory and opt-in 30-minute ADB diagnostic."""
import argparse
from collections import Counter, defaultdict
import hashlib
import json
from pathlib import Path
import re
import shutil
import subprocess
import time
from zipfile import ZipFile, ZIP_STORED, BadZipFile
import zlib

PACKAGE = "com.emre.kulmahzeni"
DURATION, INTERVAL = 1800, 60
CHUNK = 1024 * 1024

def category(name):
    if name.startswith("base/"): name=name[5:]
    if name == "assets/index.html": return "game_html"
    if name.startswith("assets/assets/hero/"): return "hero"
    if name.startswith("assets/assets/tex/"): return "textures"
    if name.startswith("assets/"): return "other_game_assets"
    if name.startswith(("res/","resources.")): return "android_resources"
    if name.startswith(("dex/","classes")): return "dex"
    if name.startswith("lib/"): return "native_libraries"
    return "metadata_other"

def file_hash(path):
    h=hashlib.sha256()
    with path.open("rb") as f:
        for b in iter(lambda:f.read(CHUNK),b""):h.update(b)
    return h.hexdigest()

def trial_stored(z,info):
    """Count raw DEFLATE bytes, verify roundtrip in RAM; never create a modified APK."""
    c=zlib.compressobj(6,zlib.DEFLATED,-zlib.MAX_WBITS)
    d=zlib.decompressobj(-zlib.MAX_WBITS)
    original=hashlib.sha256();result=hashlib.sha256();size=0
    def consume(b):
        nonlocal size
        size+=len(b);result.update(d.decompress(b))
    with z.open(info) as f:
        for b in iter(lambda:f.read(CHUNK),b""):
            original.update(b);consume(c.compress(b))
    consume(c.flush());result.update(d.flush())
    if not d.eof or original.digest()!=result.digest():raise ValueError("compression roundtrip mismatch")
    return size

def inspect_archive(path,trial=False):
    # Signed release stays byte-for-byte untouched.
    digest=file_hash(path);size=path.stat().st_size
    groups=defaultdict(lambda:{"entries":0,"unpacked_bytes":0,"packed_bytes":0,
                              "stored_entries":0,"stored_bytes":0,"trial_stored_deflate_bytes":0})
    with ZipFile(path) as z:
        all_entries=z.infolist()
        entries=[i for i in all_entries if not i.is_dir()]
        if len(all_entries)>100_000 or sum(i.file_size for i in entries)>2_000_000_000:
            raise ValueError("archive limit exceeded")
        if len({i.filename for i in all_entries})!=len(all_entries):raise ValueError("duplicate ZIP entry")
        if z.testzip() is not None:raise ValueError("archive CRC failure")
        for i in entries:
            g=groups[category(i.filename)];g["entries"]+=1;g["unpacked_bytes"]+=i.file_size;g["packed_bytes"]+=i.compress_size
            if i.compress_type==ZIP_STORED:
                g["stored_entries"]+=1;g["stored_bytes"]+=i.file_size
                if trial:g["trial_stored_deflate_bytes"]+=trial_stored(z,i)
    if size!=path.stat().st_size or digest!=file_hash(path):raise ValueError("archive changed during inspection")
    packed=sum(g["packed_bytes"] for g in groups.values())
    if packed>size:raise ValueError("archive payload size invalid")
    result={"sha256":digest,"archive_bytes":size,"zip_entries":len(all_entries),"file_entries":len(entries),
            "unpacked_bytes":sum(g["unpacked_bytes"] for g in groups.values()),
            "packed_payload_bytes":packed,"zip_nonpayload_bytes":size-packed,
            "crc_verified":True,"groups":dict(sorted(groups.items()))}
    if trial:
        old=sum(g["stored_bytes"] for g in groups.values())
        new=sum(g["trial_stored_deflate_bytes"] for g in groups.values())
        result["deflate_trial"]={"stored_input_bytes":old,"raw_deflate_output_bytes":new,
            "hypothetical_payload_delta_bytes":new-old,"byte_roundtrip_verified":True,
            "is_signed_or_installable_apk":False}
    else:
        for g in groups.values():g.pop("trial_stored_deflate_bytes")
    return result

def select_device(text):
    # Never include serials, device names or adb stdout in errors/reports.
    listed=[];header=False
    for line in text.splitlines():
        if line.strip()=="List of devices attached":header=True;continue
        if not header or not line.strip():continue
        fields=line.split()
        listed.append((fields[0],fields[1] if len(fields)>=2 else "unknown"))
    if len(listed)!=1 or listed[0][1]!="device":raise ValueError("exactly one authorized ADB device required")
    return listed[0][0]

def thermal_status(text):
    if re.search(r"(?mi)^\s*(?:IsStatusOverride:\s*true|HAL Ready:\s*false)\s*$",text):return None
    found=re.findall(r"(?mi)^\s*Thermal Status\s*:\s*([0-6])\s*$",text)
    return int(found[0]) if len(found)==1 else None

def pid_set(text):
    if re.fullmatch(r"\s*(?:[0-9]+\s*)*\s*",text):
        return {int(x) for x in text.split()}
    return None

def gfx_summary(text,pids):
    if not pids:return None
    pattern=r"(?m)^\s*\*\* Graphics info for pid (\d+) \[([^\]]+)\] \*\*\s*$"
    chunks=re.split(pattern,text)
    matches=[]
    for i in range(1,len(chunks),3):
        pid,name,body=int(chunks[i]),chunks[i+1],chunks[i+2]
        if pid not in pids or name!=PACKAGE:continue
        def field(p):
            m=re.findall(p,body,re.M)
            return int(m[0]) if len(m)==1 else None
        total=field(r"^\s*Total frames rendered:\s*(\d+)\s*$")
        jank=field(r"^\s*Janky frames:\s*(\d+)(?:\s*\([^\n]*\))?\s*$")
        p95=field(r"^\s*95th percentile:\s*(\d+)ms\s*$")
        epoch=field(r"^\s*Stats since:\s*(\d+)ns\s*$")
        if total is not None and jank is not None and jank<=total:
            matches.append((pid,epoch,total,jank,p95))
    return matches[0] if len(matches)==1 else None

def exit_records(text):
    # The exit-info command itself is package scoped. Only deduplication values
    # are kept in memory; no timestamp / process / PID appears in output.
    blocks=re.split(r"(?mi)^\s*ApplicationExitInfo\s+#\d+\s*:\s*",text)
    if len(blocks)==1:
        empty_header=(re.search(r"(?mi)^ACTIVITY MANAGER PROCESS EXIT INFO \(dumpsys activity exit-info\)\s*$",text)
                      and re.search(r"(?mi)^Last Timestamp of Persistence Into Persistent Storage:\s*\S+",text))
        return {} if empty_header or re.search(r"(?i)no (?:historical process )?exit (?:reasons|info|records)",text) else None
    records={}
    for body in blocks[1:]:
        t=re.search(r"\btimestamp=(\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}(?:\.\d+)?)",body)
        pid=re.search(r"\bpid=(\d+)",body)
        reason=re.search(r"(?<![A-Za-z])reason=(\d+)",body)
        process=re.search(r"\bprocess=([^\s]+)",body)
        if not all((t,pid,reason,process)):return None
        name=process.group(1)
        if name!=PACKAGE and not name.startswith(PACKAGE+":"):continue
        code=int(reason.group(1))
        # Future platform reason numbers remain numeric; do not invent meanings.
        if not 0<=code<=999:return None
        records[(t.group(1),int(pid.group(1)),name)]=code
    return records

class Adb:
    def __init__(self,path):
        self.path=path;self.serial=None
        self.serial=select_device(self.call(("devices",),selected=False) or "")
    def call(self,args,selected=True,allow_missing_pid=False):
        cmd=[self.path]+(["-s",self.serial] if selected else [])+list(args)
        try:r=subprocess.run(cmd,capture_output=True,text=True,errors="replace",timeout=12,check=False)
        except (OSError,subprocess.TimeoutExpired):return None
        if r.returncode==0:return r.stdout
        if allow_missing_pid and r.returncode==1 and not r.stdout.strip() and not r.stderr.strip():return ""
        return None
    def sample(self):
        p=self.call(("shell","pidof",PACKAGE),allow_missing_pid=True)
        pids=pid_set(p) if p is not None else None
        gfx=self.call(("shell","dumpsys","gfxinfo",PACKAGE)) if pids else None
        thermo=self.call(("shell","dumpsys","thermalservice"))
        exits=self.call(("shell","dumpsys","activity","exit-info",PACKAGE))
        # Detect process changes during the diagnostic queries, not just between samples.
        after=self.call(("shell","pidof",PACKAGE),allow_missing_pid=True)
        post=pid_set(after) if after is not None else None
        if pids!=post:gfx=None
        return {"running":None if post is None else bool(post),
                "gfx":gfx_summary(gfx,post) if gfx is not None else None,
                "thermal":thermal_status(thermo) if thermo is not None else None,
                "exits":exit_records(exits) if exits is not None else None}

def run_probe(adb,clock=time.monotonic,sleep=time.sleep,duration=DURATION,interval=INTERVAL):
    start=clock();samples=[];last=None;seen=None;new_records={};resets=0
    frames=jank=intervals=0;complete=False;stopped=False
    try:
        for target in range(0,duration+1,interval):
            delay=start+target-clock()
            if delay>0:sleep(delay)
            began=clock()-start
            row=adb.sample();elapsed=round(clock()-start,3);g=row["gfx"];ex=row["exits"]
            frame_delta=jank_delta=None
            # Only adjacent samples of the same counter epoch are compared.
            if last is not None and g is not None:
                if (g[:2]==last[:2] and g[1] is not None and g[2]>=last[2] and g[3]>=last[3]
                    and g[3]-last[3]<=g[2]-last[2]):
                    frame_delta=g[2]-last[2];jank_delta=g[3]-last[3]
                    frames+=frame_delta;jank+=jank_delta;intervals+=1
                else:resets+=1
            last=g
            if ex is not None:
                if seen is None:seen=set(ex)
                else:
                    for k in ex:
                        if k not in seen or k in new_records:new_records[k]=ex[k]
                    seen.update(ex)
            samples.append({"elapsed_s":elapsed,"sample_started_s":round(began,3),
                            "sample_duration_s":round(elapsed-began,3),"app_running":row["running"],"thermal_status":row["thermal"],
                            "gfx_frame_delta":frame_delta,"gfx_jank_delta":jank_delta,
                            "gfx_p95_ms_cumulative":g[4] if g is not None else None,
                            "gfx_available":g is not None,
                            "exit_info_available":ex is not None})
        complete=True
    except KeyboardInterrupt:stopped=True
    elapsed=round(clock()-start,3)
    expected=duration//interval+1
    coverage=(len(samples)==expected and all(s["app_running"] is True and s["thermal_status"] is not None
                and s["exit_info_available"] and s["gfx_available"] for s in samples)
              and intervals==expected-1 and frames>0
              and all(abs(s["sample_started_s"]-i*interval)<=5 and s["sample_duration_s"]<interval for i,s in enumerate(samples)))
    return {"schema":1,"duration_requested_s":duration,"sample_interval_s":interval,
            "elapsed_s":elapsed,"completed":complete and elapsed>=duration,
            "interrupted":stopped,"diagnostic_coverage_complete":coverage,
            "app_running_at_all_samples":len(samples)==expected and all(s["app_running"] is True for s in samples),
            "samples":samples,
            "gfx":{"valid_intervals":intervals,"counter_epoch_changes":resets,
                   "covered_frame_count":frames,"covered_jank_count":jank,
                   "covered_jank_percent":round(100*jank/frames,3) if frames else None},
            "thermal":{"available_samples":sum(s["thermal_status"] is not None for s in samples),
                       "max_status":max((s["thermal_status"] for s in samples if s["thermal_status"] is not None),default=None)},
            "exits":{"available_samples":sum(s["exit_info_available"] for s in samples),
                     "new_reason_counts":dict(sorted(Counter(new_records.values()).items())),
                     "baseline_available":bool(samples and samples[0]["exit_info_available"])}}

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--apk",type=Path);p.add_argument("--aab",type=Path)
    p.add_argument("--deflate-trial",action="store_true",help="lossless byte-count experiment only; no modified APK")
    p.add_argument("--device",action="store_true",help="explicit opt-in to local authorized ADB observation for 30 minutes")
    p.add_argument("--output",type=Path)
    args=p.parse_args()
    if not (args.apk or args.aab or args.device):p.error("choose --apk, --aab or explicit --device")
    if args.output and args.output.exists():p.error("output exists; choose a new file")
    out={"schema":1}
    try:
        for k in ("apk","aab"):
            path=getattr(args,k)
            if path:out[k]=inspect_archive(path,args.deflate_trial)
        if args.device:
            adb=shutil.which("adb")
            if not adb:raise ValueError("ADB unavailable; no device measurement")
            out["device"]=run_probe(Adb(adb))
    except (ValueError,OSError,BadZipFile,RuntimeError,zlib.error) as e:
        # Do not echo arbitrary exceptions or raw ADB/ZIP paths.
        safe={"ADB unavailable; no device measurement","exactly one authorized ADB device required",
              "archive limit exceeded","duplicate ZIP entry","archive CRC failure","archive changed during inspection",
              "compression roundtrip mismatch","archive payload size invalid"}
        p.exit(2,(str(e) if isinstance(e,ValueError) and str(e) in safe else "diagnostic failed")+ "\n")
    payload=json.dumps(out,indent=2,sort_keys=True)
    if args.output:
        with args.output.open("x") as f:f.write(payload+"\n")
    else:print(payload)
    if args.device and not (out["device"]["completed"] and out["device"]["diagnostic_coverage_complete"]):return 2
    return 0
if __name__=="__main__":raise SystemExit(main())
