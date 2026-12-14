#!/usr/bin/env python3
"""Knight shrine + chest + two-way portal channels, real dungeon + avatar, old vs current build.
Run after tools/build.py. KM_CHROMIUM, KM_MOCAP_ASSET_ROOT optional.
KM_GECIT577_PROFILES=mid,low,reduce,fps30,cadi. Optional KM_GECIT577_PROOF
captures untextured inspection-camera renders, not phone screenshots.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading,json
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_MOCAP_ASSET_ROOT',str(root)))
proof=Path(os.environ['KM_GECIT577_PROOF']) if os.getenv('KM_GECIT577_PROOF') else None
if proof:proof.mkdir(parents=True,exist_ok=True)
fixed=(root/'index.html').read_text()
source=(root/'src/js/x/577_sovalye_gecit.js').read_text()
assert fixed.count(source)==1,'run the normal build first'
old=fixed.replace(source,'')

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

 def trace(b,original,profile,cls):
  print('Start',profile,cls,'before' if original is old else 'after',flush=True)
  j=original.rfind('})();')
  html=original[:j]+'window.__trace577=s=>eval(s);'+original[j:]
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith("blob:"+origin) or r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  for hero in ('cadi','sovalye'):
   p.route(origin+'assets/hero/'+hero+'.glb*',lambda r:r.fulfill(path=root/'assets/hero'/r.request.url.split('/')[-1].split('?')[0]))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%(profile if profile in ('high','low') else 'mid'))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=80000)
  ev=lambda s:p.evaluate('s=>__trace577(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='%CLS%'&&!!P.rig?.kg170&&MODE==='play'".replace('%CLS%',cls)
   if ev(flag):return
   try:p.wait_for_function('s=>__trace577(s)',arg=flag,polling=100,timeout=75000)
   except Exception as exc:
    state=ev("[MODE,P?.cls,!!P?.rig?.kg170,Z?.kind,KG170.err,KG170.C?.%CLS%?.st]".replace('%CLS%',cls))
    raise AssertionError((stage,state,errs)) from exc
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click(timeout=15000)
  p.locator('#cName').fill('Taro')
  card=p.locator('#clsCards [data-cls="%CLS%"]'.replace('%CLS%',cls))
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="%CLS%"]')?.onclick==='function'""".replace('%CLS%',cls))
  for _ in range(5):
   if ev("SELCLS==='%CLS%'".replace('%CLS%',cls)):break
   card.evaluate('el=>el.onclick({detail:1})');p.wait_for_timeout(120)
  assert ev("SELCLS==='%CLS%'".replace('%CLS%',cls))
  ev('SET.startLoad473=false;SHIP176.pass=1;render=()=>{};true')
  p.locator('#cGo').evaluate('el=>{window.frameRand(7);el.onclick()}')
  p.wait_for_function("""()=>!!document.querySelector('#shipIntro176 .shipSkip176')||
   __trace577("MODE==='play'&&!SHIP176.active")""",polling=120,timeout=65000)
  if p.locator('#shipIntro176 .shipSkip176').count():
   p.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()')
  ready('town')
  print('town: OK',flush=True)
  assert ev("bank173('%CLS%').p.then(d=>!!d)".replace('%CLS%',cls))
  ev('window.profile577='+json.dumps(profile))

  ev('fixtureRandom();enterFloor(1,55);true');p.wait_for_function('s=>__trace577(s)',arg="Z.kind==='dungeon'",polling=120,timeout=55000)
  ready("live")
  assert ev("P.rig.kg170.s.visible");ev("window.shot577="+json.dumps(bool(proof)))
  print('dungeon: OK',flush=True)
  ev("""(()=>{
   // The initial ship is explicitly skipped above. In this fixture the
   // normal main loop is paused, so the old prologue flags otherwise stay
   // unset and a second, asynchronous ship intro can seize the return yaw.
   if(IN27.on)end27();
   P.prolog10=P.intro27=1;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
   for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;
   Z.wx=WX[0];refreshSkillBtns();calcStats();
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   Date.now=()=>1797000000000+t;
   P.face=.85;P.x=room.cx+.5-Math.sin(P.face)*2.4;P.z=room.cy+.5-Math.cos(P.face)*2.4;
   buildPlayerRig();P.rig.yaw.rotation.y=P.face;fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;
   INP.mv.x=INP.mv.z=0;INP.hold.fill(false);INP.joy=null;INP.lockE=null;INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);updatePlayerVisual(1/60);
   const d=1/(window.profile577==='fps30'?30:60),step=Math.round(60*d);
   const key=(k,down)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code:k,key:k.slice(-1).toLowerCase(),bubbles:true,cancelable:true}));
   const tap=id=>{for(const type of ['pointerdown','pointerup'])document.querySelector(id).dispatchEvent(new PointerEvent(type,{pointerId:55,pointerType:'touch',bubbles:true,cancelable:true}))};
   const bones=['pelvis','spine_01','spine_02','spine_03','neck_01','head','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r','clavicle_l','clavicle_r','hand_l','hand_r'];
   const strip=document.createElement('canvas');strip.width=880;strip.height=268;
   const ctx=strip.getContext('2d');
   function shot(k,r){
    if(!window.shot577)return;
    const studio=new THREE.Scene(),cam=new THREE.PerspectiveCamera(36,220/268,.1,70),yaw=r.yaw.rotation.y+1.0;
    studio.background=new THREE.Color(0x242b31);
    const fill=new THREE.AmbientLight(0xd5ecff,1.2),sun=new THREE.DirectionalLight(0xffefd5,1.85);
    sun.position.set(3,5,4);studio.add(fill,sun);
    const grid=new THREE.GridHelper(9,24,0x8095a2,0x37424a);grid.position.set(P.x,0,P.z);studio.add(grid);
    const old=renderer.getSize(new THREE.Vector2()),ratio=renderer.getPixelRatio();
    renderer.setPixelRatio(1);renderer.setSize(220,268,false);
    studio.children.push(r.root);
    try{
     cam.position.set(P.x+Math.sin(yaw)*5.45,2.03,P.z+Math.cos(yaw)*5.45);cam.lookAt(P.x,1.32,P.z);
     renderer.render(studio,cam);ctx.drawImage(renderer.domElement,k*220,0,220,268);
    }finally{
     studio.children.pop();renderer.setPixelRatio(ratio);renderer.setSize(old.x,old.y,false);
     grid.material.dispose();grid.geometry.dispose();
    }
   }
   const target=(f)=>{
    const x=P.x+Math.sin(P.face)*.86,z=P.z+Math.cos(P.face)*.86;
    f(Z,x,z,false);
    const it=Z.inter.at(-1);if(nearestInter()!==it)throw Error('interaction focus');return it;
   };
   const checked={calls:0,active:0,sole:0,bone:0};
   if(typeof GECIT577!=='undefined'){
    const draw=GECIT577.play;
    GECIT577.play=function(r,K,p){
     const feet=()=>K.sole.map(s=>s.fl.clone().applyMatrix4(s.f.matrixWorld));
     const lower=()=>K.bones.filter(b=>/^(pelvis|thigh_[lr]|calf_[lr]|foot_[lr])$/.test(b.n)).flatMap(b=>b.b.quaternion.toArray());
     const beforeFeet=feet(),beforeJoint=lower(),yaw=r.yaw.rotation.y,game=[p.x,p.z,p.face,p.moving,p.hp,p.mp,p.act,p.roll,p.ifr,p.tpCast,p.tpBack,INP.mv.x,INP.mv.z];
     const active=draw.apply(this,arguments);
     const pose=[p.x,p.z,p.face,p.moving,p.hp,p.mp,p.act,p.roll,p.ifr,p.tpCast,p.tpBack,INP.mv.x,INP.mv.z];
     if(game.some((x,i)=>x!==pose[i])||r.yaw.rotation.y!==yaw||beforeFeet.length!==2||beforeJoint.length!==28)throw Error('577 mutated an owner');
     feet().forEach((v,j)=>checked.sole=Math.max(checked.sole,beforeFeet[j].distanceTo(v)));
     lower().forEach((v,j)=>checked.bone=Math.max(checked.bone,Math.abs(beforeJoint[j]-v)));
     checked.calls++;if(active)checked.active++;
     return active;
    };
   }
   window.run577=stage=>{
    checked.calls=checked.active=checked.sole=checked.bone=0;
    const rows=[],r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
    let box=null,altar=null,exit=-1,debug=[];
    const size=[416,230,286][stage];
    for(let i=0;i<size;i+=step){
     frameRand(775+stage*453+i);
     if(!i)debug.push(['start',P.face,r.yaw.rotation.y,P.x,P.z,T,P.lastHit,MODE,!!PANEL,!!r.ev215?.left,INP.mv.x,INP.mv.z,INP.rDown,INP.mDown,!!IN27.on,!!P.act]);
     if(stage===0){
      if(i===64){box=target(addChest);tap('#ctx');if(!box.used)throw Error('chest ignored');}
      if(i===156){altar=target(addShrine);key('KeyF',true);key('KeyF',false);if(!altar.used)throw Error('shrine ignored');}
      if(i===256)tap('#sT');
     }else if(stage===1){
      if(i===70)tap('#sT');
     }else{
      if(i===80)tap('#sT');
      if(i===120)key('KeyD',true);
      if(i===134)key('KeyD',false);
      if(i===194){box=target(addChest);tap('#ctx');}
      if(i===218)tap('#sR');
     }
     last=t+=1000*d;T+=d;
     updatePlayer(d);frameRand(400+i);updateTimers(d);
     frameRand(800+i);updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);
     updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(r);
     if(KG170.err||r!==P.rig)throw Error('rig failed');
     const pos=o=>V().setFromMatrixPosition(o.matrixWorld),s=K.gecit577;
     const gap=Object.values(K.grip).map(g=>pos(g[2]).distanceTo(pos(g[4]).lerp(pos(g[5]),.55).lerp(pos(g[6]),1/7).lerp(pos(g[7]),1/8)));
     const sc=b=>{const p=pos(b).project(camera);return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]};
     if([64,70,80,156,194,256].includes(i))debug.push([i,K.pin,gate180(P,r),P.lastHit,!!PANEL,!!r.vA,r.g15?.cb,r.g15?.near,FLW.near,P.hot,INP.auto0,P.moving,r.st12?.lsp,P.tpCast,P.tpBack,K.bakin382?.w||0]);
     rows.push({i,limiter:r.bt7||0,game:[P.x,P.z,P.hp,P.mp,P.face,P.act,P.actT,P.busy,P.roll,P.ifr,P.rollCd,P.moving,P.tpCast,P.tpBack,
      P.rdx,P.rdz,JSON.stringify(P.cds),r.root.matrixWorld.toArray(),camera.matrixWorld.toArray(),r.yaw.rotation.y,ST.maxHp,mSpeed(),INP.mv.x,INP.mv.z,INP.hold.slice(),P.lastHit,ST.move,
      !!box?.used,!!altar?.used,box?.g.userData.lid.rotation.x,altar?.sk,altar?.L.i,Z.ground.map(o=>[o.kind,o.x,o.z,o.item?.il,o.item?.rar]),Z.kind],
      q:bones.map(n=>B(n).quaternion.toArray()),feet:K.sole.map(o=>o.fl.clone().applyMatrix4(o.f.matrixWorld).toArray()),gap,
      sc:[sc(B('head')),sc(B('hand_l')),sc(B('hand_r'))],kind:s?.kind||'',w:s?.w||0,idle:K.nobet572?.w||0});
     if(stage===0&&[98,210,316].includes(i))shot([98,210,316].indexOf(i),r);
     if(stage===1&&i===154)shot(3,r);
     // Match render()'s finally in 170. A display-only orientation left
     // on a procedural group can falsely trip the next 77 pose limiter.
     if(K.drawBlade279){K.drawBlade279.quaternion.copy(K.original279);K.drawBlade279=null;}
     if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
     if((!stage&&i>=256&&!(P.tpCast>0))||(stage===1&&i>=70&&!(P.tpBack>0))){exit=i;break;}
    }
    return {rows,exit,debug,checked,low:LOW,reduce:KOR182.reduce.matches};
   };
   window.strip577=()=>strip.toDataURL('image/jpeg',.87);return true;
  })()""")
  a=[None,None,None]
  for i in range(3):
   step=ev('run577('+str(i)+')')
   print('stage',i,'exit',step['exit'],'motion',[(n,len([r for r in step['rows'] if r['kind']==n])) for n in ('chest','shrine','home','back')],flush=True)
   assert not step['debug'][0][-2],'prologue retained the camera'
   print('entry',step['debug'][0],flush=True)
   a[i]=step
   if i<2:
    dest='town' if not i else 'dungeon'
    assert step['exit']>=0
    p.wait_for_function('s=>__trace577(s)',arg=f"Z.kind==='{dest}'&&MODE==='play'&&P.rig.kg170.s.visible",polling=120,timeout=60000)
    # Wait for both renderer warm-up frames queued by switchZone so
    # rAF cannot run halfway between the observation and the next tick.
    p.evaluate('()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true)))))')
    step['arrival']=ev("[MODE,Z.kind,P.x,P.z,P.face,P.hp,P.mp,P.ifr,P.roll,P.tpBack,P.tpCast,ST.move,P.rig.yaw.rotation.y]")
    print('arrival',step['arrival'],flush=True)
  if proof:
   import base64
   label='before' if original is old else 'after'
   (proof/(cls+'-'+profile+'-'+label+'.jpg')).write_bytes(base64.b64decode(ev('strip577()').split(',')[-1]))
  assert not errs,errs
  c.close()
  return a

 def delta(x,y):
  if x==y:return 0.
  return math.degrees(2*math.acos(min(1,abs(sum(a*b for a,b in zip(x,y)))/(math.hypot(*x)*math.hypot(*y)))))
 def run(profile,cls):
  with w.chromium.launch(**opts) as b:
   a=trace(b,old,profile,cls)
   c=trace(b,fixed,profile,cls)
  assert c[0]['low']==(profile=='low') and c[0]['reduce']==(profile=='reduce')
  off=profile in ('low','reduce') or cls!='sovalye'
  count=0
  for step,(before,after) in enumerate(zip(a,c)):
   one={x['i']:x for x in before['rows']};two={x['i']:x for x in after['rows']}
   assert one.keys()==two.keys() and before['exit']==after['exit']
   if step<2:assert before['arrival']==after['arrival'],(before['arrival'],after['arrival'])
   if step<2:assert after['exit'] in ((404,405,406) if not step else (218,219,220)),after['exit']
   if step==2:assert two[120]['game'][12]==0 and two[218]['game'][8]>0
   grip=max(max(y['gap']) for y in two.values())
   obs=after['checked'];print('profile',profile,step,'grip',grip,'immediate checks',obs)
   assert obs['sole']==obs['bone']==0
   if not off:assert obs['active']>0
   assert grip<1e-5
   # 19 is the Three.js visual yaw, NOT P.face. Re-decomposing the
   # same matrix can change its Euler representation in the last bits.
   # Keep gameplay, world root, camera and every input bit exact.
   yaw=max((abs(x['game'][19]-two[i]['game'][19]),i) for i,x in one.items())
   feet=max((math.dist(a,b),i) for i,y in two.items() for a,b in zip(one[i]['feet'],y['feet']))
   legs=max((math.dist(one[i]['q'][j],y['q'][j]),i,j) for i,y in two.items() for j in (0,6,7,8,9,10,11))
   print('visual drift: yaw',yaw,'sole',feet,'lower joint',legs)
   different=[i for i,y in two.items() if y['limiter']!=one[i]['limiter']]
   print('limiter divergence',len(different),different[:6])
   for i,y in two.items():
    x=one[i]
    assert x['game'][:19]+x['game'][20:]==y['game'][:19]+y['game'][20:],(step,profile,cls,i,'game',[(j,a,b) for j,(a,b) in enumerate(zip(x['game'],y['game'])) if a!=b and j!=19][:3])
    assert max(yaw[0],legs[0])<1e-8 and feet[0]<1e-4,(step,i,'leg, yaw or sole changed',x['game'][19],y['game'][19],after['debug'][:2])
    assert not(y['idle'] and y['w'])
    if off or (step==2 and (i==120 or i>=218)):
     assert not y['w'] and max(math.dist(a,b) for a,b in zip(x['q'][:12],y['q'][:12]))<1e-8,(step,i,'leaked motion')
     if off:assert max(math.dist(a,b) for a,b in zip(x['q'],y['q']))<1e-8
   count+=len(two)
   if off:continue
   for n in (('chest','shrine','home'),('back',),('home','chest'))[step]:
    phases=[i for i,y in two.items() if y['kind']==n and y['w']>.90]
    assert len(phases)>4,(step,n,after['debug'])
    px=max(math.dist(a,b) for i in phases for a,b in zip(one[i]['sc'],two[i]['sc']))
    angle=max(delta(one[i]['q'][j],two[i]['q'][j]) for i in phases for j in (1,2,3,4,5))
    collar=max(delta(one[i]['q'][j],two[i]['q'][j]) for i in phases for j in (12,13))
    print(n,'projected delta px',round(px,3),'bone delta deg',round(angle,3),'collar deg',round(collar,3),'fully active',len(phases))
    assert angle>1 and px>.25
  print('PASS chest, shrine, portal to town + back, move cancel and dash:',profile,cls,count,flush=True)
 for mode in os.getenv('KM_GECIT577_PROFILES','mid').split(','):
  run(mode,'cadi' if mode=='cadi' else 'sovalye')
