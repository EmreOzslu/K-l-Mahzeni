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


  ev("""window.qaTargetOld=function(e,d){let t=P,td=d;for(const a of Z.allies){if(a.kind==='trap')continue;const ad=dist(a.x,a.z,e.x,e.z);if(ad<td-1.2&&ad<6){t=a;td=ad;}}return[t,td];};1""")
  src=(ROOT/'src/js/oynanis/07_combat.js').read_text();body=src[src.index('function pickTarget('):src.index('function hitTarget(')];ev('window.qaTargetNew=('+body+');1')
  r=ev("""(()=>{const E=Z.enemies.map(e=>[e,dist(e.x,e.z,P.x,P.z)]),old=qaTargetOld,B=qaTargetNew,actual=pickTarget,original=Z.allies;
  const bench=(n)=>{let sum=0;const f=n?B:old,t=performance.now();for(let j=0;j<2500;j++)for(const [e,d] of E){const [t,td]=f(e,d);sum+=t.x+td;}return [performance.now()-t,sum];};
  const sets=[original,[{kind:'trap',x:P.x,z:P.z},...E.slice(0,6).map(([e])=>({kind:'minion',x:e.x,z:e.z}))],Array.from({length:8},(_,i)=>({kind:'minion',x:P.x+Math.cos(i)*1.3,z:P.z+Math.sin(i)*1.3}))],out=[];
  try{for(const L of sets){Z.allies=L;let parity=0;for(const [e,d] of E){const a=old(e,d),b=B(e,d),c=actual(e,d);if(a[0]!==b[0]||!Object.is(a[1],b[1])||a[0]!==c[0]||!Object.is(a[1],c[1]))throw Error('target mismatch');parity++;}
   for(let j=0;j<6;j++){bench(0);bench(1);}let a=[],b=[];
   for(let j=0;j<12;j++)for(const k of (j%2?[1,0]:[0,1])){const v=bench(k);(k?b:a).push(v);}
   out.push({n:L.length,parity,a,b});}}finally{Z.allies=original;}return out;})()""")
  print(json.dumps(r),flush=True)
  for q in r:
   a,b=q['a'],q['b'];assert all(x[1]==a[0][1] for x in a+b),q
   print(q['n'],q['parity'],statistics.median(x[0] for x in a),statistics.median(x[0] for x in b),flush=True)
  assert not errs,errs
  # Real native combat, not just a timing loop: four rendered allies are present
  # while every target selection is compared with the legacy function.
  q=ev("""(()=>{reset49(49026);for(let i=0;i<4;i++){const p=freeSpot(Z,P.x+Math.cos(i*1.57)*2.5,P.z+Math.sin(i*1.57)*2.5);const a=addAlly({kind:'minion',mk:'skelW',x:p.x,z:p.z,t:100});a.hp=a.max=10000;}
  const next=pickTarget,old=qaTargetOld;let calls=0,ally=0;pickTarget=function(e,d){const a=old(e,d),b=next(e,d);if(a[0]!==b[0]||!Object.is(a[1],b[1]))throw Error('live target mismatch');calls++;if(b[0]!==P)ally++;return b;};
  try{T=100;for(let i=0;i<96;i++){T+=1/60;updateEnemies(1/60);updatePlayerVisual(1/60);updateZoneAnim(1/60);updateFx(1/60);updateLights(1/60,T);updateCamera(1/60);}}finally{pickTarget=next;}
  const gl=renderer.getContext();renderer.compile=window.qa49Compile;render=window.qa49Render;renderer.render(scene,camera);gl.finish();
  const bytes=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,bytes);let lit=0;for(let i=0;i<bytes.length;i+=4)if(bytes[i]||bytes[i+1]||bytes[i+2])lit++;
  return {calls,ally,allies:Z.allies.length,enemies:Z.enemies.length,draw:renderer.info.render.calls,lit,gl:gl.getError()};})()""")
  print('96 actual combat ticks',q,flush=True)
  assert q['calls']>0 and q['ally']>0 and q['allies']==4 and q['draw']>0 and q['lit']>0 and q['gl']==0 and not errs,q
