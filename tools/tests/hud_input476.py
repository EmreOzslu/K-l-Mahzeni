"""CDP trusted gameplay input regression: web tablet, APK, ordinary desktop."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright
root=Path(os.environ.get('KM_HUD_ROOT',Path(__file__).resolve().parents[2]))
assets=Path(os.environ.get('KM_BOSS_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
if os.getenv('KM_HUD_SOURCE'):
 old=(root/'src/js/arayuz/09b_hud.js').read_text();new=Path(os.environ['KM_HUD_SOURCE']).read_text()
 if new not in fixed:
  assert old in fixed
  fixed=fixed.replace(old,new,1)
end=fixed.rfind('})();');fixed=fixed[:end]+"window.hudQA476=s=>eval(s);"+fixed[end:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionResetError):pass
args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
options={'args':args}
if os.getenv('KM_CHROMIUM'):options['executable_path']=os.environ['KM_CHROMIUM']
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as server,sync_playwright() as pw:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{server.server_port}/'
 with pw.chromium.launch(**options) as browser:
  for mode in os.getenv('KM_HUD_MATRIX','web,apk,desktop,hybrid').split(','):
   web=mode=='web';apk=mode=='apk';hybrid=mode=='hybrid'; width,height=(1194,834) if web else (851,393) if apk else (1280,850)
   ua='Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1' if web else 'Mozilla/5.0 (Linux; Android 14; Pixel) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36 KulMahzeniAndroid/1' if apk else None
   params=dict(viewport={'width':width,'height':height},has_touch=web or apk or hybrid,is_mobile=web or apk,service_workers='block')
   if ua:params['user_agent']=ua
   with browser.new_context(**params) as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/anim/' in r.request.url or '/assets/artbook/' in r.request.url) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    if apk:c.add_init_script("window.KMAndroid={setOrientation(){},vibrate(){}}")
    c.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,startLoad473:false,kb12:{KeyW:'KeyU'}}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    page=c.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
    page.route(url+'?lang=tr',lambda r:r.fulfill(body=fixed,content_type='text/html; charset=utf-8'))
    page.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
    page.wait_for_function("typeof hudQA476==='function'")
    ev=lambda s:page.evaluate('s=>hudQA476(s)',s)
    ev("render=()=>{};renderer.compile=()=>{};SHIP176.pass=1;intro27Start=done=>{if(done)done();return true;};true")
    page.locator('#bNew').click(timeout=15000)
    page.locator('#cName').fill('HUD Provası')
    page.locator('#cGo').evaluate('el=>el.onclick()')
    page.wait_for_function("hudQA476(\"MODE==='play'&&Z===TOWN\")",timeout=20000)
    ev("if(IN27.on)end27();true")
    def expect(which):
     assert ev("HMODE")==which,(mode,ev("HMODE"),which)
     assert page.locator(f'body.hud-{which}').count()==1
     assert ev("$('#hud').classList.contains('touch')")== (which=='mob')
    expect('mob' if web or apk or hybrid else 'pc')
    page.keyboard.press('KeyU') # remapped real gameplay key
    expect('mob' if apk else 'pc')
    ev("window.dispatchEvent(new PointerEvent('pointerdown',{pointerType:'touch',bubbles:true}));true")
    expect('mob' if apk else 'pc')
    if web or apk or hybrid:
     xy=page.evaluate("()=>{for(const y of [.48,.55,.70,.30,.82,.14])for(const x of [.19,.25,.34,.12,.48]){const a=Math.round(innerWidth*x),b=Math.round(innerHeight*y);if(document.elementFromPoint(a,b)?.id==='touch')return [a,b];}return null;}")
     assert xy, (ev("document.body.className+' '+getComputedStyle($('#touch')).visibility"),page.evaluate("()=>document.elementFromPoint(innerWidth*.23,innerHeight*.45)?.outerHTML.slice(0,400)"))
     x,y=xy
     if hybrid:assert not ev('MOBILE')
     assert page.evaluate('([x,y])=>document.elementFromPoint(x,y).id',[x,y])=='touch'
     cdp=c.new_cdp_session(page)
     def touch(kind,x,y):
      cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[] if kind=='touchEnd' else [{'x':x,'y':y,'id':1}]})
     touch('touchStart',x,y)
     expect('mob')
     assert ev("!!INP.joy&&$('#joy').style.display==='block'")
     touch('touchMove',x+42,y)
     assert ev("INP.joy?.vx")>.2
     touch('touchEnd',x+42,y)
     assert not ev("INP.joy")
     expect('mob')
     page.keyboard.press('KeyU')
     expect('mob' if apk else 'pc')
     page.touchscreen.tap(width*.23,height*.45)
     expect('mob')
     page.mouse.click(width*.23,height*.45)
     expect('mob' if apk else 'pc')
    assert not errs,errs
    print(mode, 'trusted modality PASS',flush=True)
