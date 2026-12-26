#!/usr/bin/env python3
"""P5 evidence evaluator; original P4 gate is intentionally unchanged.

A verified title-to-create UI transition can substitute for a missing Playwright
click success log (the click may dispatch before the API timeout). This is
recorded as a transition, never a fabricated successful click. P5 also requires
native well identity and observed visible WP panel controls before descent.
"""
import json
import math
import sys
from pathlib import Path

def assess_v2(rows):
    if not rows or not isinstance(rows,list):return "INCONCLUSIVE",["missing rows"],{}
    result=[r for r in rows if r.get("kind")=="result"]
    if len(result)!=1 or rows[-1] is not result[0]:return "INCONCLUSIVE",["missing/ambiguous final result"],{}
    times=[x.get("elapsed_s") for x in rows]
    if any(type(t) not in (int,float) or not math.isfinite(t) or t<0 for t in times) or times!=sorted(times):
        return "INCONCLUSIVE",["invalid evidence ordering"],{}
    r=result[0];checks=[x for x in rows if x.get("kind")=="checkpoint"]; acts=[x for x in rows if x.get("kind")=="action"]
    actnames=[a.get("action") for a in acts]
    evidence={"attack_controls_sent":sum(a.startswith("hold:") and "Space" in a for a in actnames if isinstance(a,str)),
              "pickup_key_commands":actnames.count("key:z"),
              "max_reported_kills":max((x.get("kills") or 0 for x in checks),default=0),
              "loot_pickup_verified":False}
    if any(x.get("game_errors",0)>0 for x in checks) or r.get("page_errors",0)>0:
        return "FAIL",["page or game errors"],evidence
    missing=[]
    if r["elapsed_s"]<600 or r.get("requested_seconds")!=600 or r.get("complete_wall_clock") is not True or r.get("reason")!="deadline":missing.append("full 600s wall-clock run not verified")
    if len(acts)!=r.get("actions"):missing.append("action count mismatch")
    def find(pred,after=-1):
        return next((i for i,x in enumerate(rows) if i>after and pred(x)),None)
    def action(name,x):return x.get("kind")=="action" and x.get("action")==name
    title=find(lambda x:x.get("kind")=="checkpoint" and x.get("mode")=="title" and x.get("title") is True)
    created=find(lambda x:x.get("kind")=="checkpoint" and x.get("mode")=="create" and x.get("create") is True,title if title is not None else len(rows))
    named=find(lambda x:action("enter synthetic character name",x),created if created is not None else len(rows))
    started=find(lambda x:action("start adventure",x),named if named is not None else len(rows))
    if started is None:missing.append("ordered visible title→create→named→start flow missing")
    evidence["new_character_click_logged"]="new character" in actnames
    evidence["title_to_create_transition_observed"]=created is not None
    if started is not None and "new character" not in actnames:
        evidence["initial_click_evidence"]="visible transition observed; click success not logged"
    native=find(lambda x:x.get("kind")=="well-native-target" and isinstance(x.get("label"),str) and
                ("Kül Kuyusu" in x["label"] or "Ash Well" in x["label"]),started if started is not None else len(rows))
    # Native nearest identity is separately present in checkpoint; label alone not enough.
    if native is not None:
        near=[x for x in rows[:native] if x.get("kind")=="checkpoint" and isinstance(x.get("nearest"),dict)]
        if not near or near[-1]["nearest"].get("well") is not True or near[-1]["nearest"].get("kind")!="wp":
            native=None
    panel=find(lambda x:x.get("kind")=="panel-observed" and x.get("npc_key")=="wp" and x.get("visible") is True and x.get("well_panel") is True and
               any(not b.get("disabled",True) and ("Mahzene in" in str(b.get("text","")) or "Descend" in str(b.get("text",""))) for b in x.get("buttons",[])),
               native if native is not None else len(rows))
    if panel is None:missing.append("native well target and visible WP descent control missing")
    selected=find(lambda x:action("choose floor 1",x),panel if panel is not None else len(rows))
    descended=find(lambda x:action("descend via well menu",x) or action("descend via visible native well menu",x),selected if selected is not None else len(rows))
    if descended is None:missing.append("ordered floor selection/descent UI evidence missing")
    playable=find(lambda x:x.get("kind")=="checkpoint" and x.get("zone")=="dungeon" and x.get("floor")==1 and x.get("mode")=="play" and x.get("loading") is False,descended if descended is not None else len(rows))
    if playable is None:missing.append("floor 1 playable checkpoint missing")
    else:evidence["floor1_playable_at_s"]=rows[playable]["elapsed_s"]
    if r.get("trusted_clicks",0)<4:missing.append("trusted click evidence missing")
    if r.get("host_only") is not True or r.get("physical_fps_verified") is not False:missing.append("physical FPS disclaimer missing")
    return ("INCONCLUSIVE",missing,evidence) if missing else ("PASS",["scoped local UI flow only; not human usability, device FPS, or every floor"],evidence)

def main():
    if len(sys.argv)!=2:return 2
    try:
        p=Path(sys.argv[1]);assert p.stat().st_size<=4*1024*1024
        code,why,evidence=assess_v2([json.loads(x) for x in p.read_text(encoding="utf8").splitlines() if x])
    except (AssertionError,OSError,ValueError,TypeError,KeyError,AttributeError):
        code,why,evidence="INCONCLUSIVE",["invalid evidence"],{}
    print(json.dumps({"decision":code,"details":why,"evidence":evidence},ensure_ascii=False))
    return {"PASS":0,"FAIL":1,"INCONCLUSIVE":2}[code]
if __name__=="__main__":raise SystemExit(main())
