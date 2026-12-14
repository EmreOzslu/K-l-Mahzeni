"""Clipboard reporting in the built FPS black-box dialog (Chromium)."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root=Path.cwd() if os.getenv("KM_KUTU_PATCH") else Path(__file__).resolve().parents[2]
page=Path(os.getenv('KM_KUTU_HTML',str(root/'index.html'))).read_text()
if os.getenv('KM_KUTU_PATCH'):
 old=Path('src/js/x/70_kutu.js').read_text()
 new=Path(os.environ['KM_KUTU_PATCH']).read_text()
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
   ev("""P=newPlayer('sovalye','QA');MODE='play';for(const id of OV_IDS)document.querySelector(id)?.classList.add('hide');PANEL='set';renderPanel();document.querySelector('.kb70r button').click();Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>{window.qaReport=t}}});true""")
   button=p.locator('[data-k70="c"]');status=p.locator('[data-k70-status]')
   assert p.locator('#rcO .kb70 pre').evaluate('el=>getComputedStyle(el).userSelect')=='text'
   button.click() if not native else button.evaluate('el=>el.onclick()')
   p.wait_for_function("document.querySelector('[data-k70-status]').textContent==='Kopyalandı'",timeout=4000)
   assert 'Henüz veri yok' in p.evaluate('window.qaReport')
   ev("""document.execCommand=()=>false;navigator.clipboard.writeText=async()=>{throw Error('blocked')};true""")
   button.click() if not native else button.evaluate('el=>el.onclick()')
   p.wait_for_function("document.querySelector('[data-k70-status]').textContent.includes('Otomatik kopyalanamadı')")
   assert 'Henüz veri yok' in p.evaluate('window.getSelection().toString()')
   ev("document.execCommand=cmd=>cmd==='copy';true")
   button.click() if not native else button.evaluate('el=>el.onclick()')
   p.wait_for_function("document.querySelector('[data-k70-status]').textContent==='Kopyalandı'",timeout=4000)
   assert not p.evaluate('window.getSelection().toString()')
   ev("Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true});true")
   button.click() if not native else button.evaluate('el=>el.onclick()')
   p.wait_for_function("document.querySelector('[data-k70-status]').textContent==='Kopyalandı'",timeout=4000)
   p.locator('[data-k70="x"]').evaluate('el=>el.onclick()')
   assert p.locator('#rcO').evaluate('e=>e.classList.contains("hide")')
   assert not errors,errors
   print(kind,': confirmed copy, denied, fallback, unavailable API, close pass',flush=True)
