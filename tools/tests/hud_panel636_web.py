"""Compare protected HUD rectangles and hit nodes; exercise real UI flows in Chromium."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
html = (root / 'index.html').read_text()
base = os.getenv('KM_HUD_BASE')
targets = ['joy','joyb','slots','s0','s1','s2','s3','s4','sR','sT','f0','f1','ctx','upq','pka','mmw','mmc','mm','social609','bNet','kmBrorestBadge','kmBrorestToggle','ml17','.k17','drwb10']
url = 'http://127.0.0.1:37636/?lang=tr'
options = dict(args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
if os.environ.get('KM_CHROMIUM'):
 options['executable_path'] = os.environ['KM_CHROMIUM']
init = """const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
const int636=setInterval.bind(window);window.timers636=[];window.setInterval=(f,t,...a)=>{if(typeof f==='function'&&['position'].includes(f.name)||typeof f==='function'&&f.toString().includes('DRW10.on'))window.timers636.push(f);return int636(f,t,...a);};
localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');"""
setup = """(()=>{for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO'))if(e.id!=='panel')e.style.setProperty('display','none','important');
 MODE='play';P=newPlayer('sovalye','QA');Z=TOWN;calcStats();
 document.querySelector('#hud').classList.remove('hide');hudLayout();
 for(const f of XTICK)if(f.toString().includes('ML17.el.id'))f(.016);for(const f of timers636)f();return true})()"""
coords = """ids=>Object.fromEntries(ids.map(id=>{const e=(id.startsWith('.')?document.querySelector(id):document.getElementById(id));if(!e)return[id,null];const r=e.getBoundingClientRect(),cs=getComputedStyle(e);
 const hit= r.width&&r.height&&r.x+r.width/2>=0&&r.y+r.height/2>=0 ? document.elementFromPoint(r.x+r.width/2,r.y+r.height/2):null;
 return [id,[[r.x,r.y,r.width,r.height].map(n=>Math.round(n*10)/10),cs.visibility,cs.pointerEvents,hit?.closest('[id]')?.id??null]];
 }))"""
def check(browser,code,width,height,mobile,active):
 i=code.rfind('})();')
 code=code[:i]+'window.hudQA636=s=>eval(s);'+code[i:]
 ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36' if mobile else None
 kw=dict(viewport={'width':width,'height':height},has_touch=mobile,is_mobile=mobile,service_workers='block')
 if ua:kw['user_agent']=ua
 with browser.new_context(**kw) as c:
  c.route('**/*',lambda r:r.fulfill(body=code,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
  c.route_web_socket('**/*',lambda _:None)
  p=c.new_page();p.set_default_timeout(6500);err=[];p.on('pageerror',lambda e:err.append(str(e)))
  p.add_init_script(init);p.goto(url,wait_until='domcontentloaded',timeout=60000)
  p.wait_for_function("typeof hudQA636==='function'")
  ev=lambda s:p.evaluate('s=>hudQA636(s)',s)
  assert ev(setup)
  p.add_style_tag(content=':is(#hud,#hud *,#touch,#joy,#joyb,#ml17,#ml17 *,#social609,#social609 *,#drwb10){animation:none!important;transition:none!important}')
  p.wait_for_timeout(950)
  ev('hudLayout();BTN606.apply()')
  p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
  original=p.evaluate(coords,targets)
  assert any(original.get(id) and original[id][0][2]>0 for id in ['s0','mmc']),original
  if not active:return original
  if mobile and height>width:
   # The released phone requires landscape. Verify the guard and HUD A/B only.
   assert p.locator('#kmRotate87').is_visible()
   return original
  assert ev("openNpc('smith');PANEL==='npc'")
  panel=p.locator('#panel');tabs=panel.locator('#pTabs > .tab')
  p.locator('#panel').evaluate("e=>Promise.all(e.getAnimations().filter(a=>a.effect.getTiming().iterations===1).map(a=>a.finished))")
  assert tabs.count()==5,(tabs.all_text_contents(),panel.locator('#pBody').inner_text()[:350])
  assert panel.get_attribute('data-ui636')=='npc'
  assert tabs.first.get_attribute('aria-pressed')=='true'
  if mobile:
   bounds=tabs.evaluate_all("ns=>ns.map(x=>{const r=x.getBoundingClientRect();return [r.left,r.right,r.height]})")
   assert all(l>=-1 and r<=width+1 and h>=44 for l,r,h in bounds),(width,bounds)
  last=panel.locator('#pTabs .tab[data-tab="sell"]')
  def tap_here(loc):
   box=loc.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
   assert loc.evaluate('(el,p)=>el.contains(document.elementFromPoint(...p))',[x,y]),loc.evaluate('el=>el.outerHTML')
   p.touchscreen.tap(x,y)
  if mobile:tap_here(last)
  else:last.click()
  assert last.get_attribute('aria-pressed')=='true'
  last.focus();ev('renderPanel()')
  assert p.evaluate("document.activeElement?.dataset?.tab==='sell'")
  close=panel.locator('#pClose')
  if mobile:
   assert close.bounding_box()['height']>=44
   tap_here(close)
  else:close.click()
  assert ev("!PANEL")
  ev("openPanel('set')")
  assert panel.get_attribute('data-ui636')=='set'
  ev("closePanel();openPanel('inv')")
  assert panel.get_attribute('data-ui636')=='inv'
  assert not err,err
  return original

with sync_playwright() as w,w.chromium.launch(**options) as b:
 for width,height,mob in [(568,320,True),(640,360,True),(851,393,True),(393,851,True),(1024,768,True),(1440,900,False)]:
  actual=check(b,html,width,height,mob,True)
  if base:
   expected=check(b,Path(base).read_text(),width,height,mob,False)
   assert actual==expected,{k:(expected[k],actual[k]) for k in actual if actual[k]!=expected[k]}
  checked='orientation guard, protected HUD' if mob and height>width else 'panels, tab focus, protected HUD'
  print(f'{width}×{height}: '+checked+(' A/B' if base else ''),flush=True)
