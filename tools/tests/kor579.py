#!/usr/bin/env python3
"""Real starter Knight, Savaş Narası and camera. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. Offline fixture only."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading,json,base64
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/579_kor_ofkesi.js').read_text().strip()
assert page.count(source)==1
assert i>=0, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace579=s=>eval(s);'+page[i:]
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

 for profile in ["mid"]:
  b=w.chromium.launch(**opts)
  html=page
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.on('console',lambda m:errs.append(m.text) if 'Shader Error' in m.text else None)
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%(profile if profile in ('high','low') else 'mid'))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=80000)
  ev=lambda s:p.evaluate('s=>__trace579(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace579(s)',arg=flag,polling=100,timeout=75000)
   except Exception as exc:
    state=ev("[MODE,P?.cls,!!P?.rig?.kg170,Z?.kind,KG170.err,KG170.C?.sovalye?.st]")
    raise AssertionError((stage,state,errs)) from exc
  ev("renderer.compile=()=>{};SET.k21cin=false;SET.startLoad473=false;SHIP176.pass=true;true")
  p.locator('#bNew').click();p.locator('#cName').fill('Taro')
  card=p.locator('#clsCards [data-cls="sovalye"]')
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="sovalye"]')?.onclick==='function'""")
  for _ in range(5):
   if ev("SELCLS==='sovalye'"):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='sovalye'")
  p.locator('#cGo').click()
  if ev("!!SHIP176.active"):ev('shipFinish176();true')
  ready('town');ev('SHIP176.pass=false;true')
  assert ev("bank173('sovalye').p.then(d=>!!d)")

  ev('fixtureRandom();enterFloor(1,55);true')
  p.wait_for_function('s=>__trace579(s)',arg="Z.kind==='dungeon'",polling=120,timeout=55000)
  setup=ev("""(()=>{
   fixtureRandom();for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;Z.brk.length=0;P.lvl=3;P.load[1]='s_nara';
   refreshSkillBtns();calcStats();
   return [Z.kind,P.load.slice(),P.eq.weapon.base,P.rig.wm10];

  })()""")
  print(setup,errs,flush=True)
  assert setup[0]=='dungeon' and setup[1][1]=='s_nara' and setup[3]=='sword'
  ready('dungeon')
  ev("SET.sound=true;auInit();AU.ctx?.resume().then(()=>true)")
  out=ev("""(()=>{
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   Date.now=()=>1797000000000+t;buildPlayerRig();fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;P.busy=P.roll=P.hurt=P.moving=0;P.whirl=P.dashS=P.leap=P.act=P.pend=null;
   P.face=P.rig.yaw.rotation.y=.85;P.rig.g15=null;P.mp=ST.maxMp;P.hp=80;P.lastHit=0;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
   P.x=room.cx+.5-Math.sin(.85)*1.3;P.z=room.cy+.5-Math.cos(.85)*1.3;
   if(blocked(P.x,P.z,.3)||blocked(P.x+Math.sin(.85)*2.2,P.z+Math.cos(.85)*2.2,.3))throw Error('blocked lane');
   const enemy=spawnEnemy(Z,'zombie',P.x+Math.sin(.85)*2.2,P.z+Math.cos(.85)*2.2,0,{hpMul:1000});
   INP.lockE=null;INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
   const r=P.rig;
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'Digit1',bubbles:true,cancelable:true}));
   const sum=s=>Object.values(s.pk).reduce((a,b)=>a+b,0);
   const d=1/60;let height=-99,frames=0;
   function step(){
    last=t+=1000*d;T+=d;updatePlayer(d);updateTimers(d);updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);
    updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(P.rig);TRACE271.frame(P.rig,last);KOR579.tick();
   }
   for(let i=0;i<25;i++)step();
   const start=sum(skillInst('s_yarma'));P.mp=ST.maxMp;key('keydown');
   for(let i=0;i<70;i++){
    if(i===1)key('keyup');step();const flame=scene.getObjectByName('Köz Öfkesi');
    if(flame){
     frames++;const f=flame.material.uniforms;height=Math.max(height,f.endP.value.y-f.base.value.y);
     if(i===17){render();window.proof579=renderer.domElement.toDataURL();}
    }
   }
   const hot=skillInst('s_yarma'),ratio=sum(hot)/start,left=P.buff.nara,cd=P.cds.s_nara;
   const before=DEB.length;enemy.kb=[0,0];const dealt=dealHit(enemy,hot,1,{fx:P.x,fz:P.z,kb:2.5});const kb=Math.hypot(...enemy.kb);
   const bits=DEB.length-before;enemy.shieldT=1;enemy.kb=[0,0];
   if(dealHit(enemy,hot,1,{fx:P.x,fz:P.z,kb:2.5})||Math.hypot(...enemy.kb)||DEB.length!==before+bits)throw Error('block');
   enemy.shieldT=0;P.buff.nara=.005;P.buff.mesale=.005;step();step();
   enemy.kb=[0,0];dealHit(enemy,skillInst('s_yarma'),1,{fx:P.x,fz:P.z,kb:2.5});
   return {audio:AU.ctx?.state,bits,kbRatio:kb/Math.hypot(...enemy.kb),pose:!!r.kg170.kor579,ratio,left,cd,frames,height,dealt,kb,after:sum(skillInst('s_yarma'))/start,clean:!scene.getObjectByName('Köz Öfkesi'),errors:ON.err};
  })()""")
  print(out,errs,flush=True)
  if os.getenv('KM_PROOF579') and ev('!!window.proof579'):
   Path(os.environ['KM_PROOF579']).write_bytes(base64.b64decode(ev('window.proof579').split(',')[1]))
  assert ev("bank173('cadi').p.then(d=>!!d)")
  assert ev("new Promise(resolve=>load170('cadi',()=>resolve(!!KG170.C.cadi.g)))")
  skills=ev("""(()=>{
   let t=5000,palm=0,clips=0;const used=[],d=1/60;
   Object.defineProperty(performance,'now',{value:()=>t,configurable:true});Date.now=()=>1797000000000+t;
   P.lvl=50;calcStats();
   for(const id of Object.keys(KOR579.book)){
    if(id==='c_kivilcim'){P.cls='cadi';buildPlayerRig();calcStats();}
    P.load[1]=id;P.cds[id]=0;P.mp=999;P.busy=P.roll=P.hurt=P.ail.frozen=0;P.whirl=P.dashS=P.leap=P.act=P.pend=null;
    if(id==='c_atestopu'&&MES999.AK){
     // V9 torch: a short use lights the staff, actual casting requires held charge.
     const tick=XTICK.find(f=>String(f).includes('CHG10.t+=dt'));if(!tick)throw Error('charge tick');
     INP.hold[1]=true;const tap=useSkill(1);if(tap!==false||!CHG10.on)throw Error('charge start');
     for(let j=0;j<36;j++)tick(d);INP.hold[1]=false;
     if(!chgRelease10()||CHG10.on)throw Error('charged fireball');
    }else if(!useSkill(1))throw Error('skill '+id);
    if(MOCAP455.cur&&MOCAP455.cast?.skill===SKILLS[id])clips++;
    for(let j=0;j<52;j++){
     last=t+=1000*d;T+=d;updatePlayer(d);updateTimers(d);updatePlayerVisual(d);u170(P.rig);TRACE271.frame(P.rig,last);KOR579.tick();
     if(P.cls==='cadi'&&scene.getObjectByName('Fırtına odağı')){
      if(!palm)render();
      palm++;
     }
    }
    if(!P.rig.kg170?.bones.every(o=>o.b.quaternion.toArray().every(Number.isFinite)))throw Error('pose '+id);
    used.push(id);
   }
   return {clips,palm,pose:!!P.rig.kg170.kor579,rig:P.rig.kgc,count:used.length,errors:ON.err};
  })()""")
  print(skills,errs,flush=True)
  b.close()
  assert not errs and skills['count']==32 and skills['clips']==32
  assert not out['errors'] and not skills['errors'] and skills['palm']>15
  assert skills['rig']=='cadi' and skills['pose'] and out['pose']
  assert 3<=out['kbRatio']<=4 and out['bits'] in (4,5)
  assert abs(out['ratio']-1.8)<.001 and 10<out['left']<12 and 20<out['cd']<30
  assert out['height']>.5 and out['frames']>30 and out['dealt']>0 and out['kb']>7
  assert out['clean'] and abs(out['after']-1)<.001
