#!/usr/bin/env python3
"""Astra integration checks on a loop-paused, local build."""

from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[3]
HTML=(ROOT/'index.html').read_text()
cut=HTML.rfind('})();');HTML=HTML[:cut]+'window.qa1070=s=>eval(s);'+HTML[cut:]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*args):
  try:super().copyfile(*args)
  except (ConnectionError,BrokenPipeError):pass
UA='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
IPAD='Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'
PROFILES=[('phone',851,393,UA,'sovalye'),('tablet',1180,820,IPAD,'cadi')]
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=ROOT)) as srv,sync_playwright() as pw:
 threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}/'
 exe=os.getenv('KM_CHROME') or os.getenv('KM_CHROMIUM') or '/usr/bin/chromium'
 with pw.chromium.launch(executable_path=exe,args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as browser:
  for name,w,h,ua,cls in PROFILES:
   if os.getenv('ASTRA_PROFILE','phone') not in (None,'',name):continue
   print('START',name,cls,flush=True)
   with browser.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,device_scale_factor=1,user_agent=ua,service_workers='block',reduced_motion='reduce' if name=='tablet' else 'no-preference') as c:
    url=origin+'?lang=en';c.route('**/*',lambda r:r.fulfill(body=HTML,content_type='text/html; charset=utf-8') if r.request.url==url else (r.continue_() if r.request.url.startswith(origin) else r.abort()));c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();p.set_default_timeout(90000);errors=[];p.on('pageerror',lambda e:print('ERROR',e,flush=True) or errors.append(str(e)));p.on('console',lambda e:errors.append(e.text[:300]) if e.type=='error' and 'Shader Error' in e.text else None)
    p.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,startLoad473:false,tut25:false,k21cin:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('fixture');
 const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
    p.goto(url,wait_until='domcontentloaded',timeout=140000);p.wait_for_function("()=>typeof qa1070==='function'")
    ev=lambda s:p.evaluate('s=>qa1070(s)',s)
    ready=lambda s:p.wait_for_function('s=>qa1070(s)',arg=s,timeout=180000,polling=100)
    ev(f"""SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;intro27Start=d=>{{d?.();return true}};renderer.compile=()=>{{}};
      window.render950=render;render=()=>{{}};startGame(newPlayer('{cls}','Arden',0),true);1""")
    ready("MODE==='play'&&Z===TOWN&&!!P?.rig");print(name,'town ready',flush=True)
    assert ev("LANG12==='en'&&HIK722.S[1].t()[0][1].includes('anvil')&&trStr12('Kat Bekçisi')==='Floor Guardian'")
    assert ev("openPanel('set');$('#open932').click();document.querySelectorAll('.astra1073').length") == 4
    ev("""window.pad1070={connected:true,mapping:'standard',index:0,id:'fixture',axes:[0,0,0,0],buttons:Array.from({length:18},()=>({pressed:false,value:0}))};
      navigator.getGamepads=()=>[pad1070];window.press1070=i=>{updatePad(.016);pad1070.buttons[i].pressed=true;updatePad(.016);pad1070.buttons[i].pressed=false;updatePad(.016)};
      document.querySelector('.astra1073').focus();press1070(0);press1070(13);press1070(0);1""")
    assert ev("SET.sol1073&&SET.cb12&&document.body.classList.contains('cb12')")
    assert ev("press1070(13);press1070(0);SET.shake===false")
    ev("press1070(1);if($('#comfort932').open)throw Error('pad B');navigator.getGamepads=()=>[];updatePad(.016);closePanel();hudLayout();1")
    p.wait_for_timeout(500)
    buttons="""[...document.querySelectorAll('#slots .hs,#f0,#f1')].map(b=>{let r=b.getBoundingClientRect();return [b.id,Math.round(r.x),Math.round(r.y),Math.round(r.width),b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)),b.classList.contains('btnMove607')]})"""
    def verify_layout():
        # The software renderer can take seconds to deliver the first resize frame.
        ready("KONTROL1073.left() && document.body.classList.contains('left1073') && $('#s0').getBoundingClientRect().right < innerWidth*.49")
        p.evaluate("()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true))))")
        buttons_now=ev(buttons)
        w,h=ev('[innerWidth,innerHeight]')
        active=[r for r in buttons_now if r[0].startswith('s')]
        print('layout',w,h,active)
        assert len(active)==7
        for i,(key,x,y,d,hit,_) in enumerate(active):
            assert d and 0<=x and x+d<=.49*w and 0<=y and y+d<=h+1,key
            if key in ('s0','sR'):assert hit,key
            for _,a,b,c,*rest in active[:i]:assert x+d<=a or a+c<=x or y+d<=b or b+c<=y
    verify_layout()
    if name=='phone':
        p.set_viewport_size({'width':740,'height':360})
        p.wait_for_timeout(650)
        verify_layout()
    assert ev("""touchEl.dispatchEvent(new PointerEvent('pointerdown',{pointerId:52,pointerType:'touch',clientX:innerWidth*.88,clientY:240,bubbles:true}));let ok=INP.joy?.id===52;window.dispatchEvent(new PointerEvent('pointerup',{pointerId:52,pointerType:'touch'}));ok&&!INP.joy""")
    assert ev("SEL={it:P.inv[0],src:'inv',idx:0};openPanel('inv');$('#tip .verdict1072')?.innerText.length>0")
    print('inventory',ev("$('#tip').innerText.slice(0,250)"))
    ev("closePanel();1")
    ev("FGOV.grace=Infinity;P.lvl=29;calcStats();SET.k21cin=false;K21.go=1;HAZIR297.kur(null);enterFloor(2,55);1")
    ready("Z?.kind==='dungeon'&&Z.floor===2")
    p.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",polling=100,timeout=180000)
    assert ev("SET.tut25=true;P.reh96=0;rehTick96();SEFER1070.active()&&!!SEFER1070.S.lesson")
    assert ev("SEFER1070.S.at-=13000;rehTick96();REH96.el.hidden")
    assert ev("SET.tut25=false;rehTick96();!SEFER1070.active()")
    assert ev("""Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'en-US',localService:true}],speak(){},cancel(){}},configurable:true});
    window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};
    SET.oku738=true;SET.sound=true;DLG.q=[];DLG.on=false;
    let checks=[...HIK722.S,...Object.values(HIK722.E)].map(s=>{let [who,msg]=s.t()[0];say(HIK722.N[who],[msg]);let n=DIL738.S.n;$('#dlg .hear1071')?.click();let ok=DIL738.S.n===n+1&&DIL738.S.u?.text===msg;dlgNext();return ok});SET.sound=false;SET.oku738=false;checks""")==[True]*5
    assert not errors,errors
    print(name,'PASS')
