#!/usr/bin/env python3
"""Compare a candidate diagonal corner guard with Ashbelow's real dungeon chase.

Usage: python3 tools/perf101/yuka_world_web.py COMPILED_GAME CHROMIUM
Local Playwright fixture only. Tests production maps and chase code with selected
synthetic start positions; does not run online, measure FPS or alter source.
"""
import json, sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

root = Path(sys.argv[1]).resolve()
chrome = sys.argv[2]
def check_outcome(outcome, floor, seed):
    if (outcome['floor'], outcome['zone']) != (floor, 'dungeon'):
        raise RuntimeError(f"seed={seed}: expected dungeon floor {floor}, got {outcome['zone']}:{outcome['floor']}")
    if outcome['scenarios'] != 5 or outcome['results']['cases'] <= 0:
        raise RuntimeError(f"floor={floor} seed={seed}: expected 5 scenarios and positive case count, got {outcome['scenarios']} scenarios / {outcome['results']['cases']} cases")

html = (root / 'index.html').read_text(encoding='utf-8')
i = html.rfind('})();')
if i < 0:
    raise SystemExit('Cannot instrument compiled game: missing IIFE end in index.html')
html = html[:i] + '\nwindow.__ka455=s=>eval(s);window.__qaNoGameLoop=f=>f===loop;\n' + html[i:]

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def copyfile(self,*args):
        try: super().copyfile(*args)
        except (ConnectionError,BrokenPipeError): pass

def route(r):
    if r.request.url==origin: return r.fulfill(body=html,content_type='text/html; charset=utf-8')
    if r.request.url.startswith((origin+'assets/',origin+'vendor/')): return r.continue_()
    return r.abort()

AUDIT = """(() => {
const {W,H,grid,enemies}=Z, root={x:P.x,z:P.z}, tiles=[], flaws=[], samples=[];
const walk=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&grid[y*W+x]===0;
const legal=(x,y,a,b)=>walk(x+a,y+b)&&(!(a&&b)||(walk(x+a,y)&&walk(x,y+b)));
const original=flowDir;
function nativeGuard(e){
 const x=Math.floor(e.x),y=Math.floor(e.z);
 if(!walk(x,y))return null;
 let best=FLOW[y*W+x],a=0,b=0;
 for(let k=0;k<8;k++){
  const u=flowDX07[k],v=flowDZ07[k],n=(y+v)*W+x+u;
  if(legal(x,y,u,v)&&FLOW[n]<best){best=FLOW[n];a=u;b=v;}
 }
 if(!a&&!b)return null;
 const dx=x+a+.5-e.x,dz=y+b+.5-e.z,d=Math.hypot(dx,dz)||1;
 return [dx/d,dz/d];
}
let total=0,bad=0,badGuard=0,live=0,liveBad=0,scenarios=0;
const targets=[...Z.rooms.slice(0,5).map(q=>[q.cx+.5,q.cy+.5])];
for(const [tx,ty] of targets){
 if(!walk(Math.floor(tx),Math.floor(ty)))continue;
 scenarios++;P.x=tx;P.z=ty;flowT=0;updateFlow(.4);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const f=FLOW[y*W+x];if(f===0||f>=9999)continue;
  const p={x:x+.5,z:y+.5}, d=original(p), g=nativeGuard(p);
  total++;
  if(!g||!legal(x,y,Math.sign(g[0]),Math.sign(g[1]))||FLOW[(y+Math.sign(g[1]))*W+x+Math.sign(g[0])]!==f-1)badGuard++;
  if(d&&!legal(x,y,Math.sign(d[0]),Math.sign(d[1]))){bad++;
    if(f<=22&&flaws.length<60)flaws.push([p.x,p.z,tx,ty,f]);
  }
 }
 for(const e of enemies){
  const x=Math.floor(e.x),y=Math.floor(e.z);
  if(!walk(x,y)||FLOW[y*W+x]>=9999||FLOW[y*W+x]===0||Math.hypot(P.x-e.x,P.z-e.z)>24)continue;
  const at={x:x+.5,z:y+.5};const d=original(at);live++;
  if(d&&!legal(x,y,Math.sign(d[0]),Math.sign(d[1])))liveBad++;
 }
}
const sim=(start,guard)=>{
 const [x,z,tx,tz]=start;const e={x,z,r:.32,face:0};
 P.x=tx;P.z=tz;flowT=0;updateFlow(.4);
 flowDir=guard?nativeGuard:original;
 let stalled=0, frames=0;
 try{for(;frames<480;frames++){
  const dx=tx-e.x,dz=tz-e.z,d=Math.hypot(dx,dz);
  if(d<.65)break;
  const ex=e.x,ez=e.z;chase(e,dx,dz,d,2.4/60,losClear(ex,ez,tx,tz));
  if(Math.hypot(e.x-ex,e.z-ez)<1e-8)stalled++;
 }}finally{flowDir=original;}
 return {frames,stalled,arrived:frames<480};
};
let results={cases:0,currentStalled:0,guardStalled:0,currentArrivals:0,guardArrivals:0,recovered:0,lost:0};
for(const s of flaws){
 const a=sim(s,false),b=sim(s,true);
 results.cases++;results.currentStalled+=a.stalled;results.guardStalled+=b.stalled;
 results.currentArrivals+=+a.arrived;results.guardArrivals+=+b.arrived;
 if(!a.arrived&&b.arrived){results.recovered++;if(samples.length<2)samples.push({s,current:a,guard:b});}
 if(a.arrived&&!b.arrived)results.lost++;
}
P.x=root.x;P.z=root.z;
return {W,H,zone:Z.kind,floor:Z.floor,enemies:enemies.length,scenarios,total,bad,badGuard,live,liveBad,results,samples};
})()"""

with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root)) as srv,sync_playwright() as w:
    Thread(target=srv.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{srv.server_port}/'
    browser=w.chromium.launch(executable_path=chrome,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for floor,seed in ((1,101),(2,202),(4,303)):
        context=browser.new_context(viewport={'width':851,'height':393},service_workers='block')
        context.route('**/*',route)
        context.route_web_socket('**/*',lambda _:None)
        page=context.new_page()
        page.add_init_script("""const f=requestAnimationFrame.bind(window);
          requestAnimationFrame=cb=>(cb.name==='loop'||window.__qaNoGameLoop?.(cb))?0:f(cb);
          let seed=42; Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
          localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));
          localStorage.setItem('km_s1_seen','1');
        """)
        page.goto(origin,wait_until='domcontentloaded',timeout=45000)
        ev=lambda s: page.evaluate('s=>window.__ka455(s)',s)
        ev(f"P=newPlayer('sovalye','Yuka QA');MODE='play';SET.k21cin=false;buildPlayerRig();enterFloor({floor},{seed});true")
        page.wait_for_function("""()=>window.__ka455("Z?.kind==='dungeon'") && (document.querySelector('#kmWellLoad297')?.hidden ?? true)""",polling=100,timeout=40000)
        outcome=ev(AUDIT)
        check_outcome(outcome, floor, seed)
        print(json.dumps({'seed':seed,**outcome}),flush=True)
        context.close()
    browser.close()
