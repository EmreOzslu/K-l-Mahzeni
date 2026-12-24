"""Real game's covered shader preparation under saturated FX13 pool, no live requests.
KM_CHROMIUM=/path/chrome python3 tools/tests/p45_03_gpu_web.py BASE CANDIDATE
The game fixture intentionally bypasses ordinary covered preparation, then explicitly performs the same warm17 stage. Both already prepare the previously observed sprite program: no new shader-prewarm optimization is claimed. No physical FPS evidence.
"""
import functools
import http.server
import json
import os
from pathlib import Path
import sys
import threading
from playwright.sync_api import sync_playwright
import pol49_paired_perf as m

KEY='sprite,highp,3000,,,,true,,true,0,,1,4,0,0,1,0,0,0,0,0,1,4,0,0,0,1073741843,3,3001,onBeforeCompile(){}'
# KM1013 on newer main normalizes unlit light-independent program keys.
KEY_1013='sprite,highp,3000,,,0,true,,true,0,,0,0,0,0,0,0,0,0,0,0,1,4,0,0,0,1073741843,3,3001,onBeforeCompile(){}'
KEYS={KEY,KEY_1013}
WARM=r"""(()=>{const gl=renderer.getContext(),Q=AKICI754.S,save=[Q.on,Q.ben],live=FX13.live;
renderer.compile=window.qa49Compile;render=window.qa49Render;Q.on=Q.ben=1;
FX13.live=FX13.max;const snapshot=()=>({rng:qaRand49,player:[P.x,P.z,P.hp,P.mp,P.es,P.xp,P.kills,P.gold],fx:fxl.length,projectiles:PROJ.length,decals:FX13.dec.length,live:FX13.live,tex:Object.keys(FX13.T).sort(),en:Z.enemies.map(e=>[e.t,e.hp,e.x,e.z,e.dead])});
const before=snapshot(),sceneN=scene.children.length,blocked=spr13('frost',P.x,-40,P.z,1,.2)===null,was=renderer.info.programs.map(p=>p.cacheKey);
const mid=snapshot();let e;while((e=gl.getError())!==0){}const t=performance.now();try{warm17();}finally{Q.on=save[0];Q.ben=save[1];}
const ms=performance.now()-t,after=renderer.info.programs.map(p=>p.cacheKey),errors=[];while((e=gl.getError())!==0)errors.push(e);
const final=snapshot(),sceneDelta=scene.children.length-sceneN;FX13.live=live;return {before,mid,final,blocked,sceneDelta,ms,was,after,errors};})()"""

def run(browser,root):
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=root)) as srv:
        threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}/'
        ctx=browser.new_context(viewport={'width':640,'height':360},device_scale_factor=1,service_workers='block')
        ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket('**/*',lambda _:None)
        page=ctx.new_page();page.set_default_timeout(90000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script(m.START)
        page.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000);page.wait_for_function("()=>typeof __ev==='function'",timeout=90000);ev=lambda s:page.evaluate('s=>__ev(s)',s)
        ev(m.SETUP);page.wait_for_function("()=>__ev(`MODE==='play'&&Z===TOWN&&!!P?.rig`)",timeout=90000)
        page.wait_for_function("()=>__ev(`!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)`)",timeout=90000)
        ev(m.FLOOR);page.wait_for_function("()=>__ev(`Z?.kind==='dungeon'&&Z.floor===1`)",timeout=90000)
        page.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000)
        scene=ev(m.FIGHT);result=ev(WARM);result['layout']=scene['layout'];result['enemyCount']=len(scene['en']);result['pageerrors']=errors;ctx.close();return result

if __name__=='__main__':
    with sync_playwright() as pw,pw.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
        a,c=(run(b,Path(x).resolve()) for x in sys.argv[1:3])
    for label,v in [('base',a),('candidate',c)]:
        assert v['before']==v['mid'],(label,'warm helper mutated gameplay or RNG')
        assert v['blocked'] and not v['errors'] and not v['pageerrors'], {k:v[k] for k in ['blocked','errors','pageerrors']}
        print(label,json.dumps({k:v[k] for k in ['layout','enemyCount','blocked','sceneDelta','ms','errors','pageerrors']},ensure_ascii=False), 'target key', sorted(KEYS.intersection(v['was'])), '→',sorted(KEYS.intersection(v['after'])),flush=True)
        assert KEYS.intersection(v['after']),[p for p in v['after'] if 'sprite' in p]
        assert v['before']['player']==v['final']['player'] and v['before']['en']==v['final']['en']
    assert KEYS.intersection(a['after'])==KEYS.intersection(c['after'])
    assert a['layout']==c['layout'] and a['enemyCount']==c['enemyCount']
    assert a['final']['en']==c['final']['en']
    print('PASS saturated pool; both existing warm paths prepare target shader, no additional shader fixture added.')
