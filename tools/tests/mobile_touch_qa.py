"""Actual Chromium touch pointer capture with the built HUD & normal chest action."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_TOUCH_ROOT',Path(__file__).resolve().parents[2]))
base=(root/'index.html').read_text()
old=(root/'src/js/arayuz/79_input.js').read_text()
patch=os.getenv('KM_TOUCH_PATCH')
versions=[(False,base),(True,base.replace(old,Path(patch).read_text(),1))] if patch else [(True,base)]
url='http://127.0.0.1:37282/'
with sync_playwright() as w,w.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 for fixed,source in versions:
  for profile in ('web','apk'):
   marker=source.rfind('})();')
   html=source[:marker]+'''window.captureQA=s=>eval(s);'''+source[marker:]
   ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'+(' KulMahzeniAndroid/1' if profile=='apk' else '')
   with b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,user_agent=ua,service_workers='block') as c:
    c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page()
    p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
    if profile=='apk':p.add_init_script('window.KMAndroid={setOrientation(){},vibrate(){},systemLocales(){return "tr-TR"}}')
    errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto(url,wait_until='domcontentloaded',timeout=45000)
    p.wait_for_function("()=>typeof captureQA==='function'")
    ev=lambda s:p.evaluate('s=>captureQA(s)',s)
    ev("""for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7'))e.style.setProperty('display','none','important');
      MODE='play';PANEL=null;P=newPlayer('sovalye','QA');
      Z=newZone('dungeon',{act:0,floor:1,ff:1,alvl:1});P.x=3;P.z=3;
      addChest(Z,3,3,false);
      document.querySelector('#hud').classList.remove('hide');
      document.body.classList.add('mob','hud-mob');const ctx=document.querySelector('#ctx');ctx.classList.add('on');ctx.style.display='block';ctx.textContent='Sandığı aç';true""")
    ctx=p.locator('#ctx');ctx.wait_for(timeout=5000)
    # Run actual production placement and inspect rendered hit targets.
    ev("mobLayout();hudLayout();placeCtx146();true")
    hit=ev('''(()=>{
      function box(id){
        const e=document.getElementById(id),r=e.getBoundingClientRect(),p=getComputedStyle(e,'::before');
        const extra=p.pointerEvents==='auto'&&p.content==='""'?(n=>parseFloat(p[n])||0):(()=>0);
        return {l:r.left+extra('left'),r:r.right-extra('right'),t:r.top+extra('top'),b:r.bottom-extra('bottom'),
          hit:document.elementFromPoint(r.x+r.width*.5,r.y+r.height*.5)?.closest('button')?.id};
      }
      const a=box('ctx'),b=box('sR');
      return {a,b,overlap:Math.min(a.r,b.r)>Math.max(a.l,b.l)&&Math.min(a.b,b.b)>Math.max(a.t,b.t)};
    })()''')
    assert hit['a']['hit']=='ctx' and hit['b']['hit']=='sR' and not hit['overlap'], (profile,hit)
    cdp=c.new_cdp_session(p)
    t=lambda id,x,y:{'id':id,'x':x,'y':y,'radiusX':2,'radiusY':2}
    fire=lambda kind,*points:cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':list(points)})
    area=t(0,122,228);ch=ctx.bounding_box();chest=t(1,ch['x']+ch['width']/2,ch['y']+ch['height']/2)
    p.wait_for_function("document.elementFromPoint(122,228)?.id==='touch'",timeout=5000)
    fire('touchStart',area)
    joy=ev('INP.joy?.id')
    assert joy is not None
    fire('touchMove',t(0,158,228))
    assert abs(ev('INP.joy.vx'))>.25
    fire('touchStart',t(0,158,228),chest)
    assert ev("Z.inter.some(o=>o.kind==='chest'&&o.used)")
    assert ev('INP.joy?.id')==joy,'unrelated interaction cleared joystick'
    # Simulate the Android browser revoking capture, while a second HUD touch remains held.
    ev("""window.qaLost=[];document.querySelector('#touch').addEventListener('lostpointercapture',e=>qaLost.push(e.pointerId));
      document.querySelector('#touch').releasePointerCapture(INP.joy.id);true""")
    fire('touchMove',t(0,159,228),chest)
    p.wait_for_function("window.qaLost.length>0")
    assert ev('INP.joy?.id') is None,(profile,fixed)
    fire('touchStart',t(0,159,228),chest,t(2,120,258))
    fresh=ev('INP.joy?.id')
    assert fresh is not None and fresh!=joy
    fire('touchMove',t(0,159,228),chest,t(2,175,258))
    p.wait_for_function("captureQA('INP.joy?.vx>.5')",timeout=3000)
    fire('touchEnd')
    assert ev('!INP.joy')
    p.keyboard.down('Space')
    assert ev('INP.hold[0]&&INP.keys.Space')
    p.wait_for_timeout(220)
    assert bool(ev('INP.hold[0]')) == fixed, (profile,fixed,'releasing touch clobbered live keyboard hold')
    p.keyboard.up('Space')
    fire('touchStart',area);assert ev('!!INP.joy')
    fire('touchCancel');assert ev('!INP.joy')
    p.keyboard.down('Space')
    fire('touchStart',area);assert ev('!!INP.joy')
    ev("Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));true")
    assert ev('!INP.joy&&!INP.hold[0]&&!INP.keys.Space')
    fire('touchEnd');p.keyboard.up('Space')
    assert not errors,errors
    print(profile,'fixed' if fixed else 'baseline', 'real chest and capture-loss replacement proven',flush=True)
