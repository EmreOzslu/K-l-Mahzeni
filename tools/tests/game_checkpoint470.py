"""Mobile Chromium regression for checkpoint resumption and stale controls."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_BOSS_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
old=(Path(os.environ['KM_CHECKPOINT_BASE']).read_text() if os.getenv('KM_CHECKPOINT_BASE') else None)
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
   end=original.rfind('})();');page=original[:end]+"window.checkpointQA=s=>eval(s);"+original[end:]
   with browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/anim/' in r.request.url or '/assets/artbook/' in r.request.url) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.route(url+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
    p.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    p.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
    p.wait_for_function("()=>typeof checkpointQA==='function'")
    ev=lambda s:p.evaluate('s=>checkpointQA(s)',s)
    ev("window.drawRestQA=render;render=()=>{};renderer.compile=()=>{};true")
    p.locator('#bNew').click(timeout=15000)
    p.locator('#cName').fill('Kayıt Provası')
    ev("SHIP176.pass=1;true")
    p.locator('#cGo').evaluate('el=>el.onclick()')
    p.wait_for_function("()=>checkpointQA(\"MODE==='play'&&Z===TOWN\")",polling=100,timeout=20000)
    ev('SET.k21cin=false;true')
    def floor(n):
     ev(f'enterFloor({n},4242);true')
     p.wait_for_function(f'()=>checkpointQA("Z.kind===\\\'dungeon\\\'&&Z.floor==={n}")',polling=100,timeout=20000)
    def ready(expr):
     p.wait_for_function("s=>checkpointQA(s)",arg=expr,polling=80,timeout=16000)
    floor(25);floor(26)
    assert ev("loadSave()?.floor===26&&loadSave()?.ckpt?.[0]===25")
    ready("!!document.getElementById('atl7')")
    ev("Z.sw=1;playerDie();true")  # Skip optional soul-rescue phase; test confirmed death.
    assert ev("!!document.getElementById('atl7')")==baseline
    if baseline:
     # Prove the overlay intercepts the old button, then close it to exercise the next fault.
     assert ev("""(()=>{const b=document.querySelector('#bCk').getBoundingClientRect();return !!document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)?.closest('#atl7');})()""")
     ev("document.getElementById('atl7').remove();true")
    assert ev("P.dead&&document.querySelector('#bCk').dataset.f==='25'")
    assert '25' in p.locator('#bCk').inner_text()
    p.wait_for_timeout(620)
    if baseline:
     p.locator('#bCk').evaluate('el=>el.onclick()')
    else:
     p.locator('#bCk').tap(timeout=6500)
    ready("!P.dead&&Z.kind==='dungeon'&&Z.floor===25")
    assert ev("loadSave()?.maxFloor===26&&loadSave()?.floor===25&&loadSave()?.ckpt?.[0]===25")
    ev("""(()=>{const z=newZone('map',{act:0,alvl:22,tier:1});
      seeded(710,()=>genDungeon(z));seeded(711,()=>decorate(z));buildTiles(z);
      DZ=z;switchZone(z,z.start);return true;})()""")
    ready("Z.kind==='map'")
    state=ev("""(()=>{playerDie();const b=document.querySelector('#bCk');
      return [P.dead,b.classList.contains('hide'),b.dataset.f||null];})()""")
    assert state==([True,False,'25'] if baseline else [True,True,None]),state
    if baseline:
     ev("document.querySelector('#bCk').onclick();true")
     ready("!P.dead&&Z.kind==='dungeon'&&Z.floor===25")
     print('baseline: map death exposed the old floor-25 checkpoint',flush=True)
    else:
     ev("document.querySelector('#bCk').onclick();true")
     assert ev("P.dead&&Z.kind==='map'&&loadSave()?.ckpt?.[0]===25")
     assert ev("""(()=>{const d=deathCheckpoint470,p={ckpt:{0:50,1:75}};
      return [d({kind:'dungeon',floor:26},p),d({kind:'dungeon',floor:74},p),
       d({kind:'dungeon',floor:74},{ckpt:{1:1}}),d({kind:'dungeon',floor:26,kuyu:true},p),
       d({kind:'town',floor:26},p),d({kind:'dungeon',floor:26.5},p)];})()""")==[25,70,51,0,0,0]
     print('candidate: resumes floor 25; map death hides and disables stale button, saved max floor retained',flush=True)
    assert not errors,errors
