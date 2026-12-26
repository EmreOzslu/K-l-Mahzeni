#!/usr/bin/env python3
"""Fail-closed evaluation of fresh UI-only first-ten-minute JSONL evidence."""
import json
import math
import sys
from pathlib import Path

def assess(rows):
    if not isinstance(rows,list) or not rows:return "INCONCLUSIVE",["missing rows"]
    result=[r for r in rows if r.get("kind")=="result"]
    if len(result)!=1 or rows[-1] is not result[0]:return "INCONCLUSIVE",["missing/ambiguous final result"]
    r=result[0]; checks=[x for x in rows if x.get("kind")=="checkpoint"]; acts=[x.get("action") for x in rows if x.get("kind")=="action"]
    if any(x.get("game_errors",0)>0 for x in checks) or r.get("page_errors",0)>0:
        return "FAIL",["page or game errors"]
    missing=[]
    elapsed=r.get("elapsed_s")
    if type(elapsed) not in (int,float) or not math.isfinite(elapsed) or elapsed<600 or r.get("requested_seconds")!=600 or r.get("complete_wall_clock") is not True or r.get("reason")!="deadline":missing.append("full 600s wall-clock run not verified")
    if len(acts)!=r.get("actions") or not {"new character","start adventure","descend via well menu"}.issubset(acts):missing.append("required visible UI action evidence missing")
    if r.get("trusted_clicks",0)<4:missing.append("trusted click evidence missing")
    if not any(x.get("zone")=="dungeon" and x.get("floor")==1 and x.get("mode")=="play" and x.get("loading") is False for x in checks):missing.append("floor 1 playable checkpoint missing")
    if r.get("host_only") is not True or r.get("physical_fps_verified") is not False:missing.append("physical FPS disclaimer missing")
    return ("INCONCLUSIVE",missing) if missing else ("PASS",["scoped local UI flow only; not human usability, device FPS, or every floor"])

def main():
    if len(sys.argv)!=2:return 2
    try:
        p=Path(sys.argv[1])
        if p.stat().st_size>2*1024*1024:raise ValueError()
        rows=[json.loads(x) for x in p.read_text(encoding="utf8").splitlines() if x]
        code,why=assess(rows)
    except (OSError,ValueError,TypeError,KeyError,AttributeError):
        code,why="INCONCLUSIVE",["invalid evidence"]
    print(json.dumps({"decision":code,"details":why},ensure_ascii=False))
    return {"PASS":0,"FAIL":1,"INCONCLUSIVE":2}[code]
if __name__=="__main__":raise SystemExit(main())
