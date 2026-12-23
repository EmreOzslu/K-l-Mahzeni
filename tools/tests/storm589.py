#!/usr/bin/env python3
"""Real starter Knight, private caster motion. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. Offline fixture only."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading,json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/589_storm.js').read_text().strip()
assert page.count(source)==1
assert i>=0, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace589=s=>eval(s);'+page[i:]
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
  ev=lambda s:p.evaluate('s=>__trace589(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace589(s)',arg=flag,polling=100,timeout=75000)
   except Exception as exc:
    state=ev("[MODE,P?.cls,!!P?.rig?.kg170,Z?.kind,KG170.err,KG170.C?.sovalye?.st]")
    raise AssertionError((stage,state,errs)) from exc
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click();p.locator('#cName').fill('Taro')
  card=p.locator('#clsCards [data-cls="sovalye"]')
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="sovalye"]')?.onclick==='function'""")
  for _ in range(5):
   if ev("SELCLS==='sovalye'"):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='sovalye'")
  p.locator('#cGo').click()
  try:p.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()',timeout=18000)
  except Exception:assert ev("MODE==='play'&&!SHIP176.active")
  ready('town')
  assert ev("bank173('sovalye').p.then(d=>!!d)")

  ev('fixtureRandom();enterFloor(1,55);true')
  p.wait_for_function('s=>__trace589(s)',arg="Z.kind==='dungeon'",polling=120,timeout=55000)
  setup=ev("""(()=>{
   fixtureRandom();for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;Z.brk.length=0;P.lvl=3;P.load[1]='s_nara';
   refreshSkillBtns();calcStats();
   return [Z.kind,P.load.slice(),P.eq.weapon.base,P.rig.wm10];

  })()""")
  print(setup,errs,flush=True)
  assert setup[0]=='dungeon' and setup[1][1]=='s_nara' and setup[3]=='sword'
  ready('dungeon')
  # Private in-memory fixture only. Never enable a locked card or write a save.
  ev("save=()=>{};MOCAP588.load();new Promise(ok=>load170('cadi',()=>ok(true)))")
  assert ev("bank173('cadi').p.then(d=>!!d)")
  p.wait_for_function("()=>__trace589('MOCAP588.st===2')",polling=100,timeout=15000)
  out=ev("""(()=>{
   let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0],result={};
   INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   for(const id of ['s_yarma','c_kivilcim','c_atestopu','c_buzhalka','c_zincir','c_buzmizrak','c_goktasi','c_yildirim','c_alevduvar','c_kar','c_yorunge','c_ejder','c_buzkalkan','c_tesla','c_atesyag','c_sifir']){
    if(id==='c_kivilcim'){P.cls='cadi';P.eq={};P.lvl=35;}
    clearTransient();Z.enemies.length=PROJ.length=TIMERS.length=0;
    P.act=P.pend=null;P.hurt=P.busy=P.roll=P.moving=0;P.cds={};P.load[1]=id;calcStats();
    P.mp=ST.maxMp;P.hp=ST.maxHp;P.x=room.cx+.5;P.z=room.cy+.5;
    buildPlayerRig();P.face=P.rig.yaw.rotation.y=.85;
    const enemy=spawnEnemy(Z,'zombie',P.x+Math.sin(.85)*1.9,P.z+Math.cos(.85)*1.9,0,{hpMul:1000});
    INP.lockE=enemy;
    const r=P.rig,K=r.kg170,d=1/60;
    if(!K)throw Error('no rig '+id);
    const chest=K.bones.find(x=>x.n==='spine_03').b;
    let max=0,react=0;
    for(let i=-10;i<85;i++){
     if(!i&&!(CHG10.fire=true,[useSkill(1),CHG10.fire=false])[0])throw Error('cast '+id);
     last=t+=1000*d;T+=d;
     updatePlayer(d);updateTimers(d);updateProj(d);updateTele(d);updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateCamera(d);updatePlayerVisual(d);
     const state=()=>JSON.stringify([P.x,P.z,P.face,P.mp,P.actT,enemy.hp,enemy.x,enemy.z]);
     const old=state();
     SET.storm589=false;u170(r);const q=chest.quaternion.clone();
     if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
     SET.storm589=true;u170(r);
     max=Math.max(max,q.angleTo(chest.quaternion));
     if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
     const node=enemy.rig.yaw;node.rotation.y=2.67;const base=node.quaternion.clone();
     STORM589.before();react=Math.max(react,base.angleTo(node.quaternion));STORM589.restore();
     if(node.rotation.y!==2.67||!base.equals(node.quaternion)||old!==state()||!Number.isFinite(max+react))throw Error('drift '+id);
    }
    result[id]=[max,react];
   }
   return [result,MOCAP588.st,KG170.err,ON.err]
  })()""")
  print(out,errs,flush=True)
  assert not errs and not out[2] and not out[3]
  for k,(angle,react) in out[0].items():assert angle>.03,k
  assert out[0]['s_yarma'][1]>.05 and out[0]['c_atestopu'][1]>.05
  assert out[0]['c_zincir'][1]>.05
  c.close();b.close()
