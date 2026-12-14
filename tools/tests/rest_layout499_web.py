"""Playwright mobile touch flow on real generated floors and native interaction."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright

root=Path(os.getenv("KM_REST_ROOT",str(Path(__file__).resolve().parents[2])))
assets=Path(os.getenv('KM_REST_ASSET_ROOT',str(root)))
fixed=Path(os.getenv('KM_REST_HTML',str(root/'index.html'))).read_text()
if os.getenv('KM_REST_LAYOUT_PATCH'):
 oldsrc=(root/'src/js/x/457_dinlenme_tasi.js').read_text()
 newsrc=Path(os.environ['KM_REST_LAYOUT_PATCH']).read_text()
 if newsrc not in fixed:
  assert oldsrc in fixed
  fixed=fixed.replace(oldsrc,newsrc,1)
profile=os.getenv('KM_REST_PROFILE','mobile')
cls=os.getenv('KM_REST_CLASS','sovalye')
mobile=profile!='desktop'
ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'+(' KulMahzeniAndroid/1' if profile=='apk' else '') if mobile else 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36'

old=(Path(os.environ['KM_REST_BASE']).read_text() if os.getenv('KM_REST_BASE') else None)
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
   end=original.rfind('})();');page=original[:end]+"window.restQA=s=>eval(s);"+original[end:]
   with browser.new_context(viewport={'width':851,'height':393} if mobile else {'width':1440,'height':900},has_touch=mobile,is_mobile=mobile,user_agent=ua,service_workers='block') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/anim/' in r.request.url or '/assets/artbook/' in r.request.url) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.route(url+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
    p.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    p.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
    p.wait_for_function("()=>typeof restQA==='function'")
    ev=lambda s:p.evaluate('s=>restQA(s)',s)
    ev("window.drawRestQA=render;render=()=>{};renderer.compile=()=>{};true")
    p.locator('#bNew').click(timeout=15000)
    card=p.locator(f'[data-cls="{cls}"]')
    assert card.get_attribute('aria-pressed')=='true' or cls=='cadi'
    if cls=='cadi':
     p.wait_for_timeout(650)
     card.tap() if mobile else card.click()
    assert card.get_attribute('aria-pressed')=='true'
    p.locator('#cName').fill('Taş Provası')
    ev("SHIP176.pass=1;true")
    p.locator('#cGo').evaluate('el=>el.onclick()')
    p.wait_for_function("()=>restQA(\"MODE==='play'&&Z===TOWN\")",polling=100,timeout=20000)
    assert ev('P.cls')==cls
    ev('SET.k21cin=false;true')
    activate=lambda locator:locator.tap(timeout=9000) if mobile else locator.click(timeout=9000)
    def floor(n):
     ev(f'enterFloor({n},4242);true')
     p.wait_for_function(f'()=>restQA("Z.kind===\\\'dungeon\\\'&&Z.floor==={n}")',polling=100,timeout=20000)
    # Real seeded ordinary dungeon with a legacy rest corner.
    corner=None
    for n in [1,6,11,16]:
     floor(n)
     corner=ev("Z.rooms.find(q=>q.w1k==='nefes'&&q.w1fire)?.w1fire||null")
     if corner:break
    assert corner,('missing natural camp',errors)
    ev("""(()=>{const r=Z.rooms.find(q=>q.w1k==='nefes'&&q.w1fire),f=r.w1fire;P.x=f.x;P.z=f.z;for(const e of Z.enemies)if(Math.hypot(e.x-P.x,e.z-P.z)<8)e.dead=true;return true;})()""")
    if baseline:
     p.wait_for_function("!document.body.classList.contains('rest457')&&getComputedStyle(document.querySelector('#hud')).opacity!=='0'")
     assert not p.locator('#rest457.on').count()
     assert ev("Z.inter.filter(i=>i.kind==='rest457').length")==0
     print('before: natural Güvenli Köşe has fire, but no stone or interaction',flush=True)
     continue
    def touch_and_rest(corner):
     p.wait_for_function("()=>restQA(\"!!Z.inter.find(i=>i.kind==='rest457'&&i.g.visible&&i.g.parent===Z.group)\")",polling=100,timeout=9000)
     state=ev("""(()=>{const s=DIN457.camps(Z).find(c=>!!c.corner===FLAG),o=Z.inter.find(i=>i.kind==='rest457'&&i.x===s.tas.x&&i.z===s.tas.y);
       for(const e of Z.enemies)if(Math.hypot(e.x-o.x,e.z-o.z)<10)e.dead=true;
       P.x=o.x;P.z=o.z;return [o.g.name,nearestInter()?.kind,!!DIN457.room(),Z.inter.filter(i=>i.kind==='rest457').length];})()""".replace('FLAG','true' if corner else 'false'))
     assert state[:3]==['dinlenme-tasi457','rest457',True],state
     if mobile:
      p.locator('#ctx').wait_for(state='visible',timeout=9000)
      assert 'Dinlenme Taşı' in p.locator('#ctx').inner_text()
      activate(p.locator('#ctx'))
     else:
      p.keyboard.press('KeyF')
     p.locator('#rest457.on').wait_for(state='visible',timeout=12000)
     p.wait_for_function("getComputedStyle(document.querySelector('#hud')).opacity==='0'")
     assert p.locator('#rest457 .restTabs457 button').count()==6
     for tab in ['cb','tip','lore','sk','pas','eq']:
      button=p.locator(f'#rest457 [data-t="{tab}"]')
      activate(button)
      assert button.get_attribute('aria-pressed')=='true'
     if not corner:
      activate(p.locator('#rest457 [data-t="tip"]'))
      assert p.locator('[data-route507]').count()==1
     assert not p.locator('#xtip.on').count()
     assert not p.locator('#reh96').is_visible()
     assert not p.locator('#tut25').is_visible()
     bounds=p.locator('#rest457').bounding_box()
     print(profile,cls,'notebook bounds',bounds,flush=True)
     assert ev("""(()=>{const h=P.hp;
       enemyHitPlayer(null,999999,'fire','aoe');return P.hp===h&&!P.dead;})()""")
     assert p.evaluate('''() => Array.from(document.querySelectorAll('#hud button')).every(e => getComputedStyle(e).pointerEvents==='none')''')
     activate(p.locator('#rest457 [data-e="up"]'))
     p.wait_for_function("()=>restQA('DIN457.st===0')",polling=100,timeout=10000)
     p.wait_for_function("!document.body.classList.contains('rest457')&&getComputedStyle(document.querySelector('#hud')).opacity!=='0'")
     assert not p.locator('#rest457.on').count()
     assert ev("Z.inter.filter(i=>i.kind==='rest457').length")==state[3]
     print('after: touch, six tabs, environment immunity, stand and no duplicates;', 'Güvenli Köşe' if corner else 'Güvenli Oda',flush=True)
    if os.getenv("KM_REST_TEST_CORNER"):touch_and_rest(True)
    floor(ev('plan268(1).sk'))
    assert ev('!!Z.safe268')
    touch_and_rest(False)
    assert not errors,errors
