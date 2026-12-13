#!/usr/bin/env python3
"""Actual Avcı GLB, pickup event, control parity and sole contact in the game scene."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
assert i>=0 and 'PICK349' in page
page=page[:i]+'window.__pickup349=s=>eval(s);'+page[i:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=root)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{server.server_port}/'
 args=['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 opts={'args':args}
 if os.environ.get('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 b=w.chromium.launch(**opts)
 for profile in [os.environ.get('KM_PROFILE','mid')]:
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  c.route_web_socket('**/*',lambda s:s.close())
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%profile)
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=25000)
  ev=lambda s:p.evaluate('s=>__pickup349(s)',s)
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click();p.locator('#cName').fill('Mocap QA')
  card=p.locator('#clsCards [data-cls="avci"]')
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="avci"]')?.onclick==='function'""")
  for _ in range(5):
   if ev("SELCLS==='avci'"):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='avci'")
  p.locator('#cGo').click()
  try:p.locator('#shipIntro176 .shipSkip176').click(timeout=4000)
  except Exception:assert ev("MODE==='play'&&!SHIP176.active")
  p.wait_for_function("""()=>__pickup349("P.cls==='avci'&&!!P.rig.kg170&&MODE==='play'")""",timeout=25000)
  out=ev("""(()=>{
   Z.kind='dungeon';PANEL=null;Z.enemies.length=0;PROJ.length=0;DROP76.on=false;KILL11=0;
   let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   P.busy=P.roll=P.hurt=P.moving=0;P.lastHit=9;P.whirl=P.dashS=P.leap=P.act=P.pend=null;
   P.face=P.rig.yaw.rotation.y=0;P.rig.g15=null;
   P.x=Math.floor(P.x)+.5;P.z=Math.floor(P.z)+.5;
   for(let dx=-3;dx<=3;dx++)for(let dz=-3;dz<=3;dz++){const x=Math.floor(P.x)+dx,z=Math.floor(P.z)+dz;if(x>=0&&z>=0&&x<Z.W&&z<Z.H)Z.grid[z*Z.W+x]=0;}
   updateCamera(.2,true);camera.updateMatrixWorld(true);
   let r=P.rig,K=r.kg170;const v=new THREE.Vector3(),Q=new THREE.Quaternion(),bones=n=>K.bones.find(o=>o.n===n).b;
   const pos=n=>bones(n).getWorldPosition(new THREE.Vector3()),quat=n=>bones(n).getWorldQuaternion(new THREE.Quaternion());
   const step=()=>{const dt=1/60;last=t+=1000*dt;T+=dt;updatePlayer(dt);updatePlayerVisual(dt);renderer.render(scene,camera);if(KG170.err)throw Error('Rig draw failed');};
   for(let n=0;n<20;n++)step();r=P.rig;K=r.kg170;
   const state=()=>[P.x,P.z,P.hp,P.mp,P.busy,P.act??null];
   const make=()=>{const it=makeGear(4,1),x=P.x,z=P.z+.61,g=new THREE.Group();g.position.set(x,0,z);Z.group.add(g);const o={kind:'item',it,g,x,z,t:0,vy:null,y:0};groundLabel(o,labelText(it),rarCls(it));Z.ground.push(o);return o;};
   const tap=o=>o.el.dispatchEvent(new PointerEvent('pointerdown',{pointerType:'touch',bubbles:true}));
   const before=state(),len=P.inv.length,first=make();const why={eligible:PICK349.eligible(P,r,Z),can:PICK349.can(first,true,P,r,Z),gate:gate180(P,r), same:P.rig===r,panel:PANEL,kind:Z.kind,c:P.cls, flags:[P.act,P.busy,P.hurt,P.lastHit,P.tpCast,P.tpBack,P.moving,r.st12?.lsp,P.face,r.yaw.rotation.y,r.g15?.near,r.g15?.cb,INP.hold,INP.forceAtk,INP.mv]};tap(first);
   if(Z.ground.includes(first)||P.inv.length!==len+1||JSON.stringify(before)!==JSON.stringify(state()))throw Error('pickup changed game state');
   const candidate=!!r.kmPickup349;
   let dip=0,drift=0,rot=0,active=0,rollback=0;
   const rootY0=pos('pelvis').y;
   for(let n=0;n<49;n++){
    step();const s=r.kmPickup349;if(!s?.applied){if(candidate&&active&&n<47)rollback++;continue;}
    active++;dip=Math.max(dip,rootY0-pos('pelvis').y);
    for(let a=0;a<2;a++){const f=s.feet[a],name='foot_'+(a?'r':'l');drift=Math.max(drift,pos(name).distanceTo(f.anchor));rot=Math.max(rot,quat(name).angleTo(f.shoe));}
   }
   if(rollback)throw Error('unexpected rollback '+rollback+' frames; dip '+dip+' active '+active);
   while(r.kmPickup349)step();
   const other=make();P.act='hold';tap(other);const attackHold=!!r.kmPickup349;P.act=null;
   const third=make();Z.enemies.push({x:P.x,z:P.z+4,dead:false});tap(third);const near=!!r.kmPickup349;Z.enemies.pop();
   const fourth=make();tap(fourth);const beforeMove=!!r.kmPickup349;INP.keys.KeyW=true;step();INP.keys.KeyW=false;
   return {why,dip,drift,rot,active,candidate,attackHold,near,beforeMove,afterMove:!!r.kmPickup349,low:LOW};
  })()""")
  assert not errs,errs
  assert out['low']==(profile=='low') and not any(out[x]for x in ['attackHold','near','afterMove']),out
  if profile=='mid':
   assert out['candidate'] and out['beforeMove'] and out['active']>=32 and out['dip']>.18 and out['drift']<.0195 and out['rot']<.09,out
  else:
   assert not out['candidate'] and out['active']==0,out
  print(profile,out,flush=True)
  c.close()
 b.close()
