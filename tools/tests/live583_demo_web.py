"""Entry smoke on actual packaged public HTML, with production CSP and assets."""
import os,threading,time
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from playwright.sync_api import sync_playwright
package=Path(os.environ['ASH_PACKAGE']); html=(package/'index.html').read_text()
assert "Content-Security-Policy" in html and "const KM2D=" in html and "const LIVE583=" in html
ix=html.rfind('})();',0,html.rfind('</script>',0,html.rfind('<script defer src="/km-version.js"')))
assert ix>0
# Diagnostic probe is plain inline code, not eval. No change to security headers.
html=html[:ix]+'''window.ashLive583=()=>LIVE583.inspect();
window.ashPrep583=()=>{renderer.compile=()=>{};SET.k21cin=false;return MODE};
window.ashMode583=()=>[MODE,Z?.kind,P?.cls];
window.ashShipSkip583=()=>{if(SHIP176.active)shipFinish176();return MODE};
'''+html[ix:]
class Server(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Server,directory=package)) as s,sync_playwright() as w:
 threading.Thread(target=s.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{s.server_port}/'
 opts={'args':['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']}
 if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 with w.chromium.launch(**opts) as b:
  c=b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block')
  assetOK=lambda u:'/assets/' not in u or any(k in u for k in ('/assets/live583/','/assets/hero/','/assets/hareket/','/assets/anim/q_'))
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and assetOK(r.request.url) else r.abort())
  c.route_web_socket('**/*',lambda _:None)
  p=c.new_page(); errs=[]
  p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
  p.add_init_script("""localStorage.setItem('d2v1:km2set',JSON.stringify({q:'low',sound:true,sfxVol:.8}));localStorage.setItem('d2v1:km_s1_seen','1');localStorage.setItem('d2v1:km_exp77','3');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
  def wait(js,seconds):
   until=time.monotonic()+seconds
   while time.monotonic()<until:
    if p.evaluate(js):return
    p.wait_for_timeout(125)
   raise AssertionError((js,p.evaluate("[typeof ashLive583,typeof ashMode583,typeof ashMode583==='function'&&ashMode583(),typeof ashLive583==='function'&&ashLive583()]"),errs))
  p.goto(origin+'?lang=tr' ,wait_until='domcontentloaded',timeout=60000)
  wait("typeof ashLive583==='function'",7.0)
  assert p.evaluate('ashLive583().families')==72
  p.evaluate('ashPrep583()')
  p.locator('#bNew').click(timeout=12000)
  p.locator('#cName').fill('Taro')
  p.locator('#clsCards [data-cls=sovalye]').evaluate('el=>el.click()')
  p.locator('#cGo').click(timeout=5000)
  wait("['ship176','play'].includes(ashMode583()[0])",20)
  p.evaluate('ashShipSkip583()')
  wait("ashMode583()[0]==='play'&&ashMode583()[1]==='town'",15.0)
  wait("ashLive583().ready.includes('decision')&&ashLive583().ready.includes('interface')",12.0)
  old=p.evaluate('ashLive583().count')
  p.keyboard.press('Space')
  wait("!!ashLive583().count.ui_reject",3.0)
  p.keyboard.press('i')
  wait("!!ashLive583().count.ui_panel_open",3.0)
  out=p.evaluate('ashLive583()')
  assert not out['err'] and not errs,(out,errs)
  print('Public CSP intact, real new-game and town input/UI feedback passed',out,flush=True)
