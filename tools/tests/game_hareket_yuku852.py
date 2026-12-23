#!/usr/bin/env python3
"""852 · Native game locomotion A/A/B, armored rigs and real skill damage.
Build with tools/build.py --check first. KM_CHROMIUM selects Chromium;
KM_852_PROOF optionally retains fixture/output/screenshots. Defaults exercise
both classes and town/dungeon. KM_852_SHOTS=1 captures actual game scene, not a doll.
Software-render browser only; never report physical mobile FPS from this test.
KM_955_COMPARE=1 compares existing 852 against equipment-specific 955 only;
KM_955_GEAR=heavy or light fits deterministic real equipment families in this QA.
KM_852_SKIP_SHADER_WARM=1 skips only startup shader prewarm in test HTML;
actual render and gameplay continue through native entry points.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os, threading, json, base64, math, statistics, tempfile
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
_tmp=tempfile.TemporaryDirectory() if not os.environ.get('KM_852_PROOF') else None
proof=Path(os.environ.get('KM_852_PROOF') or _tmp.name);proof.mkdir(parents=True,exist_ok=True)
html=(root/'index.html').read_text();source=(root/'src/js/x/852_hareket_yuku.js').read_text().strip()
assert html.count(source)==1
# The native movement layer is instrumented only in the test HTML: capture
# the exact late mocap pose before/after its sole execution in a single frame.
needle='const out=original.apply(this,arguments);pose(r,K,p,stamp);return out;'
probe='const out=original.apply(this,arguments);if(window.__motion852Mark)window.__motion852Mark(0,r,K,p);pose(r,K,p,stamp);if(window.__motion852Mark)window.__motion852Mark(1,r,K,p);return out;'
assert source.count(needle)==1
html=html.replace(source,source.replace(needle,probe))
idx=html.rfind('})();'); page=html[:idx]+'window.__motion852=s=>eval(s);'+html[idx:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*args):
  try:super().copyfile(*args)
  except (ConnectionError,BrokenPipeError):pass
opts={'args':['--no-sandbox','--disable-dev-shm-usage','--disable-crash-reporter','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM') or os.getenv('KM_CHROME'):opts['executable_path']=os.getenv('KM_CHROMIUM') or os.getenv('KM_CHROME')
JS=r'''(()=>{
 const f=FIXTURE;for(const k of Array.from({length:localStorage.length},(_,i)=>localStorage.key(i)))localStorage.removeItem(k);for(const [k,v] of Object.entries(f.local))localStorage.setItem(k,v);for(const k of PERSIST)if(!(k in f.persist))delete P[k];Object.assign(P,f.persist);if(P.lf)P.lf.rules??=[];if(!('para269' in f.persist))delete P.para269;
 // Native floor weather is randomized asynchronously during startup; its snow stat is -10% move.
 // Freeze the actual first control's weather only in this replay fixture (not production).
 if(Z.kind==='dungeon'&&f.wx){const wx=WX.find(w=>w.k===f.wx);if(!wx)throw Error('unknown weather fixture');Z.wx=wx;}calcStats();
 const zone=Z.kind, room=Z.rooms?.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
 if(zone==='dungeon'&&!room)throw Error('room missing');
 for(const e of Z.enemies||[]){e.dead=true;e.rig.root.visible=false;}
 if(zone==='dungeon'){P.x=room.cx+.45;P.z=room.cy+.45;}
 else {P.x=24.8;P.z=31.75;}
 PANEL=null;TIMERS.length=0;clearTransient();P.dead=false;P.act=null;P.pend=null;P.roll=P.hurt=P.busy=P.moving=0;P.hp=ST.maxHp;P.es=ST.maxEs;P.mp=ST.rage?0:ST.maxMp;P.stepT=1.5;P.lastHit=0;P.combo=P.comboT=0;
 P.dashS=P.leap=P.whirl=null;INP.mouse=INP.auto0=INP.mDown=INP.rDown=INP.forceAtk=false;INP.hold.fill(false);INP.lockE=null;INP.joy=INP.pad=null;INP.mv.x=INP.mv.z=0;
 const wall=performance.now.bind(performance);let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});Date.now=()=>1797000000000+t;last=t;T=1;
 frameRand(19);const r=P.rig,K=r.kg170;if(!K||!K.s.visible)throw Error('native GLB not visible');delete K.hareket852;
 P.face=r.yaw.rotation.y=Math.PI;klip125.u=klip125.tI=0;r.ph=0;r.st12=null;r.g15=null;
 SET.q='mid';SET.shake=false;SET.nf12=false;SET.bat=false;SET.sound=false;SET.motion180=true;SET.temas852=FEATURE_CONTACT;SET.agirlik852=FEATURE_WEIGHT;SET.yuk955=FEATURE_GEAR;
 FGOV.grace=Infinity;HS=SLOW=0;CAM7.zone=null;CLA.x=CLA.z=0;
 // This fixture starts in a settled room, not during the asynchronous 678
 // zone entrance. Cold browsers can otherwise consume the old .62 camera
 // opening on different ticks while the normal loop is paused for QA.
 // Initialize the real room atmosphere, then explicitly mark the entrance
 // finished in this TEST ONLY before setting the same steady gameplay zoom.
 if(CEHRE678.on()){
  const c=CEHRE678.S;if(c.z!==Z||!c.pr){c.z=Z;CEHRE678.gir(Z);}
  c.scan=0;c.ent=0;
  if(c.z!==Z||!c.pr||c.ent!==0)throw Error('678 entrance fixture not settled');
 }
 cam.zoom=cam.zoomT=1;cam.shake=cam.px=cam.pz=cam.shakePhase=0;cam.x=P.x;cam.z=P.z;try{if(IN27.on)end27()}catch(_){};
 updateCamera(.2,true);camera.updateMatrixWorld(true);updatePlayerVisual(1/60);
 // Cold new-character sessions select randomized reward goals. Use the same
 // unfinished goals in all isolated fixtures, then keep the real reward logic.
 Object.assign(SS25,{g0:P.gold,k0:P.kills||0,l0:P.lvl,i0:P.inv.length,fl:0,rare:0,el:0,sp:0,goals:[{t:'k',n:60,d:'60 düşman öldür',done:false},{t:'f',n:2,d:'2 kat in',done:false},{t:'g',n:3000,d:'3.000 altın kazan',done:false}]});
 const rows=[],shots=[],saved=[];let target=null;const frames=SHOT_FRAMES,q=o=>o.quaternion.toArray(),vec=new THREE.Vector3(),Q=new THREE.Quaternion();
 const keys=(x,z)=>{INP.joy=null;INP.keys.KeyA=x<0;INP.keys.KeyD=x>0;INP.keys.KeyW=z<0;INP.keys.KeyS=z>0;};
 const sole=()=>["foot_l","foot_r"].map(id=>{const o=K.sole.find(x=>x.f.name===id);return vec.copy(o.fl).applyMatrix4(o.f.matrixWorld).toArray()});
 const names=['pelvis','spine_01','spine_02','spine_03','neck_01','head','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r'];
 const B=n=>K.bones.find(o=>o.n===n)?.b;
 const restore=()=>{if(K.drawBlade279){K.drawBlade279.quaternion.copy(K.original279);K.drawBlade279=null;}if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);};
 const readGrip=()=>{const out=[];for(const name in K.grip){const [,el,hd,lb,hb,mb,idx,ring]=K.grip[name];if(!hd||!hb||!lb)continue;const goal=hb.getWorldPosition(new THREE.Vector3());if(mb)goal.lerp(mb.getWorldPosition(new THREE.Vector3()),.55);if(idx&&ring){goal.lerp(idx.getWorldPosition(new THREE.Vector3()),1/7);goal.lerp(ring.getWorldPosition(new THREE.Vector3()),1/8);}out.push(goal.distanceTo(hd.getWorldPosition(new THREE.Vector3())));}return out};
 const footMesh=()=>{const low=[Infinity,Infinity],out=[null,null];for(const id of ['kg_shoes','kg_start_boots']){const m=K.parts[id];if(!m?.visible||!m.isSkinnedMesh)continue;const at=m.geometry.attributes.position;for(let j=0;j<at.count;j++){vec.fromBufferAttribute(at,j);m.boneTransform(j,vec);vec.applyMatrix4(m.matrixWorld);const k=at.getX(j)>0?0:1;if(vec.y<low[k]){low[k]=vec.y;out[k]=vec.toArray();}}}return out;};
 const mesh=()=>Object.entries(K.parts).filter(([n,o])=>o.visible&&o.isSkinnedMesh&&/armor|boot|shoe|body|base|weapon/.test(n)).map(([n,o])=>[n,o.geometry.attributes.position.count]);
 const visibleGear=[P.cls,P.eq.armor?.base,P.eq.weapon?.base,r.wm10,K.bones.length,mesh()];
 let layer=null,frameNo=0;
 const game=()=>[P.x,P.z,P.face,P.hp,P.mp,P.es,P.act,P.actT,P.actDur,P.busy,JSON.stringify(P.cds),...K.s.position.toArray(),...r.root.position.toArray(),...r.yaw.quaternion.toArray(),...camera.position.toArray(),JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]])))];
 const pose=()=>names.map(n=>q(B(n)));
 const mark=(stage,rr,kk,pp)=>{if(rr!==r||kk!==K||pp!==P)return;if(stage===0){layer={feet:sole(),pose:pose(),m:game(),rng:frameCount(),mesh:frameNo%4===0?footMesh():null};layer.at=wall();}
 else {if(!layer)throw Error('852 post without pre');layer.ms=wall()-layer.at;delete layer.at;layer.afterFeet=sole();layer.afterPose=pose();layer.afterM=game();layer.afterRng=frameCount();layer.afterMesh=frameNo%4===0?footMesh():null;}};
 // Repeated native keyboard movement, turn, reverse direction, settle, then native attack.
 for(let i=0;i<180;i++){
  frameNo=i;
  if(i<20)keys(0,0);else if(i<40&&ANALOG){keys(0,0);INP.joy={id:852,vx:0,vy:-.45};}else if(i<64)keys(0,-1);else if(i<84)keys(1,0);else if(i<112)keys(0,1);else if(i<136)keys(-1,0);else keys(0,0);
  if(i===153){if(zone==='dungeon'){frameRand(9876);target=spawnEnemy(Z,'zombie',P.x+Math.sin(P.face)*1.2,P.z+Math.cos(P.face)*1.2,0,{hpMul:1000});if(!target)throw Error('target failed');}P.load[0]=CLASSES[P.cls].load[0];P.cds[P.load[0]]=0;P.busy=0;useSkill(0);}
  const d=1/60;last=t+=1000*d;T+=d;frameRand(100+i);updatePlayer(d);if(CEHRE678.on()&&CEHRE678.S.ent!==0)throw Error('unexpected 678 entrance during locomotion');const rng1=frameCount();
  frameRand(400+i);updateTimers(d);updateProj(d);const rng2=frameCount();frameRand(800+i);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);
  window.__motion852Mark=mark;layer=null;const before=wall();u170(r);const cpu=wall()-before,rng3=frameCount();window.__motion852Mark=null;
  if(KG170.err||r!==P.rig)throw Error('rig changed');
  const state=K.hareket852,weight=state?.feet.map(f=>f.weight)||[0,0],pitch=state?.pitch||0,bank=state?.bank||0;
  rows.push({m:[P.x,P.z,P.face,P.hp,P.mp,P.es,P.moving,P.act,P.actT,P.actDur,P.busy,P.roll,JSON.stringify(P.cds),P.combo, P.comboT,ST.move,r.root.position.x,r.root.position.z,r.yaw.rotation.y,...camera.position.toArray(),...camera.quaternion.toArray(),rng1,rng2,rng3,target?.hp??-1,target?.max??-1,P.gold,P.mz735??null], feet:sole(),pose:names.map(n=>q(B(n))),weight,pitch,bank,mass:state?.mass955||0,armorMass:state?.armor955||0,weaponMass:state?.weapon955||0,side:state?.side??-1,grip:readGrip(),gate:HAREKET852.gate(r,K,P),r:K.s.position.toArray(),cpu,meshFeet:i%4===0?footMesh():null,layer});
  restore();
  if(SHOTS&&frames.includes(i)){
   // Native game scene and camera, no isolated replacement scene, screenshot only.
   render();const cv=renderer.domElement,focus=new THREE.Vector3(P.x,1,P.z).project(camera);shots.push([i,cv.toDataURL('image/png'),[(focus.x+1)*cv.width/2,(1-focus.y)*cv.height/2]]);restore();
  }
 }
 frameRand(852);save();const raw=localStorage.getItem(SAVEK);keys(0,0);
 return {rows,shots,raw,gear:visibleGear,errors:KG170.err||0,zone,quality:[LOW,MID,SET.q],room:room&&[room.cx,room.cy,room.w,room.h]};
})()'''
compare955=os.getenv('KM_955_COMPARE','0')=='1';gear955=os.getenv('KM_955_GEAR','');
clslist=os.getenv('KM_852_CLASSES','sovalye,cadi').split(','); zonelist=os.getenv('KM_852_ZONES','dungeon,town').split(','); labels=os.getenv('KM_852_RUNS','A1,A2,B').split(','); result={}
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=root)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start(); origin=f'http://127.0.0.1:{server.server_port}/'
 for cls in clslist:
  for zone in zonelist:
   for label in labels:
    with w.chromium.launch(**opts) as browser:
     print('start',cls,zone,label,flush=True)
     errors=[]; c=browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block',reduced_motion='no-preference')
     c.route('**/*',lambda route:route.continue_() if route.request.url.startswith(origin) else route.abort());c.route_web_socket('**/*',lambda ws:None)
     p=c.new_page();p.on('pageerror',lambda e:errors.append(str(e)));p.on('console',lambda m:errors.append(m.text) if 'Shader Error' in m.text else None)
     p.route(origin+'?lang=tr',lambda r:r.fulfill(body=page,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
     p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);let seed=7,n=0;Math.random=()=>{n++;return (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296};window.frameRand=v=>{seed=v;n=0};window.frameCount=()=>n;window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))frameRand(7)},true);localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('qa');""")
     p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=80000);ev=lambda s:p.evaluate('s=>__motion852(s)',s)
     ev('renderer.compile=()=>{};SET.k21cin=false;true');
     if os.getenv('KM_852_SKIP_SHADER_WARM','0')=='1':ev('warm17=()=>{lights17()};warmRig17=()=>{};true')
     p.locator('#bNew').click(timeout=30000);p.locator('#cName').fill('Hareket Provası')
     card=p.locator(f'#clsCards [data-cls="{cls}"]');p.wait_for_function("s=>typeof document.querySelector(s)?.onclick==='function'",arg=f'#clsCards [data-cls="{cls}"]')
     for _ in range(5):
      if ev(f"SELCLS==='{cls}'"):break
      card.evaluate('el=>el.click()');p.wait_for_timeout(120)
     assert ev(f"SELCLS==='{cls}'");p.locator('#cGo').click();p.wait_for_function('s=>__motion852(s)',arg="['ship176','play'].includes(MODE)",polling=100,timeout=30000)
     ev('SHIP176.active||MODE==="ship176"?shipFinish176():true')
     try:p.wait_for_function('s=>__motion852(s)',arg=f"P?.cls==='{cls}'&&!!P.rig?.kg170&&MODE==='play'",polling=100,timeout=90000)
     except Exception as e:print('native startup',ev("[MODE,P?.cls,!!P?.rig?.kg170,Z?.kind,KG170.err,KG170.C?.[P?.cls]?.st]"),errors,flush=True);raise
     assert ev(f"bank173('{cls}').p.then(d=>!!d)")
     if zone=='dungeon':
      ev('frameRand(27);enterFloor(1,55);true');p.wait_for_function('s=>__motion852(s)',arg="Z.kind==='dungeon'",polling=100,timeout=55000)
      p.wait_for_function('s=>__motion852(s)',arg="!!P.rig?.kg170?.s?.visible",polling=100,timeout=75000)
     p.wait_for_function('s=>__motion852(s)',arg="klip125.ok&&!!P.rig.kg170",polling=100,timeout=55000)
     fixture=proof/f'{cls}-{zone}-fixture.json'
     if label=='A1' or not fixture.exists():
      if gear955 in ('heavy','light'):
       # Native item objects, native base definitions, native gear renderer.
       # Equip deterministic legal class families in the local QA fixture only.
       ev(r'''(()=>{frameRand(955);P.lvl=29;const heavy=HEAVY955,am=heavy?'arm':'es',wm=P.cls==='sovalye'?(heavy?'great':'blades'):(heavy?'lstaff':'wand');
          for(const slot of ['armor','helm','gloves','boots','weapon']){
           const b=BASES[slot].find(b=>slot==='weapon'?b.cls===P.cls&&b.m===wm:b.d===am);
           if(!b)throw Error('955 real base missing '+slot+' '+wm);
           const it=makeGear(P.lvl,0,slot);delete it.km222;Object.assign(it,{base:b.n,name:b.n,m:b.m,cls:b.cls,bt:b.t||0,unid:false,rar:0,mods:[],imp:{}});
           for(const k in b.imp)it.imp[k]=b.imp[k][0];setDefs(it);P.eq[slot]=it;
          }calcStats();return true})()'''.replace('HEAVY955','true' if gear955=='heavy' else 'false'))
      fixture.write_text(ev("JSON.stringify({wx:Z.wx?.k||null,persist:Object.fromEntries(PERSIST.map(k=>[k,P[k]])),local:Object.fromEntries(Array.from({length:localStorage.length},(_,i)=>localStorage.key(i)).map(k=>[k,localStorage.getItem(k)]))})"))
     gear=fixture.read_text()
     # Equipment can require an asynchronous GLB. Rebuild through the real
     # entry point, then wait until the fitted mesh is genuinely visible.
     ev("(()=>{const f="+gear+";for(const k of PERSIST)if(!(k in f.persist))delete P[k];Object.assign(P,f.persist);calcStats();frameRand(19);buildPlayerRig();return true})()")
     p.wait_for_function('s=>__motion852(s)',arg="!!P.rig?.kg170?.s?.visible&&P.rig.eqSig===eqSig()",polling=100,timeout=90000)
     shot=(os.getenv('KM_852_SHOTS','0')=='1')
     out=ev(JS.replace('FIXTURE',gear).replace('FEATURE_CONTACT','true' if compare955 or label in ('B','C') else 'false').replace('FEATURE_WEIGHT','true' if compare955 or label in ('B','W') else 'false').replace('FEATURE_GEAR','true' if not compare955 or label=='B' else 'false').replace('SHOT_FRAMES',json.dumps([int(x) for x in os.getenv('KM_852_SHOT_FRAMES','40,64,84,101,124,142').split(',')])).replace('SHOTS',str(shot).lower()).replace('ANALOG',str(os.getenv('KM_852_ANALOG','0')=='1').lower()));out['pageerrors']=errors
     shot_points={}
     for n,png,xy in out.pop('shots'):
      (proof/f'{cls}-{zone}-{label}-{n}.png').write_bytes(base64.b64decode(png.split(',',1)[1]));shot_points[n]=xy
     out['shot_points']=shot_points
     (proof/f'{cls}-{zone}-{label}.json').write_text(json.dumps(out));result[f'{cls}-{zone}-{label}']=out
     print('done',cls,zone,label,'gear',out['gear'][:5], 'gate',sum(r['gate'] for r in out['rows']),'peakweights',max(max(r['weight']) for r in out['rows']),'peakpitch',max(abs(r['pitch']) for r in out['rows']),'maxbank',max(abs(r['bank']) for r in out['rows']),'errors',errors[:3],flush=True)
     c.close()

