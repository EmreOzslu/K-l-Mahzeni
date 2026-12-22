"""Mobile Chromium regression for automatic hints and the actual Rest Stone notebook."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root=Path(os.getenv('KM_GAME_ROOT',str(Path(__file__).resolve().parents[2])))
page=Path(os.getenv('KM_TIP500_HTML',str(root/'index.html'))).read_text()
if os.getenv('KM_REST_EXIT_SOURCE'):
 new=Path(os.environ['KM_REST_EXIT_SOURCE']).read_text()
 if 'function restExitStep(' not in page:
  lo=new.index('function restExitStep('); hi=new.index('// 511 ·',lo)
  j=page.index('// 511 ·')
  page=page[:j]+new[lo:hi]+page[j:]
  j=page.index("  if(typeof ACTRULE",page.index(" h_tip(){"))
  page=page[:j]+"  h=restExitCard(Z)+h;\n"+page[j:]
i=page.rfind('})();')
assert i>0
page=page[:i]+"window.tipQA500=s=>eval(s);"+page[i:]
url='http://127.0.0.1:37280/'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 for kind in ('web','apk-bridge','apk-no-bridge'):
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
   for cls in ('sovalye','cadi'):
    assert ev(f"P=newPlayer('{cls}','QA');PANEL=null;Z={{kind:'dungeon',floor:2,ff:2,enemies:[{{guard:true}}],inter:[],exitIt:{{hidden:true}}}};DIN457.dom();DIN457.tab='tip';DIN457.ui.classList.add('on');DIN457.render(true);true")
    card=p.locator('[data-rest-exit-step]')
    assert card.get_attribute('data-rest-exit-step')=='warden'
    assert card.inner_text().count('Bekçi')+card.inner_text().count('Warden')>0
    ev("Z.enemies[0].dead=true;Z.inter.push({kind:'gchest'});DIN457.render(true);true")
    assert card.get_attribute('data-rest-exit-step')=='chest'
    ev("Z.inter[0].used=true;Z.exitIt.hidden=false;DIN457.render(true);true")
    assert card.get_attribute('data-rest-exit-step')=='portal'
    ev("Z.kuyu=true;DIN457.render(true);true")
    assert not card.count()
   assert not errors,errors
   print(kind, ': two classes; warden → chest → portal and special-zone omission',flush=True)
