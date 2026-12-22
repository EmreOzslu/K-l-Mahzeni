#!/usr/bin/env python3
"""Combat Lab · local capture of both rigs. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. Offline fixture only."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading,json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/740_combat.js').read_text().strip()
assert page.count(source)==1
assert i>=0, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace740=s=>eval(s);'+page[i:]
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
  ev=lambda s:p.evaluate('s=>__trace740(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace740(s)',arg=flag,polling=100,timeout=75000)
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
  p.wait_for_function('s=>__trace740(s)',arg="['ship176','play'].includes(MODE)",polling=120,timeout=30000)
  ev('SHIP176.active?shipFinish176():true')
  ready('town')
  assert ev("bank173('sovalye').p.then(d=>!!d)")

  ev('fixtureRandom();enterFloor(1,55);true')
  p.wait_for_function('s=>__trace740(s)',arg="Z.kind==='dungeon'",polling=120,timeout=55000)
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
  p.wait_for_function("()=>__trace740('MOCAP588.st===2')",polling=100,timeout=15000)
  folder=Path(__file__).resolve().parent
  data=ev((folder/'record.js').read_text())
  assert not errs,errs
  print(data[0]['metrics'],[(x['id'],x['weapon']) for x in data if x['delta']<=.001])
  Path('/tmp/traces740.json').write_text(json.dumps(data))
  print('skills',len(set(x['id'] for x in data)),'clips',len(data),'frames',sum(len(x['frames']) for x in data))
  assert len(set(x['id'] for x in data))==32 and len(set(x['weapon'] for x in data))==16
  for x in data:
   assert len(x['frames'])>=40 and x['delta']>.001,x['id']
  path=Path(os.environ.get('KM_LAB','/tmp/CombatLab740.html')).resolve()
  path.write_text((folder/'viewer.html').read_text().replace('/*TRACES*/[]',json.dumps(data,separators=(',',':'),allow_nan=False).replace('</','<\\/')))
  v=b.new_page(viewport={'width':851,'height':393})
  v.on('pageerror',lambda e:errs.append(str(e)))
  v.set_content(path.read_text())
  v.click('#next')
  assert v.eval_on_selector('#seek','e=>e.value')=='1'
  v.select_option('#hero','cadi')
  assert v.locator('#spell option').count()==16
  v.select_option('#rate','0.25')
  v.click('#run');v.wait_for_timeout(400);v.click('#run')
  assert int(v.input_value('#seek'))>0 and not errs,errs
  v.screenshot(path=str(path.with_suffix('.png')))
  print(path)
  c.close();b.close()
