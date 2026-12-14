"""Combo and route clarity inside the built Rest Stone notebook."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root=Path.cwd() if os.getenv("KM_REST_READY_PATCH") else Path(__file__).resolve().parents[2]
page=Path(os.getenv('KM_REST_READY_HTML',str(root/'index.html'))).read_text()
if os.getenv('KM_REST_READY_PATCH'):
 old=Path('src/js/x/457_dinlenme_tasi.js').read_text()
 new=Path(os.environ['KM_REST_READY_PATCH']).read_text()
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
  with b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,user_agent=ua,service_workers='block') as c:
   c.route('**/*',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page()
   if kind=='apk-bridge':p.add_init_script('window.KMAndroid={setOrientation(){},vibrate(){},systemLocales(){return "tr-TR"}}')
   p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
   errors=[];p.on('pageerror',lambda e:errors.append(e.stack or str(e)))
   p.goto(url,wait_until='domcontentloaded',timeout=45000)
   p.wait_for_function("typeof tipQA500==='function'",timeout=12000)
   ev=lambda s:p.evaluate('s=>tipQA500(s)',s)
   p.wait_for_function("typeof tipQA500==='function'",timeout=12000)
   ev("""P=newPlayer('cadi','QA');MODE='play';PANEL=null;P.load=['c_buzhalka','c_kivilcim','c_atestopu','c_kivilcim'];
    Z={kind:'dungeon',floor:2,ff:2};
    DIN457.dom();DIN457.render();DIN457.ui.classList.add('on');true""")
   p.locator('#rest457 [data-t="cb"]').evaluate('e=>e.click()')
   combos=p.locator('[data-combo-ready]')
   assert combos.count()==10
   ready=p.locator('[data-combo-ready="true"]')
   assert ready.count()==3,(ready.count(),combos.all_inner_texts())
   assert combos.first.get_attribute('data-combo-ready')=='true'
   steam=ready.nth(0)
   assert steam.locator('li').count()==2
   brittle=ready.nth(1)
   assert brittle.locator('li').count()==1 and '18' in brittle.inner_text()
   assert ('Frost Nova → Spark Bolt' if language=='en' else 'Buz Halkası → Kıvılcım Oku') in brittle.inner_text()
   assert ready.nth(2).locator('li').count()==2
   assert not p.locator('#xtip.on').count()
   ev("""P.load=['s_kalkan','s_yarma','s_ezici'];DIN457.render(true);true""")
   assert ready.count()==2
   assert ready.nth(0).locator('li').count()==2 and ready.nth(1).locator('li').count()==2
   ev("""P.x=2;P.z=3;DIN457.station={r:{x:1,y:1,w:4,h:4}};true""")
   p.locator('#rest457 [data-t="tip"]').evaluate('e=>e.click()')
   route=p.locator('[data-route507]')
   assert route.count()==1
   assert ('safe room now' if language=='en' else 'güvenli odadasın') in route.inner_text()
   points=route.locator('strong').all_inner_texts()
   vals=[int(''.join(i for i in point if i.isdigit())) for point in points]
   assert vals==sorted(vals) and 25 in vals
   ev("Z.floor=Z.ff=50;DIN457.render(true);true")
   assert ('No further targets' if language=='en' else 'başka hedef yok') in route.inner_text()
   ev("Z.kuyu=true;DIN457.render(true);true")
   assert not route.count()
   assert not errors,errors
   print(kind,language,': exact combo matches, route, no automatic tip',flush=True)
