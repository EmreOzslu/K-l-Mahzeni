"""Mobile Chromium: the first two progression milestones, rewards and saved state."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_BOSS_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
old=(Path(os.environ['KM_MILESTONE_BASE']).read_text() if os.getenv('KM_MILESTONE_BASE') else None)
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
   end=original.rfind('})();');page=original[:end]+"window.milestoneQA=s=>eval(s);"+original[end:]
   with browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/anim/' in r.request.url or '/assets/artbook/' in r.request.url) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.route(url+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
    p.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    p.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
    p.wait_for_function("()=>typeof milestoneQA==='function'")
    ev=lambda s:p.evaluate('s=>milestoneQA(s)',s)
    ev("window.drawRestQA=render;render=()=>{};renderer.compile=()=>{};true")
    p.locator('#bNew').click(timeout=15000)
    p.locator('#cName').fill('Mahzen Provası')
    ev("SHIP176.pass=1;true")
    p.locator('#cGo').evaluate('el=>el.onclick()')
    p.wait_for_function("()=>milestoneQA(\"MODE==='play'&&Z===TOWN\")",polling=100,timeout=20000)
    ev('SET.k21cin=false;true')
    def floor(n):
     ev(f'enterFloor({n},4242);true')
     p.wait_for_function(f'()=>milestoneQA("Z.kind===\\\'dungeon\\\'&&Z.floor==={n}")',polling=100,timeout=20000)
    def ready(expr):
     p.wait_for_function("s=>milestoneQA(s)",arg=expr,polling=80,timeout=16000)
    ev("""(()=>{window.reward469=[];const fixed=CAD418.fixed;CAD418.fixed=function(it,x,z){
      const result=fixed.apply(this,arguments);reward469.push([Z.floor,it,!!Z.ground.find(o=>o.it===it)]);return result;
    };return true;})()""")
    floor(25)
    initial=ev("(()=>{P.ifr=50;for(const e of Z.enemies)e.dead=true;return [!!Z.mid,!!Z.exitIt?.hidden,P.acts,ascOk43()];})()")
    assert initial==[True,True,0,False],initial
    ev("descend();true");assert ev("Z.floor")==25
    ev("P.x=Z.mid.x;P.z=Z.mid.z;true")
    ready("!!Z.mid.e")
    captured=ev("(()=>{window.zone25=Z;killEnemy(Z.mid.e);const a=reward469.filter(r=>r[0]===25);goTown();return [a.length,a[0]?.[2]||false];})()")
    assert captured==([0,False] if baseline else [1,True]),captured
    ready("Z===TOWN")
    assert ev("reward469.filter(r=>r[0]===25).length")==int(not baseline)
    ev("returnToDungeon();true");ready("Z===zone25")
    state=ev("(()=>{const save0=loadSave();return [Z.mid.dead,Z.exitIt.hidden,P.acts,ascOk43(),Boolean(save0?.midDone?.['0:'+P.tier]),save0?.ckpt?.[0],Z.ground.length];})()")
    print('25 after mid',state,flush=True)
    assert state[:6]==[True,False,0,True,True,25],state
    ev("descend();true");ready("Z.kind==='dungeon'&&Z.floor===26")
    floor(50)
    assert ev("Z.boss&&!!Z.arena&&P.acts===0")
    ev("P.x=Z.arena.x;P.z=Z.arena.z;P.ifr=50;true")
    ready("!!Z.bossE&&!!Z.sealed")
    captured=ev("(()=>{window.f50=Z;killEnemy(Z.bossE);const a=reward469.filter(r=>r[0]===50);goTown();return [a.length,a[0]?.[2]||false];})()")
    assert captured==([0,False] if baseline else [1,True]),captured
    ready("Z===TOWN")
    assert ev("reward469.filter(r=>r[0]===50).length")==int(not baseline)
    ev("returnToDungeon();true");ready("Z===f50")
    ready("!Z.sealed")
    state=ev("(()=>{const p=loadSave();return [!!Z.bossE.dead,P.acts,p?.acts,p?.ascPts,p?.ckpt?.[0],Z.inter.filter(i=>i.pk==='bossexit').length,Z.ground.length]})()")
    print('50 after final',state,flush=True)
    assert state[:6]==[True,1,1,2,50,1],state
    ev("killEnemy(Z.bossE);true")
    assert ev("[P.acts, P.ascPts,Z.inter.filter(i=>i.pk==='bossexit').length]")==[1,2,1]
    assert not errors,errors
    print("baseline reward loss reproduced" if baseline else "both guaranteed drops existed before warp; saved progress, no duplicate exit",flush=True)
