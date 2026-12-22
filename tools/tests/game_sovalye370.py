#!/usr/bin/env python3
"""Offline real town entry: same-frame GLB A/B against the unmodified body layer.
Run tools/build.py --check first. KM_CHROMIUM optionally selects the executable."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import base64,json
import os,sys,threading
import numpy as np
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(root/'tools'))
from mocap_sovalye370 import pose, SPANS
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/370_sovalye_yuruyus.js').read_text().strip()
assert i>=0 and source and page.count(source)==1, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__town370=s=>eval(s);'+page[i:]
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

 # Snapshot immediately either side of this single layer, same clock and real rig.
 html=page.replace("if((out||LOW)&&r&&K?.bones&&p?.cls==='sovalye')WALK370.", "window.before370?.();if((out||LOW)&&r&&K?.bones&&p?.cls==='sovalye')WALK370.").replace('else if(K?.walk370)K.walk370.stamp=-1;', 'else if(K?.walk370)K.walk370.stamp=-1;window.after370?.();')
 assert html.count('window.before370?.();')==html.count('window.after370?.();')==1
 for cls,profile in [(hero,q) for q in os.getenv('KM_PROFILE370','mid,low,reduce').split(',') for hero in ['sovalye']]:
  b=w.chromium.launch(**opts)
  print(cls,profile,flush=True)
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%(profile if profile!="reduce" else "mid"))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=40000)
  if os.environ.get('KM_PROOF370'):p.evaluate('window.__render370=true')
  ev=lambda s:p.evaluate('s=>__town370(s)',s)
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click();p.locator('#cName').fill('Taro')
  card=p.locator('#clsCards [data-cls="%s"]'%cls)
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="%s"]')?.onclick==='function'"""%cls)
  for _ in range(5):
   if ev("SELCLS==='%s'"%cls):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='%s'"%cls)
  p.locator('#cGo').click()
  ready="MODE==='play'&&!SHIP176.active"
  for _ in range(45):
   if ev(ready):break
   actor=p.locator('#shipIntro176 .shipSkip176')
   if actor.is_visible():actor.evaluate('el=>el.click()')
   elif p.locator('#cGo').is_visible():p.locator('#cGo').evaluate('el=>el.click()')
   p.wait_for_timeout(200)
  assert ev(ready),ev("[MODE,SHIP176.active]")
  p.wait_for_function("""()=>__town370("P.cls==='%s'&&!!P.rig.kg170&&MODE==='play'")"""%cls,timeout=40000)
  assert ev("bank173('%s').p.then(d=>!!d)"%cls)
  p.wait_for_function("""()=>__town370("klip125.ok && !!P.rig.kg170")""",timeout=40000)
  metrics=ev("""(()=>{
   if(Z.kind!=='town')throw Error('expected town');
   fixtureRandom();TIMERS.length=0;
   // A straight empty edge lane so wandering NPCs cannot deflect the speed test.
   // Keep the character, movement loop, town flag and all rig systems live.
   P.x=4.5;P.z=14.5;
   for(let z=6;z<=16;z++)for(let x=3;x<=5;x++)Z.grid[z*Z.W+x]=0;
   let clock=2000;Object.defineProperty(performance,'now',{value:()=>clock,configurable:true});
   T=1;last=clock;
   const tick=()=>{
    const dt=1/60;T+=dt;last=clock+=1000*dt;
    window.frameRand(Math.round(T*60));updatePlayer(dt);updateTimers(dt);updatePlayerVisual(dt);
    const r=P.rig;u170(r);if(KG170.err)throw Error('rig failed');
    if(r.kg170.gp0)for(const g of r.kg170.gp0)g[0].position.copy(g[1]);
   };
   for(let i=0;i<20;i++)tick();
   const r=P.rig,K=r.kg170;
   const bone=n=>K.bones.find(b=>b.n===n).b;
   const legs=['pelvis','thigh_l','calf_l','foot_l','thigh_r','calf_r','foot_r'].map(bone);
   const torso=['spine_01','spine_02','spine_03','neck_01','head'].map(bone);
   const arms=['upperarm_l','lowerarm_l','hand_l','upperarm_r','lowerarm_r','hand_r'].map(bone);
   // Horizontal joint frame and actual GLB elbow points, independent of the retarget code.
   const xyz=b=>new THREE.Vector3().setFromMatrixPosition(b.matrixWorld);
   const bend=(a,b,c)=>xyz(b).sub(xyz(a)).angleTo(xyz(c).sub(xyz(b)));
   const path=[];
   function signature(){
    const across=xyz(arms[3]).sub(xyz(arms[0]));across.y=0;across.normalize();
    const forward=across.clone().cross(new THREE.Vector3(0,1,0));
    if(forward.dot(new THREE.Vector3().setFromMatrixColumn(r.yaw.matrixWorld,2))<0)forward.negate();
    const sig=[];
    for(const j of [3,0]){
     const v=xyz(arms[j+1]).sub(xyz(arms[j]));
     sig.push(Math.atan2(-v.dot(forward),-v.y),Math.atan2(v.dot(across)*(j===3?1:-1),-v.y),bend(...arms.slice(j)));
    }
    return [...sig,xyz(legs[5]).sub(xyz(legs[2])).dot(forward)];
   }
   const snapshot=()=>{
    K.s.updateMatrixWorld(true);
    return {sig:signature(),legs:legs.flatMap(b=>b.matrixWorld.toArray()),torso:torso.flatMap(b=>b.matrixWorld.toArray()),
     state:[P.x,P.z,P.hp,P.mp,P.moving,P.face,P.busy,P.roll,P.act,P.actT,r.ph,klip125.u],
     arms:arms.map(b=>b.quaternion.clone()),weapon:[r.weapon?.parent?.uuid,r.weaponL10?.parent?.uuid],shield:r.shield?.visible,bend:[bend(...arms),bend(...arms.slice(3))],
     palms:[xyz(arms[2]),xyz(arms[5])]};
   };
   let old,prev,phase,frame,largestStep=0,oldStep=0,simulation=0,foot=0,chest=0;
   const out={};let shield=0,heldEdge=0;const jpg=[];
   const change=(a,b)=>Math.max(...a.map((x,i)=>Math.abs(x-b[i])));
   const renderer370=typeof window.__render370!=='undefined'&&window.__render370?new THREE.WebGLRenderer({preserveDrawingBuffer:true,antialias:true}):null;
   if(renderer370){renderer370.setSize(851,393);renderer370.toneMapping=renderer.toneMapping;renderer370.outputEncoding=renderer.outputEncoding;renderer370.toneMappingExposure=renderer.toneMappingExposure;}
   window.before370=()=>{old=snapshot()};
   window.after370=()=>{
    const cur=snapshot();
    if(r!==P.rig)throw Error('rig changed');
    foot=Math.max(foot,change(old.legs,cur.legs));chest=Math.max(chest,change(old.torso,cur.torso));
    if(cur.shield)shield=Math.max(shield,...cur.arms.slice(0,3).map((q,i)=>Math.max(...q.toArray().map((x,j)=>Math.abs(x-old.arms[i].toArray()[j])))));
    if(old.weapon.some((x,i)=>x!==cur.weapon[i]))heldEdge++;
    if(old.state.some((x,i)=>!Object.is(x,cur.state[i])))simulation++;
    const delta=Math.max(...cur.arms.map((q,i)=>q.angleTo(old.arms[i])));
    if(prev&&['idle','walk','stop'].includes(phase)){
     oldStep=Math.max(oldStep,...old.arms.map((q,i)=>q.angleTo(prev.old.arms[i])));
     largestStep=Math.max(largestStep,...cur.arms.map((q,i)=>q.angleTo(prev.cur.arms[i])));
    }
    if(['idle','walk','stop'].includes(phase)){
     const u=klip125.u-WALK370.offset,f=klip125.u;
     const capture=Array.from({length:6},(_,i)=>TOWNARMS363.sample(WALK370.data,u,i));
     path.push([phase,frame,u,f,old.sig,cur.sig,capture]);
     if(renderer370&&phase==='walk'&&[55,69,83].includes(frame)){
      updateCamera(.016,true);renderer370.render(scene,camera);
      const after=renderer370.domElement.toDataURL('image/jpeg',.91);
      for(let j=0;j<arms.length;j++)arms[j].quaternion.copy(old.arms[j]);
      K.s.updateMatrixWorld(true);renderer370.render(scene,camera);
      jpg.push([frame,renderer370.domElement.toDataURL('image/jpeg',.91),after]);
      for(let j=0;j<arms.length;j++)arms[j].quaternion.copy(cur.arms[j]);
      K.s.updateMatrixWorld(true);
     }
    }
    prev={old,cur};
    const o=out[phase]||(out[phase]={frames:0,active:0,delta:0,transfer:0,oldBend:[0,0],newBend:[0,0],n:0});
    o.frames++;if(delta>.0001)o.active++;o.delta=Math.max(o.delta,delta);
    o.transfer=Math.max(o.transfer,...cur.palms.map((v,i)=>v.distanceTo(old.palms[i])));
    if(frame>=22){o.n++;for(let j=0;j<2;j++){o.oldBend[j]+=old.bend[j];o.newBend[j]+=cur.bend[j];}}
   };
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'KeyW',bubbles:true,cancelable:true}));
   let start,finish,speed;
   for(const [name,n] of [['idle',32],['walk',110],['stop',52]]){
    phase=name;
    if(phase==='walk'){start=[P.x,P.z];INP.joy={id:370,vx:0,vy:-.43};}
    if(phase==='stop'){finish=[P.x,P.z];speed=P.moving;INP.joy=null;}
    for(frame=0;frame<n;frame++)tick();
   }
   for(const o of Object.values(out)){
    o.oldBend=o.oldBend.map(v=>v/o.n);o.newBend=o.newBend.map(v=>v/o.n);
   }
   for(const kind of ['dungeon','action','hurt','pickup','off','dash','grip']){
    phase=kind;frame=0;
    const oldKind=Z.kind,act=P.act,hurt=P.hurt,pickup=r.kmPickup349,off=SET.nf12,
     dash=P.dashS,parent=r.weapon.parent;
    if(kind==='dungeon')Z.kind='dungeon';
    if(kind==='action')P.act='cast';
    if(kind==='hurt')P.hurt=.2;
    if(kind==='pickup')r.kmPickup349={};
    if(kind==='off')SET.nf12=true;
    if(kind==='dash')P.dashS={t:.25};
    if(kind==='grip')r.handR.add(r.weapon);
    last+=17;u170(r);
    Z.kind=oldKind;P.act=act;P.hurt=hurt;r.kmPickup349=pickup;SET.nf12=off;P.dashS=dash;
    if(kind==='grip')parent.add(r.weapon);
   }
   window.before370=window.after370=null;
   const distance=Math.hypot(finish[0]-start[0],finish[1]-start[1]);
   const {idle,walk,stop,...guard}=out;if(renderer370){renderer370.dispose();renderer370.forceContextLoss();}
   return {path,cls:P.cls,low:LOW,reduce:KOR182.reduce.matches,foot,chest,simulation,largestStep,oldStep,
    speed,distance,stopped:P.moving,legacy:K.moc348?.weight,
    idle,walk,stop,shield,heldEdge,jpg,hasShield:r.shield?.visible,guard:Object.values(guard).reduce((s,o)=>s+o.active,0),gateCount:Object.keys(guard).length};
  })()""")

  m=metrics
  out=Path(os.getenv('KM_EXPORT370','/tmp/km-walk370'));out.mkdir(parents=True,exist_ok=True)
  for frame,old,new in m.pop('jpg'):
   for k,dataurl in enumerate([old,new]):(out/f'{profile}-{frame}-{k}.jpg').write_bytes(base64.b64decode(dataurl.split(',')[1]))
  (out/f'{profile}.json').write_text(json.dumps(m))
  summary={k:v for k,v in m.items() if k!='path'}
  print(summary,errs,flush=True)
  assert not errs and m['foot']==m['chest']==m['simulation']==m['guard']==m['shield']==m['heldEdge']==0,summary
  assert 1.5<m['speed']<2.2 and m['stopped']==0,summary
  assert (m['walk']['active']>70 if profile!='reduce' else m['walk']['active']==0),summary
  if profile=='mid':
   raw,knee=pose()
   samples=[v for v in m['path'] if v[0]=='walk' and v[1]>23]
   phases=np.array([v[2] for v in samples])%1
   def ref(values):return np.mean([np.interp(i+phases*(j-i),np.arange(len(values)),values) for i,j in SPANS],axis=0)
   steps=np.array([v[5][6] for v in samples])
   assert np.corrcoef(steps,ref(knee))[0,1]>.95
   actual,legacy=[np.array([v[k][:3] for v in samples]) for k in (5,4)]
   goal=np.column_stack([ref(raw[:,k]) for k in range(3)])
   error=lambda a:float(np.sqrt(((a-goal)**2).mean()))
   print('Right arm, same-phase RMS',round(error(legacy),4),'→',round(error(actual),4),flush=True)
   assert error(actual)<.07 and error(actual)<.5*error(legacy)
  c.close();b.close()
