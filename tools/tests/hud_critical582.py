"""Critical HP label and shape through actual game HUD; no save writes."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_HUD_ROOT',Path(__file__).resolve().parents[2]))
html=(root/'index.html').read_text()
preview=os.getenv('KM_HUD_PREVIEW')
if preview:
 d=Path(preview)
 src=(root/'src/js/arayuz/09b_hud.js').read_text()
 assert src in html
 html=html.replace(src,(d/'09b_hud.js').read_text(),1)
 hp='<div class="hg-row can" id="mbH"><i></i><span></span><em></em></div>'
 assert hp in html
 html=html.replace(hp,hp+'<span id="hpAlert582" role="status" aria-live="polite" aria-atomic="true"></span>',1)
 html=html.replace('</head>','<style>'+(d/'582_kritik_can.css').read_text()+'</style></head>',1)
i=html.rfind('})();')
html=html[:i]+"\nwindow.qa582=s=>eval(s);\n"+html[i:]
profiles=[
 ('tr',568,320,'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36 KulMahzeniAndroid/1',True),
 ('en',667,320,'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36',True),
 ('en',1280,800,'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36',False)
]
with sync_playwright() as w,w.chromium.launch(executable_path=os.getenv('KM_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 for lang,W,H,ua,touch in profiles:
  url='http://127.0.0.1:45820/?lang='+lang
  with b.new_context(viewport={'width':W,'height':H},has_touch=touch,is_mobile=touch,reduced_motion='reduce',user_agent=ua,service_workers='block') as c:
   c.route('**/*',lambda h:h.fulfill(body=html,content_type='text/html; charset=utf-8') if h.request.url==url else h.abort())
   c.route_web_socket('**/*',lambda x:None)
   p=c.new_page(); errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
   p.goto(url,wait_until='domcontentloaded',timeout=40000)
   p.wait_for_function('typeof qa582==="function"')
   ev=lambda s:p.evaluate('s=>qa582(s)',s)
   ev("""(()=>{MODE='play';P=newPlayer('sovalye','HUD QA');Z=TOWN;ST.maxHp=100;
    document.querySelector('#startO').classList.add('hide');document.querySelector('#hud').classList.remove('hide');hudBodyCls();true;})()""")
   assert ev("HMODE") == ('mob' if touch else 'pc')
   row=p.locator('#mbH');alert=p.locator('#hpAlert582')
   def state(n,dead=False):
    return tuple(ev(f"P.hp={n};P.dead={str(dead).lower()};hud(1/60);hud(1/60); [$('#mbH em').textContent,$('#mbH span').textContent,$('#hpAlert582').textContent,$('#mbH').classList.contains('critical582')]"))
   healthy='CAN' if lang=='tr' else 'LIFE'
   low='CAN AZ' if lang=='tr' else 'LOW HP'
   critical='KRİTİK' if lang=='tr' else 'CRITICAL'
   low_a='Can az.' if lang=='tr' else 'Health is low.'
   alert_a='Can kritik seviyede.' if lang=='tr' else 'Health is critical.'
   state(38)
   got=state(38);assert got==(healthy,'38','',False),(got,healthy,lang,ev('LANG12'),ev('ST.maxHp'),ev('P.hp'))
   got=state(25);assert got==(low,'25%',low_a if touch else '',False),(got,lang,ev('HMODE'))
   got=state(15);assert got==(critical if touch else low,'15%',alert_a if touch else '',touch),(got,lang,ev('HMODE'))
   if touch:
    shape=row.evaluate("""e=>{
     const s=getComputedStyle(e.querySelector('em'),'::before'),b=getComputedStyle(e),q=e.getBoundingClientRect(),
      t=e.querySelector('em').getBoundingClientRect(),v=e.querySelector('span').getBoundingClientRect();
     return [s.clipPath,b.borderLeftStyle,b.backgroundImage,t.right<v.left,q.left>=0,q.right<=innerWidth,q.bottom<=innerHeight];
    }""")
    assert 'polygon(' in shape[0] and shape[1]=='dashed' and 'repeating-linear-gradient' in shape[2] and all(shape[3:]),shape
    p.evaluate("()=>{window.hpChanges=0;new MutationObserver(()=>hpChanges++).observe(document.querySelector('#hpAlert582'),{childList:true})}")
    assert state(12)[3] and state(9)[3]
    assert p.evaluate('hpChanges')==0
   assert state(0,True)==(healthy,'0','',False)
   assert state(60)==(healthy,'60','',False)
   assert not errors,errors
   print(lang,W,H,'actual HUD threshold/motion/recovery passed',flush=True)
