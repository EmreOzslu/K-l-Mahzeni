"""Isolated game/UI smoke. Requires Playwright browsers and prebuilt index.html.
KM_451_BROWSER=webkit (or chromium), KM_CHROMIUM and KM_451_PROOF optional.
Player data is only staged in the test tab. No external requests allowed."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
import base64, os, threading
root=Path(__file__).resolve().parents[2]
file=(root/'src/js/x/451_sovalye_ocak.js').read_text().strip()
page=(root/'index.html').read_text()
assert page.count(file)==1
i=page.rfind('})();')
assert i>page.index(file)
page=page[:i]+'window.__smoke451=s=>eval(s);'+page[i:]
class Static(SimpleHTTPRequestHandler):
 def log_message(self,*_): pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass
engine=os.getenv('KM_451_BROWSER','chromium')
proof=Path(os.environ['KM_451_PROOF']) if os.getenv('KM_451_PROOF') else None
if proof:proof.mkdir(exist_ok=True,parents=True)
with ThreadingHTTPServer(('127.0.0.1',0),partial(Static,directory=root)) as http, sync_playwright() as pw:
 threading.Thread(target=http.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{http.server_port}/'
 opts={}
 if engine=='chromium':
  opts['args']=['--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
  if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 b=getattr(pw,engine).launch(**opts)
 c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block')
 c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/hareket/' in r.request.url or '/assets/anim/' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb'))) else r.abort())
 c.route_web_socket('**/*',lambda ws:None)
 p=c.new_page()
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 p.route(origin+'?lang=tr',lambda r:r.fulfill(body=page,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
 p.add_init_script("""const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
 let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
 p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=80000)
 ev=lambda s:p.evaluate('s=>__smoke451(s)',s)
 def ready():
  p.wait_for_function("""()=>__smoke451("P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'&&!SHIP176.active")""",polling=120,timeout=60000)
 ev("renderer.compile=()=>{};SET.k21cin=false;true")
 p.locator('#bNew').click();p.locator('#cName').fill('Orin')
 p.locator('#clsCards [data-cls="sovalye"]').evaluate('el=>el.click()')
 p.locator('#cGo').click()
 p.wait_for_function("""()=>!!document.querySelector('#shipIntro176 .shipSkip176')||__smoke451("MODE==='play'&&!SHIP176.active")""",polling=120,timeout=60000)
 if p.locator('#shipIntro176 .shipSkip176').count():p.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()')
 ready()
 print(engine,'game entry',ev("[P.cls,MODE,Z.kind]"),errors,flush=True)
 assert ev("""(()=>{
  window.fixture451=(slot,level,f,rar=1)=>{
   const it=slot==='weapon'?{...window.initial451}:makeGear(level,1,slot);
   it.il=level;it.rar=rar;it.unid=false;
   for(let i=0;i<200;i++){
    it.id=951000+200*OCAK451.slots.indexOf(slot)+i;
    if(OCAK451.choose(it,P.cls)?.f===f)return it;
   }
   throw Error('fixture '+JSON.stringify(it).slice(0,200));
  };
  window.initial451=P.eq.weapon;
  P.inv=OCAK451.slots.map(slot=>fixture451(slot,100,4));
  return P.inv.length===3;
 })()""")
 # Real inventory controls, not direct writes to the equipped slots.
 for j,slot in enumerate(('armor','weapon','helm')):
  if not ev("PANEL==='inv'"):p.locator('#bInv').evaluate('e=>e.click()')
  cell=p.locator('#pBody .bag5 button[data-i="0"]').first
  p.wait_for_timeout(510)
  cell.tap(timeout=30000)
  p.wait_for_timeout(120)
  card=p.locator('#pBody [data-ocak451]').first
  assert card.get_attribute('data-ocak451',timeout=15000)==f'sovalye-{slot}-100-4'
  if proof and j==0:p.screenshot(path=proof/'inventory.png')
  p.locator(f'#pBody [data-act="eq:{slot}"]').first.tap(timeout=30000)
  assert ev(f'P.eq.{slot}?.il===100')
  ready()
 print(engine,'equipped',ev('OCAK451.slots.map(s=>P.eq[s].name)'),flush=True)
 if ev("PANEL==='inv'"):p.locator('#bInv').evaluate('e=>e.click()')
 ev("updatePlayerVisual(1/60);true")
 ready()
 print('GLB',ev("""(()=>{updatePlayerVisual(1/60);return OCAK451.slots.map(a=>{const m=P.rig.kg170.finish424[a];return [m.geometry.name,m.visible,m.parent?.name,!!m.skeleton]})})()"""),flush=True)
 result=ev("""(()=>{
  const rig=P.rig,K=rig.kg170,old=P.eq;
  const seen=new Set();
  const check=b=>{if(!b)throw Error('gear check '+seen.size)};
  const col=OCAK451.slots;
  try{
   for(let f=0;f<5;f++)for(let j=1;j<11;j++){
    P.eq={...old};
    for(const sl of col)P.eq[sl]=fixture451(sl,j*10,f);
    const pre=JSON.stringify(P.eq);
    eq170(rig,K);
    const list=col.map(s=>K.finish424[s].geometry);
    eq170(rig,K);
    for(const [i,s] of col.entries()){
     const m=K.finish424[s],d=OCAK451.choose(P.eq[s],P.cls);
     check(m.visible&&m.geometry===list[i]&&m.geometry.name===d.id&&m.parent);
     check(s==='weapon'?m.parent===rig.weapon:m.skeleton===K.parts['kg_'+s].skeleton);
     check(tipHTML(P.eq[s]).includes(d.name)&&bonus424(P.eq[s])===j*j);
     seen.add(d.id);
    }
    check(pre===JSON.stringify(P.eq));
   }
   P.eq.weapon={...P.eq.weapon,uid:'preserved'};
   eq170(rig,K);check(!K.finish424.weapon.geometry.name.startsWith('sovalye-weapon'));
   P.eq={};eq170(rig,K);check(col.every(s=>!K.finish424[s].visible));
  }finally{P.eq=old;eq170(rig,K);}
  return seen.size;
 })()""")
 print(engine,'visible unique GLB fittings',result,'errors',errors,flush=True)
 assert result==150
 assert not errors,errors
 b.close()
