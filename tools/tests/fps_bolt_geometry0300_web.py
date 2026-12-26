import sys,os,functools,threading,http.server,json
from hashlib import sha256
from urllib.parse import urlsplit
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
SERVE=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT
PROTECTED=os.getenv("KM_PROTECTED")=="1"
sys.path.insert(0,str(ROOT/'tools/tests'))
import p45_reconcile_paired96_web as m
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=SERVE)) as srv:
 threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}/'
 with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
  ctx=b.new_context(viewport={'width':640,'height':360},service_workers='block')
  def route(r):
   if not r.request.url.startswith(origin):return r.abort()
   path=urlsplit(r.request.url).path
   if PROTECTED:
    if path=='/index.html':
     scope=sha256(b'fixture-owner').hexdigest();html=(SERVE/'index.html').read_text().replace('<!--KM_PRIVATE_SAVE_BOOTSTRAP-->',f'<meta name="km-beta-save-scope" content="{scope}"><meta name="km-beta-save-mode" content="cloud"><script src="/save-scope.js"></script>')
     return r.fulfill(body=html,content_type='text/html')
    if path=='/api/account':return r.fulfill(json={'accountId':'fixture-owner','email':'owner@example.test','isAdmin':True})
    if path.startswith('/api/saves/'):
     if r.request.method!='GET':return r.fulfill(status=405,body='')
     return r.fulfill(json={'rev':0,'data':None},headers={'X-KM-Save-Account':'fixture-owner'})
   return r.continue_()
  ctx.route('**/*',route);ctx.route_web_socket('**/*',lambda _:None)
  pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.add_init_script(m.START)
  pg.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000);pg.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
  ev=lambda s:pg.evaluate('s=>__ev(s)',s)
  ev(m.SETUP);pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")",timeout=90000);pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)\")",timeout=90000)
  ev(m.FLOOR);pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===1\")",timeout=90000)
  pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000)
  print('native floor ready',flush=True)



  q=ev(r"""(()=>{const oldFx=fxl.slice(),oldFX13=FX13.on,old773=SET.beceri773,gl=renderer.getContext(),bind=gl.bindBuffer,upload=gl.bufferData,del=gl.deleteBuffer;
  const pts=[[P.x+.4,1.1,P.z],[P.x+3.4,1.5,P.z+1.2],[P.x+4.1,1.2,P.z+2.2]],cmp=(a,b)=>{let n=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])n++;return n;};
  renderer.compile=window.qa49Compile;render=window.qa49Render;
  const iso=new THREE.Scene();iso.background=new THREE.Color(0);const cam=new THREE.PerspectiveCamera(45,gl.drawingBufferWidth/gl.drawingBufferHeight,.1,80);cam.position.set(P.x+6,5,P.z+6);cam.lookAt(P.x+2,1.2,P.z+1);cam.updateMatrixWorld(true);
  const pixels=()=>{const own=Object.getOwnPropertyDescriptor(performance,'now'),oldNow=Date.now;try{Object.defineProperty(performance,'now',{configurable:true,value:()=>123456});Date.now=()=>1760000000000;reset49(49032);renderer.render(iso,cam);gl.finish();const a=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,a);let rgb=0;for(let i=0;i<a.length;i+=4)if(a[i]||a[i+1]||a[i+2])rgb++;return {a,rgb,calls:renderer.info.render.calls,err:gl.getError()};}finally{if(own)Object.defineProperty(performance,'now',own);else delete performance.now;Date.now=oldNow;}};
  const run=legacy=>{fxl.length=0;reset49(13030);boltFx(pts.map(a=>a.slice()),0x5588ff,.13,true);const L=fxl.filter(f=>f.mesh?.isLineSegments);if(L.length!==2||L[0].mesh.geometry!==L[1].mesh.geometry)throw Error('native shared geometry fixture');const main=L[0],core=L[1],g=main.mesh.geometry,arr=g.attributes.position.array,coords=Array.from(arr),rng=qaRand49,owner=core.mesh.userData.own;if(owner!==0||main.life<=core.life)throw Error('ownership or lifetime');if(legacy)core.mesh.userData.own=1;
   const a=main.mesh.clone(),b=core.mesh.clone();iso.add(a,b);let disposed=0,uploads=0,deletes=0,bound=null;const buffers=new Set();g.addEventListener('dispose',()=>disposed++);
   gl.bindBuffer=function(t,v){if(t===gl.ARRAY_BUFFER)bound=v;return bind.apply(this,arguments);};gl.bufferData=function(t,v){if(t===gl.ARRAY_BUFFER&&v&&v.buffer===arr.buffer&&v.byteOffset===arr.byteOffset&&v.byteLength===arr.byteLength){uploads++;buffers.add(bound);}return upload.apply(this,arguments);};gl.deleteBuffer=function(v){if(buffers.has(v))deletes++;return del.apply(this,arguments);};
   if(gl.bufferData===upload||gl.deleteBuffer===del)throw Error('native GL instrumentation unavailable');const stats=()=>[disposed,uploads,deletes],state=()=>fxl.filter(f=>f.mesh?.isLineSegments).map(f=>[f.life,f.max,f.mesh.material.opacity,f.mesh.visible]);
   try{const p0=pixels(),s0=stats(),f0=state();updateFx(.11);if(fxl.includes(core)||!fxl.includes(main))throw Error('core expiry');iso.remove(b);const p1=pixels(),s1=stats(),f1=state();updateFx(.08);if(fxl.includes(main))throw Error('primary expiry');iso.remove(a);const p2=pixels(),s2=stats(),f2=state();return {owner,coords,rng,p:[p0,p1,p2],stat:[s0,s1,s2],state:[f0,f1,f2]};}finally{gl.bindBuffer=bind;gl.bufferData=upload;gl.deleteBuffer=del;iso.remove(a,b);for(const f of fxl)scene.remove(f.mesh);fxl.length=0;}};
  try{FX13.on=false;SET.beceri773=false;while(gl.getError()!==gl.NO_ERROR){};pixels();const a=run(true),b=run(false);return {old:a.stat,next:b.stat,exactState:JSON.stringify(a.state)===JSON.stringify(b.state),exactCoords:JSON.stringify(a.coords)===JSON.stringify(b.coords),rng:[a.rng,b.rng],pixels:a.p.map((v,i)=>cmp(v.a,b.p[i].a)),bytes:a.p[0].a.length,rgb:[a.p.map(v=>v.rgb),b.p.map(v=>v.rgb)],calls:[a.p.map(v=>v.calls),b.p.map(v=>v.calls)],errors:[a.p.map(v=>v.err),b.p.map(v=>v.err)]};}finally{gl.bindBuffer=bind;gl.bufferData=upload;gl.deleteBuffer=del;FX13.on=oldFX13;SET.beceri773=old773;for(const f of fxl)scene.remove(f.mesh);fxl.length=0;fxl.push(...oldFx);}})()""")
  print(json.dumps(q),flush=True)
  assert q['exactState'] and q['exactCoords'] and q['rng'][0]==q['rng'][1],q
  assert q['pixels']==[0,0,0] and q['bytes']>1000 and min(q['rgb'][0][:2])>0,q
  assert q['old']==[[0,1,0],[1,2,1],[2,2,2]],q
  assert q['next']==[[0,1,0],[0,1,0],[1,1,1]],q
  assert q['calls'][0]==q['calls'][1] and q['errors']==[[0,0,0],[0,0,0]],q
  assert not errs,errs
