"""Run against a local two-floor release. Inject only a test probe, retaining CSP."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
import os,time

root=Path(os.environ['ASH_PACKAGE'])
html=(root/'index.html').read_text()
end=html.rfind('})();',0,html.rfind('</script>',0,html.rfind('<script defer src="/km-version.js"')))
assert end>0 and 'Content-Security-Policy' in html and 'const KASIF782=' in html
html=html[:end]+"""
window.probe782={
 prep(){renderer.compile=()=>{};SET.k21cin=false},
 get mode(){return MODE},get zone(){return Z.kind},
 start(){
  if(SHIP176.active)shipFinish176();
  skip27();end27();switchZone(TOWN,{x:30,z:32.8});
  document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());
  modalClose();drawMap();return [MODE,PANEL,Z.kind];
 },
 floor(){mapClose114();enterFloor(1,55);return Z.kind},
 get on(){return MAP114.on},
 get valid(){return KM2D.permit(1)&&KM2D.permit(2)&&!KM2D.permit(3)}
};
"""+html[end:]

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass

with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root)) as srv,sync_playwright() as w:
    Thread(target=srv.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{srv.server_port}/?lang=tr'
    with w.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=['--enable-unsafe-swiftshader']) as browser:
        c=browser.new_context(is_mobile=True,has_touch=True,viewport={'width':740,'height':360},service_workers='block')
        c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url.split('?')[0]) else r.abort())
        c.route_web_socket('**/*',lambda _:None)
        p=c.new_page();errors=[]
        p.on('pageerror',lambda err:errors.append(str(err)))
        p.route(url,lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
        p.add_init_script("""const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);Element.prototype.requestFullscreen=()=>Promise.reject('test');localStorage.setItem('d2v1:km2set',JSON.stringify({q:'mid',sound:false}));localStorage.setItem('d2v1:km_s1_seen','1');localStorage.setItem('d2v1:km_exp77','3');""")
        def wait(code,timeout=30000):
            until=time.monotonic()+timeout/1000
            while time.monotonic()<until:
                if p.evaluate(code):return
                p.wait_for_timeout(150)
            raise AssertionError((code,errors))
        p.goto(url,wait_until='domcontentloaded',timeout=120000)
        wait("typeof probe782!=='undefined'")
        p.evaluate('probe782.prep()')
        p.locator('#bNew').click(timeout=60000)
        p.locator('#cName').fill('Taro')
        p.locator('#clsCards [data-cls=sovalye]').evaluate('e=>e.click()')
        p.locator('#cGo').click(timeout=60000)
        wait("['ship176','play'].includes(probe782.mode)",timeout=60000)
        state=p.evaluate('probe782.start()')
        print(state,errors,flush=True)
        assert state[0]=='play' and not state[1] and state[2]=='town'
        p.locator('#mm').tap(timeout=60000)
        assert p.evaluate('probe782.on')
        p.locator('.tools782 button').first.tap()
        p.locator('.atlas782 [data-m114=x]').tap()
        assert not p.evaluate('probe782.on')
        p.evaluate("probe782.floor()")
        wait("probe782.zone==='dungeon'",timeout=120000)
        wait("!document.querySelector('#kmWellLoad297:not([hidden])')",timeout=120000)
        p.locator('#mm').tap(timeout=60000)
        p.locator('.atlas782 nav button').first.tap()
        assert p.evaluate('probe782.on&&probe782.valid')
        assert not errors,errors
        print('Demo harita, yakınlaştırma, kat geçişi, iki kat sınırı geçti')
