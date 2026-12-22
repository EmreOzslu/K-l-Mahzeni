#!/usr/bin/env python3
"""Four release classes across web and Android, with preserved saves."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

r=Path(__file__).resolve().parents[2]
src=Path(os.environ.get('KM_406_INDEX',r/'index.html')).read_text()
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
  c.route('**/*',lambda route:route.continue_() if route.request.url==origin+'?lang='+lang else route.abort())
  c.route_web_socket('**/*',lambda _:None)
  p=c.new_page()
  p.route(origin+'?lang='+lang,lambda r:r.fulfill(body=src,content_type='text/html'))
  p.add_init_script("""const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
   localStorage.setItem('km2set','{"q":"low","sound":false}');localStorage.setItem('km_exp77','3');localStorage.setItem('km_s1_seen','1');Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
  p.goto(origin+'?lang='+lang,wait_until='domcontentloaded')
  ev=lambda s:p.evaluate('s=>test406(s)',s)
  ev("SHIP176.pass=1;SET.startLoad473=false;showCreate()")
  assert p.locator('#clsCards button').count()==8
  if browser in ('web','APK'):
   assert p.locator('#clsCards button.soon406').count()==4
   assert set(p.locator('#clsCards button:not(.soon406)').evaluate_all('buttons=>buttons.map(b=>b.dataset.cls)'))=={'sovalye','cadi','avci','rahip'}
   assert set(p.locator('#clsCards .classSoon406').all_text_contents())=={('Çok yakında' if lang=='tr' else 'Coming soon')}
   assert ev("""(()=>{const x=document.querySelector('[data-cls=bekci]');x.onclick({detail:1});
      return [SELCLS,MODE,x.disabled]})()""")==['bekci','create',False]
   assert ev("""(()=>{SELCLS='bekci';document.querySelector('#cName').value='Avci';
      document.querySelector('#cGo').onclick();return [MODE,document.querySelector('#cErr').textContent]})()""")==['create',('Çok yakında' if lang=='tr' else 'Coming soon')]
   assert ev("startGame(newPlayer('bekci','Avci'),true);MODE")=='create'
   got=ev("""(()=>{const a=JSON.stringify({...newPlayer('bekci','Archer',0),floor:12}),k=JSON.stringify(newPlayer('sovalye','Knight',0));
     localStorage.setItem(slotKey(0),a);localStorage.setItem(slotKey(1),k);setSlot(0);showTitle();showSlots();
     return [SLOT,document.querySelector('[data-sl=s0]').disabled,document.querySelector('[data-sl=s1]').disabled,
      localStorage.getItem(slotKey(0))===a,localStorage.getItem(slotKey(1))===k]})()""");print(got);assert got==[1,True,False,True,True]
   p.locator('[data-sl=s1]').evaluate('el=>el.click()');p.locator('[data-sl=p1]').evaluate('el=>el.click()')
   assert ev("[MODE,P.cls]")==['play','sovalye']
   ev("SHIP176.pass=1;setSlot(2);showCreate();true")
   p.locator('[data-cls=cadi]').evaluate('el=>el.onclick({detail:1})')
   assert ev("SELCLS")== 'cadi'
   ev("startGame(newPlayer(SELCLS,'Cadı Prova',0),true);true")
   state=ev("[MODE,P.cls,P.load[0],P.eq.weapon?.cls]")
   assert state==['play','cadi','c_kivilcim','cadi'],state
   assert ev("save();loadSave().cls")== 'cadi'
   ev("showTitle();document.querySelector('#bCont').click();true")
   assert ev("[MODE,P.cls]")==['play','cadi']
  print(browser,lang,'eight visible, four playable, both save paths guarded',flush=True)
  c.close()
 b.close()
