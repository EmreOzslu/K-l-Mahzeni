#!/usr/bin/env python3
"""Real served game; Android phone and iPad landscape, actual combat & native input.
Settings, synthetic local fixtures and checks never use a player's real save."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,sys,json,threading
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
HTML=(ROOT/'index.html').read_text()
assert 'const HUD950=' in HTML and 'const RENK951=' in HTML and 'const SEC952=' in HTML
cut=HTML.rfind('})();');HTML=HTML[:cut]+'window.qa950=s=>eval(s);'+HTML[cut:]
OUT=Path(os.getenv('KM_950_PROOF','/tmp/hud950'));OUT.mkdir(parents=True,exist_ok=True)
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
   if os.getenv('KM_950_PROFILE') not in (None,'',name):continue
   print('START',name,cls,flush=True)
   with browser.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,device_scale_factor=1,user_agent=ua,service_workers='block',reduced_motion='reduce' if name=='tablet' else 'no-preference') as c:
    url=origin+'?lang=tr';c.route('**/*',lambda r:r.fulfill(body=HTML,content_type='text/html; charset=utf-8') if r.request.url==url else (r.continue_() if r.request.url.startswith(origin) else r.abort()));c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();p.set_default_timeout(90000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('console',lambda e:errors.append(e.text[:300]) if e.type=='error' and 'Shader Error' in e.text else None)
    p.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,startLoad473:false,tut25:false,k21cin:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('fixture');
 const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
    p.goto(url,wait_until='domcontentloaded',timeout=140000);p.wait_for_function("()=>typeof qa950==='function'")
    ev=lambda s:p.evaluate('s=>qa950(s)',s)
    ready=lambda s:p.wait_for_function('s=>qa950(s)',arg=s,timeout=90000,polling=100)
    ev(f"""SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;intro27Start=d=>{{d?.();return true}};renderer.compile=()=>{{}};
      window.render950=render;render=()=>{{}};startGame(newPlayer('{cls}','HUD 950 Provası',0),true);1""")
    ready("MODE==='play'&&Z===TOWN&&!!P?.rig");print(name,'town ready',flush=True)
    ev("FGOV.grace=Infinity;P.lvl=29;calcStats();SET.k21cin=false;K21.go=1;HAZIR297.kur(null);enterFloor(1,55);1")
    ready("Z?.kind==='dungeon'&&Z.floor===1")
    p.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",polling=100,timeout=90000)
    ev("""document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){}PANEL=null;BOON_OPEN=false;MODE='play';REH96.on=false;P.reh96=1;
      for(const e of Z.enemies){e.dead=9;if(e.rig?.root)e.rig.root.visible=false;}Z.enemies.length=0;
      let q=null,en=-1;for(let y=4;y<Z.H-4;y++)for(let x=4;x<Z.W-4;x++){let n=0;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(cellAt(Z,x+i,y+j)===0&&!blocked(x+i+.5,y+j+.5,.45))n++;if(n>en){en=n;q=[x+.5,y+.5];}}
      P.x=q[0];P.z=q[1];P.dead=false;P.hp=ST.maxHp;P.mp=ST.maxMp;P.face=0;P.ifr=999;P.lastHit=999;
      const e=spawnEnemy(Z,'zombie',P.x+1.5,P.z,0,{aggro:true});e.rise=e.rise35=0;e.rise10=null;e.rig.root.position.y=0;e.spd=0;e.cd=99;e.aggro=true;
      const b=spawnEnemy(Z,Object.keys(BOSS)[0],P.x+2,P.z+1.5,3,{boss:true});b.rise=b.rise35=0;b.rise10=null;b.rig.root.position.y=0;b.spd=0;b.cd=99;b.aggro=true;
      window.hudOrdinary950=e;window.hudBoss950=b;window.hudRoom950=q;
      cam.x=P.x;cam.z=P.z;cam.px=cam.pz=0;updateCamera(0,true);updatePlayerVisual(.016);
      hudLayout();P.buff={};P.buffN={};P.buff.qa950=9;P.buffN.qa950={n:'Kor',c:'#e6b25d'};
      const dv=XTICK.find(x=>x.toString().includes('dolma(dt);uyari(dt)'));if(!dv)throw Error('combat tick not found');dv(.31);hud(.016);hud(.016);1""")
    print(name,'floor combat',ev("[HMODE,Z.floor,DVS770.dovuste(),P.cls]"),flush=True)
    assert ev("HMODE==='mob'&&DVS770.dovuste()&&!PANEL")
    p.wait_for_timeout(1400) # layout coalescing / drawer creation
    # Existing pulse keyframes change hitbox *temporarily* regardless of 950.
    # Pause only native HUD CSSAnimations at the same phase in both observations.
    p.evaluate("()=>document.querySelector('#hud').getAnimations({subtree:true}).filter(a=>a instanceof CSSAnimation).forEach(a=>a.pause())")
    ev("SET.cbt67=false;HUD950.tick(.2);1")
    p.wait_for_timeout(350)
    old=visible_probe(p)
    if os.getenv('KM_950_SHOTS','1')=='1':
      ev("render950();1");p.screenshot(path=str(OUT/f'{name}-native-before.png'),timeout=90000)
    state=ev("""(()=>{const f=()=>JSON.stringify({p:Object.fromEntries(PERSIST.map(k=>[k,P[k]])),hp:P.hp,mp:P.mp,es:P.es,cds:P.cds,eq:P.eq,load:P.load,inv:P.inv,x:P.x,z:P.z,enemy:Z.enemies.map(e=>[e.hp,e.dead]),raw:localStorage.getItem(SAVEK),cam:camera.position.toArray()});const a=f();SET.cbt67=true;HUD950.tick(.2);return {equal:a===f(),on:HUD950.S.on}})()""")
    assert state=={'equal':True,'on':True},state
    p.wait_for_function("()=>+getComputedStyle(document.querySelector('#s0')).opacity>.9&&+getComputedStyle(document.querySelector('#plate')).opacity<.8",timeout=20000,polling=100);new=visible_probe(p)
    print(name,'visibility',json.dumps({k:(old.get(k,{}).get('opacity'),new.get(k,{}).get('opacity')) for k in ['s0','s1','f0','f1','hgm','bb','buffs','plate','kmver','drwb10']}),flush=True)
    for k in ['s0','s1','s2','s3','s4','sR','sT','f0','f1','hgm','mm','mmw','drwb10']:
      if k in old and old[k]['visible']:
       a,b=old[k],new[k];assert b['visible'] and a['pointer']==b['pointer'] and a['disabled']==b['disabled'] and a['hit']==b['hit'],(name,k,a,b)
       assert a['layout']==b['layout'],(name,k,a,b)
       assert max(abs((a['r'][i]+a['r'][i+2]/2)-(b['r'][i]+b['r'][i+2]/2)) for i in (0,1))<1.1,(name,k,a,b)
    assert new['s0']['opacity']>.9 and new['f0']['opacity']>.9 and new['f1']['opacity']>.9 and new['hgm']['opacity']>.9 and new['buffs']['opacity']>.9,(name,new)
    assert new['kmver']['opacity']<.4 and new['plate']['opacity']<.8,(name,new)
    if os.getenv('KM_950_SHOTS','1')=='1':
      ev("render950();1");p.screenshot(path=str(OUT/f'{name}-native-combat.png'),timeout=90000)
    # A genuine CDP touch contact in the original action box still owns the same skill.
    ev("window.qaInput950=[];for(const t of ['pointerdown','pointerup','pointercancel','pointerleave','lostpointercapture','touchstart','touchend'])document.querySelector('#s0').addEventListener(t,e=>qaInput950.push([t,e.target.id,e.isTrusted,!!INP.hold[0],e.pointerType||'',HMODE]));1")
    cdp=c.new_cdp_session(p)
    def attack_contact():
      x,y,ww,hh=visible_probe(p)['s0']['r'];ev('qaInput950.length=0;1')
      cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x+ww/2,'y':y+hh/2,'id':1}]})
      hold=ev('AIMO.grab?.i===0&&AIMO.grab?.key===P.load[0]')
      cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});p.wait_for_timeout(180)
      return [hold,ev('!AIMO.grab&&INP.hold[0]===false'),ev('qaInput950')]
    ev('SET.cbt67=false;HUD950.tick(.2);1');before_input=attack_contact()
    ev('SET.cbt67=true;HUD950.tick(.2);1');after_input=attack_contact()
    print(name,'native input before/after',before_input,after_input,flush=True)
    assert before_input[:2]==after_input[:2]==[True,True] and any(e[0]=='touchstart' and e[2] for e in after_input[2]),(name,before_input,after_input,errors)
    # Touch the original, reachable life-flask.
    ev('P.hp=ST.maxHp*.55;P.fl[0]=Math.max(1,P.fl[0]);window.qaFl950=P.fl[0];1')
    f=p.locator('#f0')
    if f.is_visible():f.tap();assert ev('P.fl[0]===qaFl950-1'),(name,'life flask touch')
    else:raise AssertionError((name,'native life flask hidden'))
    # Map opens with native touch; focus recedes while map is up, returns after close.
    p.locator('#mm').tap();assert ev('MAP114.on')
    ev('HUD950.tick(.2);1');assert ev('!HUD950.S.on')
    p.locator('[data-m114=x]').tap();assert ev('!MAP114.on')
    ev('HUD950.tick(.2);1');assert ev('HUD950.S.on')
    # Real setting surface, not a fake toggle: exact old character save and native map default.
    ev('openPanel("set");RENK951.tick(.3);1');p.wait_for_timeout(750)
    assert p.locator('.renk951set button').count()==1
    setting=p.locator('.renk951set button')
    if not setting.is_visible():
      print(name,'setting hidden',p.locator('#pTabs').inner_text(),flush=True)
      search=p.locator('#pBody .ashSettingsNav input')
      if search.count():search.fill('Renk dışı savaş işaretleri')
      else:
       game=p.locator('#pBody [data-st=oyun]')
       if game.count():game.first.tap()
       details=p.locator('#pBody details[data-section616=alerts] summary')
       if details.count() and details.first.is_visible():details.first.tap()
      ev('RENK951.tick(.3);1')
      p.wait_for_timeout(300)
    assert setting.is_visible(),(name,'settings toggle not visible')
    char_before=ev('JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]])))')
    setting.tap();assert ev('SET.renk951===true&&RENK951.on()')
    assert ev('JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]])))')==char_before
    ev('closePanel();1')
    # Native real frame: optional marker layer adds a stroke at a known real hostile.
    mapdiff=ev("""(()=>{const a=SET.renk951;SET.renk951=false;drawMap();const x=mmc.getImageData(0,0,200,200).data;SET.renk951=true;drawMap();const y=mmc.getImageData(0,0,200,200).data;let diff=0;for(let i=0;i<x.length;i++)if(x[i]!==y[i])diff++;SET.renk951=a;return diff})()""")
    assert mapdiff>0,(name,'optional native map symbols absent')
    # Controlled two-interactable fixture in that same actual room. Native walkLine and action
    # dispatch are real; the callbacks are intentionally side-effect-free local counters.
    action=ev("""(()=>{const q=hudRoom950;P.x=q[0];P.z=q[1];P.face=0;
      const a={kind:'chest',x:P.x,z:P.z-.9,r:1.7,label:'Arkadaki sandık',act(){window.act950[0]++}};
      const b={kind:'chest',x:P.x,z:P.z+1.1,r:1.7,label:'Öndeki sandık',act(){window.act950[1]++}};
      window.act950=[0,0];window.oldInter950=Z.inter;Z.inter=[a,b];SET.akilli952=false;const old=nearestInter()===a;
      SET.akilli952=true;const now=nearestInter()===b;hud(.016);hud(.016);
      return {old,now,clear:walkLine(P.x,P.z,b.x,b.z),label:document.querySelector('#ctx').textContent};})()""")
    assert all(action[k] for k in ('old','now','clear')) and 'Öndeki sandık' in action['label'] and 'Arkadaki' not in action['label'],(name,action)
    p.locator('#ctx').tap();assert ev('act950[0]===0&&act950[1]===1')
    p.keyboard.press('f');assert ev('act950[0]===0&&act950[1]===2')
    ev('HUD950.tick(.016);1');assert ev("HMODE==='pc'&&!HUD950.S.on"),'keyboard must retain desktop mode'
    ev('Z.inter=oldInter950;1')
    assert not errors,(name,errors[:8])
    result={'viewport':[w,h],'before':old,'combat':new,'state':state,'nativeTouch':{'baseline':before_input,'combat':after_input},'nativeMapChangedChannels':mapdiff,'nativeAction':action,'errors':errors}
    (OUT/f'{name}.json').write_text(json.dumps(result,indent=2,ensure_ascii=False))
    print('PASS',name,'real combat, unchanged controls, native touch/flask/map, real setting, facing action and keyboard mode',flush=True)
