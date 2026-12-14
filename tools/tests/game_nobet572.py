#!/usr/bin/env python3
"""Knight exploration idles, real dungeon + avatar, old vs current build.
Run after tools/build.py. KM_CHROMIUM, KM_MOCAP_ASSET_ROOT optional.
KM_NOBET572_PROFILES=mid,low,reduce,fps30,cadi. Optional KM_NOBET572_PROOF
captures untextured inspection-camera renders, not phone screenshots.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading,json
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_MOCAP_ASSET_ROOT',str(root)))
proof=Path(os.environ['KM_NOBET572_PROOF']) if os.getenv('KM_NOBET572_PROOF') else None
if proof:proof.mkdir(parents=True,exist_ok=True)
fixed=(root/'index.html').read_text()
source=(root/'src/js/x/572_sovalye_nobet.js').read_text()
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
  html=original[:j]+'window.__trace572=s=>eval(s);'+original[j:]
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
  ev=lambda s:p.evaluate('s=>__trace572(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='%CLS%'&&!!P.rig?.kg170&&MODE==='play'".replace('%CLS%',cls)
   if ev(flag):return
   try:p.wait_for_function('s=>__trace572(s)',arg=flag,polling=100,timeout=75000)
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
   __trace572("MODE==='play'&&!SHIP176.active")""",polling=120,timeout=65000)
  if p.locator('#shipIntro176 .shipSkip176').count():
   p.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()')
  ready('town')
  print('town: OK',flush=True)
  assert ev("bank173('%CLS%').p.then(d=>!!d)".replace('%CLS%',cls))
  ev('window.profile572='+json.dumps(profile))

  ev('fixtureRandom();enterFloor(1,55);true');p.wait_for_function('s=>__trace572(s)',arg="Z.kind==='dungeon'",polling=120,timeout=55000)
  ready("live")
  assert ev("P.rig.kg170.s.visible");ev("window.shot572="+json.dumps(bool(proof)))
  print('dungeon: OK',flush=True)
  out=ev("""(()=>{
   const enemy=Z.enemies.find(e=>!e.dead);
   if(!enemy)throw Error('real level 1 actor not loaded');
   for(const e of Z.enemies||[])e.rig.root.visible=false;
   if(Z.enemies)Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;
   // Same real floor weather on both runs. Random snow changes ST.move by 10%.
   Z.wx=WX[0];refreshSkillBtns();calcStats();
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const originalNow=Date.now;Date.now=()=>1797000000000+t;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
   P.face=.85;P.x=room.cx+.5-Math.sin(P.face)*2.4;P.z=room.cy+.5-Math.cos(P.face)*2.4;
   buildPlayerRig();P.rig.yaw.rotation.y=P.face;fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;
   INP.mv.x=INP.mv.z=0;INP.hold.fill(false);INP.joy=null;INP.lockE=null;INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);updatePlayerVisual(1/60);
   const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
   const bones=['pelvis','spine_01','spine_02','spine_03','neck_01','head','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r','hand_l','hand_r'];
   const d=1/(window.profile572==='fps30'?30:60),v=V(),rows=[];
   const strip=document.createElement('canvas');strip.width=880;strip.height=268;
   const ctx=strip.getContext('2d');
   function shot(i){
    if(!window.shot572)return;
    const k=[162,285,566,792].indexOf(i);if(k<0)return;
    const studio=new THREE.Scene(),cam=new THREE.PerspectiveCamera(36,220/268,.1,70);
    const yaw=r.yaw.rotation.y+.38;
    studio.background=new THREE.Color(0x242b31);
    const fill=new THREE.AmbientLight(0xd5ecff,1.2),sun=new THREE.DirectionalLight(0xffefd5,1.85);
    sun.position.set(3,5,4);studio.add(fill,sun);
    const grid=new THREE.GridHelper(9,24,0x8095a2,0x37424a);grid.position.set(P.x,0,P.z);studio.add(grid);
    const old=renderer.getSize(new THREE.Vector2()),ratio=renderer.getPixelRatio();
    renderer.setPixelRatio(1);renderer.setSize(220,268,false);
    studio.children.push(r.root);
    try{
      cam.position.set(P.x+Math.sin(yaw)*5.45,2.03,P.z+Math.cos(yaw)*5.45);cam.lookAt(P.x,1.32,P.z);
      renderer.render(studio,cam);
      ctx.drawImage(renderer.domElement,k*220,0,220,268);
    }finally{
     studio.children.pop();renderer.setPixelRatio(ratio);renderer.setSize(old.x,old.y,false);
     grid.material.dispose();grid.geometry.dispose();
    }
   }
   const key=(k,down)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code:k,key:k.slice(-1).toLowerCase(),bubbles:true,cancelable:true}));
   const press=(id,down=true)=>document.querySelector(id).dispatchEvent(new PointerEvent(down?'pointerdown':'pointerup',{pointerId:55,pointerType:'touch',bubbles:true,cancelable:true}));
   let info=null;
   // Ask for the same, deliberate directional input and settling time
   // on both 30 Hz traces between the dash and primary attack.
   const extend=window.profile572==='fps30'?184:0;
   for(let i=0;i<1460+extend;i+=Math.round(d*60)){
    if(i===624)key('KeyD',true);
    if(i===638){key('KeyD',false);P.hp=.17*ST.maxHp;}
    if(i===852){P.hp=ST.maxHp;key('KeyA',true);}
    if(i===864)key('KeyA',false);
    if(i===1020){enemy.x=P.x+4;enemy.z=P.z;enemy.aggro=0;Z.enemies.push(enemy);}
    if(i===1030)Z.enemies.length=0;
    if(i===1194)press('#sR');
    if(extend&&i===1198)press('#sR',false);
    if(extend&&i===1414)key('KeyD',true);
    if(extend&&i===1426)key('KeyD',false);
    if(i===1410+extend)press('#s0');
    if(i===1412+extend)press('#s0',false);
    last=t+=1000*d;T+=d;
    frameRand(100+i);updatePlayer(d);frameRand(400+i);updateTimers(d);
    frameRand(800+i);updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(r);
    if(KG170.err||r!==P.rig)throw Error('rig failed');
    const pos=o=>V().setFromMatrixPosition(o.matrixWorld),s=K.nobet572;
    const gap=Object.values(K.grip).map(g=>pos(g[2]).distanceTo(pos(g[4]).lerp(pos(g[5]),.55).lerp(pos(g[6]),1/7).lerp(pos(g[7]),1/8)));
    const sc=b=>{const p=pos(b).project(camera);return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]};
    const head=B('head'),hq=head.getWorldQuaternion(new THREE.Quaternion());
    const face=V().set(0,0,1).applyQuaternion(K.bones.find(o=>o.n==='head').qa.clone().invert()).applyQuaternion(hq).applyAxisAngle(V().set(0,1,0),-r.yaw.rotation.y);
    if(i===200)info={vis:K.s.visible,pin:K.pin,st:r.st12?.lsp,g:r.g15?.cb,va:!!r.vA,hot:P.hot,gate:gate180(P,r),near:FLW.near,locked:!!INP.lockE,wm:r.wm10,last:P.lastHit,alive:s?.from,panel:!!PANEL};
    rows.push({i,game:[P.x,P.z,P.hp,P.mp,P.face,P.act,P.actT,P.busy,P.roll,P.ifr,P.rollCd,P.moving,RCH2,RCHT2,P.rdx,P.rdz,JSON.stringify(P.cds),r.root.matrixWorld.toArray(),camera.matrixWorld.toArray(),r.yaw.rotation.y,ST.maxHp,mSpeed(),INP.mv.x,INP.mv.z,INP.hold.slice(),P.lastHit,ST.move,Z.wx.k],
      q:bones.map(n=>B(n).quaternion.toArray()),feet:K.sole.map(o=>o.fl.clone().applyMatrix4(o.f.matrixWorld).toArray()),gap,
      sc:[sc(head),sc(B('hand_l')),sc(B('hand_r'))],face:face.toArray(),kind:s?.kind||'',w:s?.w||0,v:s?.w?Array.from(s.v):null});
    shot(i);if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
   }
   Date.now=originalNow;return {proof:window.shot572?strip.toDataURL('image/jpeg',.86):null,rows,info,low:LOW,reduce:KOR182.reduce.matches}
  })()""")
  print('trace: OK',flush=True)
  assert not errs,errs
  c.close()
  if proof:
   import base64
   label='before' if original is old else 'after'
   (proof/(cls+'-'+profile+'-'+label+'.jpg')).write_bytes(base64.b64decode(out.pop('proof').split(',')[-1]))
  return out

 def delta(x,y):
  if x==y:return 0.
  return math.degrees(2*math.acos(min(1,abs(sum(a*b for a,b in zip(x,y)))/(math.hypot(*x)*math.hypot(*y)))))
 def run(profile,cls):
  with w.chromium.launch(**opts) as b:
   a=trace(b,old,profile,cls)
   c=trace(b,fixed,profile,cls)
  assert c['low']==(profile=='low') and c['reduce']==(profile=='reduce')
  one={x['i']:x for x in a['rows']};two={x['i']:x for x in c['rows']}
  print(profile,cls,c['info'],'poses',[(n,len([y for y in two.values() if y['kind']==n])) for n in ['look','ease','weary']],flush=True)
  extend=184 if profile=='fps30' else 0
  assert len(one)==len(two)==(822 if extend else 1460)
  off=profile in ('low','reduce') or cls!='sovalye'
  assert two[626]['game'][11]>0 and two[1194]['game'][8]>0 and any(two[i]['game'][5] for i in range(1410+extend,1430+extend,2))
  assert two[774]['game'][2]<two[774]['game'][20]*.35
  worst=max(max(y['gap']) for y in two.values())
  print('grip',worst)
  assert worst<1e-5
  print('sole A/B max',max((math.dist(a,b),i) for i,y in two.items() for a,b in zip(one[i]['feet'],y['feet'])))
  print('joint A/B max',[(n,max((round(delta(one[i]['q'][n],y['q'][n]),5),i) for i,y in two.items())) for n in range(14)])
  print('cuts',[(i,two[i]['kind'],round(two[i]['w'],3),two[i]['game'][5],two[i]['game'][8]) for i in (1018,1020,1192,1194,1408+extend,1410+extend,1412+extend)])
  for i,y in two.items():
   x=one[i]
   assert x['game']==y['game'],(profile,cls,i,'game',[(j,a,b) for j,(a,b) in enumerate(zip(x['game'],y['game'])) if a!=b])
   assert x['feet']==y['feet'] and x['q'][0]==y['q'][0] and x['q'][6:12]==y['q'][6:12],(i,'leg or sole changed')
   if off or 1020<=i<1030 or i==1194 or y['game'][24][0] or y['game'][5] or y['game'][8]>0:
    assert not y['w'] and x['q'][:12]==y['q'][:12],(i,'leaked motion')
    if off:assert x['q']==y['q']
  if off:
   print('PASS fallback',profile,cls,len(two),flush=True);return
  for n in ['look','ease','weary']:
   phases=[i for i,y in two.items() if y['kind']==n and y['w']>.98]
   assert len(phases)>20,(n,phases)
   px=max(math.dist(a,b) for i in phases for a,b in zip(one[i]['sc'],two[i]['sc']))
   angle=max(math.degrees(math.acos(min(1.,sum(a*b for a,b in zip(one[i]['face'],two[i]['face']))))) for i in phases)
   print(n,'max projected motion px',round(px,3),'head delta',round(angle,3),'deg','first/full/end',min(phases),len(phases),max(phases))
  assert all(two[i]['kind']=='look' and two[i]['w']>.95 for i in (1018,1192,1408+extend))
  print('PASS native threat, sR, s0, hp, speed, cooldown, input, camera, soles:',profile,cls,len(two),flush=True)
 for mode in os.getenv('KM_NOBET572_PROFILES','mid').split(','):
  run(mode,'cadi' if mode=='cadi' else 'sovalye')
