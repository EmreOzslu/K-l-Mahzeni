#!/usr/bin/env python3
"""Transitioning from a run to a walk, three real knight poses and untouched low/quiet fallbacks."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading,json,base64
import numpy as np
restart=os.getenv('KM_398_RESTART')=='1'
qa=Path(os.environ['KM_379_PROOF']) if os.environ.get('KM_379_PROOF') else None
if qa:qa.mkdir(exist_ok=True,parents=True)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/398_sovalye_kosudan_yuruyuse.js').read_text().strip()
assert i>=0 and page.count(source)==1
page=page[:i]+'window.__trace379=s=>eval(s);'+page[i:]
live=page;page=page.replace(source,'')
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

 # Control is the exact same build without the presentation-only module.
 for profile,patched in [(name,change) for name in tuple(os.getenv('KM_398_PROFILES','mid,high,low,reduce').split(',')) for change in (False,True)]:
  print(profile,'candidate' if patched else 'control',flush=True)
  b=w.chromium.launch(**opts)
  html=live if patched else page
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or (False and '/assets/tex/' in r.request.url) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%('mid' if profile=='reduce' else profile))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=40000)
  ev=lambda s:p.evaluate('s=>__trace379(s)',s)
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click();p.locator('#cName').fill('Taro')
  card=p.locator('#clsCards [data-cls="sovalye"]')
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="sovalye"]')?.onclick==='function'""")
  for _ in range(5):
   if ev("SELCLS==='sovalye'"):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='sovalye'")
  p.locator('#cGo').click()
  try:p.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()',timeout=30000)
  except Exception:assert ev("MODE==='play'&&!SHIP176.active")
  p.wait_for_function("""()=>__trace379("P.cls==='sovalye'&&!!P.rig.kg170&&MODE==='play'")""",timeout=40000)
  assert ev("bank173('sovalye').p.then(d=>!!d)")
  if profile!='low':assert ev("loadGLB('kite_shield').then(x=>!!x)")
  ev("window.proof379=false;window.restart398="+json.dumps(restart))
  p.wait_for_function("""()=>__trace379("klip125.ok && !!P.rig.kg170")""",timeout=40000)
  if not patched:starter=ev("JSON.stringify(P.eq)")
  else:ev("P.eq="+starter+";calcStats();P.hp=ST.maxHp;true")
  out=ev("""(()=>{
   if(Z.kind!=='town')throw Error('not town');
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const originalNow=Date.now;Date.now=()=>1797000000000+t;
   TIMERS.length=0;PANEL=null;P.x=4.5;P.z=21.5;
   for(let z=5;z<=24;z++)for(let x=3;x<=5;x++)Z.grid[z*Z.W+x]=0;klip125.u=0;klip125.tI=0;
   buildPlayerRig();fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;
   P.face=P.rig.yaw.rotation.y=Math.PI;P.rig.g15=null;
   INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
   const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
   const q=o=>o.quaternion.toArray(),pos=o=>V().setFromMatrixPosition(o.matrixWorld),wq=o=>o.getWorldQuaternion(new THREE.Quaternion()).toArray();
   const rows=[],bones=['pelvis','spine_01','spine_02','spine_03','neck_01','head','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r','clavicle_l','clavicle_r'];
   const d=1/60, step=()=>{
     last=t+=1000*d;T+=d;
     window.frameRand(100+Math.round(T*60));updatePlayer(d);window.frameRand(400+Math.round(T*60));updateTimers(d);window.frameRand(800+Math.round(T*60));updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(r);
     if(KG170.err||r!==P.rig)throw Error('rig failed');
   };
   const restore=()=>{if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);};
   let verified=0;
   if(typeof YAVASLA398!=='undefined'&&(LOW||KOR182.reduce.matches)){
    // Compare in the *same* frame too: the launch-time legacy head track
    // can start at a different phase in a separate cold browser process.
    const native=YAVASLA398.step;
    const snapshot=()=>[...K.s.position.toArray(),...K.bones.flatMap(o=>o.b.quaternion.toArray())];
    YAVASLA398.step=function(){
     const before=snapshot();native.apply(this,arguments);const after=snapshot();
     if(before.some((x,i)=>x!==after[i])||K.yavasla398)throw Error('fallback wrote a pose');
     verified++;
    };
   }
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'KeyW',bubbles:true,cancelable:true}));
   const plate=document.createElement('canvas'),draw=plate.getContext('2d');
   plate.width=1440;plate.height=864;
   const samples=[110,120,130,140,150,160,170,180,190,200,210,220];
   function renderProof(frame){
    const i=samples.indexOf(frame);if(i<0||KOR182.reduce.matches||LOW||!window.proof379)return;
    restore();render();
    const canvas=renderer.domElement,focus=pos(r.root);focus.y+=1.15;focus.project(camera);
    const cx=(focus.x+1)*.5*canvas.width,cy=(1-focus.y)*.5*canvas.height;
    const sz=110*canvas.width/innerWidth,xx=(i%6)*240,yy=Math.floor(i/6)*288;
    draw.fillStyle='#212a35';draw.fillRect(xx,yy,240,288);
    draw.drawImage(canvas,cx-sz/2,cy-sz/2,sz,sz,xx,yy,240,240);
    draw.fillStyle='#d9e2e9';draw.font='15px sans-serif';
    draw.fillText('#'+frame+'   '+(P.moving>3?'koşu':P.moving?'yürüyüş':'bekleme'),xx+18,yy+268);
   }
   const v=V();
   function sole(inv){
    // Actual deformed mesh, including the starter wraps and visible shoes.
    const a=[Infinity,Infinity],foot=[[],[]];
    for(const id of ['kg_shoes','kg_start_boots']){
     const m=K.parts[id];if(!m?.visible||!m.isSkinnedMesh)continue;
     const at=m.geometry.attributes.position;
     for(let i=0;i<at.count;i++){
      v.fromBufferAttribute(at,i);m.boneTransform(i,v);
      v.applyMatrix4(m.matrixWorld).applyMatrix4(inv);
      const k=at.getX(i)>0?0:1;
      if(v.y<a[k]){a[k]=v.y;foot[k]=v.toArray();}
     }
    }return foot;
   }
   let i=0;
   for(;i<450;i++){
    if(i===85)INP.joy={id:386,vx:0,vy:-1};if(i===149)INP.joy={id:398,vx:0,vy:-.43}; if(i===218)INP.joy={id:386,vx:0,vy:1};if(i===282)INP.joy={id:398,vx:0,vy:.43}; if(i===335)INP.joy={id:386,vx:0,vy:-1};if(i===378)INP.joy={id:398,vx:0,vy:-.43};
    if(window.restart398){
     if([153,292,392].includes(i))INP.joy={id:386,vx:0,vy:i===292?1:-1};
     if([171,310,410].includes(i))INP.joy=null;
    }
    step();
    if(r.shield)r.shield.updateWorldMatrix(true,true);
    const inv=r.yaw.matrixWorld.clone().invert();
    const rel=o=>pos(o).applyMatrix4(inv).toArray();
    const screen=o=>{const p=pos(o).project(camera);return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2]};
    const gap=['L','R'].map(s=>{const g=K.grip[s];return pos(g[2]).distanceTo(pos(g[4]).lerp(pos(g[5]),.55).lerp(pos(g[6]),1/7).lerp(pos(g[7]),1/8))});
    const tool=m=>m?.visible?[rel(m),screen(m),m.children.length]:null;
    rows.push({i,hiz:K.yavasla398?.w||0,hizclip:K.yavasla398?.start??-1,swag:K.omuz385?.weight||0,swagPhase:K.omuz385?.phase||0,startStop:K.gecis381?.play||'',phase:K.run379?.phase||0,w:K.run379?.weight||0,walk:FULLWALK377.mix,idle:K.idle375?.weight||0,arm:K.knight369?.stamp===last,
     mechanics:[P.x,P.z,P.face,P.hp,P.mp,P.act,P.actT,P.busy,P.roll,P.moving,r.ph,klip125.u,...r.root.matrixWorld.toArray(),...r.yaw.matrixWorld.toArray(),...r.body.matrixWorld.toArray(),...camera.matrixWorld.toArray()],
     bones:bones.map(n=>rel(B(n))),q:bones.map(n=>q(B(n))),gap,sole:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).applyMatrix4(inv).toArray()),
     worldsole:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).toArray()),worldfloor:sole(new THREE.Matrix4()),screen:bones.map(n=>screen(B(n))),mount:[tool(r.weapon),tool(r.shield)],pin:K.pin,
     bind:r.shield?.visible?[pos(r.shield).distanceTo(pos(r.handL)),pos(r.shield).distanceTo(pos(B('lowerarm_r'))),pos(r.weapon).distanceTo(pos(B('spine_03')))]:null,
     torso:K.mount213?.a.visible,oldGate:KNIGHTTOWN369.gate(r,K,P)});
    renderProof(i);restore();
   }
   Date.now=originalNow;
   return {rows,verified,plate:window.proof379?plate.toDataURL():'',low:LOW,reduce:KOR182.reduce.matches,mesh:Object.keys(K.parts),
    loadout:[P.eq.armor.base,P.eq.armor.rar,P.eq.armor.il,P.eq.weapon.base,P.eq.weapon.rar,P.eq.weapon.il,r.wm10,r.shield?.parent===r.elbowL,r.weapon?.parent===r.chest]};
  })()""")
  assert not errs and out['low']==(profile=='low') and out['reduce']==(profile=='reduce'),(profile,errs)
  if qa:
   name='ab-'+profile+str(int(patched))
   if out['plate'] and profile=='mid':(qa/(name+'.png')).write_bytes(base64.b64decode(out.pop('plate').split(',')[-1]))
   (qa/(name+'.json')).write_text(json.dumps(out))
  print(out['loadout'],out['mesh'],sum(r['swag']>.99 for r in out['rows']),flush=True)
  if not patched:
   control=out['rows']
  else:
   candidate=out['rows']
   for x,y in zip(control,candidate):
    for i,(a,b1) in enumerate(zip(x['mechanics'],y['mechanics'])):
     # Actual game root and camera are exact. Legacy bones7 overshoot
     # smoothing also reads the visual mesh's pose/yaw; bound only that carrier.
     if i<28 or i>=60: assert a==b1,(profile,i,a,b1)
     else: assert abs(a-b1)<.0002,(profile,i,a,b1)
   if profile in ('low','reduce'):
    assert out['verified']==450 and not any(r['hiz'] for r in candidate)
    print(profile,'450 frames with no writes',flush=True)
   elif restart:
    for start,n in [(149,4),(282,10),(378,14)]:
     assert any(r['hiz']>0 for r in candidate[start:start+n])
     for a,b1 in zip(control[start+n+1:start+n+8],candidate[start+n+1:start+n+8]):
      np.testing.assert_allclose(a['worldsole'],b1['worldsole'],rtol=0,atol=.00015)
     print(profile,start,n,'restart, base feet immediately own motion',flush=True)
   else:
    for frame in (149,282,378):
     a=control[frame:frame+30];b2=candidate[frame:frame+30]
     assert sum(x['hiz']>.99 for x in b2)>=10
     def arr(rows,k):return np.array([r[k] for r in rows])
     np.testing.assert_allclose(arr(a,'worldsole'),arr(b2,'worldsole'),atol=.00015,rtol=0)
     delta=np.max(np.linalg.norm(arr(a,'screen')-arr(b2,'screen'),axis=2))
     def peak(v):
      q=arr(v,'q');return np.degrees(2*np.arccos(np.clip(np.abs(np.sum(q[1:]*q[:-1],axis=-1)),0,1))).max()
     assert delta>3 and peak(b2)<=peak(a)+.35,(delta,peak(a),peak(b2))
     print(profile,frame,'unchanged feet, max overlay px',round(delta,2),'peak joint',round(peak(a),2),'->',round(peak(b2),2),flush=True)
  b.close()
