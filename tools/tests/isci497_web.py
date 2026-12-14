"""Craftsmanship comparison with real inventory in built-game Chromium."""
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
   ev("""{const wear=makeGear(10,0,'armor'), hi=makeGear(100,0,'armor');
    P.eq.armor=wear;P.inv=[hi];ITAB='all';BAGF=-1;renderPanel();}true""")
   cell=p.locator('#pBody [data-i="0"]')
   cell.click()
   card=p.locator('.journey497')
   card.locator('summary').click()
   ctext=card.locator('.compare497').inner_text()
   assert '10 → ' in ctext and '100 (+90)' in ctext and '1/6 → 6/6' in ctext,ctext
   assert ev("P.eq.armor.il===10 && P.inv[0].il===100 && P.inv.length===1")
   ev("P.inv[0].unid=true;renderPanel();true")
   assert card.count()==0
   assert not errors,errors
   print(kind,language,': level 10 → 100; slot unchanged; unidentified gear hides comparison',flush=True)
