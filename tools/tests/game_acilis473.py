"""Mobile Chromium: visible 12-second menu to town loading."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_BOSS_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
old=(Path(os.environ['_UNUSED_START_BASE']).read_text() if os.getenv('_UNUSED_START_BASE') else None)
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionResetError):pass
args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
options={'args':args}
if os.getenv('KM_CHROMIUM'):options['executable_path']=os.environ['KM_CHROMIUM']
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as server, sync_playwright() as playwright:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{server.server_port}/'
 with playwright.chromium.launch(**options) as browser:
  for original in filter(lambda x:x is not None,[old,fixed]):
   baseline=original is old
   end=original.rfind('})();');page=original[:end]+"window.startQA=s=>eval(s);"+original[end:]
   native=os.getenv('KM_START_NATIVE')=='1'
   ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'+(' KulMahzeniAndroid/1' if native else '')
   with browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,user_agent=ua,service_workers='block') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/anim/' in r.request.url or '/assets/artbook/' in r.request.url) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    if native:p.add_init_script("window.KMAndroid={setOrientation(){},vibrate(){}}")
    p.route(url+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
    p.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    p.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
    p.wait_for_function("()=>typeof startQA==='function'")
    ev=lambda s:p.evaluate('s=>startQA(s)',s)
    ev("window.drawRestQA=render;render=()=>{};renderer.compile=()=>{};true")
    p.locator('#bNew').click(timeout=15000)
    p.locator('#cName').fill('Yükleme Provası')
    ev("SHIP176.pass=1;true")
    def ready(expr,timeout=20000):
     p.wait_for_function("s=>startQA(s)",arg=expr,polling=90,timeout=timeout)
    def through(button,before,label):
     p.locator(button).evaluate('el=>{window.entryAt473=performance.now();el.onclick();}')
     ready("!document.getElementById('kmWellLoad297')?.hidden&&document.getElementById('kmWellLoad297')?.dataset.start==='1'")
     assert ev("MODE")==before
     card=p.locator('#kmWellLoad297')
     assert label in card.locator('small').text_content()
     ready("!!document.querySelector('#kmWellLoad297 p')?.textContent&&!document.querySelector('#kmWellLoad297 p').hidden",4000)
     assert 'Kül Kuyusu' in card.locator('p').text_content()
     ready("MODE==='play'&&Z===TOWN&&document.getElementById('kmWellLoad297').hidden")
     assert ev("performance.now()-window.entryAt473")>=11950
     assert ev("loadSave()?.name")== 'Yükleme Provası'
    through('#cGo','create','Yeni oyun')
    p.reload(wait_until="domcontentloaded",timeout=45000)
    ready("typeof MODE!=='undefined'&&MODE==='title'")
    ev("render=()=>{};renderer.compile=()=>{};true")
    through('#bCont','title','Kayıttan devam')
    ev("tip('Deneme ipucu');res6Offer();true")
    assert ev("!!document.documentElement.classList.contains('native-apk472')")==native
    assert ev("!!document.getElementById('xtip')")== (not native)
    assert ev("!document.getElementById('res6')&&!!document.getElementById('bCk')&&!!document.getElementById('bCont')")
    state=ev("""(()=>{const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;width:100px';d.textContent='Meydan Sunağı';
      document.body.appendChild(d);labelPlace08(d,50,60);const w=d.getBoundingClientRect().width;d.remove();return w;})()""")
    assert abs(state-60)<.01,state
    assert not errors,errors
    print('mobile Chromium: new game and saved game both passed entry card to town',flush=True)
