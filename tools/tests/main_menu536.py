"""Live main-menu layout, localized navigation and save/continue, Playwright."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright
root=Path(os.environ.get('KM_MENU_ROOT',Path(__file__).resolve().parents[2]))
assets=Path(os.environ.get('KM_BOSS_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
if os.getenv('KM_MENU_CSS'):
 css=Path(os.environ['KM_MENU_CSS']).read_text()
 if css not in fixed:
  before=(root/'src/css/60_ilk.css').read_text();assert before in fixed
  fixed=fixed.replace(before,css+'\n'+before,1)
end=fixed.rfind('})();');fixed=fixed[:end]+"window.menuQA536=s=>eval(s);"+fixed[end:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionResetError):pass
options={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):options['executable_path']=os.environ['KM_CHROMIUM']
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as server,sync_playwright() as pw:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{server.server_port}/'
 with pw.chromium.launch(**options) as browser:
  for mode,width,height in [('tiny-phone',568,320),('phone',851,393),('desktop',1440,900)]:
   if os.getenv('KM_MENU_MATRIX') and mode not in os.environ['KM_MENU_MATRIX'].split(','):continue
   touch=mode!='desktop'
   params=dict(viewport={'width':width,'height':height},has_touch=touch,is_mobile=touch,service_workers='block',reduced_motion='reduce')
   if touch:params['user_agent']='Mozilla/5.0 (Linux; Android 14; Pixel) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
   with browser.new_context(**params) as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or any('/assets/'+folder+'/' in r.request.url for folder in ['hero','anim','artbook','ui'])) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    c.add_init_script("""if(!localStorage.getItem('km2set'))localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,startLoad473:false}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    page=c.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
    page.route(lambda u: u.split('?',1)[0]==url,lambda r:r.fulfill(body=fixed,content_type='text/html; charset=utf-8'))
    def ready():
     page.wait_for_function("typeof menuQA536==='function'")
     page.locator('#lang12').wait_for()
     page.wait_for_function("!document.querySelector('#bNew').disabled")
    page.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000);ready()
    ev=lambda s:page.evaluate('s=>menuQA536(s)',s)
    def inspect(saved):
     x=ev("""(()=>{const get=s=>document.querySelector(s),box=e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom,r.height,r.width]},l=get('.fr5l');
       return {sw:l.scrollWidth,cw:l.clientWidth,sh:l.scrollHeight,ch:l.clientHeight,rail:box(l),width:innerWidth,height:innerHeight,n:box(get('#bNew')),slots:box(get('#bSlots')),c:box(get('#bCont')),acc:box(get('#fr5acc')),lang:box(get('#lang12')),name:get('#bCont b')?.textContent,grid:getComputedStyle(get('.fr5m')).display};})()""")
     assert x['sw']<=x['cw']+1 and x['sh']<=x['ch']+1,x
     for key in ['n','slots','acc','lang']+(['c'] if saved else []):
      left,top,right,bottom,h,w=x[key];assert left>=0 and right<=x['width'] and top>=0 and bottom<=x['height'],(key,x)
      if touch:assert h>=44,(key,x)
     if touch:assert x['grid']=='grid' and x['n'][2]<=x['slots'][0],x
     if saved:assert x['name']=='Kül Provası',x
     return x
    print(mode,'initial',inspect(False),flush=True)
    if mode=='tiny-phone':
     page.locator('#lang12').click()
     page.wait_for_load_state('domcontentloaded');ready()
     assert ev('document.documentElement.lang')=='en'
     assert 'New' in page.locator('#bNew').inner_text()
     inspect(False)
    ev("render=()=>{};renderer.compile=()=>{};SHIP176.pass=1;true")
    page.locator('#bNew').click(timeout=15000)
    page.locator('#cName').fill('Kül Provası')
    page.locator('#cGo').evaluate('el=>el.onclick()')
    page.wait_for_function("menuQA536(\"MODE==='play'&&!!loadSave()\")",timeout=30000)
    page.reload(wait_until='domcontentloaded',timeout=45000);ready()
    ev("render=()=>{};renderer.compile=()=>{};true")
    print(mode,'saved',inspect(True),flush=True)
    page.locator('#bSlots').click()
    assert page.locator('#slotO').is_visible()
    ev("slotClose();true") if ev("typeof slotClose==='function'") else page.reload(wait_until='domcontentloaded',timeout=45000)
    ready();ev("render=()=>{};renderer.compile=()=>{};true")
    page.locator('#bCont').click()
    page.wait_for_function("menuQA536(\"MODE==='play'&&P?.name==='Kül Provası'\")",timeout=30000)
    assert not errs,errs
    print(mode,'start, slots and continue PASS',flush=True)
