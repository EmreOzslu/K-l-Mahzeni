"""Native game water ownership; local fixture only.
KM_CHROMIUM=/path/chrome python3 tools/tests/p45_02_cache_web.py BASE CANDIDATE
Both directories must contain built index.html/assets; no live account or request.
"""
import sys,json,os,functools,http.server,threading
from pathlib import Path
from playwright.sync_api import sync_playwright
import pol49_paired_perf as m
def run(b,root):
 with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=root)) as srv:
  threading.Thread(target=srv.serve_forever,daemon=True).start()
  origin=f'http://127.0.0.1:{srv.server_port}/'
  ctx=b.new_context(viewport={'width':640,'height':360},device_scale_factor=1,service_workers='block')
  ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
  ctx.route_web_socket('**/*',lambda _:None)
  pg=ctx.new_page();pg.set_default_timeout(90000);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.add_init_script(m.START)
  pg.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000)
  pg.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
  ev=lambda s:pg.evaluate('s=>__ev(s)',s)
  ev(m.SETUP);pg.wait_for_function("()=>__ev(`MODE==='play'&&Z===TOWN&&!!P?.rig`)",timeout=90000)
  pg.wait_for_function("()=>__ev(`!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)`)",timeout=90000)
  ev(m.FLOOR);pg.wait_for_function("()=>__ev(`Z?.kind==='dungeon'&&Z.floor===1`)",timeout=90000)
  pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000)
  print('native ready',root,flush=True)
  out=ev("""(()=>{const parked=Z;switchZone(TOWN,{x:30,z:32.8});if(Z!==TOWN||DZ!==parked)throw Error("not parked");const old= {group:new THREE.Group(),enemies:[],ground:[]};
    const c={park:0,live:0,retired:0};const mk=k=>{const g=new THREE.BoxGeometry(),m=new THREE.MeshBasicMaterial();g.addEventListener('dispose',()=>c[k]++);const a=new THREE.Mesh(g,m),bb=new THREE.Mesh(g,m);a.visible=bb.visible=false;return[a,bb];};
    const [p,pr]=mk('park'),[l,lr]=mk('live'),[r]=mk('retired');parked.group.add(p);scene.add(l);old.group.add(pr,lr,r);
    const save=JSON.stringify([P.x,P.z,P.hp,P.mp,P.gold,P.xp,parked.enemies.map(e=>[e.x,e.z,e.hp])]);
    const randomBefore=qaRand49;freeZone12(old);const randomDelta=qaRand49-randomBefore;const unchanged=save===JSON.stringify([P.x,P.z,P.hp,P.mp,P.gold,P.xp,parked.enemies.map(e=>[e.x,e.z,e.hp])]);
    scene.remove(l);parked.group.remove(p);switchZone(parked,parked.start);renderer.compile=window.qa49Compile;render=window.qa49Render;render();const gl=renderer.getContext();gl.finish();const errs=[];let err;while((err=gl.getError())!==0)errs.push(err);
    return {c,unchanged,randomDelta,layout:[Z.W,Z.H,Z.enemies.length],floor:Z.floor,player:[P.x,P.z,P.hp,P.mp,P.gold,P.xp],draw:[renderer.info.render.calls,renderer.info.render.triangles],errs};})()""")
  ctx.close();assert not errs,errs
  return out
with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 a=run(b,Path(sys.argv[1]).resolve());c=run(b,Path(sys.argv[2]).resolve())
 assert a['c']=={'park':1,'live':1,'retired':1},a
 assert c['c']=={'park':0,'live':0,'retired':1},c
 for k in ['unchanged','randomDelta','layout','floor','player','draw']:assert a[k]==c[k],(k,a,c)
 # The pre-P45 main baseline can have the known portrait atlas GL_INVALID_VALUE
 # (1281), independently reproduced by p45_02_portrait_web.py. No other error
 # is allowed in the baseline and the candidate must be entirely clean.
 assert a['unchanged'] and a['randomDelta']==0 and all(e==1281 for e in a['errs']) and not c['errs']
 print(json.dumps({'base':a,'candidate':c}))
