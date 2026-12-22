#!/usr/bin/env python3
"""First-vault rAt A/B. Use only on a local page. Graphics/sound and their RNG
are isolated; actual loot rolls, 53 timers, 66 caps and the item UID remain active.
Build index.html first. KM_CHROMIUM can select an installed Chromium binary."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading,json,sys
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
cadence='--tempo' in sys.argv
compare='--compare418' in sys.argv
assert not(cadence and compare)
# Measure 415 pre-cadence probabilities separately. No shipped switch.
clock=(root/'src/js/x/418_ganimet_temposu.js').read_text().strip()
assert page.count(clock)==1
bypass='const CAD418={emit:(fn,...a)=>fn(...a),later:(fn,...a)=>()=>fn(...a)};'
if not cadence and not compare:
 page=page.replace(clock,bypass)
elif cadence:
 page=page.replace(clock,clock.replace('XTICK.push(tick);','XTICK.push(tick);window.tick418=tick;'))
i=page.rfind('})();')
source=(root/'src/js/x/415_ganimet_orani.js').read_text().strip()
assert page.count(source)==1
assert i>=0, 'Rebuild first: python3 tools/build.py --check'
for fn,ret in [('function dropItem(it,x,z){','if(window.lootLog){if(it?.kind==="gear")lootLog.push(it.rar);return;}'),('function dropCur(k,x,z){','if(window.lootLog)return;'),('function dropGold(n,x,z){','if(window.lootLog)return;'),('function dropMat(k,n,x,z){','if(window.lootLog)return;'),('function dropOrb(x,z,type){','if(window.lootLog)return;')]:
 assert page.count(fn)==1,fn
 page=page.replace(fn,fn+ret,1)
page=page.replace("if(it&&it.kind==='gear'&&it.rar>=2&&Z&&Z.kind!=='town'){const up=","if(!window.lootLog&&it&&it.kind==='gear'&&it.rar>=2&&Z&&Z.kind!=='town'){const up=",1)
i=page.rfind("})();")
page=page[:i]+'window.__trace415=s=>eval(s);'+page[i:]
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

 # Control is the exact same build without the per-color thinning module.
 for profile,patched in ([('mid',True)] if cadence else [('mid',False),('mid',True)]):
  print(profile,'candidate' if patched else 'control',flush=True)
  b=w.chromium.launch(**opts)
  # Keep the actual 415 ownership wrapper; replace its captured death body
  # locally with a loot-only packet. No XP, quests, streaks or kill VFX.
  test_body='e=>{if(e.boss)dropLoot(e.x,e.z,3,true);else enemyLoot08(e);}'
  assert source.count('const kill=killEnemy;')==1
  html=(page.replace('const kill=killEnemy;', 'const kill='+test_body+';',1)
        if patched else page.replace(source,'').replace('if(!lootKeep415(it))return;', ''))
  if not patched:html=html.replace('window.__trace415=s=>eval(s);','killEnemy='+test_body+';window.__trace415=s=>eval(s);')
  if cadence:html=page
  if compare:
   html=page.replace('const kill=killEnemy;', 'const kill='+test_body+';',1)
   if not patched:html=html.replace(clock,bypass)
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  Date.now=()=>1800000000415;let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.lootSeed=()=>seed;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%(profile if profile in ('high','low') else 'mid'))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=40000)
  ev=lambda s:p.evaluate('s=>__trace415(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace415(s)',arg=flag,polling=100,timeout=75000)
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
  try:p.locator('#shipIntro176 .shipSkip176').click(timeout=18000)
  except Exception:assert ev("MODE==='play'&&!SHIP176.active")
  ready('town')
  assert ev("bank173('sovalye').p.then(d=>!!d)")


  setup=ev("""(()=>{
   fixtureRandom();enterFloor(1,55);for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;Z.brk.length=0;P.lvl=3;P.load[1]='s_hamle';
   refreshSkillBtns();calcStats();
   return [Z.kind,P.load.slice(),P.eq.weapon.base,P.rig.wm10];

  })()""")
  assert setup[0]=='dungeon' and setup[1][1]=='s_hamle' and setup[3]=='sword'
  ready('dungeon')
  if cadence:
   from game_ganimet418 import check
   check(ev)
   assert not errs,errs
   b.close();continue
  if not patched:starter=ev('JSON.stringify(P.eq)')
  ev('P.eq='+starter+';calcStats();true')

  result=ev('''(()=>{
   const N=45000;let now=1000;Object.defineProperty(performance,"now",{value:()=>now,configurable:true});w2Pillar=ringFx=shake=sfx=()=>{};frameRand(71451);UID=22531;P.lvl=3;P.tier=0;P.qb=null;SET.gn66='rare';P.atlas=false;STY.r=0;
   const rows=[];const e={x:P.x,z:P.z,rar:0};
   KILL11=1;
   for(let k=0;k<4;k++){
    let at=0,tot=0,rar=[0,0,0,0,0,0,0],rAt=[0,0,0,0,0,0,0],min=Infinity,max=0;
    for(let i=0;i<N;i++){
     now+=1800;TIMERS.length=0;window.lootLog=[];KILL11=1;
     e.rar=k;e.boss=k===3;killEnemy(e);
     KILL11=0;updateTimers(60);const entry=lootLog;
     if(entry.length)at++;min=Math.min(min,entry.length);max=Math.max(max,entry.length);tot+=entry.length;
     for(const v of entry)rar[v]++;
     for(const v of new Set(entry))rAt[v]++;
    }
    rows.push({k,N,at,tot,rar,rAt,min,max,seed:lootSeed(),uid:UID});
   }
   KILL11=0;window.lootLog=null;
   return {floor:Z.floor,tier:P.tier,q:(Z.wq||0),lvl:P.lvl,rank:STY.r,eq:P.eq.weapon.base,factor:loot44(),rows};
  })()''');print(json.dumps(result),flush=True)
  assert not errs,errs
  if not patched:baseline=result
  elif compare:
   for old,new in zip(baseline['rows'],result['rows']):
    assert old['uid']==new['uid'] and old['seed']==new['seed']
    for k in ('rar','rAt'):
     for r in (0,1,2,5,6):assert old[k][r]==new[k][r]
     for r in (3,4):assert new[k][r]==0
   print("PASS 418: all four source rows, UID/random stream and rarities 0/1/2/5/6 identical; clock not earned",flush=True)
  else:
   assert baseline["rows"][:2]==result["rows"][:2]
   for k in (2,3):
    old=baseline["rows"][k];new=result["rows"][k]
    print(k,'old→new %',[(round(x/450,3),round(y/450,3))for x,y in zip(old['rAt'],new['rAt'])],flush=True)
    assert old['seed']==new['seed'] and old['uid']==new['uid']
    rates=[1,.95,.95,1,.30] if k==2 else [1,.95,.30*45000/24090,.11*45000/16360,.03*45000/25346]
    for r,keep in enumerate(rates):
     n=old['rAt'][r];assert abs(new['rAt'][r]-n*keep)<=5*(n*keep*(1-keep))**.5+1
    for r in ([0,3,5,6] if k==2 else [0,5,6]):assert old['rAt'][r]==new['rAt'][r] and old['rar'][r]==new['rar'][r]
   for r,goal in [(2,.30),(3,.11),(4,.03)]:assert abs(result['rows'][3]['rAt'][r]/45000-goal)<.01
  b.close()
