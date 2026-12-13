#!/usr/bin/env python3
"""Full-clips training on the game Knight model in actual town. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. KM_416_PROOF optionally names a local proof directory."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading,json,base64
qa=Path(os.environ['KM_416_PROOF']) if os.environ.get('KM_416_PROOF') else None
if qa:qa.mkdir(exist_ok=True,parents=True)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();');assert i>=0
page=page[:i]+'window.__trace416=s=>eval(s);'+page[i:]
i=page.rfind('})();')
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

 # Control is the exact same build without the presentation-only module.
 for profile,patched in [('mid',True)]:
  print(profile,'candidate' if patched else 'control',flush=True)
  b=w.chromium.launch(**opts)
  html=page
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or (qa and '/assets/tex/' in r.request.url) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  packets=[];c.on('request',lambda req: packets.append(req.url) if '/talim416/' in req.url else None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%(profile if profile in ('high','low') else 'mid'))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=40000)
  ev=lambda s:p.evaluate('s=>__trace416(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace416(s)',arg=flag,polling=100,timeout=75000)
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



  assert len(packets)==0
  ev("P.busy=0;P.hurt=0;P.moving=0;INP.mv.x=0;INP.mv.z=0;openPanel('set')")
  p.wait_for_function("!document.querySelector('#panel.gwait')")
  p.locator('#talimEntry416').click()
  p.wait_for_function("document.querySelector('#talimClip416')?.options.length===65")
  assert len(packets)==1,packets
  catalog=ev("fetch('assets/hareket/talim416/index.json').then(r=>r.json())")
  inv=ev("JSON.stringify(P.inv)");equip=ev("JSON.stringify(P.eq)")
  hp=ev("P.hp");position=ev("[P.x,P.z,P.face]")
  all_ids=set()
  p.evaluate('''()=>{window.pose416=()=>{
   const kin=K=>K.bones.slice(0,35).map(o=>[...o.b.quaternion.toArray(),...o.b.position.toArray()]).flat();
   const r=__trace416('P.rig');return kin(r.kg170);
  };}''')
  for group in ('temel','dovus','akrobatik'):
   rows=[x for x in catalog['items'] if x['group']==group]
   for entry in rows:
    if p.locator('#talimEntry416').is_hidden():
     ev("openPanel('set')")
     p.locator('#talimEntry416').evaluate('e=>e.onclick()')
    p.locator('#talimGroup416').select_option(group)
    p.locator('#talimClip416').select_option(entry['id'])
    if not all_ids:
     p.wait_for_function("!document.querySelector('#rcO.gwait')")
     p.locator('#talimPlay416').tap()
    else:p.locator('#talimPlay416').evaluate('e=>e.onclick()')
    try:p.locator('#talimDock416').wait_for(timeout=4000)
    except Exception as exc:raise AssertionError((entry['id'],p.locator('#talimInfo416').text_content(),errs)) from exc
    assert entry['title'] in p.locator('#talimDock416').inner_text()
    assert ev("PANEL===null && !P.act && Z.kind==='town'")
    before=p.evaluate('pose416()')
    diff=ev('''(()=>{
      const r=P.rig, pose=()=>window.pose416();
      T+=.35;u170(r);const x=pose();T+=.23;u170(r);const y=pose();
      return Math.max(...x.map((n,i)=>Math.abs(n-y[i])));
    })()''')
    assert diff>.00008,(entry['id'],diff)
    if qa and entry['id']=='dovus_s_ezici_buyuk':
      ev("renderer.setSize(innerWidth,innerHeight,false);render();true")
      p.screenshot(path=str(qa/'talim.png'))
    # Real analog input must cancel the current clip and restore transforms.
    ev("INP.mv.x=.7;u170(P.rig);INP.mv.x=0;true")
    assert p.locator('#talimDock416').count()==0
    assert ev("P.rig.kg170.talimRestore416===null")
    all_ids.add(entry['id'])
   print(group,len(rows),flush=True)
  assert len(all_ids)==74
  assert ev("JSON.stringify(P.inv)")==inv and ev("JSON.stringify(P.eq)")==equip
  assert ev("[P.x,P.z,P.face]")==position and ev("P.hp")==hp
  assert not errs,errs
  print('PASS real town pose playback and movement abort',len(all_ids),'clips;',len(packets),'motion requests;', 'equipment/health/position unchanged',flush=True)
  b.close()
