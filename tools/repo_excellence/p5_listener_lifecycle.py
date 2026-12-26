#!/usr/bin/env python3
"""Scoped native EventTarget listener census of actual audio-wake, not audio hardware."""
import os
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[2]
def main():
    # No network: new isolated browser page, actual source injected locally.
    chrome=os.environ.get("KM_CHROMIUM") or "/usr/bin/chromium"
    with sync_playwright() as p,p.chromium.launch(executable_path=chrome,args=["--no-sandbox","--no-zygote"]) as b:
        ctx=b.new_context(service_workers="block")
        ctx.route("**/*",lambda r:r.abort())
        ctx.route_web_socket("**/*",lambda _:None)
        pg=ctx.new_page();errs=[];pg.on("pageerror",lambda _:errs.append("pageerror"))
        pg.set_content("<!doctype html><title>Local listener fixture</title>")
        pg.add_script_tag(content="""
        const SET={sound:true},NET={on:false},AU={ctx:null,gate:{gain:{value:1}}};
        let saves=0,mixes=0,hidden=false;
        Object.defineProperty(document,'hidden',{get:()=>hidden});
        const landscapeBlock87=()=>false,dmusSync=()=>mixes++,save=()=>saves++;
        window.fixtures=[];
        class FixtureContext extends EventTarget{
         state='running';resumes=0;suspends=0;
         resume(){this.resumes++;return new Promise(()=>{});}
         suspend(){this.suspends++;return new Promise(()=>{});}
        }
        """)
        cdp=ctx.new_cdp_session(pg)
        def listeners(expr, event):
            result=cdp.send("Runtime.evaluate",{"expression":expr,"objectGroup":"listener-census"})["result"]
            obj=result["objectId"]
            found=cdp.send("DOMDebugger.getEventListeners",{"objectId":obj})["listeners"]
            return sum(x["type"]==event for x in found)
        kinds=("focus","pagehide","pageshow","pointerdown","pointerup","touchend","keydown","click")
        base={e:listeners("window",e) for e in kinds}
        doc_base=listeners("document","visibilitychange")
        pg.add_script_tag(content=(ROOT/"ops/cloudflare/account/audio-wake.js").read_text())
        gold={e:listeners("window",e) for e in kinds}
        assert all(gold[e]-base[e]==1 for e in kinds),(base,gold)
        assert listeners("document","visibilitychange")==doc_base+1
        pg.evaluate("""()=>{
          for(let i=0;i<128;i++){
            const c=new FixtureContext();fixtures.push(c);AU.ctx=c;auWake();
            for(let j=0;j<20;j++)auWake();
          }
        }""")
        state=[listeners(f"fixtures[{i}]","statechange") for i in range(128)]
        assert state==[0]*127+[1],state
        pg.evaluate("""()=>{for(let i=0;i<127;i++){fixtures[i].state='interrupted';fixtures[i].dispatchEvent(new Event('statechange'));} }""")
        assert pg.evaluate("fixtures.slice(0,-1).reduce((n,c)=>n+c.resumes,0)")==0
        assert pg.evaluate("""()=>{for(let i=0;i<32;i++){dispatchEvent(new Event('pagehide'));dispatchEvent(new Event('pageshow'));}return saves;}""")==32
        assert {e:listeners("window",e) for e in gold}==gold
        assert listeners("document","visibilitychange")==doc_base+1
        pg.evaluate("AU.ctx=null;auWake()")
        assert listeners("fixtures[127]","statechange")==0
        assert not errs,errs
        cdp.send("Runtime.releaseObjectGroup",{"objectGroup":"listener-census"})
        print(json.dumps({"contexts":128,"active_before_detach":sum(state),"active_after_detach":0,"repeat_auWake":128*21,"stale_resumes":0,"pagehide_pageshow_pairs":32,"window_added":{e:gold[e]-base[e] for e in kinds},"document_visibilitychange":1,"pageErrors":0}))
        ctx.close()
if __name__=="__main__":main()
