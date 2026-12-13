#!/usr/bin/env python3
"""Offline real town entry: same-frame knight GLB A/B against the unmodified body layer.
Run tools/build.py --check first. KM_CHROMIUM optionally selects the executable.
KM_SCREEN369 may point to an existing directory for real town camera evidence."""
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
 baseline,actual=[np.array([v[i][:3] for v in rows]) for i in (4,5)]
 run=phase=='run'
 raw=reference['FR' if run else 'ID'][:,:3]
 u=np.array([v[2 if run else 3] for v in rows])%1
 spans=[(12,26),(26,41),(41,56)] if run else [(0,66)]
 source=np.stack([np.column_stack([np.interp(a+u*(b-a),np.arange(len(x)),x) for x in raw.T]) for a,b in spans])
 old,new=[float(np.sqrt(((x[None]-source)**2).mean())) for x in (baseline,actual)]
 assert new<.95*old,(phase,old,new)
 print('  %s right-arm raw source RMS (rad) %.4f -> %.4f'%(phase,old,new))
 if run:
  averaged=np.array([v[6][:3] for v in rows])
  corr=lambda a:[np.corrcoef(a[:,i],averaged[:,i])[0,1] for i in (0,2)]
  assert min(corr(actual))>.75 and all(x>y+.12 for x,y in zip(corr(actual),corr(baseline))),(corr(baseline),corr(actual))
  print('  right shoulder/elbow phase r:',corr(baseline),'->',corr(actual))

