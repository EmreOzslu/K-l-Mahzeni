#!/usr/bin/env python3
"""Knight GLB regression: grounded knees, boot travel and exact gameplay.
Build first. KM_CHROMIUM selects a local Chromium. Optional KM_MOCAP_BASE is
the previous index.html for deterministic A/B with identical assets.
KM_534_PROFILES=mid,low,reduce,roll,miss is the expanded profile suite.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading,json
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_MOCAP_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
old=Path(os.environ['KM_MOCAP_BASE']).read_text() if os.getenv('KM_MOCAP_BASE') else None

class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{server.server_port}/'
 args=['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 opts={'args':args}
 if os.environ.get('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']

 def trace(b,original,profile):
  j=original.rfind('})();')
  html=original[:j]+'window.__trace534=s=>eval(s);'+original[j:]
  html=html.replace(' function samplingBox(w,type){',' window.rail534=samplingBox; function samplingBox(w,type){',1)
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith("blob:"+origin) or r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%(profile if profile in ('high','low') else 'mid'))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=80000)
  ev=lambda s:p.evaluate('s=>__trace534(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace534(s)',arg=flag,polling=100,timeout=75000)
   except Exception as exc:
    state=ev("[MODE,P?.cls,!!P?.rig?.kg170,Z?.kind,KG170.err,KG170.C?.sovalye?.st]")
    raise AssertionError((stage,state,errs)) from exc
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click(timeout=15000)
  p.locator('#cName').fill('Taro')
  card=p.locator('#clsCards [data-cls="sovalye"]')
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="sovalye"]')?.onclick==='function'""")
  for _ in range(5):
   if ev("SELCLS==='sovalye'"):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='sovalye'")
  ev('SET.startLoad473=false;SHIP176.pass=1;render=()=>{};true')
  p.locator('#cGo').evaluate('el=>el.click()')
  p.wait_for_function("""()=>!!document.querySelector('#shipIntro176 .shipSkip176')||
   __trace534("MODE==='play'&&!SHIP176.active")""",polling=120,timeout=65000)
  if p.locator('#shipIntro176 .shipSkip176').count():
   p.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()')
  ready('town')
  assert ev("bank173('sovalye').p.then(d=>!!d)")
  ev('window.profile534='+json.dumps(profile))

  ev('fixtureRandom();enterFloor(1,55);true');p.wait_for_function('s=>__trace534(s)',arg="Z.kind==='dungeon'",polling=120,timeout=55000)
  setup=ev("""(()=>{
   for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;Z.brk.length=0;
   refreshSkillBtns();calcStats();
   return [Z.kind,P.load.slice(),P.eq.weapon.base,P.rig.wm10];
  })()""")
  assert setup[0]=='dungeon' and setup[1][0]=='s_yarma' and setup[3]=='sword'
  ready('dungeon')

  ev("window.yaw534="+str(float(os.getenv('KM_534_YAW','.85'))))
  out=ev("""(()=>{
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const originalNow=Date.now;Date.now=()=>1797000000000+t;
   // Three allocates material UUIDs from the same generator as native damage.
   // Replay the same random sequence per hit irrespective of asset arrival;
   // do not replace damage, crit, collision or contact timing.
   const nativeHit=dealHit;let hit=0;
   dealHit=function(){window.frameRand(309+hit++);return nativeHit.apply(this,arguments)};
   const all={},assets=JSON.stringify(P.eq);
   for(const id of ['s_yarma','s_ezici','s_deprem','s_hamle','s_kalkan']){
   hit=0;P.eq=JSON.parse(assets);calcStats();Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;clearTransient();
   fixtureRandom();INP.mv.x=INP.mv.z=0;INP.hold.fill(false);INP.joy=null;P.cds[id]=0;P.comboT=0;P.combo=0;
   Object.assign(CH17,{i:0,t:0,fx:0,cast:null,stamp:-1,contact:0,hit:false});HS=SLOW=0;
   P.load[id==='s_yarma'?0:1]=id;
   buildPlayerRig();fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;P.busy=P.roll=P.rollCd=P.hurt=P.moving=0;P.whirl=P.dashS=P.leap=P.act=P.pend=null;
   P.face=P.rig.yaw.rotation.y=window.yaw534;P.rig.g15=null;P.mp=ST.maxMp;P.hp=80;P.lastHit=0;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
   P.x=room.cx+.5-Math.sin(window.yaw534)*1.3;P.z=room.cy+.5-Math.cos(window.yaw534)*1.3;
   if(blocked(P.x,P.z,.3)||blocked(P.x+Math.sin(window.yaw534)*2.2,P.z+Math.cos(window.yaw534)*2.2,.3))throw Error('blocked lane');
   const enemy=spawnEnemy(Z,'zombie',P.x+Math.sin(window.yaw534)*2.2,P.z+Math.cos(window.yaw534)*2.2,0,{hpMul:1000});
   if(window.profile534==='miss'){enemy.rig.root.visible=false;Z.enemies.length=0;}
   INP.lockE=null;INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
   const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'Space',bubbles:true,cancelable:true}));
   const rows=[],bones=['pelvis','spine_01','spine_02','spine_03','neck_01','head','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r'];
   const q=o=>o.quaternion.toArray(),pos=o=>V().setFromMatrixPosition(o.matrixWorld);
   const d=1/(window.profile534==='fps30'?30:window.profile534==='fps120'?120:60);
   const v=V();
   // Match the renderer: refresh bindMatrixInverse before querying skinned
   // vertex positions; updateWorldMatrix alone does not do that in Three r128.
   function boot(){
    const min=[Infinity,Infinity];
    for(const id of ['kg_shoes','kg_start_boots']){
     const m=K.parts[id];if(!m?.visible||!m.isSkinnedMesh)continue;
     m.updateMatrixWorld(true);
     const at=m.geometry.attributes.position;
     for(let i=0;i<at.count;i++){
      v.fromBufferAttribute(at,i);m.boneTransform(i,v);v.applyMatrix4(m.matrixWorld);
      const k=at.getX(i)>0?0:1;
      min[k]=Math.min(min[k],v.y);
     }
    }
    return min;
   }
   let third=-1;
   for(let i=-34;i<360;i++){
    if(window.profile534==='roll'&&third>=0&&i===third+28)doRoll();
    if(window.profile534==='late'&&third>=0&&i===third+38)doRoll();
    if(window.profile534==='move'&&third>=0&&i===third+47)INP.joy={id:534,vx:-.65,vy:-.65};
    if(i===0){if(id==='s_yarma') key('keydown');else if(!useSkill(1))throw Error('no cast '+id)};if(third>=0&&i===third+1)key('keyup');last=t+=1000*d;T+=d;
    window.frameRand(100+Math.round(T*60));updatePlayer(d);window.frameRand(400+Math.round(T*60));updateTimers(d);window.frameRand(800+Math.round(T*60));updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(r);TRACE271.frame(r,last);
    if(KG170.err||r!==P.rig)throw Error('rig failed');
    if(third<0&&(P.act||P.dashS)&&(P.combo===2||id!=='s_yarma'))third=i;
    if(i>=-2){
     const W=r.weapon,inv=r.yaw.matrixWorld.clone().invert(),rel=o=>pos(o).applyMatrix4(inv).toArray();
     const tip=window.rail534(W,0).tip.clone().applyMatrix4(W.matrixWorld);
     const trail=scene.getObjectByName('weaponSweep271:0'),idx=trail?.geometry?.drawRange?.count||0;
     const err=trail?.visible&&idx>=6?V().fromBufferAttribute(trail.geometry.attributes.position,idx-2).distanceTo(tip):null;
     const soles=['l','r'].map(t=>{const f=K.sole.find(v=>v.f===B('foot_'+t));return f.fl.clone().applyMatrix4(f.f.matrixWorld)});
     const upper=bones.slice(0,6).concat(bones.slice(12)).map(n=>B(n).matrixWorld.toArray());
     rows.push({i,act:P.act,phase:P.act?P.actT/P.actDur:0,roll:P.roll>0,dash:!!P.dashS,leap:!!P.leap,stamp:P.actStamp,stage:P.combo,
      gameplay:[P.x,P.z,P.hp,P.mp,P.face,P.act,P.actT,P.actDur,P.actContact07,P.busy,P.combo,P.comboT,P.roll,P.ifr,P.actStamp,P.cds[id],
       P.pend?.t,enemy.hp,enemy.x,enemy.z,enemy.dead,INP.lockE===enemy,r.root.matrixWorld.toArray(),camera.matrixWorld.toArray(),
       r.yaw.rotation.y,upper,W.matrixWorld.toArray(),r.shield?.visible,tip.toArray(),!!trail?.visible,idx,err,!!currentCast271?.confirmed,hit],
      joints:bones.slice(6,12).map(n=>rel(B(n))),toes:['l','r'].map(t=>rel(B('ball_'+t))),
      feet:soles.map(o=>o.toArray()),width:soles[0].applyMatrix4(inv).x-soles[1].applyMatrix4(inv).x,
      boots:boot(),q:bones.slice(6,12).map(n=>q(B(n)))});
    }
    if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
    if(third>=0&&i>third+78&&!P.act)break;
   }
   all[id]={rows,third,low:LOW,reduce:KOR182.reduce.matches};} dealHit=nativeHit;Date.now=originalNow;return all
  })()""")

  assert not errs,errs
  c.close()
  return out

 def leg(row,k):
  h,j,f=row['joints'][k::2]
  u=math.dist(h,j);v=math.dist(j,f);d=math.dist(h,f)
  assert .1<u<.85 and .1<v<.85 and .1<d
  axis=[(a-b)/d for a,b in zip(f,h)]
  along=sum((a-b)*c for a,b,c in zip(j,h,axis))
  pole=[a-b-c*along for a,b,c in zip(j,h,axis)]
  return pole[2],pole[0]*(1 if k==0 else -1),d/(u+v),row['toes'][k][2]-f[2],u,v

 def stats(rows):
  live=[r for r in rows if r['act'] and not r['roll'] and not r['leap'] and not r['dash']]
  frozen=[r for r in live if .15<=r['phase']<=.75]
  assert frozen
  joints=[leg(r,k) for r in live for k in (0,1)]
  braces=[leg(r,k) for r in frozen for k in (0,1)]
  steps=[min(math.hypot(a[0]-b[0],a[2]-b[2]) for a,b in zip(x['feet'],y['feet'])) for x,y in zip(rows,rows[1:]) if y['act'] and not y['roll']]
  return dict(back=sum(x[0]<-.001 for x in joints),inside=sum(x[1]<-.025 for x in joints),
   cross=sum(r['width']<0 for r in live),toe=sum(x[3]<0 for x in joints),
   support=sum(steps),width=min(r['width'] for r in frozen),wide=max(r['width'] for r in frozen),
   reach=max(x[2] for x in braces),boot=min(min(r['boots']) for r in frozen),
   badPole=max(sum(leg(r,k)[0]<.005 or leg(r,k)[1]<0 for r in frozen) for k in (0,1)))

 for profile in os.getenv('KM_534_PROFILES','mid').split(','):
  print('profile',profile,flush=True)
  with w.chromium.launch(**opts) as b:
   prev=trace(b,old,profile) if old else None
   cases=trace(b,fixed,profile)
  fallback=profile in ('low','reduce')
  for id,case in cases.items():
   rows=case['rows']
   assert case['third']>=0,(id,profile,case['third'])
   assert bool(case['low'])==(profile=='low') and case['reduce']==(profile=='reduce'),(profile,id,case['low'],case['reduce'])
   if id=='s_yarma':assert {0,1,2}<=set(r['stage'] for r in rows if r['act'])
   if id=='s_hamle':assert any(r['leap'] for r in rows)
   if id=='s_kalkan':assert any(r['dash'] for r in rows)
   negative=fallback or id in ('s_hamle','s_kalkan')
   if prev:
    before=prev[id]['rows']
    assert len(before)==len(rows)
    for x,y in zip(before,rows):
     assert x['gameplay']==y['gameplay'],(profile,id,x['i'],'gameplay or upper pose changed',[i for i,(a,b) in enumerate(zip(x['gameplay'],y['gameplay'])) if a!=b])
     if negative or y['roll']:
      assert x['q']==y['q'] and x['feet']==y['feet'],(profile,id,x['i'],'leaked outside scope')
     for k in (0,1):
      assert math.dist(leg(x,k)[4:],leg(y,k)[4:])<1e-5
   if negative:
    print(id,len(rows),'fallback/control',flush=True);continue
   m=stats(rows)
   show=lambda m:{k:round(v,5) for k,v in m.items()}
   print(id,len(rows),show(stats(before)) if prev else '',show(m),flush=True)
   if profile in ('mid','high','miss'):
    assert m['cross']==m['back']==m['toe']==m['badPole']==0,(id,m)
    assert .35<m['width']<=m['wide']<.65 and m['reach']<.995 and 0<=m['boot']<.055
    if prev:
     oldm=stats(before)
     # Base with no brace: require a clear improvement. A later patch may
     # leave an already grounded action unchanged. Only miss recovery moves.
     limit=.95 if profile=='miss' else .85
     if oldm['cross']:assert m['support']<oldm['support']*limit
     else:assert m['support']<=oldm['support']+.002
    if id=='s_yarma' and profile=='miss':
     # End of the missed second and third phases, not a guessed frame index.
     for stage in (1,2):
      i=max(j for j,r in enumerate(rows) if r['act'] and r['stage']==stage)
      assert i+1<len(rows) and rows[i+1]['act'] is None
      jump=max(math.dist(x,y) for x,y in zip(rows[i]['feet'],rows[i+1]['feet']))
      assert jump<.14,(stage,jump)
  if profile in ('roll','late'):assert any(r['roll'] for r in cases['s_yarma']['rows'])
