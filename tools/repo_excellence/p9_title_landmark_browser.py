#!/usr/bin/env python3
"""Actual local title landmark A/B with pointer/touch/keyboard UI transitions."""
import argparse,functools,hashlib,http.server,json,os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_):pass
    def copyfile(self,*a):
        try:super().copyfile(*a)
        except (ConnectionError,BrokenPipeError):pass
def scan(pg):
    return pg.evaluate("""async()=>{
      const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}});
      return {violations:r.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>({id:v.id,n:v.nodes.length})),passes:r.passes.length};
    }""")
def ax(cdp,selector):
    d=cdp.send("DOM.getDocument")["root"]["nodeId"]
    n=cdp.send("DOM.querySelector",{"nodeId":d,"selector":selector})["nodeId"]
    bid=cdp.send("DOM.describeNode",{"nodeId":n})["node"]["backendNodeId"]
    nodes=cdp.send("Accessibility.getPartialAXTree",{"backendNodeId":bid,"fetchRelatives":False})["nodes"]
    return [{"ignored":n.get("ignored"),"role":n.get("role",{}).get("value"),"name":n.get("name",{}).get("value"),"children":len(n.get("childIds",[]))} for n in nodes if n.get("backendDOMNodeId")==bid]
def mains(cdp):
    return sum(not n.get("ignored") and n.get("role",{}).get("value")=="main" for n in cdp.send("Accessibility.getFullAXTree")["nodes"])
def layout(pg):
    return pg.evaluate(r"""()=>{
      const selectors=['#startO','.fr5logo','.fr5hint','#bNew','#bSlots','#bAcc','#fr5acc','.fr5ver'];
      const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(v=>Math.round(v*100)/100)};
      return Object.fromEntries(selectors.map(s=>{const e=document.querySelector(s);return [s,{rect:rect(e),display:getComputedStyle(e).display,pointer:getComputedStyle(e).pointerEvents,disabled:e.disabled??null,text:(e.textContent||'').trim().replace(/\s+/g,' ')}];}));
    }""")
def state(pg):
    return pg.evaluate("""()=>{
      const vis=s=>{const e=document.querySelector(s);return !!e&&!e.classList.contains('hide')&&getComputedStyle(e).display!=='none'};
      return {title:vis('#startO'),archive:vis('#slotO'),creator:vis('#createO'),focus:document.activeElement?.id||document.activeElement?.getAttribute('data-sl')||document.activeElement?.tagName,classes:document.querySelectorAll('#clsCards button[data-cls]').length,slotCards:document.querySelectorAll('#slotO [data-sl]').length};
    }""")
