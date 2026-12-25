import sys,os,functools,threading,http.server,json,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'tools/tests'))
import p45_reconcile_paired96_web as m
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=ROOT)) as srv:
 threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}/'
 with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
  ctx=b.new_context(viewport={'width':640,'height':360},service_workers='block')
  ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket('**/*',lambda _:None)
  pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.add_init_script(m.START)
  pg.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000);pg.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
  ev=lambda s:pg.evaluate('s=>__ev(s)',s)
  ev(m.SETUP);pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")",timeout=90000);pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)\")",timeout=90000)
  ev(m.FLOOR);pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===1\")",timeout=90000)
  pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000);ev(m.FIGHT);pg.wait_for_function("()=>__ev('AKICI754.bekleyen()===0')",timeout=90000)
  print('native floor ready',flush=True)



  ev("window.qaTypes00=Object.keys(KEM1135.YAR);[...KEM1135.TARIF].filter(([t])=>qaTypes00.includes(t)).forEach(([t,o])=>KEM1135.yukle(o.kod));1")
  pg.wait_for_function("()=>__ev('qaTypes00.every(t=>YONTU760.TAR.has(t))')",timeout=90000)
  q=ev("""(()=>{reset49(49027);for(let i=0;i<qaTypes00.length;i++){const a=i*2.4,p=freeSpot(Z,P.x+Math.cos(a)*(3+i%4),P.z+Math.sin(a)*(3+i%4)),e=spawnEnemy(Z,qaTypes00[i],p.x,p.z,0);if(!e||e.rig.p760!==qaTypes00[i])throw Error('missing actual model '+qaTypes00[i]);e.rise=e.rise35=0;e.rig.root.position.y=0;}return {n:Z.enemies.length,loaded:KEM1135.S.yuk,rigs:Z.enemies.filter(e=>e.rig.T760?.D).length,unique:qaTypes00.length};})()""")
  pg.wait_for_function("()=>__ev('AKICI754.bekleyen()===0')",timeout=90000)
  print(q,flush=True)

  q=ev("""(()=>{let n=0,old=0,after=0,copies=0,cut=0;const E=Z.enemies.filter(e=>e.rig.T760?.D);
  for(const [t,o] of KEM1135.TARIF){const D=KEM1135.hazir(o.kod);if(!D)continue;
   const a=KEM1135.geo(D,1,1),b=KEM1135.geo(D,1,.5),c=KEM1135.geo(D,1.2,1);
   for(const g of [a,b,c])if(g.G.index.array.buffer!==D.I.buffer)throw Error('index not shared '+t);
   const k=KEM1135.kume(a,[0],false);if(k.index.array.buffer===D.I.buffer)throw Error('cut buffer alias');cut++;
   n++;old+=D.I.length*4;after+=D.I.byteLength;copies+=a.G.index.array.byteLength+b.G.index.array.byteLength+c.G.index.array.byteLength;
  }
  const GL=renderer.getContext();renderer.compile=qa49Compile;render=qa49Render;
  const flags=[AKICI754.S.on,AKICI754.S.ben];AKICI754.S.on=AKICI754.S.ben=1;try{warm17();}finally{[AKICI754.S.on,AKICI754.S.ben]=flags;}
  let geos=[...new Set(E.map(e=>e.rig.y760.geometry))],original=geos.map(g=>g.index),legacy=original.map(a=>new THREE.BufferAttribute(new a.array.constructor(a.array),1));
  let p0=null,diffs=[],draw=[],gl=[];for(const j of [0,0,1,1,0]){for(let i=0;i<geos.length;i++)geos[i].setIndex(j?original[i]:legacy[i]);scene.updateMatrixWorld(true);renderer.render(scene,camera);GL.finish();const pix=new Uint8Array(GL.drawingBufferWidth*GL.drawingBufferHeight*4);GL.readPixels(0,0,GL.drawingBufferWidth,GL.drawingBufferHeight,GL.RGBA,GL.UNSIGNED_BYTE,pix);if(!p0)p0=pix;let diff=0;for(let k=0;k<pix.length;k++)if(pix[k]!==p0[k])diff++;diffs.push(diff);draw.push([renderer.info.render.calls,renderer.info.render.triangles]);gl.push(GL.getError());}
  for(let i=0;i<geos.length;i++)geos[i].setIndex(original[i]);
  return {n,old,after,copies,cut,geos:geos.length,en:Z.enemies.length,diffs,draw,gl,bytes:p0.length,lit:p0.some(x=>x)};})()""")
  print(q,flush=True)
  assert q['n']>=18 and q['geos']>=18 and q['cut']>=18 and q['old']>q['after'] and not any(q['diffs']) and all(x==q['draw'][0] for x in q['draw']) and not any(q['gl']) and q['lit'] and not errs,q
