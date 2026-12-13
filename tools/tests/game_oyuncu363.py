#!/usr/bin/env python3
"""Offline real town entry: same-frame GLB A/B against the unmodified body layer.
Run tools/build.py --check first. KM_CHROMIUM optionally selects the executable."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,sys,threading
import numpy as np
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(root/'tools'))
from mocap_oyuncu363 import angles, points
# Compare to unaveraged FK positions, not just the game's generated table.
reference={k:angles(points(k,None))[0][:,:6] for k in ('FR','ID')}

def compare(m, phase):
 rows=[v for v in m['path'] if v[0]==phase and v[1]>=22]
 baseline,actual,curve=[np.array([v[i][:6] for v in rows]) for i in (4,5,6)]
 run=phase=='run'
 raw=reference['FR' if run else 'ID']
 u=np.array([v[2 if run else 3] for v in rows])%1
 def segment(a,b):
  return np.column_stack([np.interp(a+u*(b-a),np.arange(len(x)),x) for x in raw.T])
 spans=[(12,26),(26,41),(41,56)] if run else [(0,66)]
 source=np.stack([segment(a,b) for a,b in spans])
 old,new=[float(np.sqrt(((x[None]-source)**2).mean())) for x in (baseline,actual)]
 assert new<.10 and new<.45*old,(phase,old,new)
 print('  %s source RMS (rad) %.4f -> %.4f'%(phase,old,new))
 if run:
  corr=np.diag(np.corrcoef(np.hstack((actual,curve)).T)[:6,6:])
  knee=np.corrcoef([v[5][6] for v in rows],np.cos(u*2*np.pi))[0,1]
  raw_pitch=[np.corrcoef(actual[:,i],v[:,i])[0,1] for v in source for i in (0,3)]
  assert min(corr[[0,2,3,5]])>.96 and knee>.95 and min(raw_pitch)>.80,(corr,knee,raw_pitch)
  print('  same-phase shoulder + elbow r:',corr[[0,2,3,5]].round(3),
        'knee:',round(knee,3),'individual stride pitch min:',round(min(raw_pitch),3))

page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/363_oyuncu_ritmi.js').read_text().strip()
assert i>=0 and source and page.count(source)==1, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__town363=s=>eval(s);'+page[i:]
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
 html=page.replace('if(active&&r&&K?.bones&&p)TOWNARMS363.', 'window.before363?.();if(active&&r&&K?.bones&&p)TOWNARMS363.').replace('else if(K?.arms363)K.arms363.stamp=-1;', 'else if(K?.arms363)K.arms363.stamp=-1;window.after363?.();')
 assert html.count('window.before363?.();')==html.count('window.after363?.();')==1
 b=w.chromium.launch(**opts)
 for cls,profile in [(hero,q) for q in ['mid','low','reduce'] for hero in ['dansci','avci','arbalet']]:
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
  ev=lambda s:p.evaluate('s=>__town363(s)',s)
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click();p.locator('#cName').fill('Taro')
  card=p.locator('#clsCards [data-cls="%s"]'%cls)
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="%s"]')?.onclick==='function'"""%cls)
  for _ in range(5):
   if ev("SELCLS==='%s'"%cls):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='%s'"%cls)
  p.locator('#cGo').click()
  try:p.locator('#shipIntro176 .shipSkip176').click(timeout=4000)
  except Exception:assert ev("MODE==='play'&&!SHIP176.active")
  p.wait_for_function("""()=>__town363("P.cls==='%s'&&!!P.rig.kg170&&MODE==='play'")"""%cls,timeout=40000)
  assert ev("bank173('%s').p.then(d=>!!d)"%cls)
  p.wait_for_function("""()=>__town363("klip125.ok && !!P.rig.kg170")""",timeout=40000)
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
     arms:arms.map(b=>b.quaternion.clone()),bend:[bend(...arms),bend(...arms.slice(3))],
     palms:[xyz(arms[2]),xyz(arms[5])]};
   };
   let old,prev,phase,frame,largestStep=0,oldStep=0,simulation=0,foot=0,chest=0;
   const out={};
   const change=(a,b)=>Math.max(...a.map((x,i)=>Math.abs(x-b[i])));
   window.before363=()=>{old=snapshot()};
   window.after363=()=>{
    const cur=snapshot();
    if(r!==P.rig)throw Error('rig changed');
    foot=Math.max(foot,change(old.legs,cur.legs));chest=Math.max(chest,change(old.torso,cur.torso));
    if(old.state.some((x,i)=>!Object.is(x,cur.state[i])))simulation++;
    const delta=Math.max(...cur.arms.map((q,i)=>q.angleTo(old.arms[i])));
    if(prev&&['idle','run','stop'].includes(phase)){
     oldStep=Math.max(oldStep,...old.arms.map((q,i)=>q.angleTo(prev.old.arms[i])));
     largestStep=Math.max(largestStep,...cur.arms.map((q,i)=>q.angleTo(prev.cur.arms[i])));
    }
    if(['idle','run','stop'].includes(phase)){
     const u=klip125.u-.125,f=(last-(K.arms363?.t0||0))/3650.1;
     const capture=Array.from({length:6},(_,i)=>TOWNARMS363.sample(phase==='run'?TOWNARMS363.table.run:TOWNARMS363.table.idle,phase==='run'?u:f,i));
     path.push([phase,frame,u,f,old.sig,cur.sig,capture]);
    }
    prev={old,cur};
    const o=out[phase]||(out[phase]={frames:0,active:0,delta:0,transfer:0,oldBend:[0,0],newBend:[0,0],n:0});
    o.frames++;if(delta>.0001)o.active++;o.delta=Math.max(o.delta,delta);
    o.transfer=Math.max(o.transfer,...cur.palms.map((v,i)=>v.distanceTo(old.palms[i])));
    if(frame>=22){o.n++;for(let j=0;j<2;j++){o.oldBend[j]+=old.bend[j];o.newBend[j]+=cur.bend[j];}}
   };
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'KeyW',bubbles:true,cancelable:true}));
   let start,finish,speed;
   for(const [name,n] of [['idle',242],['run',82],['stop',52]]){
    phase=name;
    if(phase==='run'){start=[P.x,P.z];key('keydown');}
    if(phase==='stop'){finish=[P.x,P.z];speed=P.moving;key('keyup');}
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
   window.before363=window.after363=null;
   const distance=Math.hypot(finish[0]-start[0],finish[1]-start[1]);
   const {idle,run,stop,...guard}=out;
   return {path,cls:P.cls,low:LOW,reduce:KOR182.reduce.matches,foot,chest,simulation,largestStep,oldStep,
    speed,distance,stopped:P.moving,legacy:K.moc348?.weight,
    idle,run,stop,guard:Object.values(guard).reduce((s,o)=>s+o.active,0),gateCount:Object.keys(guard).length};
  })()""")
  m=metrics
  assert not errs and m['cls']==cls and m['low']==(profile=='low') and m['reduce']==(profile=='reduce'), (cls,profile,errs)
  assert m['foot']==m['chest']==m['simulation']==m['guard']==0 and m['gateCount']==7
  assert m['stopped']==0 and m['speed']>4 and abs(m['distance']-m['speed']*82/60)<.001,(m['stopped'],m['speed'],m['distance'])
  assert all(m[p]['active']==(m[p]['frames'] if profile=='mid' else 0) for p in ['idle','run','stop'])
  if profile=='mid':
   assert m['largestStep']<.14 and m['largestStep']<m['oldStep'],(m['oldStep'],m['largestStep'])
   for phase in ('idle','run','stop'): compare(m,phase)
  else:
   assert abs(m['largestStep']-m['oldStep'])<1e-8
  print('  speed %.3f, peak %.4f -> %.4f, no foot, body, simulation or guard deltas'%
        (m['speed'],m['oldStep'],m['largestStep']),flush=True)
  c.close()
 b.close()