def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--baseline",type=Path,required=True);ap.add_argument("--candidate",type=Path,default=ROOT)
    ap.add_argument("--axe",type=Path,default=Path(__file__).resolve().parent/"axe-dev/node_modules/axe-core/axe.min.js")
    args=ap.parse_args();assert args.axe.is_file()
    chrome=os.getenv("KM_CHROMIUM") or "/usr/bin/chromium"
    profiles=[("desktop",1280,800,False),("phone-landscape",851,393,True)];results={}
    with sync_playwright() as p,p.chromium.launch(executable_path=chrome,args=["--no-sandbox","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as b:
        for variant,root in [("baseline",args.baseline),("candidate",args.candidate)]:
            root=root.resolve()
            with http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=root)) as srv:
                threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f"http://127.0.0.1:{srv.server_port}/"
                for profile,w,h,touch in profiles:
                    with b.new_context(viewport={"width":w,"height":h},has_touch=touch,is_mobile=touch,service_workers="block") as ctx:
                        ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket("**/*",lambda _:None)
                        pg=ctx.new_page();pg.set_default_timeout(35000);errors=[];pg.on("pageerror",lambda e:errors.append(str(e)[:200]))
                        pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));")
                        pg.goto(origin+"index.html?lang=tr",wait_until="domcontentloaded",timeout=120000)
                        pg.wait_for_function("()=>!document.querySelector('#bNew').disabled",timeout=60000)
                        pg.add_script_tag(path=str(args.axe));cdp=ctx.new_cdp_session(pg)
                        audit=scan(pg);geometry=layout(pg)
                        axnodes={s:ax(cdp,s) for s in ["#startO","#bNew","#bSlots","#bAcc","#fr5acc","#wrap","#mythfx"]}
                        steps=[];landmarks=[]
                        def record(label):
                            pg.wait_for_timeout(180);steps.append(state(pg));landmarks.append(mains(cdp))
                            print(json.dumps({"progress":label,"variant":variant,"profile":profile,"state":steps[-1],"mains":landmarks[-1]}),flush=True)
                        def activate(selector,keyboard=None):
                            el=pg.locator(selector);assert el.is_visible()
                            if keyboard:
                                el.focus();pg.wait_for_function("s=>document.activeElement===document.querySelector(s)",arg=selector);pg.keyboard.press(keyboard)
                            else:(el.tap if touch else el.click)()
                        print(json.dumps({"audit":audit,"variant":variant,"profile":profile,"ax":axnodes}),flush=True)
                        record("initial")
                        activate("#bSlots");pg.locator("#slotO:not(.hide)").wait_for(state="visible");record("archive-visible")
                        activate('#slotO [data-sl="x"]',"Enter");pg.locator("#slotO").wait_for(state="hidden");record("archive-closed")
                        activate("#bNew");pg.locator("#createO:not(.hide)").wait_for(state="visible");pg.wait_for_function("()=>document.querySelectorAll('#clsCards button[data-cls]').length===8");record("creator-visible")
                        activate("#cBack","Enter")
                        try:pg.locator("#startO:not(.hide)").wait_for(state="visible",timeout=10000)
                        except Exception:
                            diagnostics=pg.evaluate("""()=>{
                              const sels=['#cmdO','#kmnew','#rcO','#slotO','#boonO','#deadO','#createO','#startO','#cBack'];
                              return Object.fromEntries(sels.map(k=>{const e=document.querySelector(k);if(!e)return [k,null];const s=getComputedStyle(e),r=e.getBoundingClientRect();return [k,{display:s.display,visibility:s.visibility,opacity:s.opacity,pointer:s.pointerEvents,cls:e.className,rect:[r.width,r.height]}];}));
                            }""")
                            print(json.dumps({"failure":"keyboard-back-timeout","variant":variant,"profile":profile,"state":state(pg),"overlays":diagnostics,"pageErrors":errors}),flush=True);raise
                        record("title-returned")
                        activate("#bSlots","Space");pg.locator("#slotO:not(.hide)").wait_for(state="visible");record("archive-visible")
                        activate('#slotO [data-sl="x"]');pg.locator("#slotO").wait_for(state="hidden");record("archive-closed")
                        assert not errors,errors
                        row=dict(variant=variant,profile=profile,build=hashlib.sha256((root/"index.html").read_bytes()).hexdigest(),audit=audit,geometry=geometry,ax=axnodes,steps=steps,mainCounts=landmarks,pageErrors=errors)
                        print(json.dumps(row,ensure_ascii=False),flush=True);results[variant,profile]=row
                srv.shutdown()
    for profile,_,_,_ in profiles:
        a,c=results["baseline",profile],results["candidate",profile]
        assert a["steps"]==c["steps"],profile+" UI state/focus changed"
        assert a["geometry"]==c["geometry"],profile+" layout changed"
        assert all(a["ax"][s]==c["ax"][s] for s in a["ax"] if s!="#startO"),profile+" AX unrelated change"
        assert c["ax"]["#startO"][0]["role"]=="main"
        assert all(n==0 for n in a["mainCounts"]),a["mainCounts"]
        assert c["mainCounts"]==[int(s["title"]) for s in c["steps"]],c["mainCounts"]
        def region(row):return next((v["targets"] for v in row["audit"]["violations"] if v["id"]=="region"),[])
        assert len(region(c))<len(region(a)),profile
        assert all(t in region(a) for t in region(c)),profile
        assert [v for v in a["audit"]["violations"] if v["id"]!="region"]==[v for v in c["audit"]["violations"] if v["id"]!="region"]
    print(json.dumps({"profiles":2,"statesPerProfile":len(results["candidate","desktop"]["steps"]),"regionReduced":True,"titleMainLifecycle":True,"unchangedMenuUIAndAX":True}))
if __name__=="__main__":main()
