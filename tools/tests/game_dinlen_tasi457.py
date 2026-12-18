"""Playwright mobile touch flow on real generated floors and native interaction."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_REST_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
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
   with browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block') as c:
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
    p.locator('#cName').fill('Taş Provası')
    ev("SHIP176.pass=1;true")
    p.locator('#cGo').evaluate('el=>el.onclick()')
    p.wait_for_function("()=>restQA(\"MODE==='play'&&Z===TOWN\")",polling=100,timeout=20000)
    ev('SET.k21cin=false;true')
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
     assert ev("Z.inter.filter(i=>i.kind==='rest457').length")==0
     print('before: natural Güvenli Köşe has fire, but no stone or interaction',flush=True)
     continue
    def touch_and_rest(corner):
     p.wait_for_function("()=>restQA(\"!!Z.inter.find(i=>i.kind==='rest457'&&i.g.visible&&i.g.parent===Z.group)\")",polling=100,timeout=9000)
     state=ev("""(()=>{const s=DIN457.camps(Z).find(c=>!!c.corner===FLAG),o=Z.inter.find(i=>i.kind==='rest457'&&i.x===s.tas.x&&i.z===s.tas.y);
       for(const e of Z.enemies)if(Math.hypot(e.x-o.x,e.z-o.z)<10)e.dead=true;
       P.x=o.x;P.z=o.z;return [o.g.name,nearestInter()?.kind,!!DIN457.room(),Z.inter.filter(i=>i.kind==='rest457').length];})()""".replace('FLAG','true' if corner else 'false'))
     assert state[:3]==['dinlenme-tasi457','rest457',True],state
     p.locator('#ctx').wait_for(state='visible',timeout=9000)
     assert 'Dinlenme Taşı' in p.locator('#ctx').inner_text()
     p.locator('#ctx').tap(timeout=9000)
     p.locator('#rest457.on').wait_for(state='visible',timeout=12000)
     assert p.locator('#rest457 .restTabs457 button').count()==6
     p.locator('#rest457 [data-t="cb"]').tap()
     assert 'kombo' in p.locator('#rest457 .restBody457').inner_text().lower() or 'beceri' in p.locator('#rest457 .restBody457').inner_text().lower()
     assert ev("""(()=>{const h=P.hp;
       enemyHitPlayer(null,999999,'fire','aoe');return P.hp===h&&!P.dead;})()""")
     p.locator('#rest457 [data-e="up"]').tap()
     p.wait_for_function("()=>restQA('DIN457.st===0')",polling=100,timeout=10000)
     assert ev("Z.inter.filter(i=>i.kind==='rest457').length")==state[3]
     print('after: touch, six tabs, environment immunity, stand and no duplicates;', 'Güvenli Köşe' if corner else 'Güvenli Oda',flush=True)
    touch_and_rest(True)
    floor(ev('plan268(1).sk'))
    assert ev('!!Z.safe268')
    touch_and_rest(False)
    assert not errors,errors
