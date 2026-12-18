"""Exercise the actual mobile item panel against generated game HTML."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
html=(root/'index.html').read_text()
end=html.rfind('})();')
html=html[:end]+"window.qa497=s=>eval(s);"+html[end:]
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as pw,pw.chromium.launch(**opts) as b:
 ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
 c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,user_agent=ua,service_workers='block')
 c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.is_navigation_request() else r.abort())
 c.route_web_socket('**/*',lambda _:None)
 p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 p.add_init_script("const rf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:rf(cb);")
 p.goto('http://item-test.invalid/?lang=tr',wait_until='domcontentloaded',timeout=45000)
 p.wait_for_function("()=>typeof qa497==='function'")
 p.evaluate("""()=>qa497(`(()=>{
  P=newPlayer('sovalye','Prova',0);P.lvl=99;P.eq.armor=makeGear(25,1,'armor');P.eq.armor.unid=false;
  Z=TOWN||{kind:'town'};P.inv=[makeGear(60,1,'armor')];P.inv[0].unid=false;
  openPanel('inv');return true;
 })()`)""")
 p.wait_for_timeout(650)
 p.locator('#pBody button[data-i="0"]').first.tap(timeout=5000)
 route=p.locator('.journey497').first
 assert route.locator('summary').inner_text()=='İşçilik rotası 4/6 · Kuşanılı: 2/6'
 assert not route.locator('.steps497').is_visible()
 route.locator('summary').tap()
 assert route.locator('.steps497').is_visible()
 assert route.locator('[aria-current]').inner_text()=='60'
 assert 'Eşya sv 80' in route.inner_text()
 assert not errs,errs
 print('PASS native inventory tap, 4/6 versus 2/6, collapsed and expanded steps',flush=True)
