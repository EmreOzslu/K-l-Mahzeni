#!/usr/bin/env python3
"""Local deterministic sR dash. Run tools/build.py first.
KM_CHROMIUM selects a Chromium executable; KM_MOCAP_ASSET_ROOT may point at
another complete checkout of the same assets. KM_DASH561_PROFILES defaults
to mid; expand with low,reduce,cut,fps30. Optional KM_DASH561_PROOF saves
untextured inspection-camera renders; no gameplay code or remote services.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading,json
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_MOCAP_ASSET_ROOT',str(root)))
proof=Path(os.environ['KM_DASH561_PROOF']) if os.getenv('KM_DASH561_PROOF') else None
if proof:proof.mkdir(parents=True,exist_ok=True)
fixed=(root/'index.html').read_text()
source=(root/'src/js/x/434_akrobatik_vurgu.js').read_text().strip()
original,marker,extra=source.partition('/* 561 · Dash')
assert marker and extra and fixed.count(source)==1,'run the normal build first'
old=fixed.replace(source,original)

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
  j=original.rfind('})();')
  html=original[:j]+'window.__trace561=s=>eval(s);'+original[j:]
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
  ev=lambda s:p.evaluate('s=>__trace561(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='%CLS%'&&!!P.rig?.kg170&&MODE==='play'".replace('%CLS%',cls)
   if ev(flag):return
   try:p.wait_for_function('s=>__trace561(s)',arg=flag,polling=100,timeout=75000)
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
   __trace561("MODE==='play'&&!SHIP176.active")""",polling=120,timeout=65000)
  if p.locator('#shipIntro176 .shipSkip176').count():
   p.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()')
  ready('town')
  assert ev("bank173('%CLS%').p.then(d=>!!d)".replace('%CLS%',cls))
  ev('window.profile561='+json.dumps(profile))

  ev('fixtureRandom();enterFloor(1,55);true');p.wait_for_function('s=>__trace561(s)',arg="Z.kind==='dungeon'",polling=120,timeout=55000)
  ready("live")
  assert ev("P.rig.kg170.s.visible");ev("window.shot561="+json.dumps(bool(proof)))
  out=ev("""(()=>{
   for(const e of Z.enemies||[])e.rig.root.visible=false;
   if(Z.enemies)Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;
   refreshSkillBtns();calcStats();
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const originalNow=Date.now;Date.now=()=>1797000000000+t;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
   P.face=.85;P.x=room.cx+.5-Math.sin(P.face)*2.4;P.z=room.cy+.5-Math.cos(P.face)*2.4;
   buildPlayerRig();P.rig.yaw.rotation.y=P.face;fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;
   INP.mv.x=INP.mv.z=0;INP.hold.fill(false);INP.joy=null;INP.lockE=null;INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);updatePlayerVisual(1/60);
   const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
   const bones=['pelvis','spine_03','head','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r','hand_l','hand_r','ball_l','ball_r'];
   const d=1/(window.profile561==='fps30'?30:60),v=V(),rows=[];
   function boot(){
    const min=[Infinity,Infinity];
    for(const id of ['kg_shoes','kg_start_boots','kg_boots']){
     const m=K.parts[id];if(!m?.visible||!m.isSkinnedMesh)continue;
     m.updateMatrixWorld(true);
     const at=m.geometry.attributes.position;
     for(let i=0;i<at.count;i++){
      v.fromBufferAttribute(at,i);m.boneTransform(i,v);v.applyMatrix4(m.matrixWorld);const k=at.getX(i)>0?0:1;
      min[k]=Math.min(min[k],v.y);
     }
    }
    return min;
   }
   const strip=document.createElement('canvas');strip.width=880;strip.height=268;
   const ctx=strip.getContext('2d');
   function shot(i){
    if(!window.shot561)return;
    const k=[3,9,15,19].indexOf(i);if(k<0)return;
    const studio=new THREE.Scene(),cam=new THREE.PerspectiveCamera(36,220/268,.1,70);
    const yaw=r.yaw.rotation.y+.95;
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
   for(let i=-42;i<49;i++){
    if(i===0)document.querySelector('#sR').dispatchEvent(new PointerEvent('pointerdown',{pointerId:55,pointerType:'touch',bubbles:true,cancelable:true}));
    if(i===22&&window.profile561==='cut')window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space',bubbles:true,cancelable:true}));
    last=t+=1000*d;T+=d;
    window.frameRand(100+Math.round(T*60));updatePlayer(d);window.frameRand(400+Math.round(T*60));updateTimers(d);window.frameRand(800+Math.round(T*60));updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(r);
    if(KG170.err||r!==P.rig)throw Error('rig failed');
    if(i>=-2){
     const sn=Math.sin(r.yaw.rotation.y),cs=Math.cos(r.yaw.rotation.y);
     const rel=p=>[(p.x-P.x)*cs-(p.z-P.z)*sn,p.y,(p.x-P.x)*sn+(p.z-P.z)*cs],pos=o=>V().setFromMatrixPosition(o.matrixWorld);
     const gap=Object.values(K.grip).map(g=>pos(g[2]).distanceTo(pos(g[4]).lerp(pos(g[5]),.55).lerp(pos(g[6]),1/7).lerp(pos(g[7]),1/8)));
     rows.push({i,u:P.roll>0?1-P.roll/.34:1,left:r.ev215?.left||0,
      game:[P.x,P.z,P.hp,P.mp,P.face,P.act,P.actT,P.busy,P.roll,P.ifr,P.rollCd,P.moving,RCH2,RCHT2,P.rdx,P.rdz,JSON.stringify(P.cds),r.root.matrixWorld.toArray(),camera.matrixWorld.toArray(),r.yaw.rotation.y],
      j:bones.map(n=>rel(pos(B(n)))),q:bones.map(n=>B(n).quaternion.toArray()),boot:boot(),feet:K.sole.map(s=>rel(s.fl.clone().applyMatrix4(s.f.matrixWorld))),gap,
      sc:bones.map(n=>{const v=pos(B(n)).project(camera);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]}),active:K.step561?.w||0});
    }
    shot(i);if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
   }
   Date.now=originalNow;return {proof:window.shot561?strip.toDataURL('image/jpeg',.86):null,rows,low:LOW,reduce:KOR182.reduce.matches}
  })()""")
  assert not errs,errs
  c.close()
  if proof:
   import base64
   label='before' if original is old else 'after'
   (proof/(cls+'-'+profile+'-'+label+'.jpg')).write_bytes(base64.b64decode(out.pop('proof').split(',')[-1]))
  return out

 def pole(j,k):
  h,n,f=(j[v+k] for v in (3,5,7))
  d=math.dist(h,f)
  a=[(p-q)/d for p,q in zip(f,h)]
  z=sum((p-q)*u for p,q,u in zip(n,h,a))
  return n[2]-h[2]-z*a[2]

 def describe(rows):
  air=[y for y in rows if .31<y['u']<.66]
  boot=lambda y:min(y['boot'])
  return tuple(round(n,5) for n in (
    min(boot(y) for y in rows if y['u']<1),
    max(boot(y) for y in air),
    max(abs(y['j'][7][2]-y['j'][8][2]) for y in air),
    max(y['j'][0][1] for y in air)-min(y['j'][0][1] for y in rows if y['u']<1)))

 for profile in os.getenv('KM_DASH561_PROFILES','mid').split(','):
  with w.chromium.launch(**opts) as b:
   for cls in ('sovalye','cadi'):
    print('trace',profile,cls,flush=True)
    before=trace(b,old,profile,cls)
    after=trace(b,fixed,profile,cls)
    assert after['low']==(profile=='low') and after['reduce']==(profile=='reduce')
    left,right=before['rows'],after['rows']
    assert len(left)==len(right)==51
    live=[r for r in right if r['u']<1]
    assert len(live)==(10 if profile=='fps30' else 20)
    assert right[1]['game'][12]-live[0]['game'][12]==1,'charge'
    assert math.dist(right[1]['game'][:2],right[-1]['game'][:2])>3.7
    fallback=profile in ('low','reduce')
    for x,y in zip(left,right):
     assert x['game']==y['game'],(profile,cls,y['i'],'input, hero, cooldown or camera')
     assert max(y['gap'])<1e-5,(profile,cls,y['i'],'hand attachment')
     if fallback or y['i']<0:
      assert not y['active'] and x['q']==y['q'] and x['j']==y['j'],(profile,cls,y['i'],'leak')
     if y['game'][5] or y['i']>=32:
      # The existing upper-body spring keeps its last input for a few
      # frames after the clip has stopped writing. Bound screen-space drift.
      assert not y['active'],(profile,cls,y['i'],'active past exit')
      if y['i']>=32 and profile!='cut':
       px=max(math.dist(a,b) for a,b in zip(x['sc'],y['sc']))
       assert px<.20 and (y['i']<48 or px<.02),(profile,cls,y['i'],px)
     for n in (3,4,5,6):
      assert abs(math.dist(x['j'][n],x['j'][n+2])-math.dist(y['j'][n],y['j'][n+2]))<1e-5
    if profile=='cut':assert any(y['game'][5] for y in right[24:]),cls
    print('PASS parity',profile,cls,len(right),'floor, flight, stride, arc',describe(left),describe(right),flush=True)
    if fallback:continue
    floor,flight,stride,arc=describe(right)
    assert floor>-.04 and flight>.24 and stride>.8 and arc>.2
    assert all(pole(y['j'],k)>0 for y in live for k in (0,1)),cls
    assert max(min(y['boot']) for y in live if y['u']>.84)<.07
