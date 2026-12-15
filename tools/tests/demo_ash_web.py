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
html=html[:ix]+'''window.enterAsh=()=>{MOCAP588.load();enterFloor(1,55);return true;};
window.readyAsh=()=>Z.kind==='dungeon'&&!!P.rig.kg170&&MOCAP588.st===2;
window.attackAsh=()=>{
 const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
 P.x=room.cx+.5;P.z=room.cy+.5;P.face=.85;P.hp=ST.maxHp;P.mp=ST.maxMp;
 // Isolate the lane so auto-targeting cannot select a different monster.
 for(const old of Z.enemies)old.rig.root.visible=false;
 Z.enemies.length=0;Z.brk.length=0;TIMERS.length=0;PROJ.length=0;
 INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
 P.rig.yaw.rotation.y=P.face;
 const e=spawnEnemy(Z,'zombie',P.x+1.05,P.z+1.05,0,{hpMul:1000});
 INP.lockE=e;PANEL=null;
 const hp=e.hp,d=1/60;
 let motion=false,impact=false;
 for(let i=-6;i<58;i++){
  if(i===0&&!useSkill(0))throw Error('starter cast failed');
  last+=1000*d;T+=d;updatePlayer(d);updateTimers(d);updateZoneAnim(d);
  updateCamera(d);updatePlayerVisual(d);const r=P.rig;u170(r);TRACE271.frame(r,last);
  ASH594.world();motion ||= !!r.kg170.ash587;impact ||= r.kg170.ash587?.kick>0;
  for(const pair of r.kg170.gp0||[])pair[0].position.copy(pair[1]);
 }
 return [P.cls,e.hp<hp,motion,impact,!!KG170.err,Object.keys(ON.err)];
};
window.demoLimit=()=>KM2D.permit(1)&&KM2D.permit(2)&&!KM2D.permit(3)&&KM2D.open;
window.ashLive583=()=>LIVE583.inspect();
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
  p.add_init_script("""let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);localStorage.setItem('d2v1:km2set',JSON.stringify({q:'mid',sound:false,sfxVol:.8}));localStorage.setItem('d2v1:km_s1_seen','1');localStorage.setItem('d2v1:km_exp77','3');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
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
  p.evaluate('enterAsh()')
  wait('readyAsh()',45)
  result=p.evaluate('attackAsh()')
  print(result,errs,flush=True)
  assert result==['sovalye',True,True,True,False,[]] and not errs
  assert p.evaluate('demoLimit()') and not errs,errs
