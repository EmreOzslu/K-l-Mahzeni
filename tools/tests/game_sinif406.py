#!/usr/bin/env python3
"""Web-only class preview, real creator, native Android and preserved saves."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

r=Path(__file__).resolve().parents[2]
src=(r/'index.html').read_text()
i=src.rfind('})();')
src=src[:i]+'window.test406=s=>eval(s);'+src[i:]
origin='http://127.0.0.1:17846/'
opts={'args':['--no-sandbox','--disable-crash-reporter','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w:
 b=w.chromium.launch(**opts)
 for browser,mobile,lang in [('web',True,'tr'),('web',False,'en'),('APK',True,'tr')]:
  ua=('Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36' if mobile else 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36')
  if browser=='APK':ua+=' KulMahzeniAndroid/1.0'
  c=b.new_context(viewport={'width':851 if mobile else 1440,'height':393 if mobile else 900},is_mobile=mobile,has_touch=mobile,user_agent=ua,service_workers='block')
  c.route_web_socket('**/*',lambda _:None)
  p=c.new_page()
  p.route(origin+'?lang='+lang,lambda r:r.fulfill(body=src,content_type='text/html'))
  p.add_init_script("""const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
   localStorage.setItem('km2set','{"q":"low","sound":false}');Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
  p.goto(origin+'?lang='+lang,wait_until='domcontentloaded')
  ev=lambda s:p.evaluate('s=>test406(s)',s)
  ev("SHIP176.pass=1;showCreate()")
  assert p.locator('#clsCards button').count()==8
  if browser=='web':
   assert p.locator('#clsCards button:disabled').count()==7
   assert p.locator('#clsCards button:not(:disabled)').get_attribute('data-cls')=='sovalye'
   assert set(p.locator('#clsCards .classSoon406').all_text_contents())=={('Çok yakında' if lang=='tr' else 'Coming soon')}
   assert ev("""(()=>{const x=document.querySelector('[data-cls=avci]');x.onclick({detail:1});
      return [SELCLS,MODE,x.disabled]})()""")==['sovalye','create',True]
   assert ev("""(()=>{SELCLS='avci';document.querySelector('#cName').value='Avci';
      document.querySelector('#cGo').onclick();return [MODE,document.querySelector('#cErr').textContent]})()""")==['create',('Çok yakında' if lang=='tr' else 'Coming soon')]
   assert ev("startGame(newPlayer('avci','Avci'),true);MODE")=='create'
   assert ev("""(()=>{const a=JSON.stringify({...newPlayer('avci','Archer',0),floor:12}),k=JSON.stringify(newPlayer('sovalye','Knight',0));
     localStorage.setItem(slotKey(0),a);localStorage.setItem(slotKey(1),k);setSlot(0);showTitle();showSlots();
     return [SLOT,document.querySelector('[data-sl=p0]').disabled,document.querySelector('[data-sl=p1]').disabled,
      localStorage.getItem(slotKey(0))===a,localStorage.getItem(slotKey(1))===k]})()""")==[1,True,False,True,True]
   p.locator('[data-sl=p1]').evaluate('el=>el.click()')
   assert ev("[MODE,P.cls]")==['play','sovalye']
  else:
   assert p.locator('#clsCards button:disabled').count()==0 and p.locator('#clsCards .classSoon406').count()==0
   p.locator('[data-cls=avci]').evaluate('el=>el.onclick({detail:1})')
   assert ev("SELCLS")=='avci',ev("[SELCLS,MODE,IS_APK,MOBILE,LAND87.blocked,LAND87.media.matches,innerWidth,innerHeight,document.querySelector('[data-cls=avci]').disabled]")
   p.locator('#cName').fill('Archer')
   p.locator('#cGo').evaluate('el=>el.onclick()')
   assert ev("[MODE,P.cls]")==['play','avci']
  print(browser,lang,'8 visible, web locks and native play verified; saved records kept',flush=True)
  c.close()
 b.close()
