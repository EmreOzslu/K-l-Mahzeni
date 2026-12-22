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
source=(root/'src/js/x/594_ashfive.js').read_text().strip()
assert page.count(source)==1
assert i>=0, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace594=s=>eval(s);'+page[i:]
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
  p=c.new_page();errs=[];p.on("console",lambda m:errs.append(m.text) if "Shader Error" in m.text else None);p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%(profile if profile in ('high','low') else 'mid'))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=80000)
  ev=lambda s:p.evaluate('s=>__trace594(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace594(s)',arg=flag,polling=100,timeout=75000)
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
  p.wait_for_function('s=>__trace594(s)',arg="Z.kind==='dungeon'",polling=120,timeout=55000)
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
  p.wait_for_function("()=>__trace594('MOCAP588.st===2')",polling=100,timeout=15000)
  out=ev("""(()=>{
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
   P.x=room.cx+.5;P.z=room.cy+.5;P.hp=ST.maxHp;T=4;
   const a=ASH594,check=(ok,msg)=>{if(!ok)throw Error(msg)};
   const enemy=spawnEnemy(Z,'zombie',P.x+1,P.z,0,{hpMul:1000});
   const other=spawnEnemy(Z,'zombie',P.x+1,P.z+.5,0,{hpMul:1000});
   const dry=spawnEnemy(Z,'zombie',P.x-2,P.z,0,{hpMul:1000});
   enemy.d.sc=1;enemy.ail.frozen=2;enemy.kb[0]=2;
   const o={local272:true,cue262:true,fx:P.x,fz:P.z};
   const skill=skillInst('s_ezici');
   ON.emit('hit',enemy,skill,10,false,o);
   check(!enemy.ail.frozen&&enemy.ail.stunned>0&&enemy.kb[0]>2,'heavy');
   const oldX=enemy.x;
   for(let step=0;step<500&&!blocked(enemy.x+.2,enemy.z,enemy.r);step++)enemy.x+=.1;
   a.wall();
   check(a.rebounded(enemy)&&enemy.kb[0]===0,'wall');
   enemy.x=oldX;
   const pool={x:enemy.x,z:enemy.z,r:1.3,k:'water',used:0};Z.hz82=[pool];
   const result={};
   for(const cls of ['sovalye','cadi']){
    P.cls=cls;P.eq={};buildPlayerRig();const r=P.rig,K=r.kg170;
    check(K&&r.kgc===cls,'model '+cls);
    updateCamera(.2,true);updatePlayerVisual(1/60);u170(r);
    const counts=[];
    for(const il of [1,10,25,50,75,100]){
     for(const slot of ['armor','weapon','helm'])P.eq[slot]={il,slot,kind:'gear',rar:il===100?3:0};
     a.dress(r,K,P);
     const mesh=K.regalia594?.mesh;
     counts.push(mesh?.visible?mesh.count:0);
     if(mesh)check(mesh.count<=mesh.instanceMatrix.count&&mesh.instanceMatrix.array.every(Number.isFinite),'instances');
    }
    check(counts[0]===0&&counts.every((n,i)=>!i||n>counts[i-1]),'gear '+counts);
    result[cls]=counts;
    if(cls==='cadi'){
     const height=K.s.position.y,pos=r.root.position.clone();
     P.act='cast';P.actDur=.6;P.actT=.3;P.actSk=SKILLS.c_yildirim;
     a.dress(r,K,P);
     check(K.s.position.y>height&&pos.equals(r.root.position),'levitation');
     P.act=null;K.s.position.y=height;
    }
    a.world();
    check(scene.getObjectByName('Ash594')?.visible,'water');
    renderer.render(scene,camera);
    P.eq={};a.dress(r,K,P);check(!K.regalia594.mesh.visible,'unequip');
   }
   T+=1;
   a.impact(enemy,skillInst('c_kivilcim'),1,false,o);
   check(other.ail.shock>0&&dry.ail.shock===0,'wet');
   enemy.ail.frozen=1;
   a.impact(enemy,skillInst('c_atestopu'),1,false,o);
   check(enemy.ail.cslow>0,'steam');
   const saved=JSON.stringify(P.eq);
   const wood={kind:'barrel',x:enemy.x,z:enemy.z,dead:0};
   Z.brk.push(wood);T+=.15;
   a.impact(enemy,skillInst('c_atestopu'),1,false,o);a.world();
   check(!wood.dead&&saved===JSON.stringify(P.eq),'no extra drop');
   const size=Z.enemies.length;
   while(Z.enemies.length<32)Z.enemies.push(other);
   enemy.x=P.x+30;enemy.z=P.z;enemy.flash=enemy.hurt=enemy.rise=0;enemy.gmTry=1;
   enemy.act=null;camera.updateMatrixWorld(true);last++;
   gmEnemy(enemy,.016,0);
   check(a.stats.skip>0,'cull');
   Z.enemies.length=size;SET.ash594=false;a.world();
   check(!scene.getObjectByName('Ash594').visible,'disable');
   return {result,stats:a.stats,errors:ON.err,rig:KG170.err};
  })()""")
  print(out,errs,flush=True)
  assert not errs and not out['errors'] and not out['rig']
  c.close();b.close()
