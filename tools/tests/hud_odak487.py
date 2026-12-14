"""Mobile Chromium: test real HUD markup, movement/combat fading and both damage-number paths."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_BOSS_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionResetError):pass
args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
options={'args':args}
if os.getenv('KM_CHROMIUM'):options['executable_path']=os.environ['KM_CHROMIUM']
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as server, sync_playwright() as playwright:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{server.server_port}/'
 with playwright.chromium.launch(**options) as browser:
  for original in [fixed]:
   end=original.rfind('})();');page=original[:end]+"window.startQA=s=>eval(s);"+original[end:]
   native=os.getenv('KM_START_NATIVE')=='1'
   ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'+(' KulMahzeniAndroid/1' if native else '')
   with browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,user_agent=ua,service_workers='block') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/anim/' in r.request.url or '/assets/artbook/' in r.request.url) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    if native:p.add_init_script("window.KMAndroid={setOrientation(){},vibrate(){}}")
    p.route(url+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
    p.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    p.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
    p.wait_for_function("()=>typeof startQA==='function'")
    ev=lambda s:p.evaluate('s=>startQA(s)',s)
    ev("window.drawRestQA=render;render=()=>{};renderer.compile=()=>{};true")
    p.locator('#bNew').click(timeout=15000)
    p.locator('#cName').fill('Yükleme Provası')
    ev("SHIP176.pass=1;true")
    def ready(expr,timeout=20000):
     p.wait_for_function("s=>startQA(s)",arg=expr,polling=90,timeout=timeout)
    def through(button,before,label):
     p.locator(button).evaluate('el=>{window.entryAt473=performance.now();el.onclick();}')
     ready("!document.getElementById('kmWellLoad297')?.hidden&&document.getElementById('kmWellLoad297')?.dataset.start==='1'")
     assert ev("MODE")==before
     card=p.locator('#kmWellLoad297')
     assert label in card.locator('small').text_content()
     ready("!!document.querySelector('#kmWellLoad297 p')?.textContent&&!document.querySelector('#kmWellLoad297 p').hidden",4000)
     assert 'Kül Kuyusu' in card.locator('p').text_content()
     ready("MODE==='play'&&Z===TOWN&&document.getElementById('kmWellLoad297').hidden")
     assert ev("performance.now()-window.entryAt473")>=11950
     assert ev("loadSave()?.name")== 'Yükleme Provası'
    through('#cGo','create','Yeni oyun')

    out=ev("""(()=>{
      const a=document.createElement('div');a.className='lbl npc';a.textContent='Gezgin Tüccar · 15 Altın';
      document.querySelector('#labels').append(a);
      const g=document.createElement('div');g.className='bf';g.textContent='S';document.querySelector('#buffs').append(g);
      const bb=document.querySelector('#bb');bb.style.display='block';bb.classList.add('boss');
      const mob=getComputedStyle(a).fontSize,bar=bb.querySelector('.hb').getBoundingClientRect().height;
      const buff=getComputedStyle(g.parentElement);
      const rect=g.getBoundingClientRect();
      const rb={width:rect.width,base:g.offsetWidth,opacity:buff.opacity,top:buff.top,left:buff.left};
      const old=P.moving;
      P.moving=4;hudOdak487(.05);
      const moving=document.body.classList.contains('focus487');
      const f=document.querySelector('#s0'),oldStyle=f.style.transitionDuration;f.style.transitionDuration='0s';
      const fade=getComputedStyle(f).opacity;
      f.style.transitionDuration=oldStyle;
      P.moving=0;P.busy=0;P.roll=0;P.dashS=null;P.leap=null;P.whirl=null;
      hudOdak487(.32);
      const idle=!document.body.classList.contains('focus487');
      P.busy=.4;hudOdak487(.05);
      const combat=document.body.classList.contains('focus487');P.busy=0;P.moving=old;
      dmgNum(P.x,P.z,87,'phys',true);
      SET.dnGL12=false;updateDN(.02);const dom=DNS.at(-1).el.style.fontSize;
      SET.dnGL12=true;updateDN(.02);const sprite=DNS.at(-1).fs;
      const hp=getComputedStyle(document.querySelector('#hgm')).opacity;
      a.remove();g.remove();
      return {mob,bar,rb,moving,idle,combat,fade,dom,sprite,hp};
    })()""")
    assert out['mob']=='7.7px' and abs(out['bar']-3)<.05,out
    assert abs(out['rb']['width']/out['rb']['base']-.7)<.01 and out['rb']['opacity']=='0.6',out
    assert out['moving'] and out['idle'] and out['combat'] and out['fade']=='0.65',out
    assert out['hp']=='1' and out['dom']=='10.4px' and abs(out['sprite']-10.4)<.001,out
    assert not errors,errors
    print('PASS mobile HUD',out,flush=True)
