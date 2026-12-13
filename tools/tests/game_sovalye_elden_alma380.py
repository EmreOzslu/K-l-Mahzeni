#!/usr/bin/env python3
"""Actual Kül Şövalyesi GLB, pickup event, control parity and sole contact in the game scene."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
assert i>=0 and 'KNIGHTPICK380' in page
page=page[:i]+'window.__pickup380=s=>eval(s);'+page[i:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=root)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{server.server_port}/'
 args=['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 opts={'args':args}
 if os.environ.get('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 profile=os.environ.get('KM_PROFILE','mid')
 metrics=[]
 for patched in (False,True):
  b=w.chromium.launch(**opts)
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url or '/assets/kite_shield.glb' in r.request.url) else r.abort())
  c.route_web_socket('**/*',lambda s:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;window.seed380=v=>{seed=v;};Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%profile)
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=25000)
  ev=lambda s:p.evaluate('s=>__pickup380(s)',s)
  ev("renderer.compile=()=>{};SET.k21cin=false;SET.pickup380=%s;true"%str(patched).lower())
  p.locator('#bNew').click();p.locator('#cName').fill('Mocap QA')
  card=p.locator('#clsCards [data-cls="sovalye"]')
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="sovalye"]')?.onclick==='function'""")
  for _ in range(5):
   if ev("SELCLS==='sovalye'"):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='sovalye'")
  p.locator('#cGo').click()
  try:p.locator('#shipIntro176 .shipSkip176').click(timeout=4000)
  except Exception:assert ev("MODE==='play'&&!SHIP176.active")
  p.wait_for_function("""()=>__pickup380("P.cls==='sovalye'&&!!P.rig.kg170&&MODE==='play'")""",timeout=25000)
  if profile=='mid':p.wait_for_function("""()=>__pickup380('(P.rig.shield?.children.length||0)>0')""",timeout=15000)
  zone=os.environ.get('KM_ZONE380','town')
  assert zone in ('town','dungeon')
  assert ev("bank173('sovalye').p.then(d=>!!d)")
  p.wait_for_function("""()=>__pickup380(\"klip125.ok && !!P.rig.kg170\")""",timeout=30000)
  ev("""(()=>{
   window.seed380(917);Z.kind='%s';PANEL=null;Z.enemies.length=0;PROJ.length=0;
   let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   P.busy=P.roll=P.hurt=P.moving=0;P.lastHit=9;P.whirl=P.dashS=P.leap=P.act=P.pend=null;
   P.face=P.rig.yaw.rotation.y=0;P.rig.g15=null;
   P.x=Math.floor(P.x)+.5;P.z=Math.floor(P.z)+.5;
   for(let dx=-3;dx<=3;dx++)for(let dz=-3;dz<=3;dz++){const x=Math.floor(P.x)+dx,z=Math.floor(P.z)+dz;if(x>=0&&z>=0&&x<Z.W&&z<Z.H)Z.grid[z*Z.W+x]=0;}
   updateCamera(.2,true);camera.updateMatrixWorld(true);
   let r=P.rig,K=r.kg170;const bones=n=>K.bones.find(o=>o.n===n).b;
   const pos=n=>bones(n).getWorldPosition(new THREE.Vector3()),quat=n=>bones(n).getWorldQuaternion(new THREE.Quaternion());
   const step=()=>{const dt=1/60;last=t+=1000*dt;T+=dt;updatePlayer(dt);updatePlayerVisual(dt);renderer.render(scene,camera);if(KG170.err)throw Error('Rig draw failed');};
   for(let n=0;n<70;n++)step();r=P.rig;K=r.kg170;
   const state=()=>[P.x,P.z,P.hp,P.mp,P.busy,P.act??null];
   const make=()=>{const it=makeGear(4,1),x=P.x,z=P.z+.61,g=new THREE.Group();g.position.set(x,0,z);Z.group.add(g);const o={kind:'item',it,g,x,z,t:0,vy:null,y:0};groundLabel(o,labelText(it),rarCls(it));Z.ground.push(o);return o;};
   const tap=o=>o.el.dispatchEvent(new PointerEvent('pointerdown',{pointerType:'touch',bubbles:true}));
   const before=state(),len=P.inv.length,first=make();
   first.el.id='pickup380-first';first.el.addEventListener('pointerdown',e=>window.pointer380=[e.isTrusted,e.pointerType]);
   updateCamera(.2,true);camera.updateMatrixWorld(true);updateLabels();
   window.afterReal380=()=>{
   const beforeIdle=K.idle375?.weight||0;
   const jumpRef=pos('pelvis').y;

   if(Z.ground.includes(first)||P.inv.length!==len+1||JSON.stringify(before)!==JSON.stringify(state()))throw Error('pickup changed game state');
   const candidate=!!r.kmPickup380, start=r.kmPickup380?.t;
   const duplicate=make();tap(duplicate);
   if(Z.ground.includes(duplicate)||P.inv.length!==len+2||r.kmPickup380?.t!==start||
      JSON.stringify(before)!==JSON.stringify(state()))throw Error('second pickup changed acquisition or restarted pose');
   const bulkItem=make(), Tsave=r.kmPickup380;
   r.kmPickup380=null;pickAll();const bulk=!!r.kmPickup380;r.kmPickup380=Tsave;
   if(Z.ground.includes(bulkItem)||P.inv.length!==len+3)throw Error('bulk pickup changed');
   let dip=0,drift=0,rot=0,active=0,rollback=0,sole=0,shieldMin=Infinity,weaponMin=Infinity;
   let equip=[],rows=[],owned=0,previousHip=jumpRef,entryStep=0,exitStep=0;
   const shieldBox=new THREE.Box3(),weaponBox=new THREE.Box3();
   scene.onAfterRender=()=>{
    if(!r.shield?.visible||!r.weapon?.visible||!r.shield?.parent||!r.weapon?.parent)return;
    shieldBox.setFromObject(r.shield);weaponBox.setFromObject(r.weapon);
    shieldMin=Math.min(shieldMin,shieldBox.min.y-r.root.position.y);
    weaponMin=Math.min(weaponMin,weaponBox.min.y-r.root.position.y);
    equip=[r.shield.parent===r.elbowL,r.weapon.parent===r.handR,r.weapon.parent===r.chest];};

   const rootY0=pos('pelvis').y;
   for(let n=0;n<82;n++){
    step();rows.push([...state(),T,P.inv.length,...equip]);const hip=pos('pelvis').y;const s=r.kmPickup380;if(n<10)entryStep=Math.max(entryStep,Math.abs(hip-previousHip));if(n>68)exitStep=Math.max(exitStep,Math.abs(hip-previousHip));previousHip=hip;if(!s?.applied){if(candidate&&active&&n<73)rollback++;continue;}if(s.owner)owned++;
    active++;dip=Math.max(dip,rootY0-pos('pelvis').y);
    for(let a=0;a<2;a++){const f=s.feet[a],name='foot_'+(a?'r':'l');drift=Math.max(drift,pos(name).distanceTo(f.anchor));rot=Math.max(rot,quat(name).angleTo(f.shoe));const x=K.sole.find(o=>o.f===bones(name));sole=Math.max(sole,Math.abs(new THREE.Vector3().copy(x.fl).applyMatrix4(x.f.matrixWorld).y-f.y));}
   }
   if(rollback)throw Error('unexpected rollback '+rollback+' frames; dip '+dip+' active '+active);
   if(r.kmPickup380)throw Error('pickup stuck past visual deadline');
   const afterIdle=K.idle375?.weight||0;
   const other=make();P.act='hold';tap(other);const attackHold=!!r.kmPickup380;P.act=null;
   const third=make();Z.enemies.push({x:P.x,z:P.z+4,dead:false});tap(third);const near=!!r.kmPickup380;Z.enemies.pop();
   const fourth=make();tap(fourth);const beforeMove=!!r.kmPickup380;INP.keys.KeyW=true;step();INP.keys.KeyW=false;
   return {dip,drift,rot,sole,shieldMin,weaponMin,equip,rows,bulk,owned,beforeIdle,afterIdle,entryStep,exitStep,active,candidate,attackHold,near,beforeMove,afterMove:!!r.kmPickup380,low:LOW};
   };return true;
  })()"""%zone)
  label=p.locator('#pickup380-first')
  label.wait_for(state='visible',timeout=5000)
  point=label.bounding_box()
  assert point, 'Ground label not visible'
  p.touchscreen.tap(point['x']+point['width']/2,point['y']+point['height']/2)
  assert p.evaluate('window.pointer380')==[True,'touch']
  out=ev('window.afterReal380()')
  assert not errs,errs
  assert out['low']==(profile=='low') and not any(out[x]for x in ['attackHold','near','afterMove']),out
  if profile=='mid' and patched:
   assert out['candidate'] and out['beforeMove'] and out['active']>=67 and out['dip']>.13 and out['drift']<.0195 and out['rot']<.09 and out['sole']<=.02 and out['owned']>=42 and out['entryStep']<.07 and out['exitStep']<.07,out
   if zone=='town':assert min(out['beforeIdle'],out['afterIdle'])>.95,out
  else:
   assert not out['candidate'] and out['active']==0,out
  assert not out['bulk'] and (profile=='low' or out['equip'][0]),out
  metrics.append(out)
  print(profile,patched,{k:v for k,v in out.items() if k!='rows'},flush=True)
  c.close();b.close()
 a,b=metrics
 assert a['rows']==b['rows'], ('A/B gameplay traces diverged',next((i,u,v) for i,(u,v) in enumerate(zip(a['rows'],b['rows'])) if u!=v))
 if profile=='mid':assert all(x is not None and math.isfinite(x) for x in (a['shieldMin'],a['weaponMin'],b['shieldMin'],b['weaponMin']))
 if profile=='mid':assert b["shieldMin"]>.06 and b["weaponMin"]>.06 and b["shieldMin"]>=a["shieldMin"]-b["dip"]-.23 and b["weaponMin"]>=a["weaponMin"]-b["dip"]-.23, (a['shieldMin'],b['shieldMin'],a['weaponMin'],b['weaponMin'])
