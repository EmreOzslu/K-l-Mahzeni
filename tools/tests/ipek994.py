#!/usr/bin/env python3
"""Real first floor, fixed camera and comparison of native HUD controls."""

from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,sys,json,threading
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
HTML=(ROOT/'index.html').read_text()
assert 'const HUD950=' in HTML and 'const RENK951=' in HTML and 'const SEC952=' in HTML
HTML=HTML.replace('function reset(a){a.head=0;', 'window.rail994=rail;function reset(a){a.head=0;',1)
cut=HTML.rfind('})();');HTML=HTML[:cut]+'window.qa994=s=>eval(s);'+HTML[cut:]
OUT=Path(os.getenv('KM_994_PROOF','/tmp/ipek994'));OUT.mkdir(parents=True,exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*args):
  try:super().copyfile(*args)
  except (ConnectionError,BrokenPipeError):pass
UA='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
IPAD='Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'
PROFILES=[('phone',851,393,UA,'sovalye'),('tablet',1180,820,IPAD,'cadi')]
def visible_probe(page):
 return page.evaluate("""()=>{const ids=['s0','s1','s2','s3','s4','sR','sT','f0','f1','hgm','mm','mmw','drwb10','ctx','bb','buffs','plate','kmver','lootlog'];
 const a={};for(const k of ids){const e=document.getElementById(k);if(!e)continue;const r=e.getBoundingClientRect(),s=getComputedStyle(e),hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);a[k]={r:[r.x,r.y,r.width,r.height],layout:[e.offsetLeft,e.offsetTop,e.offsetWidth,e.offsetHeight],opacity:+s.opacity,visible:s.visibility!=='hidden'&&s.display!=='none'&&r.width>0&&r.height>0,hit:!!hit&&(e===hit||e.contains(hit)),pointer:s.pointerEvents,disabled:!!e.disabled,cls:e.className,inline:e.style.opacity};}return a}""")
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=ROOT)) as srv,sync_playwright() as pw:
 threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}/'
 exe=os.getenv('KM_CHROME') or os.getenv('KM_CHROMIUM') or '/usr/bin/chromium'
 with pw.chromium.launch(executable_path=exe,args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as browser:
  for name,w,h,ua,cls in PROFILES:
   if os.getenv('KM_994_PROFILE') not in (None,'',name):continue
   print('START',name,cls,flush=True)
   with browser.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,device_scale_factor=1,user_agent=ua,service_workers='block',reduced_motion='reduce' if name=='tablet' else 'no-preference') as c:
    url=origin+'?lang=tr';c.route('**/*',lambda r:r.fulfill(body=HTML,content_type='text/html; charset=utf-8') if r.request.url==url else (r.continue_() if r.request.url.startswith(origin) else r.abort()));c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();p.set_default_timeout(90000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('console',lambda e:errors.append(e.text[:300]) if e.type=='error' and 'Shader Error' in e.text else None)
    p.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,startLoad473:false,tut25:false,k21cin:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('fixture');
 const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
    p.goto(url,wait_until='domcontentloaded',timeout=140000);p.wait_for_function("()=>typeof qa994==='function'")
    ev=lambda s:p.evaluate('s=>qa994(s)',s)
    ready=lambda s:p.wait_for_function('s=>qa994(s)',arg=s,timeout=180000,polling=100)
    ev(f"""SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;intro27Start=d=>{{d?.();return true}};renderer.compile=()=>{{}};
      window.render950=render;render=()=>{{}};startGame(newPlayer('{cls}','HUD 950 Provası',0),true);1""")
    ready("MODE==='play'&&Z===TOWN&&!!P?.rig");print(name,'town ready',flush=True)
    ev("FGOV.grace=Infinity;P.lvl=29;calcStats();SET.k21cin=false;K21.go=1;HAZIR297.kur(null);enterFloor(1,55);1")
    ready("Z?.kind==='dungeon'&&Z.floor===1")
    p.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",polling=100,timeout=180000)
    ev("""document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){}PANEL=null;BOON_OPEN=false;MODE='play';REH96.on=false;P.reh96=1;
      for(const e of Z.enemies){e.dead=9;if(e.rig?.root)e.rig.root.visible=false;}Z.enemies.length=0;
      let q=null,en=-1;for(let y=4;y<Z.H-4;y++)for(let x=4;x<Z.W-4;x++){let n=0;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(cellAt(Z,x+i,y+j)===0&&!blocked(x+i+.5,y+j+.5,.45))n++;if(n>en){en=n;q=[x+.5,y+.5];}}
      P.x=q[0];P.z=q[1];P.dead=false;P.hp=ST.maxHp;P.mp=ST.maxMp;P.face=0;P.ifr=999;P.lastHit=999;
      cam.x=P.x;cam.z=P.z;cam.px=cam.pz=0;updateCamera(0,true);updatePlayerVisual(.016);hudLayout();hud(.016);hud(.016);render950();1""")
    p.wait_for_timeout(1100)
    ev("updatePlayerVisual(.016);render950();IPEK994.tick();1")
    before=visible_probe(p)
    def shot(phase):
     p.screenshot(path=str(OUT/f'{name}-{phase}.png'),timeout=100000)
    shot('before')
    p.wait_for_timeout(4600)
    state=ev("IPEK994.tick();IPEK994.state")
    print('quiet',state,flush=True)
    assert state['rest'] and state['full']
    p.wait_for_timeout(700)
    shot('rest')
    for k,v in visible_probe(p).items():
     if k in ['s0','s1','s2','s3','s4','sT','sR','f0','f1','mm','drwb10','hgm'] and before[k]['visible']:
      assert v['layout']==before[k]['layout'] and v['pointer']==before[k]['pointer'] and v['hit']==before[k]['hit'],(k,v,before[k])
    ev("P.hp-=1;IPEK994.tick();1")
    assert not ev('IPEK994.state.rest')
    ev("""P.hp=ST.maxHp;window.zoneTest994={own:'e',x:P.x,z:P.z,r:3,shape:'circle',t:0,delay:2};tele(zoneTest994);updateTele(.84);hud(.15);1""")
    p.wait_for_timeout(140)
    state=ev("""IPEK994.tick();sparks(P.x,1,P.z,C_FIRE,120,4,.6,.1,5);smoke(P.x,1,P.z,6,[.3,.3,.3],.8,1);IPEK994.state""")
    print('danger',state,flush=True)
    assert state['danger'] and state['trimmed']>0
    assert ev("Z.tele.includes(zoneTest994)&&zoneTest994.t>0&&zoneTest994.fill.visible&&teleHits(zoneTest994,P.x,P.z)")
    assert ev("""(()=>{const a=rail994(0);a.m.visible=true;render950();a.m.visible=false;return a.m.material.uniforms.clarity===IPEK994.edge})()""")
    shot('risk')
    ev("openPanel('set');KONFOR932.show();1")
    for k in ('fixedHud','richFx'):
     p.locator('#comfort932 input[value='+k+']').check()
    p.keyboard.press('Escape')
    ev("closePanel();IPEK994.tick();1")
    p.wait_for_timeout(250)
    assert ev("IPEK994.tick();IPEK994.edge.value===0&&!IPEK994.state.rest")

    assert not errors,errors
    print('PASS',name,flush=True)
