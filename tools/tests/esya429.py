"""429: tasarımı olmayan zırh/miğfer sınıf kademesini giyer; ad/temel/savunma değişmez."""
import os,threading,json,base64
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
    def copyfile(self,*args):
        try: super().copyfile(*args)
        except (BrokenPipeError, ConnectionError): pass

probe=r"""(()=>{
 const out=[],r=P.rig,K=r.kg170,mk=(il,rar,s)=>{const x=makeGear(il,rar,s);delete x.km222;return x;};
 function check(v,s){if(!v)throw Error(P.cls+' '+s);}
 for(const [il,rar,want] of [[1,0,-1],[3,0,0],[12,2,3],[60,5,6]]){
  const a=mk(il,rar,'armor'),h=mk(il,rar,'helm'),name=a.name,base=a.base,def=JSON.stringify(a.def||{});
  P.eq.armor=a;P.eq.helm=h;calcStats();eq170(r,K);const f=K.forged223||{};
  if(want<0){check(!a.km222&&!f.armor?.visible,'starter stays native');continue;}
  check(a.km222&&h.km222&&a.km222.vis429,'look assigned '+il);
  check(a.km222.tier<=want&&a.km222.tier>=want-1,'tier '+il+' '+a.km222.tier);
  check(f.armor?.visible&&f.helm?.visible,'forged visible '+il);
  check(a.name===name&&a.base===base&&a.km222.from===base,'identity');
  check(JSON.stringify(a.def||{})===def,'defence unchanged');
  out.push([il,rar,a.km222.tier,h.km222.tier]);
 }
 const n=GOR429.n;for(let i=0;i<30;i++)eq170(r,K);check(n===GOR429.n,'per-frame work');
 return {rows:out,plate:''};
})()"""
def run(browser,origin,cls):
    ctx=browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block')
    ctx.route_web_socket('**/*',lambda ws:None)
    ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
    page=ctx.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.add_init_script("""const raf=window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame=cb=>window.__stopLoop&&cb.name==='loop'?0:raf(cb);
    localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));
    localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
    Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    page.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=80000)
    ev=lambda s:page.evaluate('s=>window.__ev(s)',s)
    ev("SET.k21cin=false;true")
    page.locator('#bNew').click()
    page.locator('#cName').fill('QA')
    card='#clsCards [data-cls="'+cls+'"]'
    page.wait_for_function("s=>typeof document.querySelector(s)?.onclick==='function'",arg=card,timeout=45000)
    page.locator(card).evaluate('el=>el.onclick({detail:1})')
    page.wait_for_function('c=>__ev("SELCLS")===c',arg=cls,timeout=20000)
    page.locator('#cGo').click()
    page.wait_for_timeout(500)
    if ev("MODE")=='create':page.locator('#cGo').evaluate('el=>el.onclick()')  # ilk tık bazen yutuluyor
    page.wait_for_function("""()=>!!document.querySelector('#shipIntro176 .shipSkip176')||
        __ev("MODE==='play'&&!SHIP176.active")""",polling=120,timeout=90000)
    if page.locator('#shipIntro176 .shipSkip176').count():
        page.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()')
    page.wait_for_function("""()=>__ev("!!P?.rig?.kg170&&MODE==='play'")""",polling=150,timeout=90000)
    assert ev('P.cls')==cls
    page.evaluate('window.__stopLoop=true');page.wait_for_timeout(300)
    result=ev(probe)
    print(cls,result['rows'],flush=True)
    if False:
        (Path(os.environ['KM_SHOTS'])/(cls+'429.png')).write_bytes(base64.b64decode(result['plate'].split(',')[1]))
    assert not errors,errors[:4]
    ctx.close()

with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=root)) as server,sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(executable_path=os.getenv('KM_CHROME'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for hero in ['cadi','sovalye']:
        run(browser,f'http://127.0.0.1:{server.server_port}/',hero)
    browser.close()
