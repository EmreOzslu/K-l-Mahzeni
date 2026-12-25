import sys,os,functools,threading,http.server,json,statistics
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
  pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000);ev(m.FIGHT);pg.wait_for_function("()=>__ev('AKICI754.bekleyen()===0')",timeout=90000)
  print('native floor ready',flush=True)



  q=ev(r"""(()=>{const oldHex=THREE.Color.prototype.setHex,oldMode=THREE.ColorManagement.legacyMode,oldLights=Z.lights,oldDL=DL.slice(),oldP=[P.x,P.z],oldSort=lightSort,oldCand=lightCand.slice(),oldZone=lightZone277;
  const saved=LP.map(l=>({p:l.position.clone(),c:l.color.clone(),i:l.intensity,d:l.distance,v:l.visible}));
  const oldNative=rankLights277.toString(),oldBody=oldNative.replace(/lightColor277\(([$\w]+),\s*([$\w]+\.c),\s*[$\w]+\s*-\s*1\)/,'$1.color.setHex($2)');if(oldBody===oldNative)throw Error('native reference anchor');const oldRank=eval('('+oldBody+')');
  let calls=0;const counting=function(...v){calls++;return oldHex.apply(this,v);};THREE.Color.prototype.setHex=counting;const snap=()=>LP.map(l=>[l.position.x,l.position.y,l.position.z,l.color.r,l.color.g,l.color.b,l.intensity,l.distance,l.visible]);
  const fixtures=Array.from({length:7},(_,i)=>({x:oldP[0]+(i%3-1)*2,z:oldP[1]+(i>>1)-1,y:1.3,c:[0xff9040,0x6088cc,0x8855ff,0xffee80,0x6aff90,0x7171f0,0xe0b0a0][i],i:1+i*.05,r:7+i*.2,fl:i%2===0}));
  const reset=mode=>{P.x=oldP[0];P.z=oldP[1];Z.lights=fixtures.map(v=>({...v}));DL.length=0;lightCand.length=0;lightSort=0;lightZone277=null;LIGHT_COLORS277.length=0;THREE.ColorManagement.legacyMode=mode;
   for(const [i,l] of LP.entries()){l.position.set(0,0,0);l.color.setRGB(.12,.23,.34);l.intensity=0;l.distance=8.5;l.visible=true;}calls=0;};
  const gl=renderer.getContext(),diff=(a,b)=>{let n=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])n++;return n;};
  const pixels=(sc=scene,cam=camera)=>{const own=Object.getOwnPropertyDescriptor(performance,'now'),oldNow=Date.now;try{Object.defineProperty(performance,'now',{configurable:true,value:()=>123456});Date.now=()=>1760000000000;reset49(49032);renderer.render(sc,cam);gl.finish();const a=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,a);return a;}finally{if(own)Object.defineProperty(performance,'now',own);else delete performance.now;Date.now=oldNow;}};
  const controlled=()=>{const sc=new THREE.Scene();sc.background=new THREE.Color(0x171717);for(const l of LP){const q=new THREE.PointLight();q.position.set(l.position.x-oldP[0],l.position.y,l.position.z-oldP[1]);q.color.copy(l.color);q.intensity=l.intensity;q.distance=l.distance;q.decay=l.decay;q.visible=l.visible;sc.add(q);}const mat=new THREE.MeshStandardMaterial({color:0xc9b8a6,roughness:.7,metalness:.2}),a=new THREE.Mesh(new THREE.SphereGeometry(.9,16,12),mat),b=new THREE.Mesh(new THREE.PlaneGeometry(10,10),mat);a.position.set(.3,1,.2);b.rotation.x=-Math.PI/2;sc.add(a,b);const cam=new THREE.PerspectiveCamera(45,gl.drawingBufferWidth/gl.drawingBufferHeight,.1,80);cam.position.set(3.5,4.5,6);cam.lookAt(0,1,0);cam.updateMatrixWorld(true);try{return pixels(sc,cam);}finally{a.geometry.dispose();b.geometry.dispose();mat.dispose();}};
  const run=(fn,mode)=>{reset(mode);const states=[];for(let frame=0;frame<120;frame++){
   if(frame===20)DL.push({x:P.x+1,y:1,z:P.z,c:new THREE.Color(0x12abff),i:6,t:1,max:1});
   if(frame===30)DL.push({x:P.x-1,y:1.4,z:P.z,c:new THREE.Color(0xf0d060),i:7,t:1,max:1});
   if(frame===48)DL.length=0;
   if(frame===54&&LP[0])LP[0].color.setRGB(.03,.12,.98);
   if(frame===60)THREE.ColorManagement.legacyMode=!mode;
   if(frame===75){P.x+=3;P.z-=1;lightSort=0;}
   if(frame===82)Z.lights[0].c=0xf7a802;
   for(const d of DL)d.t-=.015;fn(1/60,frame/60);states.push(snap());}
   const n=calls,px=pixels(),repeat=pixels(),cp=controlled();return {states,n,px,repeat,cp};};
  const bench=(f,mode)=>{reset(mode);const t=performance.now();for(let i=0;i<4000;i++)f(1/60,i/60);return performance.now()-t;};
  try{renderer.compile=window.qa49Compile;render=window.qa49Render;camera.updateMatrixWorld(true);pixels();pixels();const out=[];
   for(const mode of [true,false]){const a=run(oldRank,mode),aa=run(oldRank,mode),b=run(rankLights277,mode),bb=run(rankLights277,mode);const exact=[aa,b,bb].every(v=>JSON.stringify(v.states)===JSON.stringify(a.states));let at=[],bt=[];THREE.Color.prototype.setHex=oldHex;for(let i=0;i<4;i++){bench(oldRank,mode);bench(rankLights277,mode);}for(let i=0;i<9;i++){if(i%2){bt.push(bench(rankLights277,mode));at.push(bench(oldRank,mode));}else{at.push(bench(oldRank,mode));bt.push(bench(rankLights277,mode));}}THREE.Color.prototype.setHex=counting;out.push({mode,exact,a:at,b:bt,fullAA:diff(a.px,aa.px),fullBB:diff(b.px,bb.px),fullAB:diff(a.px,b.px),fullBA:diff(b.px,aa.px),repeatA:diff(a.px,a.repeat),repeatB:diff(b.px,b.repeat),controlledAA:diff(a.cp,aa.cp),controlledAB:diff(a.cp,b.cp),controlledBB:diff(b.cp,bb.cp),bytes:a.px.length,oldCalls:a.n,newCalls:b.n});}return out;
  }finally{THREE.Color.prototype.setHex=oldHex;THREE.ColorManagement.legacyMode=oldMode;Z.lights=oldLights;DL.length=0;DL.push(...oldDL);P.x=oldP[0];P.z=oldP[1];lightSort=oldSort;lightCand.length=0;lightCand.push(...oldCand);lightZone277=oldZone;LIGHT_COLORS277.length=0;for(const [i,l] of LP.entries()){const v=saved[i];l.position.copy(v.p);l.color.copy(v.c);l.intensity=v.i;l.distance=v.d;l.visible=v.v;}}})()""")
  print(json.dumps(q),flush=True)
  for row in q:
   keys=['fullAA','fullBB','fullAB','fullBA','repeatA','repeatB','controlledAA','controlledAB','controlledBB']
   assert row['exact'] and all(row[k]==0 for k in keys) and row['bytes']>1000 and row['newCalls']<row['oldCalls']/2,row
   print('mode',row['mode'],'isolated native light rank median ms',statistics.median(row['a']),statistics.median(row['b']),flush=True)
  assert not errs,errs
