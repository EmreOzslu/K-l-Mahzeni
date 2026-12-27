#!/usr/bin/env python3
"""Actual local UI accessibility pilot, no live account or debug gameplay hooks."""
import argparse,functools,hashlib,http.server,json,os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
AXE=Path(__file__).resolve().parent/"axe-dev/node_modules/axe-core/axe.min.js"
PROFILES={"desktop":(1280,800,False),"phone-landscape":(851,393,True)}
TAGS=["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa","best-practice"]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_):pass
    def copyfile(self,*a):
        try:super().copyfile(*a)
        except (ConnectionError,BrokenPipeError):pass
def output(row):print(json.dumps(row,ensure_ascii=False),flush=True)
def check(pg,scope,profile,stage):
    row=pg.evaluate("""async({scope,tags})=>{
      if(scope&&!document.querySelector(scope))throw Error('Missing active panel '+scope);
      const a=await axe.run(scope||document,{runOnly:{type:'tag',values:tags},resultTypes:['violations','incomplete','passes','inapplicable']});
      const pack=rs=>rs.map(r=>({id:r.id,impact:r.impact,nodes:r.nodes.length,examples:r.nodes.slice(0,4).map(n=>({target:n.target,summary:(n.failureSummary||'').slice(0,400)}))}));
      return {axe:a.testEngine.version,violations:pack(a.violations),incomplete:pack(a.incomplete),passes:a.passes.length,inapplicable:a.inapplicable.length};
    }""",{"scope":scope,"tags":TAGS})
    output(dict(profile=profile,stage=stage,status="audited",scope=scope or "document",**row))
    return len(row["violations"])
def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--profile",action="append",choices=PROFILES)
    ap.add_argument("--menus-only",action="store_true",help="Explicitly select the only supported scope; retained for reproducibility.")
    args=ap.parse_args()
    if not AXE.is_file():raise SystemExit("Run npm ci --prefix tools/repo_excellence/axe-dev --ignore-scripts first.")
    digest=hashlib.sha256((ROOT/"index.html").read_bytes()).hexdigest()
    chrome=os.getenv("KM_CHROMIUM") or "/usr/bin/chromium"
    audited=0;violations=0;errors=0
    with http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=ROOT)) as server,sync_playwright() as pw,pw.chromium.launch(executable_path=chrome,args=["--no-sandbox","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        origin=f"http://127.0.0.1:{server.server_port}/"
        output({"build":digest,"browser":browser.version,"tags":TAGS})
        for profile in args.profile or PROFILES:
            w,h,touch=PROFILES[profile]
            ctx=browser.new_context(viewport={"width":w,"height":h},has_touch=touch,is_mobile=touch,service_workers="block")
            blocked=[0];page_errors=[];stage="title"
            def route(r):
                if r.request.url.startswith(origin):r.continue_()
                else:blocked[0]+=1;r.abort()
            ctx.route("**/*",route);ctx.route_web_socket("**/*",lambda _:None)
            page=ctx.new_page();page.set_default_timeout(35000)
            page.on("pageerror",lambda e:page_errors.append(str(e)[:200]))
            # Only ordinary saved preference (muted/low) and already-dismissed
            # announcement marker. No teleport, private evaluator or gameplay override.
            page.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));")
            try:
                page.goto(origin+"index.html?lang=tr",wait_until="domcontentloaded",timeout=120000)
                page.locator("#bNew").wait_for(state="visible",timeout=60000)
                page.wait_for_function("()=>!document.querySelector('#bNew').disabled",timeout=60000)
                page.add_script_tag(path=str(AXE))
                def audit(scope,label):
                    nonlocal audited,violations
                    violations+=check(page,scope,profile,label);audited+=1
                audit(None,"title")
                stage="character"
                page.locator("#bNew").click()
                page.locator("#createO:not(.hide)").wait_for(state="visible")
                cards=page.locator("#clsCards button[data-cls]")
                assert cards.count()==8
                page.locator('#clsCards button[data-cls="sovalye"]').click()
                audit("#createO","character")
            except Exception as e:
                errors+=1;output({"profile":profile,"stage":stage,"status":"blocked","reason":str(e)[:500]})
            finally:
                errors+=len(page_errors);output({"profile":profile,"externalRequestsBlocked":blocked[0],"pageErrors":page_errors[:10]})
                ctx.close()
        server.shutdown()
    output({"audits":audited,"ruleViolations":violations,"blockedOrPageErrors":errors})
    return int(bool(violations or errors))
if __name__=="__main__":raise SystemExit(main())
