#!/usr/bin/env python3
"""Actual Chrome DOM + PointerEvent dispatch + real timers; isolated X1076, not full game."""
import argparse
import hashlib
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
HTML = """<!doctype html><meta charset=utf-8><style>#ip1076 {position:absolute;display:none} #ip1076.on {display:block}</style>
<div id=panel><button id=a title=First>A</button><button id=b title=Second>B</button></div>"""
INIT = """const SET={ip1076:700},P=null,T16=(a,b)=>a,esc=s=>s;
let closePanel=()=>{},setHTML=()=>'',saveSet=()=>{};
globalThis.clicked=0;document.querySelector('#a').addEventListener('click',()=>clicked++);
globalThis.events=(id,type,mouse='touch',x=4)=>document.querySelector('#'+id).dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,pointerType:mouse,pointerId:1,clientX:x,clientY:4,buttons:0}));
globalThis.state=()=>({visible:IP1076.S.acik,domVisible:!!document.querySelector('#ip1076.on'),owner:IP1076.S.el?.id||null,a:document.querySelector('#a').title,b:document.querySelector('#b').title,cards:document.querySelectorAll('#ip1076').length,clicked});
"""
def run(browser, src):
    page = browser.new_page(viewport={"width": 800, "height": 600})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_content(HTML)
    page.add_script_tag(content=INIT + src)
    state = lambda: page.evaluate("state()")
    event = lambda id, type, pointer="touch", x=4: page.evaluate("([id,type,pointer,x])=>events(id,type,pointer,x)", [id,type,pointer,x])
    wait = page.wait_for_timeout
    # Mouse parity: switch, close, one reused card, original title.
    event("a", "pointerover", "mouse"); wait(760); mouse_a=state()
    event("b", "pointerover", "mouse"); wait(100); mouse_b=state()
    page.evaluate("closePanel()"); mouse_closed=state()
    assert mouse_a["owner"]=="a" and mouse_b["owner"]=="b" and mouse_closed["owner"] is None
    assert mouse_closed["a"]=="First" and mouse_closed["b"]=="Second" and mouse_closed["cards"]==1
    # A normal touch release, click suppression and delayed cleanup.
    event("a","pointerdown");wait(540);touch_open=state()
    event("a","pointerup"); page.locator("#a").dispatch_event("click");wait(2300);touch_closed=state()
    assert touch_open["visible"] and touch_open["domVisible"] and touch_closed["clicked"]==0
    assert not touch_closed["visible"] and touch_closed["a"]=="First"
    # Movement cancels pending touch.
    event("a","pointerdown");event("a","pointermove","touch",20);wait(540);move=state()
    assert not move["visible"]
    # Stale release A after new hold B. Timing margins ~200 ms either side.
    event("a","pointerdown");wait(540);event("a","pointerup");wait(550)
    event("b","pointerdown");wait(540);second_open=state();assert second_open["owner"]=="b"
    wait(1250);stale=state();event("b","pointerup");wait(2300);own_close=state()
    assert not own_close["visible"] and own_close["b"]=="Second"
    # Blur while pending: dispatched native Event, not actual tab switch.
    event("a","pointerdown");wait(200);page.evaluate("window.dispatchEvent(new Event('blur'))");wait(400);blur=state()
    page.evaluate("closePanel()");assert not state()["visible"]
    page.close()
    assert not errors,errors
    return {"mouse_a":mouse_a,"mouse_b":mouse_b,"mouse_closed":mouse_closed,"touch_open":touch_open,"touch_closed":touch_closed,"movement_cancel":move,"second_open":second_open,"stale_at_a_deadline":stale,"second_own_release":own_close,"blur_pending":blur,"pageErrors":errors}
def main():
    p=argparse.ArgumentParser()
    p.add_argument("--baseline",type=Path,required=True)
    p.add_argument("--candidate",type=Path,default=ROOT/"src/js/x/1076_ipucu.js")
    p.add_argument("--browser",type=Path,required=True)
    a=p.parse_args()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=str(a.browser),args=["--no-sandbox","--disable-gpu"])
        result={"scope":"Chromium isolated DOM, real timers, dispatched synthetic PointerEvent/blur; not game/physical touch","browser":browser.version}
        for label,source in [("baseline",a.baseline),("candidate",a.candidate)]:
            data=source.read_bytes()
            result[label]={"sourceSha256":hashlib.sha256(data).hexdigest(),**run(browser,data.decode())}
        browser.close()
    old,new=result["baseline"],result["candidate"]
    keys=["mouse_a","mouse_b","mouse_closed","touch_open","touch_closed","movement_cancel","second_open","second_own_release"]
    assert all(old[k]==new[k] for k in keys),"normal states differ"
    assert old["stale_at_a_deadline"]["visible"] is False and new["stale_at_a_deadline"]["visible"] is True
    assert new["stale_at_a_deadline"]["owner"]=="b"
    assert old["blur_pending"]["visible"] is True and new["blur_pending"]["visible"] is False
    result["exactNormalStatePairs"]=len(keys)
    result["scopedFixes"]=2
    print(json.dumps(result,indent=2))
if __name__=="__main__":main()