def near(a,b):
 if isinstance(a,(int,float)) and isinstance(b,(int,float)):return abs(a-b)<1e-8
 return a==b

def check(cls,zone):
 paths=[proof/f'{cls}-{zone}-{label}.json' for label in ('A1','A2','B')]
 if not all(f.exists() for f in paths):return
 a,c,b=(json.loads(f.read_text()) for f in paths)
 assert a['gear'][:5]==c['gear'][:5]==b['gear'][:5] and sorted(a['gear'][5])==sorted(c['gear'][5])==sorted(b['gear'][5]) and a['gear'][4]>=50,(cls,zone,'real fitted rig parity')
 assert not any(x['errors'] or x['pageerrors'] for x in (a,c,b)),(cls,zone,'page errors')
 for x in (a,c,b):
  assert len(x['rows'])==180 and all(r['layer'] for r in x['rows'])
  for i,r in enumerate(x['rows']):
   layer=r['layer'];assert layer['m']==layer['afterM'] and layer['rng']==layer['afterRng'],(cls,zone,i,'852 changed native mechanics or RNG')
   if (not compare955 and x is not b) or not r['gate']:assert layer['pose']==layer['afterPose'],(cls,zone,i,'852 wrote disabled pose')
   assert max(r['grip'],default=0)<1e-6,(cls,zone,i,'weapon palm contact')
 # Compare all actual game mechanics and hit results, not just a simulated host rig.
 # Verify stable visual/camera fields too. The earlier updatePlayer and
 # ambient render RNG counts can differ across cold processes even with equal
 # gameplay; report them separately. The same-frame layer must never add a draw.
 for label,x in [('A/A',c),('A/B',b)]:
  for i,(old,new) in enumerate(zip(a['rows'],x['rows'])):
   for k in list(range(18))+[29,30,31,32]:
    assert near(old['m'][k],new['m'][k]),(cls,zone,label,i,k,old['m'][k],new['m'][k])
  assert a['raw']==x['raw'],(cls,zone,label,'raw save mismatch')
 for k in range(18,26):
  if all(near(old['m'][k],ctrl['m'][k]) for old,ctrl in zip(a['rows'],c['rows'])):
   assert all(near(old['m'][k],new['m'][k]) for old,new in zip(a['rows'],b['rows'])),(cls,zone,'stable visual field changed',k)
 damage=a['rows'][-1]['m'][30]-a['rows'][-1]['m'][29]
 if zone=='dungeon':assert damage>0,(cls,zone,'real hit was not registered')
 # Only sustained, low support samples; never count swing changes or the
 # stronger profile's artificial stance selection as stride-distance progress.
 raw=after=0.;pairs=0
 for i in range(21,136):
  r,q=b['rows'][i],b['rows'][i-1];k=max(range(2),key=lambda j:r['weight'][j]);f=r['layer'];p=q['layer']
  if min(r['weight'][k],q['weight'][k])<=.35 or max(f['feet'][k][1],p['feet'][k][1])>=.14:continue
  raw+=math.hypot(f['feet'][k][0]-p['feet'][k][0],f['feet'][k][2]-p['feet'][k][2]);after+=math.hypot(f['afterFeet'][k][0]-p['afterFeet'][k][0],f['afterFeet'][k][2]-p['afterFeet'][k][2]);pairs+=1
 assert pairs>=8 and after<raw*.95,(cls,zone,'contact support',pairs,raw,after)
 mesh=[r['layer'] for i,r in enumerate(b['rows']) if 20<=i<136 and r['layer'].get('mesh')]
 oldFloor=sum(max(0,-v[1]) for l in mesh for v in l['mesh'] if v)
 newFloor=sum(max(0,-v[1]) for l in mesh for v in l['afterMesh'] if v)
 if oldFloor>.025:assert newFloor<=oldFloor*1.02,(cls,zone,'actual sole penetration',oldFloor,newFloor)
 pitch=max(abs(r['pitch']) for r in b['rows']);bank=max(abs(r['bank']) for r in b['rows'])
 if cls=='sovalye' and zone=='town':
  assert pitch==bank==0 and all(r['layer']['pose'][1:6]==r['layer']['afterPose'][1:6] for r in b['rows']),(cls,zone,'authored town torso changed')
 else:assert pitch>.035 and bank>.035,(cls,zone,'measured inertia cannot be seen',pitch,bank)
 if compare955:
  mass=max(b['rows'],key=lambda r:abs(r['mass']))['mass']
  assert all(r['mass']==0 for r in a['rows']+c['rows'])
  assert abs(mass)>.2,(cls,zone,'real fitted mass',mass)
  ap=max(abs(r['pitch']) for r in a['rows']);ab=max(abs(r['bank']) for r in a['rows'])
  if zone=='dungeon':
   assert abs(pitch-ap)+abs(bank-ab)>.005,(cls,zone,'955 difference not measurable',pitch,ap,bank,ab)
   if gear955=='heavy':
    assert mass>.30 and statistics.median(r['pitch'] for r in b['rows'][143:151])>statistics.median(r['pitch'] for r in a['rows'][143:151])+.004
   elif gear955=='light':assert mass<-.25
  print('955 REAL',cls,zone,'gear',b['gear'][:4],'mass',round(mass,4),'pitch',round(ap,4),'→',round(pitch,4),'bank',round(ab,4),'→',round(bank,4),flush=True)
 costs=sorted(r['layer']['ms'] for r in b['rows'][20:]);p95=costs[int(.95*(len(costs)-1))]
 assert p95<1.,(cls,zone,'new visual layer p95 CPU',p95)
 rng_diffs=[sum(old['m'][k]!=new['m'][k] for old,new in zip(a['rows'],x['rows']) for k in (26,27,28)) for x in (c,b)]
 print(cls,zone,'PASS · contact',pairs,round(raw,4),'→',round(after,4),'real sole',round(oldFloor,4),'→',round(newFloor,4),'pitch/bank',round(pitch,4),round(bank,4),'real damage',damage,'layer p95 ms',round(p95,3),'cold-run ambient RNG diff A/A, A/B',rng_diffs,flush=True)
for cls in clslist:
 for zone in zonelist:check(cls,zone)
