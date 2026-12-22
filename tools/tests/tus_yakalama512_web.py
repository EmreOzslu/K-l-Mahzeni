"""Chromium CDP touch proof using the built game's edit-buttons UI."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
end=page.rfind('})();')
assert end>0
page=page[:end]+'window.q512=s=>eval(s);'+page[end:]
url='http://127.0.0.1:37281/'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opts) as browser:
 with browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block') as c:
  c.route('**/*',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
  c.route_web_socket('**/*',lambda _:None)
  p=c.new_page()
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.add_init_script("""const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
  localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');""")
  p.goto(url,wait_until='domcontentloaded',timeout=45000)
  p.wait_for_function("typeof q512==='function'")
  ev=lambda s:p.evaluate('s=>q512(s)',s)
  ev("""P=newPlayer('sovalye','QA');MODE='play';PANEL=null;Z={kind:'dungeon'};
   for(const id of OV_IDS)document.querySelector(id)?.classList.add('hide');
   document.body.classList.add('mob');SET.btn77={};btApply77();
   const b=document.getElementById('sR');Object.assign(b.style,{display:'block',position:'fixed',left:'660px',top:'190px',width:'60px',height:'50px',zIndex:2000,pointerEvents:'auto',touchAction:'none'});
   document.body.appendChild(b);
   for(const [key,value] of Object.entries({display:'block',visibility:'visible',opacity:1,position:'fixed',left:'660px',top:'190px',width:'60px',height:'50px',zIndex:2000,pointerEvents:'auto',touchAction:'none',transform:'none'})){b.style.setProperty(key.replace(/[A-Z]/g,m=>'-'+m.toLowerCase()),String(value),'important');}
   btEdit77(true);true""")
  loc=p.locator('#sR');r=loc.bounding_box();assert r and r['width']>0,r
  x=round(r['x']+r['width']/2);y=round(r['y']+r['height']/2)
  cdp=c.new_cdp_session(p)
  def send(kind,ax=None,ay=None):
   points=[] if ax is None else [{'id':4,'x':ax,'y':ay}]
   cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':points})
  send('touchStart',x,y);send('touchMove',x-27,y-17)
  assert ev("!!BT77.drag&&BT77.drag.el.hasPointerCapture(BT77.drag.pid)&&BT77.drag.cur[0]===-27")
  ev('BT77.drag.el.releasePointerCapture(BT77.drag.pid);true')
  send('touchMove',x-35,y-19);send('touchCancel')
  assert ev("!BT77.drag&&!SET.btn77.sR&&document.getElementById('sR').style.translate===''")
  send('touchStart',x,y);send('touchMove',x-23,y-15);send('touchEnd')
  assert ev("!BT77.drag&&SET.btn77.sR[0]===-23&&SET.btn77.sR[1]===-15")
  assert not errors,errors
  print('Built mobile Chromium: owned capture, external loss rollback, next touch commits.')
