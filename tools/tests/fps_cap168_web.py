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

  src=(ROOT/'src/js/x/168_duru.js').read_text()
  body=src[src.index('function capFit168('):src.index('function caps168(')]
  a=body.index('  const B=THREE.BufferAttribute.prototype');b=body.index('else for(let i=0,c=A.count;i<c;i++)');old=body[:a]+body[b+5:]
  ev('window.qaCapA=(()=>{'+old+';return capFit168;})();window.qaCapB=(()=>{'+body+';return capFit168;})();1')
  r=ev("""(()=>{const R=P.rig;caps168(R,2);const E=R.c168.map(([cap,par,ch])=>[cap,par,ch,ch.position.y]),A=qaCapA,B=qaCapB,t=[[],[]],orig=E.map(([c])=>[c.material,c.scale.clone()]);
  const restore=()=>E.forEach(([c],i)=>{c.material=orig[i][0];c.scale.copy(orig[i][1])});const snap=()=>JSON.stringify(E.map(([c])=>[c.material.uuid,c.scale.toArray()]));const go=f=>{for(const e of E)f(...e);};
  const gl=renderer.getContext();renderer.compile=window.qa49Compile;render=window.qa49Render;const flags=[AKICI754.S.on,AKICI754.S.ben];AKICI754.S.on=AKICI754.S.ben=1;try{warm17();}finally{[AKICI754.S.on,AKICI754.S.ben]=flags;}for(let i=0;i<4;i++){renderer.render(scene,camera);gl.finish();}
  const pix=[],draw=[],ss=[],err=[];for(const j of [0,0,1,1,0]){restore();go(j?B:A);ss.push(snap());scene.updateMatrixWorld(true);renderer.render(scene,camera);gl.finish();const x=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,x);pix.push(x);draw.push([renderer.info.render.calls,renderer.info.render.triangles]);const e=gl.getError();if(e)err.push(e);}
  const diff=pix.map(x=>{let n=0;for(let i=0;i<x.length;i++)if(x[i]!==pix[0][i])n++;return n;});
  for(let j=0;j<20;j++){go(A);go(B);}for(let j=0;j<10;j++)for(const k of j%2?[1,0]:[0,1]){const f=k?B:A;restore();const s=performance.now();for(let i=0;i<50;i++)go(f);t[k].push(performance.now()-s);}
  return {counts:E.length,parity:ss.every(x=>x===ss[0]),diff,bytes:pix[0].length,draw,err,t};})()""")
  print(json.dumps(r),flush=True);print('medians',*[statistics.median(x) for x in r['t']])
  assert r['counts']>0 and r['parity'] and not any(r['diff']) and all(x==r['draw'][0] for x in r['draw']) and not r['err'] and not errs,r
