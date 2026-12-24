#!/usr/bin/env python3
"""Offline 3D source-build paired test. Software rendering is not physical FPS.
Run: KM_CHROMIUM=/path/chrome python3 tools/tests/p45_reconcile_paired96_web.py BASE CANDIDATE
No live requests or user saves. Deterministic synthetic hero, floor, and added enemies.
A/B scene identity is required before timings can be compared.
"""
import argparse
import functools
import http.server
import json
import os
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright

START = r"""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
const raf=requestAnimationFrame.bind(window);
window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
let q=854;window.qaRand49=0;window.reset49=n=>{q=n>>>0;qaRand49=0};
Math.random=()=>{window.qaRand49++;q=(Math.imul(q,1664525)+1013904223)>>>0;return q/4294967296};
Element.prototype.requestFullscreen=()=>Promise.reject('fixture');"""
SETUP = """SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;
intro27Start=d=>{d?.();return true};window.qa49Compile=renderer.compile;window.qa49Render=render;
renderer.compile=()=>{};render=()=>{};reset49(49023);startGame(newPlayer('sovalye','Local paired QA',0),true);1"""
FLOOR = """document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());
P.reh96=1;P.ifr=999;updatePlayer(.016);hud(.016);SET.k21cin=false;K21.go=1;
HAZIR297.kur(null);reset49(49024);enterFloor(1,85401);1"""
FIGHT = r"""(()=>{document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());
P.reh96=1;P.ifr=999;P.dead=0;P.busy=0;P.roll=0;INP.keys={};INP.mDown=false;
reset49(49025);const types=Object.keys(ENEMY).filter(k=>!ENEMY[k].boss).slice(0,6);
let spawned=0;for(let i=0;i<24;i++){const a=i*2.4,r=4+i%6;if(spawnEnemy(Z,types[i%types.length],P.x+Math.cos(a)*r,P.z+Math.sin(a)*r,i%9===0?2:0))spawned++;}
if(spawned!==24)throw Error('fixture spawn '+spawned);
FGOV.grace=Infinity;const G=Z.grid;let hash=2166136261;for(const v of G)hash=Math.imul(hash^v,16777619);
return {floor:Z.floor,layout:[Z.W,Z.H,hash>>>0],camera:[P.x,P.z],en:Z.enemies.map(e=>[e.t,e.rar,e.x,e.z,e.hp,e.max]),spawned,gear:JSON.stringify({eq:P.eq,sup:P.sup,tree:P.tree,auras:P.auras,buff:P.buff}),stats:JSON.stringify(ST)};})()"""
BENCH = r"""(()=>{const gl=renderer.getContext();renderer.compile=window.qa49Compile;render=window.qa49Render;const ss=AKICI754.S,flags=[ss.on,ss.ben];ss.on=ss.ben=1;const warmStart=performance.now();try{warm17();}finally{[ss.on,ss.ben]=flags;}const warmMs=performance.now()-warmStart;
document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());FGOV.grace=Infinity;
const res={cpu:[],draw:[],gpu:[],jsEnemy:[],ticks:[],renderInfo:[],errors:[]};
res.warmMs=warmMs;res.warmErrors=[];for(let w=0;w<8;w++){render();gl.finish();let er;while((er=gl.getError())!==gl.NO_ERROR){res.warmErrors.push(er);if(res.warmErrors.length>20)throw Error("warm GL error loop");}}reset49(49026);T=100;
for(let i=0;i<96;i++){T+=1/60;const a=performance.now();updateEnemies(1/60);res.jsEnemy.push(performance.now()-a);updatePlayerVisual(1/60);updateZoneAnim(1/60);updateFx(1/60);updateLights(1/60,T);updateCamera(1/60);
const b=performance.now();render();const c=performance.now();gl.finish();const d=performance.now();res.cpu.push(b-a);res.draw.push(c-b);res.gpu.push(d-c);
res.ticks.push(d-a);res.renderInfo.push([renderer.info.render.calls,renderer.info.render.triangles]);const er=gl.getError();if(er)res.errors.push(er);}
res.after={p:[P.x,P.z,P.hp,P.mp,P.es,P.xp,P.kills,P.gold],en:Z.enemies.map(e=>[e.t,e.x,e.z,e.hp,e.dead]),rng:qaRand49};return res;})()"""

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
    def copyfile(self,*args):
        try: super().copyfile(*args)
        except (BrokenPipeError,ConnectionResetError): pass

