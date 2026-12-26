#!/usr/bin/env python3
"""Fresh local Ashbelow browser session; all gameplay-changing actions are trusted UI inputs.

Read-only state snapshots (including game-position/grid if exposed) guide a scripted
QA navigator; never write globals/saves, invoke engine functions or teleport.
This is not a human usability test or physical device FPS test.
"""
import argparse
import collections
import functools
import http.server
import json
import math
import os
import pathlib
import statistics
import threading
import time

from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeout

class Static(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
    def do_POST(self): self.send_error(405)
    def do_HEAD(self): self.do_GET(head=True)
    def do_GET(self,head=False):
        # Local-only fixture route: no browsing of repository metadata.
        from urllib.parse import urlsplit,unquote
        s=unquote(urlsplit(self.path).path).lstrip("/") or "index.html"
        allowed=(s in {"index.html","sw.js","manifest.webmanifest","icon-192.png","icon-512.png"}
                 or s.startswith(("assets/","vendor/","s1/")))
        if not allowed or ".." in pathlib.PurePosixPath(s).parts:
            self.send_error(404);return
        target=(pathlib.Path(self.directory)/s).resolve()
        if not target.is_relative_to(pathlib.Path(self.directory).resolve()) or not target.is_file():
            self.send_error(404);return
        if head: return super().do_HEAD()
        return super().do_GET()
    def copyfile(self,*args):
        try: super().copyfile(*args)
        except (BrokenPipeError,ConnectionResetError): pass

OBSERVE = r"""(() => {
  const m={events:[],raf:[],trusted:0},n=performance.now();
  let last=n;const time=t=>{if(!document.hidden&&m.raf.length<50000)m.raf.push(t-last);last=t;requestAnimationFrame(time)};requestAnimationFrame(time);
  addEventListener('click',e=>{if(e.isTrusted)m.trusted++},true);
  if(typeof PerformanceObserver==='function')try {
    new PerformanceObserver(list=>{for(const e of list.getEntries())if(e.interactionId&&m.events.length<5000)
      m.events.push({name:e.name,duration:e.duration,processing:e.processingEnd-e.processingStart,inputDelay:e.processingStart-e.startTime});
    }).observe({type:'event',buffered:true,durationThreshold:40});
  }catch(_){}
  window.__first10measure=m;
})()"""

SNAP = r"""(()=> {
 const E=x=>document.querySelector(x),vis=e=>e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
 const ui={title:vis(E('#startO')),create:vis(E('#createO')),ship:vis(E('#shipIntro176')),panel:vis(E('#panel')),dead:vis(E('#deadO')),
  loading:vis(E('#kmWellLoad297')),hud:vis(E('#hud')),fps:E('#fps')?.textContent?.trim()||'',titleText:E('#pTitle')?.textContent?.trim()||'',wellPanel:vis(E('#panel [data-w626-go]')),
  errors:window.__errs?.length||0,buttons:[...document.querySelectorAll('#panel button,#shipIntro176 button,#deadO button')].filter(vis).slice(0,35).map(e=>({text:e.innerText?.slice(0,80)||'',id:e.id||'',disabled:e.disabled}))};
 const state=typeof window.__ev==='function'?window.__ev(`(()=>{const p=typeof P!=='undefined'?P:null,z=typeof Z!=='undefined'?Z:null;
  const o=p?{x:p.x,z:p.z,hp:p.hp,mp:p.mp,dead:!!p.dead,kills:p.kills||0,lv:p.lv||p.level||0}:null;
  const w=z?.wellEntry21,ex=z?.exitIt;return {mode:MODE,panel:PANEL,zone:z?{kind:z.kind,floor:z.floor||0,W:z.W,H:z.H,
   grid:z.grid&&z.W*z.H<60000?Array.from(z.grid):null,
   well:w?{x:w.x,z:w.z,r:w.r}:null,exit:ex?{x:ex.x,z:ex.z,r:ex.r,hidden:!!ex.hidden,used:!!ex.used}:null,
   inter:(z.inter||[]).filter(x=>!x.used&&!x.hidden).slice(0,200).map(x=>({kind:x.kind,label:String(x.label||'').slice(0,70),x:x.x,z:x.z,r:x.r,pk:x.pk||null})),
   enemies:(z.enemies||[]).filter(x=>!x.dead).map(x=>({x:x.x,z:x.z,hp:x.hp||0})),loot:(z.pickups||[]).length}:null,p:o,
   maxHp:typeof ST!=='undefined'?ST.maxHp:null,drawCalls:typeof renderer!=='undefined'?renderer.info.render.calls:null};})()`):null;
 return {state,ui};
})()"""
# Read only a camera projection; do not touch input state or any simulation object.
PROJECT = r"""([x,z])=>window.__ev(`(()=>{const v=new THREE.Vector3(${x},0,${z}).project(camera);return {x:(v.x+1)*innerWidth/2,y:(1-v.y)*innerHeight/2,visible:v.z>=-1&&v.z<=1&&Math.abs(v.x)<.88&&Math.abs(v.y)<.82};})()`)"""

def path_step(z,p,target,radius=0.8):
    W,H=z["W"],z["H"];g=z.get("grid")
    if not g or not W or not H or W*H!=len(g):return target
    x=math.floor(p["x"]);y=math.floor(p["z"])
    if not 0<=x<W or not 0<=y<H:return target
    start=y*W+x; q=collections.deque([start]); prev={start:None}; found=None
    def dist(k):return math.hypot(k%W+.5-target[0],k//W+.5-target[1])
    nearest=start
    while q:
        k=q.popleft()
        if dist(k)<dist(nearest):nearest=k
        if dist(k)<=radius:found=k;break
        xx,yy=k%W,k//W
        for nx,ny in ((xx+1,yy),(xx-1,yy),(xx,yy+1),(xx,yy-1)):
            j=ny*W+nx
            if 0<=nx<W and 0<=ny<H and j not in prev and g[j]==0:
                prev[j]=k;q.append(j)
    if found is None:found=nearest
    route=[]
    while found!=start:route.append(found);found=prev[found]
    if not route:return target
    k=route[-1]
    # Target one or two tiles down the walkable route, no automatic teleport.
    if len(route)>=2:
        a,b=route[-1],route[-2]
        if (a%W-x,a//W-y)==(b%W-a%W,b//W-a//W):k=b
    return k%W+.5,k//W+.5

def main():
    a=argparse.ArgumentParser(description=__doc__)
    a.add_argument("root",type=pathlib.Path);a.add_argument("--output",type=pathlib.Path,required=True);a.add_argument("--seconds",type=int,default=600)
    a.add_argument("--chrome",default=os.environ.get("KM_CHROMIUM"));a.add_argument("--screenshots",type=pathlib.Path)
    args=a.parse_args(); root=args.root.resolve();assert args.chrome and pathlib.Path(args.chrome).is_file()
    assert (root/"index.html").is_file() and 60<=args.seconds<=600
    if args.screenshots:args.screenshots.mkdir(parents=True,exist_ok=True)
    out=args.output; start=time.monotonic(); deadline=start+args.seconds
    blocked=[0]; errors=[]; actions=[]; floors=set(); moments=[]; trusted=0
    with http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Static,directory=str(root))) as srv, sync_playwright() as pw, out.open("w",encoding="utf-8",buffering=1) as log:
        threading.Thread(target=srv.serve_forever,daemon=True).start()
        url=f"http://127.0.0.1:{srv.server_port}/"
        b=pw.chromium.launch(executable_path=args.chrome,args=["--no-sandbox","--disable-dev-shm-usage","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--disable-background-networking","--disable-component-update","--proxy-server=http://127.0.0.1:9","--proxy-bypass-list=localhost;127.0.0.1"])
        ctx=b.new_context(viewport={"width":1000,"height":600},device_scale_factor=1,service_workers="block")
        def route(r):
            if r.request.url.startswith(url) and r.request.method in {"GET","HEAD"}:r.continue_()
            else:blocked[0]+=1;r.abort()
        ctx.route("**/*",route);ctx.route_web_socket("**/*",lambda _:blocked.__setitem__(0,blocked[0]+1))
        page=ctx.new_page();page.set_default_timeout(6000);page.on("pageerror",lambda _:errors.append("pageerror"))
        page.add_init_script(OBSERVE)
        def record(kind,**kw):
            row={"elapsed_s":round(time.monotonic()-start,2),"kind":kind,**kw}
            log.write(json.dumps(row,ensure_ascii=False)+"\n");print(json.dumps(row,ensure_ascii=False),flush=True)
        def acted(name):
            actions.append(name);record("action",action=name)
        def click(selector,name):
            l=page.locator(selector).first
            if l.count() and l.is_visible() and l.is_enabled():
                try:l.click(timeout=5000);acted(name);return True
                except PlaywrightTimeout:return False
            return False
        def key(name):page.keyboard.press(name);acted("key:"+name)
        def hold(keys,ms):
            keys=list(dict.fromkeys(keys))
            if not keys:return
            for k in keys:page.keyboard.down(k)
            try:page.wait_for_timeout(ms)
            finally:
                for k in keys:page.keyboard.up(k)
            acted("hold:"+",".join(keys))
        def picture(label):
            if not args.screenshots:return
            try:page.screenshot(path=str(args.screenshots/f"{len(moments):02d}-{label}.png"),timeout=5000)
            except PlaywrightTimeout:pass
        # Use true UI only; no localStorage setup, seeded RNG modification, direct engine calls, or menu injection.
        reason="deadline";last_summary=-100;last_milestone=None;seen_ship_at=None;last_player=None;stuck=0;visited=set();tried_town=False
        try:
            page.goto(url,wait_until="domcontentloaded",timeout=60000);record("navigation-complete")
            while time.monotonic()<deadline:
                snap=page.evaluate(SNAP); ui=snap["ui"]; st=snap.get("state") or {}
                zone=st.get("zone") or {}; p=st.get("p") or {}
                if ui["errors"] or errors:record("game-error",game_errors=ui["errors"],page_errors=len(errors));reason="game-error";break
                if zone.get("kind")=="dungeon":floors.add(zone.get("floor"))
                milestone=(bool(ui["title"]),bool(ui["create"]),bool(ui["ship"]),zone.get("kind"),zone.get("floor"),bool(ui["panel"]),bool(ui["dead"]),bool(ui["loading"]))
                if milestone!=last_milestone or time.monotonic()-start-last_summary>=20:
                    summary={"zone":zone.get("kind"),"floor":zone.get("floor"),"mode":st.get("mode"),"panel":st.get("panel"),"well_panel":bool(ui.get("wellPanel")),"x":p.get("x"),"z":p.get("z"),"hp":p.get("hp"),"kills":p.get("kills"),"fps_hud":ui["fps"],"draw_calls":st.get("drawCalls"),"loading":bool(ui["loading"]),"title":bool(ui["title"]),"create":bool(ui["create"]),"ship":bool(ui["ship"]),"enemy_count":len(zone.get("enemies",[])),"game_errors":ui["errors"]}
                    record("checkpoint",**summary);moments.append(summary);last_summary=time.monotonic()-start
                    if milestone!=last_milestone:picture("milestone")
                    last_milestone=milestone
                if ui["dead"]:
                    click("#bRes","respawn in keep");continue
                if ui["ship"]:
                    if seen_ship_at is None:seen_ship_at=time.monotonic()
                    # An intended skip button is allowed only after a short live preview.
                    if time.monotonic()-seen_ship_at>20:click("#shipIntro176 .shipSkip176","skip intro using visible control")
                    page.wait_for_timeout(1000);continue
                if ui["create"]:
                    loc=page.locator("#cName")
                    if loc.is_visible():
                        if not loc.input_value():loc.fill("Local QA");acted("enter synthetic character name")
                        if click("#cGo","start adventure"):page.wait_for_timeout(400);continue
                if ui["title"]:
                    if click("#bNew","new character"):page.wait_for_timeout(400);continue
                if ui["loading"] or st.get("mode")!="play" or not p or not zone:
                    page.wait_for_timeout(1000);continue
                if ui["panel"]:
                    if ui.get("wellPanel"):
                        # Pick visible entry seal, then its visible descent button, never engine call.
                        click('[data-w626-f="1"]',"choose floor 1")
                        if page.locator("#panel").is_visible():
                            for selector in ('[data-w626-go]',):
                                if click(selector,"descend via well menu"):break
                            else:
                                record("well-panel-visible",buttons=ui["buttons"]);page.wait_for_timeout(1000)
                        continue
                    # Visible tutorial/panel close, no direct state.
                    if click("#pClose","close panel"):continue
                    page.wait_for_timeout(500);continue
                x,y=p["x"],p["z"]
                if last_player and last_player[0]==zone["kind"] and math.hypot(x-last_player[1],y-last_player[2])<.08:stuck+=1
                else:stuck=0
                last_player=(zone["kind"],x,y)
                if zone["kind"]=="town":
                    w=zone.get("well") or {"x":30,"z":26,"r":5}
                    # Interact from natural approach when the HUD's context button is visible.
                    if 2.2<math.hypot(x-30,y-26)<6.1 and not tried_town:
                        key("f");tried_town=True;page.wait_for_timeout(600);continue
                    if stuck>=4:tried_town=False;hold(["d" if stuck%2 else "a"],600)
                    target=(30,29.5)
                else:
                    if st.get("maxHp") and p["hp"]<.45*st["maxHp"]:key("q")
                    en=sorted(zone.get("enemies",[]),key=lambda e:math.hypot(x-e["x"],y-e["z"]))
                    close=en[0] if en and math.hypot(x-en[0]["x"],y-en[0]["z"])<6 else None
                    if close:
                        pos=page.evaluate(PROJECT,[close["x"],close["z"]])
                        if pos["visible"]:page.mouse.move(pos["x"],pos["y"])
                        hold(["Space","1"],900);key("z");continue
                    guard=[it for it in zone.get("inter",[]) if any(s in (it.get("label","") or "").lower() for s in ("muhafız","sandık","çıkış","exit","guard","chest"))]
                    interact=[it for it in guard if math.hypot(x-it["x"],y-it["z"])<it.get("r",1.2)]
                    if interact:key("f");page.wait_for_timeout(400);continue
                    ex=zone.get("exit")
                    if ex and not ex["hidden"] and not ex["used"]:target=(ex["x"],ex["z"])
                    elif guard:
                        e=min(guard,key=lambda e:math.hypot(x-e["x"],y-e["z"]));target=(e["x"],e["z"])
                    elif en:target=(en[0]["x"],en[0]["z"])
                    else:target=(x+2,y)
                    target=path_step(zone,p,target,1.2)
                dx,dy=target[0]-x,target[1]-y
                keys=[]
                if abs(dx)>.22:keys.append("d" if dx>0 else "a")
                if abs(dy)>.22:keys.append("s" if dy>0 else "w")
                if keys:hold(keys,450 if math.hypot(dx,dy)<1 else 850)
                else:
                    if zone["kind"]=="town":tried_town=False;key("f")
                    else:key("f")
                    page.wait_for_timeout(400)
        except KeyboardInterrupt:
            reason="operator-interrupt"
        except Exception as e:
            reason="runner-"+type(e).__name__;record("runner-error",error_type=type(e).__name__)
        finally:
            try:
                m=page.evaluate("()=>window.__first10measure")
                raf=[x for x in m["raf"][1:] if math.isfinite(x) and x>0];raf.sort()
                q=lambda f:round(raf[min(len(raf)-1,math.ceil(len(raf)*f)-1)],2) if raf else None
                trusted=m["trusted"];events=m["events"]
            except Exception:raf=[];events=[];q=lambda _:None
            record("result",reason=reason,requested_seconds=args.seconds,complete_wall_clock=time.monotonic()-start>=args.seconds,actions=len(actions),trusted_clicks=trusted,visited_floors=sorted(floors),page_errors=len(errors),blocked_outbound_attempts=blocked[0],
                   raf_callback_intervals={"n":len(raf),"p50":q(.5),"p95":q(.95),"p99":q(.99),"over33":sum(v>33 for v in raf)},
                   event_timing={"n":len(events),"max_observed_ms":max((e["duration"] for e in events),default=None),"max_processing_ms":max((e["processing"] for e in events),default=None),"max_input_delay_ms":max((e["inputDelay"] for e in events),default=None)},
                   host_only=True,physical_fps_verified=False,player_state=last_player)
            b.close();srv.shutdown()
if __name__=="__main__":main()
