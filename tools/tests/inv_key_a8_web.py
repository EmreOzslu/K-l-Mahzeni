"""Inventory disclosure and accessible labels in built-game Chromium."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root=Path.cwd() if os.getenv("KM_INVK_PATCH") else Path(__file__).resolve().parents[2]
page=Path(os.getenv('KM_INVK_HTML',str(root/'index.html'))).read_text()
if os.getenv('KM_INVK_PATCH'):
 old=Path('src/js/cekirdek/68_guard.js').read_text()
 new=Path(os.environ['KM_INVK_PATCH']).read_text()
 if new not in page:
  assert old in page
  page=page.replace(old,new,1)
i=page.rfind('})();')
assert i>0
page=page[:i]+"window.tipQA500=s=>eval(s);"+page[i:]
url='http://127.0.0.1:37280/'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 for kind,language in (('web','en'),('web','tr'),('apk-bridge','en'),('apk-no-bridge','tr')):
  url='http://127.0.0.1:37280/?lang='+language
  native=kind!='web'
  ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'+(' KulMahzeniAndroid/1' if native else '')
  with b.new_context(viewport={'width':851,'height':393},has_touch=native,is_mobile=native,user_agent=ua,service_workers='block') as c:
   c.route('**/*',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page()
   if kind=='apk-bridge':p.add_init_script('window.KMAndroid={setOrientation(){},vibrate(){},systemLocales(){return "tr-TR"}}')
   p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
   errors=[];p.on('pageerror',lambda e:errors.append(e.stack or str(e)))
   p.goto(url,wait_until='domcontentloaded',timeout=45000)
   p.wait_for_function("typeof tipQA500==='function'",timeout=12000)
   ev=lambda s:p.evaluate('s=>tipQA500(s)',s)
   ev("""P=newPlayer('sovalye','QA');MODE='play';for(const id of OV_IDS)document.querySelector(id)?.classList.add('hide');openPanel('inv');true""")
   gear=p.locator('.bar14 .g14');menu=p.locator('#invFilters14')
   assert gear.get_attribute('aria-label')==('Filter and sort' if language=='en' else 'Filtre ve sıralama')
   assert gear.get_attribute('aria-controls')=='invFilters14'
   assert gear.get_attribute('aria-expanded')=='false'
   assert p.locator('.bar14 [data-bulk="smart"]').get_attribute('aria-label')==('Smart equip' if language=='en' else 'Akıllı kuşan')
   gear.evaluate('e=>e.onclick()')
   assert gear.get_attribute('aria-expanded')=='true'
   assert menu.evaluate('e=>e.classList.contains("on")')
   filter_btn=menu.locator('[data-bf="2"]')
   filter_btn.focus()
   p.wait_for_function("tipQA500(\"ctx131()?.id==='panel'\")",timeout=5000)
   ev("GSHOW.set($('#panel'),performance.now()+4000);true")
   assert ev("gBlocked($('#invFilters14 [data-bf=\"2\"]'))")
   filter_btn.dispatch_event('click',{'detail':1,'bubbles':True,'cancelable':True})
   assert ev('BAGF')==-1
   filter_btn.press('Enter')
   assert filter_btn.evaluate('e=>document.activeElement===e')
   sort_btn=menu.locator('[data-bs="il"]')
   sort_btn.focus()
   sort_btn.press('Space')
   assert ev('BAGS')=='il' and sort_btn.evaluate('e=>e===document.activeElement')

   assert filter_btn.get_attribute('aria-pressed')=='true'
   assert ev('BAGF')==2
   assert gear.get_attribute('aria-expanded')=='true'
   assert menu.evaluate('e=>e.classList.contains("on")')
   ev("closePanel();openPanel('inv');true")
   assert gear.get_attribute('aria-expanded')=='false'
   assert not errors,errors
   print(kind,': early pointer blocked; Enter and Space work with guard active',flush=True)