def run(browser,root,fixture=None):
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=root)) as srv:
        threading.Thread(target=srv.serve_forever,daemon=True).start()
        origin=f'http://127.0.0.1:{srv.server_port}/'
        ctx=browser.new_context(viewport={'width':640,'height':360},device_scale_factor=1,service_workers='block')
        ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
        ctx.route_web_socket('**/*',lambda _:None)
        page=ctx.new_page();page.set_default_timeout(90000);errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.add_init_script(START)
        page.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000)
        page.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
        ev=lambda s:page.evaluate('s=>__ev(s)',s)
        ev(SETUP);print('start local hero',flush=True)
        page.wait_for_function("()=>__ev(`MODE==='play'&&Z===TOWN&&!!P?.rig`)",timeout=90000)
        page.wait_for_function("()=>__ev(`!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)`)",timeout=90000)
        ev(FLOOR);print('enter floor',flush=True)
        page.wait_for_function("()=>__ev(`Z?.kind==='dungeon'&&Z.floor===1`)",timeout=90000)
        page.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000)
        init=ev(FIGHT);print('fixture',init['layout'],len(init['en']),flush=True)
        if fixture:
            for k in ('floor','layout','camera','en','spawned'):
                if init[k]!=fixture[k]: raise AssertionError('initial scene mismatch: '+k)
        else: fixture=init
        # Equalize synthetic, randomly generated base equipment and elemental stat modifiers.
        ev('Object.assign(P,JSON.parse('+json.dumps(fixture['gear'])+'));calcStats();ST=JSON.parse('+json.dumps(fixture['stats'])+');P.hp=80;P.mp=ST.maxMp;P.es=ST.maxEs;1')
        page.wait_for_timeout(1500)
        ev('reset49(49026);updatePlayerVisual(1/60);1')
        print('render benchmark',flush=True);result=ev(BENCH);print('warm GL',result['warmErrors'],'runtime GL',result['errors'],flush=True);result['pageerrors']=errors;result['layout']=init['layout'];result['count']=len(init['en'])
        ctx.close()
        if result['errors'] or errors: raise AssertionError((result['errors'],errors))
        return fixture,result

def main():
    ap=argparse.ArgumentParser();ap.add_argument('baseline',type=Path);ap.add_argument('candidate',type=Path)
    ap.add_argument('--json',type=Path);args=ap.parse_args()
    chrome=os.getenv('KM_CHROMIUM') or os.getenv('KM_CHROME')
    with sync_playwright() as pw,pw.chromium.launch(executable_path=chrome,args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
        print('baseline',flush=True);f,a=run(b,args.baseline.resolve());print('candidate',flush=True);_,c=run(b,args.candidate.resolve(),f)
    print(json.dumps({'scene':a['layout'],'enemies':a['count'],'drawParity':a['renderInfo']==c['renderInfo'],'stateParity':a['after']==c['after']},ensure_ascii=False))
    if args.json: args.json.write_text(json.dumps({'A':a,'B':c},ensure_ascii=False))
    if a['after']!=c['after'] or a['renderInfo']!=c['renderInfo']: raise AssertionError('scene state/draw not comparable; no FPS inference')
    for k in ('cpu','draw','gpu','jsEnemy','ticks'):
        def stat(x):
            v=sorted(x[k]);return [round(v[len(v)//2],3),round(v[min(len(v)-1,int(len(v)*.95))],3)]
        print(k,'p50/p95',stat(a),'->',stat(c))

if __name__=='__main__':main()
