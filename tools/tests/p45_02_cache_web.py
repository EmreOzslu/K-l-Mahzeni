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
  initial=ev("""(()=>{window.cacheOldZone=Z;const z=Z;const mat=new THREE.MeshBasicMaterial({map:TEX.water.clone(),color:0x123456});mat.map.repeat.set(4,2);
    const pl=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);pl.rotation.x=-Math.PI/2;pl.position.set(P.x+.5,.03,P.z+.5);z.group.add(pl);goTown();switchZone(z,z.start);
    const t=window.cacheWater=mat.map;window.cacheDisposals=0;t.addEventListener('dispose',()=>window.cacheDisposals++);
    const tick=window.cacheTick=XTICK.find(f=>String(f).includes('WTR13.L'));
    for(let i=0;i<7;i++)tick(.016);const x=t.offset.x,y=t.offset.y,repeat=[t.repeat.x,t.repeat.y];goTown();
    for(let i=0;i<5;i++)tick(.016);const parked=[t.offset.x,t.offset.y];switchZone(z,z.start);for(let i=0;i<4;i++)tick(.016);
    return {repeat,color:mat.color.getHex(),offset:[x,y],parked,resumed:[t.offset.x,t.offset.y],member:WTR13.L.has?WTR13.L.has(t):WTR13.L.includes(t),floor:Z.floor};
  })()""")
  print('water normal',initial,flush=True)
  ev("goTown();const oldCacheZone=DZ;disposeZone(oldCacheZone);DZ=null;1")
  pg.wait_for_function("()=>__ev(`Z===TOWN&&DZ===null`)",timeout=90000)
  pg.wait_for_timeout(1800)
  final=ev("""(()=>{const t=window.cacheWater;const a=t.offset.x;window.cacheTick(.03);return{member:WTR13.L.has?WTR13.L.has(t):WTR13.L.includes(t),changed:t.offset.x!==a,disposed:window.cacheDisposals,oldZoneGone:Z!==window.cacheOldZone&&DZ!==window.cacheOldZone,rigs:MD633.supurme.tur,floor:Z.floor}})()""")
  print('water after close',final,flush=True)
  ctx.close();assert not errs,errs
  return initial,final
with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 a,af=run(b,Path(sys.argv[1]).resolve());c,cf=run(b,Path(sys.argv[2]).resolve())
 assert a==c,(a,c)
 assert af['member'] and af['changed'] and af['disposed']==0,af
 assert not cf['member'] and not cf['changed'] and cf['disposed']==1,cf
 assert af['oldZoneGone'] and cf['oldZoneGone']
 print(json.dumps({'normalExact':True,'old':af,'new':cf}))
