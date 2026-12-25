"""Actual settings panel on narrow Android landscape and desktop; saved values unchanged until changed."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
html=(Path(__file__).resolve().parents[2]/'index.html').read_text()
end=html.rfind('})();');html=html[:end]+"window.setQA537=s=>eval(s);"+html[end:]
url='http://127.0.0.1:37307/?lang=tr'
opt={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opt['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opt) as b:
 for phone in (True,False):
  ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36 KulMahzeniAndroid/1' if phone else 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36'
  width,height=(568,320) if phone else (1440,900)
  with b.new_context(viewport={'width':width,'height':height},has_touch=phone,is_mobile=phone,user_agent=ua,service_workers='block') as c:
   c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)))
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,shake:true}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
   if phone:p.add_init_script('window.KMAndroid={setOrientation(){},vibrate(){},systemLocales(){return "tr-TR"}}')
   p.goto(url,wait_until='domcontentloaded',timeout=45000);p.wait_for_function("typeof setQA537==='function'")
   ev=lambda s:p.evaluate('s=>setQA537(s)',s)
   ev("""for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7'))if(e.id!=='panel')e.style.setProperty('display','none','important');
      MODE='play';P=newPlayer('sovalye','QA');Z=TOWN;document.querySelector('#hud').classList.remove('hide');hudLayout();true""")
   p.locator('#bSet').evaluate('el=>el.click()')
   panel=p.locator('#pBody[data-settings537]')
   panel.wait_for()
   tabs=panel.locator('.tabs15 [data-st]')
   assert tabs.count()==6 and panel.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
   assert all(0<=x<=width+1 for x in tabs.evaluate_all('es=>es.flatMap(e=>[e.getBoundingClientRect().left,e.getBoundingClientRect().right])'))
   g=tabs.locator('xpath=..').locator('[data-st="gorsel"]')
   if phone:g.tap()
   else:g.click()
   assert g.get_attribute('aria-pressed')=='true'
   assert panel.locator('[data-fps1112]').count()==2 and panel.locator('[data-set^="q:"],[data-hz],[data-net132]').count()==0
   g.focus();p.keyboard.press('ArrowRight')
   assert ev("document.activeElement.dataset.st==='ses'&&ST15.tab==='ses'"),ev("JSON.stringify([document.activeElement.outerHTML.slice(0,120),ST15.tab,[...document.querySelectorAll('#pBody .tabs15 [data-st]')].map(e=>e.dataset.st)])")
   search=panel.locator('.sq26 input')
   search.fill('sarsıntı')
   toggle=panel.locator('[data-shk110]')
   toggle.wait_for()
   toggle.focus();p.keyboard.press('Home')
   assert ev("SET.shkM===0&&JSON.parse(localStorage.getItem('km2set')).shkM===0")
   search=panel.locator('.sq26 input')
   search.focus();p.keyboard.press('Escape')
   assert search.input_value()=='' and ev("PANEL==='set'")
   assert not err,err
   print(width,height,'6 categories, keyboard focus, cross-category search and persisted setting',flush=True)
