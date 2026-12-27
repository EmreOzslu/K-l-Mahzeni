#!/usr/bin/env python3
"""A/B native creator screen ARIA fix gate. No debug game hooks or saves."""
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
      const r=await axe.run('#createO',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}});
      return {violations:r.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>({id:v.id,n:v.nodes.length})),passes:r.passes.length};
    }""")
def state(pg):
    return pg.evaluate("""()=>{
      const cards=[...document.querySelectorAll('#clsCards button[data-cls]')],active=cards.filter(e=>e.getAttribute('aria-pressed')==='true');
      return {keys:cards.map(e=>e.dataset.cls),selected:active.map(e=>e.dataset.cls),locked:document.querySelector('#cGo').disabled,
       indicator:document.querySelector('.kmNav210 output')?.textContent.trim(),nav:document.querySelector('.kmNav210')?.getAttribute('aria-label')};
    }""")
def ax(pg,cdp,selector):
    d=cdp.send("DOM.getDocument")["root"]["nodeId"]
    n=cdp.send("DOM.querySelector",{"nodeId":d,"selector":selector})["nodeId"]
    bid=cdp.send("DOM.describeNode",{"nodeId":n})["node"]["backendNodeId"]
    nodes=cdp.send("Accessibility.getPartialAXTree",{"backendNodeId":bid,"fetchRelatives":False})["nodes"]
    return [{"ignored":n.get("ignored"),"role":n.get("role",{}).get("value"),"name":n.get("name",{}).get("value"),"children":len(n.get("childIds",[]))} for n in nodes if n.get("backendDOMNodeId")==bid]
def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--baseline",type=Path,required=True)
    ap.add_argument("--candidate",type=Path,default=ROOT)
    ap.add_argument("--axe",type=Path,default=Path(__file__).resolve().parent/"axe-dev/node_modules/axe-core/axe.min.js")
    a=ap.parse_args()
    assert a.axe.is_file()
    profiles=[("desktop",1280,800,False),("phone-landscape",851,393,True)]
    chrome=os.getenv("KM_CHROMIUM") or "/usr/bin/chromium"
    results={}
    with sync_playwright() as p,p.chromium.launch(executable_path=chrome,args=["--no-sandbox","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as b:
        for label,root in [("baseline",a.baseline),("candidate",a.candidate)]:
            root=root.resolve()
            with http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=root)) as server:
                threading.Thread(target=server.serve_forever,daemon=True).start()
                origin=f"http://127.0.0.1:{server.server_port}/"
                for profile,w,h,touch in profiles:
                    with b.new_context(viewport={"width":w,"height":h},has_touch=touch,is_mobile=touch,service_workers="block") as ctx:
                        ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
                        ctx.route_web_socket("**/*",lambda _:None)
                        pg=ctx.new_page();pg.set_default_timeout(35000);errors=[];pg.on("pageerror",lambda e:errors.append(str(e)[:200]))
                        pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));")
                        pg.goto(origin+"index.html?lang=tr",wait_until="domcontentloaded",timeout=120000)
                        pg.wait_for_function("()=>!document.querySelector('#bNew').disabled",timeout=60000)
                        pg.locator("#bNew").click();pg.locator("#createO:not(.hide)").wait_for(state="visible")
                        pg.add_script_tag(path=str(a.axe))
                        info=pg.evaluate("""()=>{
                          const st=document.querySelector('#st28'),nav=document.querySelector('.kmNav210');
                          const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(v=>Math.round(v*100)/100)};
                          const css=e=>({display:getComputedStyle(e).display,pointer:getComputedStyle(e).pointerEvents,rect:rect(e)});
                          return {overlay:css(st),label:st.getAttribute('aria-label'),role:st.getAttribute('role'),children:[...st.children].map(css),nav:css(nav),navChildren:[...nav.children].map(css)};
                        }""")
                        cdp=ctx.new_cdp_session(pg);axs={s:ax(pg,cdp,s) for s in ["#st28",".kmNav210"]}
                        audit=scan(pg);steps=[]
                        def record(expected):
                            pg.wait_for_function("key=>document.querySelector('#clsCards [aria-pressed=true]')?.dataset.cls===key",arg=expected)
                            pg.wait_for_timeout(80)
                            r=state(pg);assert r["selected"]==[expected],r
                            assert r["locked"]==(expected not in ["sovalye","cadi"]),r
                            steps.append(r)
                        cards=pg.locator("#clsCards button[data-cls]")
                        keys=cards.evaluate_all("es=>es.map(e=>e.dataset.cls)")
                        assert len(keys)==len(set(keys))==8
                        initial=state(pg)["selected"][0];record(initial)
                        for key in ["cadi","sovalye"]:
                            el=pg.locator(f'#clsCards button[data-cls="{key}"]')
                            el.scroll_into_view_if_needed();(el.tap if touch else el.click)();record(key)
                        arrows=pg.locator(".kmNav210 button")
                        assert arrows.count()==2 and arrows.nth(0).is_visible() and arrows.nth(1).is_visible()
                        index=keys.index("sovalye")
                        nxt=arrows.nth(1);(nxt.tap if touch else nxt.click)();record(keys[(index+1)%8])
                        prev=arrows.nth(0);(prev.tap if touch else prev.click)();record("sovalye")
                        nxt.focus();nxt.press("Enter");record(keys[(index+1)%8])
                        prev.focus();prev.press("Space");record("sovalye")
                        # Actual locked card keyboard activation and lock gate.
                        locked=next(k for k in keys if k not in ["sovalye","cadi"])
                        el=pg.locator(f'#clsCards button[data-cls="{locked}"]')
                        el.scroll_into_view_if_needed();el.focus();el.press("Enter");record(locked)
                        assert not errors,errors
                        row={"variant":label,"profile":profile,"build":hashlib.sha256((root/"index.html").read_bytes()).hexdigest(),"info":info,"ax":axs,"audit":audit,"steps":steps,"pageErrors":errors}
                        print(json.dumps(row,ensure_ascii=False),flush=True)
                        results[label,profile]=row
                server.shutdown()
    for profile,_,_,_ in profiles:
        old,new=results["baseline",profile],results["candidate",profile]
        assert old["steps"]==new["steps"],profile+" gameplay UI parity"
        ainfo=dict(old["info"]);binfo=dict(new["info"]);assert ainfo.pop("label") and binfo.pop("label") is None
        assert ainfo==binfo,profile+" layout changed"
        assert all(x["display"]=="none" for x in ainfo["children"]),profile+" old overlay has visible controls"
        assert ainfo["overlay"]["pointer"]=="none"
        assert any(v["id"]=="aria-prohibited-attr" and ["#st28"] in v["targets"] for v in old["audit"]["violations"])
        assert not any(["#st28"] in v["targets"] for v in new["audit"]["violations"])
        remaining=[v for v in old["audit"]["violations"] if v["id"]!="aria-prohibited-attr"]
        assert new["audit"]["violations"]==remaining
        assert old["ax"][".kmNav210"]==new["ax"][".kmNav210"]
    print(json.dumps({"profiles":len(profiles),"checksPerProfile":len(results["candidate","desktop"]["steps"]),"targetViolationRemoved":True,"unchangedUIAndNavAX":True,"candidateIsLabelRemovalNotGroup":True}))
if __name__=="__main__":main()
