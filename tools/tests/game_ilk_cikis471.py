"""Mobile first-floor regression: guard chest, town round trip and floor 2."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_BOSS_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
old=(Path(os.environ['KM_FIRST_FLOOR_BASE']).read_text() if os.getenv('KM_FIRST_FLOOR_BASE') else None)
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
   end=original.rfind('})();');page=original[:end]+"window.firstQA=s=>eval(s);"+original[end:]
   with browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/anim/' in r.request.url or '/assets/artbook/' in r.request.url) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.route(url+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
    p.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    p.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
    p.wait_for_function("()=>typeof firstQA==='function'")
    ev=lambda s:p.evaluate('s=>firstQA(s)',s)
    ev("window.drawRestQA=render;render=()=>{};renderer.compile=()=>{};true")
    p.locator('#bNew').click(timeout=15000)
    p.locator('#cName').fill('İlk Mahzen Provası')
    ev("SHIP176.pass=1;true")
    p.locator('#cGo').evaluate('el=>el.onclick()')
    p.wait_for_function("()=>firstQA(\"MODE==='play'&&Z===TOWN\")",polling=100,timeout=20000)
    ev('SET.k21cin=false;true')
    def floor(n):
     ev(f'enterFloor({n},4242);true')
     p.wait_for_function(f'()=>firstQA("Z.kind===\\\'dungeon\\\'&&Z.floor==={n}")',polling=100,timeout=20000)
    def ready(expr,timeout=16000):
     p.wait_for_function("s=>firstQA(s)",arg=expr,polling=80,timeout=timeout)
    floor(1)
    ready("Z.kind==='dungeon'&&Z.floor===1")
    assert ev("Z.exitIt.hidden&&!!Z.enemies.find(e=>e.guard&&!e.dead)")
    state=ev("""(()=>{window.firstFloorQA=Z;const g=Z.enemies.find(e=>e.guard&&!e.dead);
     P.ifr=60;P.x=g.x;P.z=g.z;for(const e of Z.enemies)if(e!==g)e.dead=true;
     killEnemy(g);const n=Z.inter.filter(i=>i.kind==='gchest').length;goTown();return n;})()""")
    assert state==int(not baseline),state
    ready("Z===TOWN")
    ev("returnToDungeon();true")
    ready("Z===firstFloorQA")
    assert ev("Z.inter.filter(i=>i.kind==='gchest').length")==int(not baseline)
    if baseline:
     assert ev("Z.exitIt.hidden&&Z.enemies.every(e=>!e.guard||e.dead)")
     print('baseline: town warp erased the only guard chest and left floor 1 exit locked',flush=True)
    else:
     ev("""(()=>{const c=Z.inter.find(i=>i.kind==='gchest');P.x=c.x;P.z=c.z;return true;})()""")
     ready("nearestInter()?.kind==='gchest'")
     p.locator('#ctx').tap(timeout=8000)
     ready("!Z.exitIt.hidden&&Z.inter.find(i=>i.kind==='gchest')?.used")
     ev("P.x=Z.exitIt.x;P.z=Z.exitIt.z;true")
     ready("nearestInter()===Z.exitIt&&Z.exitIt._cw")
     p.locator('#ctx').tap(timeout=8000)
     p.wait_for_timeout(370)
     p.locator('#ctx').tap(timeout=8000)
     ready("Z.kind==='dungeon'&&Z.floor===2")
     assert ev("loadSave()?.maxFloor===2")
     print('candidate: floor 1, chest survives town, portal touch reaches floor 2',flush=True)
    assert not errors,errors
