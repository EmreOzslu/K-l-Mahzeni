"""Built game's mobile HUD after a Quick Delve unlock."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
html=(root/'index.html').read_text()
if os.getenv('KM_SHORTCUT_PREVIEW'):
 for name,old in [('src/js/arayuz/80_mobile.js','80.orig'),('src/js/cekirdek/76_r1.js','76.orig')]:
  before=(Path(os.environ['KM_SHORTCUT_PREVIEW'])/old).read_text().strip()
  assert before in html
  html=html.replace(before,(root/name).read_text().strip(),1)
i=html.rfind('})();')
assert i>0
html=html[:i]+'window.quickHudQA=s=>eval(s);'+html[i:]
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
url='http://127.0.0.1:37280/?lang=tr'
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 for mode in ['web-touch','apk','desktop']:
  mobile=mode!='desktop'
  ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36'+(' KulMahzeniAndroid/1' if mode=='apk' else '') if mobile else 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36'
  with b.new_context(viewport={'width':851,'height':393},has_touch=mobile,is_mobile=mobile,user_agent=ua,service_workers='block') as c:
   c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page()
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
     const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
   errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   p.goto(url,wait_until='domcontentloaded',timeout=45000);p.wait_for_function("typeof quickHudQA==='function'",timeout=30000)
   p.evaluate("""mobile=>quickHudQA(`{P=newPlayer('cadi','QA');MODE='play';Z={kind:'town'};P.maxFloor=7;PANEL=null;
      document.body.classList.toggle('mh9',${mobile});document.body.classList.toggle('mob',${mobile});
      document.body.classList.toggle('hud-mob',${mobile});document.body.classList.toggle('hud-pc',!${mobile});}true`)""",mobile)
   p.wait_for_timeout(1400)
   assert p.locator('#qk9').count()==0 and p.locator('#qkb6').count()==(0 if mobile else 1)
   assert p.locator('#ctx').count()==1
   assert p.evaluate("quickHudQA('typeof quick6')")=='function'
   assert not errors,errors
   print(mode,': shortcut absent on mobile; interaction control and mode retained',flush=True)
