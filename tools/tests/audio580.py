#!/usr/bin/env python3
"""Touch viewport, real class selection and dungeon. Rebuild with tools/build.py --check.
KM_CHROMIUM can select Chromium. Offline fixture only."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/580_ashbelow_ses.js').read_text().strip()
assert page.count(source)==1
assert i>=0, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace580=s=>eval(s);'+page[i:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=root)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{server.server_port}/'
 args=['--autoplay-policy=no-user-gesture-required','--disable-dev-shm-usage','--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 opts={'args':args}
 if os.environ.get('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']

 for cls,profile in [('sovalye','mid'),('cadi','low')]:
  b=w.chromium.launch(**opts)
  html=page
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/ash580/' in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.on('console',lambda m:errs.append(m.text) if 'Shader Error' in m.text else None)
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const f580=window.fetch.bind(window);window.credentials580=[];window.fetch=(url,opts)=>{
   if(String(url).includes('/ash580/'))credentials580.push([new URL(url,document.baseURI).origin===location.origin,opts?.credentials]);
   return f580(url,opts);
  };const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%(profile if profile in ('high','low') else 'mid'))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=80000)
  ev=lambda s:p.evaluate('s=>__trace580(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag=f"P?.cls==='{cls}'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace580(s)',arg=flag,polling=100,timeout=75000)
   except Exception as exc:
    state=ev(f"[MODE,P?.cls,!!P?.rig?.kg170,Z?.kind,KG170.err,KG170.C?.{cls}?.st]")
    raise AssertionError((stage,state,errs)) from exc
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click();p.locator('#cName').fill('Taro')
  card=p.locator(f'#clsCards [data-cls="{cls}"]')
  p.wait_for_function(f"""()=>typeof document.querySelector('#clsCards [data-cls="{cls}"]')?.onclick==='function'""")
  for _ in range(5):
   if ev(f"SELCLS==='{cls}'"):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev(f"SELCLS==='{cls}'")
  p.locator('#cGo').click()
  try:p.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()',timeout=18000)
  except Exception:assert ev("MODE==='play'&&!SHIP176.active")
  ready('town')
  assert ev(f"bank173('{cls}').p.then(d=>!!d)")

  ev('fixtureRandom();enterFloor(1,55);true')
  p.wait_for_function('s=>__trace580(s)',arg="Z.kind==='dungeon'",polling=120,timeout=55000)
  setup=ev("""(()=>{
   fixtureRandom();for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;Z.brk.length=0;P.lvl=50;
   refreshSkillBtns();calcStats();
   return [Z.kind,P.load.slice(),P.eq.weapon.base,P.rig.wm10];

  })()""")
  print(setup,errs,flush=True)
  assert setup[0]=='dungeon'
  ready('dungeon')
  ev("SET.sound=true;SET.sfxVol=.85;SET.impact=1;auInit();AU.ctx.resume().then(()=>true)")
  ev('SND580.warm();true')
  p.wait_for_function('s=>__trace580(s)',arg="!SND580.inspect().pending",polling=100,timeout=50000)
  print(cls,ev('[AU.ctx?.state,LOW,Z.kind,MODE,audible10(),SND580.inspect(),ON.err]'),errs,flush=True)
  assert ev("credentials580.length>0&&credentials580.every(x=>x[0]&&x[1]==='same-origin')")
  setup=ev("""(()=>{
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   Date.now=()=>1797000000000+t;P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;P.busy=P.roll=P.hurt=P.moving=0;P.whirl=P.dashS=P.leap=P.act=P.pend=null;
   P.face=P.rig.yaw.rotation.y=.85;P.rig.g15=null;P.mp=ST.maxMp;P.hp=80;P.lastHit=0;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
   P.x=room.cx+.5-Math.sin(.85)*1.3;P.z=room.cy+.5-Math.cos(.85)*1.3;
   if(blocked(P.x,P.z,.3)||blocked(P.x+Math.sin(.85)*2.2,P.z+Math.cos(.85)*2.2,.3))throw Error('blocked lane');
   const x=P.x,z=P.z;
   const enemy=spawnEnemy(Z,'zombie',x+Math.sin(.85)*2.2,z+Math.cos(.85)*2.2,0,{hpMul:1000});
   INP.lockE=null;INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
   const d=1/60;window.enemy580=enemy;
   window.steps580=n=>{for(let i=0;i<n;i++){
    last=t+=1000*d;T+=d;updatePlayer(d);updateTimers(d);updateTele(d);updateProj(d);updateZoneAnim(d);updateFx(d);
    updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);
   }};
   const contact=FOLEY281.contact;window.trace580=[];
   FOLEY281.contact=function(e,s,o){trace580.push([e.t,s.key,s.combo,!!s.big,o?.kb,e.hp,o?.arrow281]);return contact.apply(this,arguments);};
   window.cast580=(id,i=1,kind='live',combo=0)=>{
    P.x=x;P.z=z;P.face=.85;P.load[i]=id;P.cds[id]=0;P.mp=999;P.busy=P.roll=P.hurt=P.ail.frozen=P.rollAtkT=0;
    P.whirl=P.dashS=P.leap=P.act=P.pend=null;P.comboT=combo?1:0;P.combo=P.pc=combo-1;
    enemy.x=x+Math.sin(.85)*(kind==='miss'?30:2);enemy.z=z+Math.cos(.85)*(kind==='miss'?30:2);
    enemy.shieldT=kind==='block'?2:0;enemy.kb=[0,0];enemy.ail.ign=0;INP.lockE=kind==='miss'?null:enemy;
    trace580.length=0;const before=enemy.hp,ok=(CHG10.fire=true,useSkill(i));CHG10.fire=false;/* 999: şarjdan çıkan atış */steps580(100);
    return [id,ok,before-enemy.hp,SND580.inspect().count,P.cds[id],ON.err,trace580];
   };
   return [P.cls,enemy.t,enemy.hp,enemy.d.rig];
  })()""")
  print(setup,flush=True)
  primary='s_yarma' if cls=='sovalye' else 'c_kivilcim'
  def cast(id,kind='live',combo=0):
   p.wait_for_timeout(430)
   result=ev(f'cast580("{id}",{0 if id==primary else 1},"{kind}",{combo})')
   print(kind,result,errs,flush=True)
   return result
  initial=ev('SND580.inspect()')
  assert (initial['families'],initial['variants'])==(34,142) and initial['pending']==0 and not initial['count']
  assert ev('LOW')==(profile=='low')
  assert initial['bytes'] <= (16 if profile=='low' else 24)*1048576
  assert set(['d01','d04','e04','d07','e07'] if cls=='sovalye' else ['w05','w01','w02','w06','w08','w10','d07','e07']) <= set(initial['ready'])
  miss=cast(primary,'miss')
  assert miss[1] and miss[2]==0 and miss[3]=={} and not miss[5] and not miss[6],miss
  block=cast(primary,'block')
  assert block[1] and block[2]==0 and block[3]=={'d07':1} and not block[5] and not block[6],block
  ev('SET.sfxVol=0;true')
  muted=cast(primary,'mute')
  assert muted[1] and muted[2]>0 and muted[3]==block[3] and not muted[5],muted
  ev('SET.sfxVol=.85;true')
  events={'s_yarma':['d01'],'s_ezici':['d04']} if cls=='sovalye' else {
          'c_kivilcim':['w05'],'c_atestopu':['w01','w02'],'c_buzhalka':['w08'],'c_zincir':['w06'],'c_isin':['w10']}
  for key,ids in events.items():
   result=cast(key)
   assert result[1] and result[2]>0 and not result[5] and any(shot[1]==key for shot in result[6]),result
   assert all(result[3].get(cue)==1 for cue in ids),result
  p.wait_for_timeout(1800)
  guard=ev("P.hp=80;P.es=0;P.ifr=P.buff.koruma=0;P.shield=100;enemyHitPlayer(enemy580,20,'phys','aoe');[P.hp,P.shield,SND580.inspect().count]")
  print('guard',guard,flush=True)
  assert guard[0]==80 and 0<guard[1]<100 and guard[2].get('d07')==2 and not {'d11','d12'}.intersection(guard[2]),guard
  p.wait_for_timeout(180)
  broken=ev("P.shield=1;enemyHitPlayer(enemy580,20,'phys','aoe');[P.hp,P.shield,SND580.inspect().count]")
  print('broken',broken,flush=True)
  assert 0<broken[0]<80 and broken[1]==0 and broken[2].get('e07')==1,broken
  assert broken[2].get('d11' if cls=='sovalye' else 'd12')==1 and ('d12' if cls=='sovalye' else 'd11') not in broken[2],broken
  # Independently exercise resolved contact/ON.kill (no projectile or aim assumptions).
  p.wait_for_timeout(750)
  finish=ev("""(()=>{
   const e=enemy580,s=skillInst(P.load[0]);
   e.shieldT=0;e.hp=1;cue262.begin(s,0);
   const d=dealHit(e,s,1,{fx:P.x,fz:P.z,kb:3,cue262:true,arrow281:P.cls==='cadi'?'bolt':null});
   return [d,e.dead,SND580.inspect(),ON.err];
  })()""")
  print('death',finish,errs,flush=True)
  assert finish[0]>0 and finish[1] and finish[2]['count'].get('e04' if cls=='sovalye' else 'e08')==1,finish
  assert finish[2]['peak']<=(4 if profile=='low' else 6) and not finish[3] and not errs,finish
  assert ev("credentials580.length>0&&credentials580.every(x=>x[0]&&x[1]==='same-origin')")
  b.close()
print("PASS 580: Knight/MID, Witch/LOW, entry, gate, miss, mute, guard, impact, local spell, death, same-origin.")
