#!/usr/bin/env python3
"""Actual WebAudio graph with native telegraph and existing sample, no claimed physical listening."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,json,threading
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
HTML=(ROOT/'index.html').read_text();MOD=(ROOT/'src/js/x/965_ses_yonu.js').read_text().strip()
assert HTML.count(MOD)==1
cut=HTML.rfind('})();');HTML=HTML[:cut]+'window.qa965=s=>eval(s);'+HTML[cut:]
OUT=Path(os.getenv('KM_965_PROOF','/tmp/ses965'));OUT.mkdir(parents=True,exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=ROOT)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{server.server_address[1]}/'
 exe=os.getenv('KM_CHROME') or '/usr/bin/chromium'
 with w.chromium.launch(executable_path=exe,args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']) as b:
  for cls,W,H,mobile in [('sovalye',1280,720,False),('cadi',851,393,True)]:
   if os.getenv('KM_965_VIEW') not in (None,str(W)):continue
   print('start',cls,W,H,flush=True)
   ctx=b.new_context(viewport={'width':W,'height':H},device_scale_factor=1,service_workers='block',**({'has_touch':True,'is_mobile':True,'user_agent':'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36'} if mobile else {}))
   url=origin+'?lang=tr';ctx.route('**/*',lambda r:r.fulfill(body=HTML,content_type='text/html; charset=utf-8') if r.request.url==url else (r.continue_() if r.request.url.startswith(origin) else r.abort()))
   ctx.route_web_socket('**/*',lambda _:None);p=ctx.new_page();p.set_default_timeout(90000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,musVol:0,sfxVol:.5}));
    const r=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:r(cb);let s=965;window.rng965=0;Math.random=()=>{rng965++;s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
    Element.prototype.requestFullscreen=()=>Promise.reject('qa');""")
   p.goto(url,wait_until='domcontentloaded',timeout=120000);p.wait_for_function("typeof qa965==='function'");ev=lambda s:p.evaluate('s=>qa965(s)',s);press=lambda a:a.tap() if mobile else a.click()
   ev(f"""SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;intro27Start=d=>{{d?.();return true}};renderer.compile=()=>{{}};render=()=>{{}};startGame(newPlayer('{cls}','Ses QA',0),true);1""")
   p.wait_for_function("()=>qa965(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")",timeout=90000)
   ev("""document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());SET.k21cin=false;K21.go=1;HAZIR297.kur(null);FGOV.grace=Infinity;P.lvl=12;calcStats();enterFloor(1,96501);1""")
   p.wait_for_function("()=>qa965(\"Z?.kind==='dungeon'&&Z.floor===1&&!!P?.rig\")",timeout=90000)
   p.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000)
   # Actual AudioContext, actual existing asset. If already loaded, use current native decoder result.
   info=ev("""(async()=>{SET.sound=true;SET.musVol=0;SET.sfxVol=.5;auInit();await AU.ctx.resume();
     if(!SMP.field?.some(Boolean)){const f=SMPB64.field.find(s=>s.startsWith('@assets/'));const buf=await (await fetch('/'+f.slice(1))).arrayBuffer();SMP.field=[await AU.ctx.decodeAudioData(buf)];}
     if(typeof volApply10==='function')volApply10();return {ctx:AU.ctx.state,asset:SMPB64.field[0],duration:SMP.field.find(Boolean).duration};})()""")
   print('audio',info,flush=True);assert info['ctx']=='running' and info['duration']>.065
   ev("""(()=>{document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro').forEach(x=>x.remove());PANEL=null;MODE='play';BOON_OPEN=false;P.dead=false;P.hp=ST.maxHp;P.ifr=0;YON965.reset();
    camera.updateMatrixWorld(true);window.links965=[];const connect=AudioNode.prototype.connect;AudioNode.prototype.connect=function(to,...a){links965.push([this,to]);return connect.call(this,to,...a)};
    window.tele965=(side,urgent=.30)=>{const ax=camera.matrixWorld.elements,e=Z.enemies.find(e=>!e.dead);if(!e)throw Error('native enemy required');e.x=P.x+side*ax[0]*4;e.z=P.z+side*ax[2]*4;return tele({own:'e',shape:'circle',x:P.x,z:P.z,r:2,delay:urgent,dmg:15,el:'phys',src:e,col:0xff3020});};
    window.s960=()=>JSON.stringify({p:Object.fromEntries(PERSIST.map(k=>[k,P[k]])),tele:Z.tele.map(o=>[o.shape,o.x,o.z,o.delay,o.t,o.dmg]),rng:rng965});
    return true})()""")
   def cue(side):
    return ev(f"""(()=>{{const o=tele965({side});links965.length=0;const before=s960(),count=YON965.S.played;YON965.tick(.12);const v=YON965.S.voice;
     if(!v)return {{missing:true,sound:SET.sound,ctx:AU.ctx.state,visible:audible10(),mode:MODE,zone:Z.kind,tele:o&&[o.own,o.t,o.delay,o.dmg],seen:YON965.S.seen.has(o)}};
     const chain=[[v.src,v.g],[v.g,v.panner],[v.panner,AU.m]].every(pair=>links965.some(x=>x[0]===pair[0]&&x[1]===pair[1]));
     return {{same:before===s960(),played:YON965.S.played-count,pan:v.panner.pan.value,chain,buffer:SMP.field.includes(v.src.buffer),last:YON965.S.last}}}})()""")
   left=cue(-1);assert left.get('same') and left['played']==1 and left['pan']<-.2 and left['chain'] and left['buffer'],left
   p.wait_for_timeout(750);assert ev('YON965.S.voice===null')
   ev("YON965.tick(.12);1");assert ev('YON965.S.played')==1
   right=cue(1);assert right.get('same') and right['played']==1 and right['pan']>.2 and right['chain'] and right['buffer'],right
   p.wait_for_timeout(750);assert ev('YON965.S.voice===null')
   priority=ev("""(()=>{const slower=tele965(-1,.60),urgent=tele965(1,.22);const before=s960();YON965.tick(.12);return {same:before===s960(),urgent:YON965.S.seen.has(urgent),slower:YON965.S.seen.has(slower),active:!!YON965.S.voice,remaining:YON965.S.last.remaining,expected:urgent.delay-urgent.t}})()""")
   assert priority['same'] and priority['urgent'] and not priority['slower'] and priority['active'] and abs(priority['remaining']-priority['expected'])<1e-6,priority
   assert ev("SET.sound=false;YON965.tick(.12);YON965.S.voice===null")
   ev("tele965(-1);YON965.tick(.12);1");assert ev('YON965.S.played')==3
   ev("SET.sound=true;SET.sfxVol=0;YON965.tick(.12);1");assert ev('YON965.S.played')==3
   ev("SET.sfxVol=.5;openPanel('set');1");p.locator('[data-st="ses"]').wait_for();press(p.locator('[data-st="ses"]'))
   toggle=p.locator('[data-yon965]');assert toggle.is_visible();press(toggle);assert not ev('YON965.on()') and ev("JSON.parse(localStorage.getItem('km2set')).ses965") is False
   press(toggle);assert ev('YON965.on()')
   p.locator('.ashSettingsNav input').fill('Yönlü tehlike');assert toggle.is_visible()
   p.locator('.ashSettingsNav input').fill('');assert toggle.is_visible()
   p.screenshot(path=str(OUT/f'settings-{W}.png'))
   assert not errors,errors
   proof={'left':left,'right':right,'priority':priority,'audio':info,'state':'actual WebAudio nodes and native telegraph state exact; physical listening not tested'}
   (OUT/f'audio-{W}.json').write_text(json.dumps(proof,indent=2));print('PASS',cls,W,H,json.dumps(proof),flush=True);ctx.close()