page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/369_sovalye_durus_kosu.js').read_text().strip()
assert i>=0 and source and page.count(source)==1, 'Rebuild first: python3 tools/build.py --check'
i=page.rfind("})();")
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
 html=page.replace('if(active&&r&&K?.bones&&p)TOWNARMS363.', 'window.before363?.();if(active&&r&&K?.bones&&p)TOWNARMS363.').replace('else if(K?.knight369)K.knight369.stamp=-1;', 'else if(K?.knight369)K.knight369.stamp=-1;window.after363?.();')
 assert html.count('window.before363?.();')==html.count('window.after363?.();')==1
 b=w.chromium.launch(**opts)
 for cls,profile in [(hero,q) for q in (sys.argv[1:] or ['mid','low','reduce','auto']) for hero in ['sovalye']]:
  print(cls,profile,flush=True)
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and (os.environ.get('KM_SCREEN369') or '/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%(profile if profile!="reduce" else "mid"))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=120000)
  ev=lambda s:p.evaluate('s=>__town363(s)',s)
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click();p.locator('#cName').fill('Taro')
  card=p.locator('#clsCards [data-cls="%s"]'%cls)
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="%s"]')?.onclick==='function'"""%cls)
  for _ in range(5):
   if ev("SELCLS==='%s'"%cls):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='%s'"%cls)
  p.wait_for_function("()=>typeof document.querySelector('#cGo')?.onclick==='function'")
  for _ in range(5):
   if ev("MODE!=='create'||SHIP176.active"):break
   p.locator('#cGo').evaluate('el=>el.click()')
   p.wait_for_timeout(150)
  if ev("SHIP176.active"):
   p.locator('#shipIntro176 .shipSkip176').click(timeout=12000)
  p.wait_for_function("""()=>__town363("P.cls==='%s'&&!!P.rig.kg170&&MODE==='play'")"""%cls,timeout=120000)
  assert ev("bank173('%s').p.then(d=>!!d)"%cls)
  p.wait_for_function("""()=>__town363("klip125.ok && !!P.rig.kg170")""",timeout=120000)
  if os.environ.get('KM_SCREEN369'):p.evaluate('window.wantScreens369=true')
  metrics=ev("""(()=>{
   if(Z.kind!=='town')throw Error('expected town');
   fixtureRandom();TIMERS.length=0;
   // A straight empty edge lane so wandering NPCs cannot deflect the speed test.
   // Keep the character, movement loop, town flag and all rig systems live.
   P.x=window.wantScreens369?28.5:4.5;P.z=window.wantScreens369?33.5:14.5;
   for(let z=6;z<=16;z++)for(let x=3;x<=5;x++)Z.grid[z*Z.W+x]=0;
   let clock=2000;Object.defineProperty(performance,'now',{value:()=>clock,configurable:true});
   T=1;last=clock;klip125.u=0;klip125.tI=0;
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
     grip:[r.weapon,r.shield,...arms.slice(0,3)].filter(Boolean).flatMap(b=>b.matrixWorld.toArray()),state:[P.x,P.z,P.hp,P.mp,P.moving,P.face,P.busy,P.roll,P.act,P.actT,r.ph,klip125.u],
     arms:arms.map(b=>b.quaternion.clone()),bend:[bend(...arms),bend(...arms.slice(3))],
     palms:[xyz(arms[2]),xyz(arms[5])]};
   };
   let old,prev,phase,frame,largestStep=0,oldStep=0,simulation=0,foot=0,chest=0,grip=0;
   const out={}, screenshots={};
   const capture=(label)=>{
     const gate=KNIGHTTOWN369.gate;
     updateCamera(0,true);
     const shot=()=>{renderer.render(scene,camera);return renderer.domElement.toDataURL('image/png');};
     KNIGHTTOWN369.gate=()=>false;
     screenshots[label+'-old']=shot();
     KNIGHTTOWN369.gate=gate;
     // Rendering the baseline must not consume this frame's visual layer state.
     Object.assign(K.knight369,window.keep369);
     screenshots[label+'-new']=shot();
   };
   const change=(a,b)=>Math.max(...a.map((x,i)=>Math.abs(x-b[i])));
   window.before363=()=>{old=snapshot()};
   window.after363=()=>{
    const cur=snapshot();
    if(r!==P.rig)throw Error('rig changed');
    grip=Math.max(grip,change(old.grip,cur.grip));foot=Math.max(foot,change(old.legs,cur.legs));chest=Math.max(chest,change(old.torso,cur.torso));
    if(old.state.some((x,i)=>!Object.is(x,cur.state[i])))simulation++;
    const delta=Math.max(...cur.arms.map((q,i)=>q.angleTo(old.arms[i])));
    if(prev&&['idle','run','stop'].includes(phase)){
     oldStep=Math.max(oldStep,...old.arms.map((q,i)=>q.angleTo(prev.old.arms[i])));
     largestStep=Math.max(largestStep,...cur.arms.map((q,i)=>q.angleTo(prev.cur.arms[i])));
    }
    if(['idle','run','stop'].includes(phase)){
     const u=klip125.u-.125,f=(last-(K.knight369?.t0||0))/3650.1;
     const capture=Array.from({length:6},(_,i)=>TOWNARMS363.sample(phase==='run'?TOWNARMS363.table.run:TOWNARMS363.table.idle,phase==='run'?u:f,i));
     path.push([phase,frame,u,f,old.sig,cur.sig,capture]);
    }
    prev={old,cur};
    const o=out[phase]||(out[phase]={frames:0,active:0,delta:0,transfer:0,oldBend:[0,0],newBend:[0,0],n:0});
    o.frames++;if(delta>.0001)o.active++;o.delta=Math.max(o.delta,delta);
    o.transfer=Math.max(o.transfer,...cur.palms.map((v,i)=>v.distanceTo(old.palms[i])));
    if(frame>=22){o.n++;for(let j=0;j<2;j++){o.oldBend[j]+=old.bend[j];o.newBend[j]+=cur.bend[j];}}
   };
   const savedHookBefore=window.before363,savedHookAfter=window.after363;
   const throwShots=()=>{window.before363=savedHookBefore;window.after363=savedHookAfter;};
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'KeyW',bubbles:true,cancelable:true}));
   let start,finish,speed;
   for(const [name,n] of [['idle',242],['run',82],['stop',52]]){
    phase=name;
    if(phase==='run'){start=[P.x,P.z];key('keydown');}
    if(phase==='stop'){finish=[P.x,P.z];speed=P.moving;key('keyup');}
    for(frame=0;frame<n;frame++){
      tick();
      if(window.wantScreens369&&((name==='idle'&&frame===60)||(name==='run'&&[28,34].includes(frame)))){
       window.before363=window.after363=null;window.keep369={...K.knight369};capture(name+'-'+frame);
       throwShots();
      }
    }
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
   return {path,screenshots,cls:P.cls,low:LOW,reduce:KOR182.reduce.matches,foot,chest,grip,simulation,largestStep,oldStep,
    speed,distance,stopped:P.moving,legacy:K.moc348?.weight,
    gear:{w:r.weapon?.visible,wp:r.weapon?.parent===r.chest?'chest':r.weapon?.parent===r.handR?'right':r.weapon?.parent===r.handL?'left':'else',shield:!!r.shield?.visible,book:!!r.book2?.visible,tool:!!r.tool,staff:!!r.holdStaff,eq:P.eq.weapon?.n,wm:r.wm10,armor:P.eq.armor?.n},idle,run,stop,guard:Object.values(guard).reduce((s,o)=>s+o.active,0),gateCount:Object.keys(guard).length};
  })()""")
  m=metrics
  screenshots=m.pop('screenshots')

  assert not errs and m['cls']==cls and m['low']==(profile=='low') and m['reduce']==(profile=='reduce'), (cls,profile,errs)
  assert m['foot']==m['chest']==m['grip']==m['simulation']==m['guard']==0 and m['gateCount']==7
  if screenshots:
   # Framing lane includes world props; do not compare its movement distance
   # against the straight regression lane. The captures are an additional test.
   import base64
   for name,data in screenshots.items():
    (Path(os.environ['KM_SCREEN369'])/f'{cls}-{profile}-{name}.png').write_bytes(base64.b64decode(data.split(',')[1]))
   assert len(screenshots)==6 and all(screenshots[f'{t}-old']!=screenshots[f'{t}-new'] for t in ('idle-60','run-28','run-34'))
   print('  six nonidentical matched frames through the real town camera',flush=True)
   c.close()
   continue
  assert m['stopped']==0 and m['speed']>4 and abs(m['distance']-m['speed']*82/60)<.001,(m['stopped'],m['speed'],m['distance'])
  enabled=profile in ('mid','auto')
  assert all(m[p]['active']==(m[p]['frames'] if enabled else 0) for p in ('idle','run','stop'))
  if enabled:
   assert m['gear']['shield'] and m['gear']['wp']=='chest' and m['gear']['wm']=='sword'
   assert m['largestStep']<.145 and m['largestStep']<m['oldStep']
   for phase in ('idle','run','stop'): compare(m,phase)
  else:
   assert abs(m['largestStep']-m['oldStep'])<1e-8
  print('  speed %.3f, peak %.4f -> %.4f, no foot, body, simulation or guard deltas'%
        (m['speed'],m['oldStep'],m['largestStep']),flush=True)
  c.close()
 b.close()
