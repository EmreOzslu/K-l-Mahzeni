"""430: Fırtına Cadısı kadın mocap duruş/yürüyüş/koşu: klipler çözülür, girdiyle devreye girer, kapatılınca söner."""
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

def probe(page,ev):
    st=lambda:ev("(()=>{const s=P.rig.kg170.c430;return s?[s.wi,s.ww,s.wr]:[0,0,0]})()")
    assert ev("['idle','walk','run'].every(k=>CADI430.dec(k)&&CADI430.dec(k).every(Number.isFinite))")
    ev("FGOV.grace=Infinity;P.z+=6;window.__jv=setInterval(()=>{INP.joy={vx:0,vy:-.42};},5);true")
    page.wait_for_function("()=>__ev('(P.rig.kg170.c430?.ww||0)>.99')",polling=100,timeout=20000)
    ev("clearInterval(window.__jv);INP.joy=null;window.__jv=setInterval(()=>{INP.joy={vx:0,vy:-1};},5);true")
    page.wait_for_function("()=>__ev('(P.rig.kg170.c430?.wr||0)>.99')",polling=100,timeout=20000)
    ev("clearInterval(window.__jv);INP.joy=null;true")
    # durunca yürüyüş/koşu söner, duruşu 427 devralır
    page.wait_for_function("()=>__ev('(P.rig.kg170.c430?.ww||0)+(P.rig.kg170.c430?.wr||0)===0&&(P.rig.kg170.idle427?.weight||0)>.99')",polling=150,timeout=40000)
    ev("SET.cadi430=false;window.__jv=setInterval(()=>{INP.joy={vx:0,vy:-.42};},5);true")
    page.wait_for_timeout(1500)
    assert ev("(P.rig.kg170.c430?.ww||0)===0"), 'kapatma'
    ev("clearInterval(window.__jv);INP.joy=null;SET.cadi430=true;true")
    return 'yürüyüş, koşu, 427 duruşa devir, kapatma: tamam'
def run(browser,origin,cls):
    ctx=browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block')
    ctx.route_web_socket('**/*',lambda ws:None)
    ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
    page=ctx.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.add_init_script("""const raf=window.requestAnimationFrame.bind(window);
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
    page.wait_for_function("""()=>!!document.querySelector('#shipIntro176 .shipSkip176')||
        __ev("MODE==='play'&&!SHIP176.active")""",polling=120,timeout=90000)
    if page.locator('#shipIntro176 .shipSkip176').count():
        page.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()')
    page.wait_for_function("""()=>__ev("!!P?.rig?.kg170&&MODE==='play'")""",polling=150,timeout=90000)
    assert ev('P.cls')==cls
    result=probe(page,ev)
    print(cls,result,flush=True)
    if False:
        (Path(os.environ['KM_SHOTS'])/(cls+'430.png')).write_bytes(base64.b64decode(result['plate'].split(',')[1]))
    assert not errors,errors[:4]
    ctx.close()

with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=root)) as server,sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(executable_path=os.getenv('KM_CHROME'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for hero in ['cadi']:
        run(browser,f'http://127.0.0.1:{server.server_port}/',hero)
    browser.close()
