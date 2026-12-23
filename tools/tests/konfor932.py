"""Exercise comfort from a real local build or ASH_PACKAGE, no external requests."""
import os
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

demo=os.getenv('ASH_PACKAGE')
root=Path(demo) if demo else Path(__file__).resolve().parents[2]
html=(root/'index.html').read_text()
mark='const KONFOR932='
assert html.count(mark)==1
html=html.replace(mark,'''window.check932={
 prep(){renderer.compile=()=>{};SET.k21cin=false},
 start(){SHIP176.pass=1;setSlot(0);SELCLS='sovalye';startGame(newPlayer('sovalye','Taro',0),true);SHIP176.pass=0},
 open(){
  if(SHIP176.active)shipFinish176();
  skip27();end27();switchZone(TOWN,{x:30,z:32.8});
  document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());
  modalClose();
 },
 settings(){openPanel('set')},
 close(){closePanel()},
 active(){return MODE},
 sample(){msg('932 Test');msg('932 Test')},
 damage(){const before=DNS.length;
  for(let i=0;i<6;i++)dmgNum(P.x,P.z,14,'phys',false);
  const after=DNS.length;dmgNum(P.x,P.z,42,'phys',true);dmgNum(P.x,P.z,20,'hurt',false);
  return [after-before,DNS.length-after]},
};
'''+mark)
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root)) as srv,sync_playwright() as pw:
    Thread(target=srv.serve_forever,daemon=True).start()
    host=f'http://127.0.0.1:{srv.server_port}/'
    url=host+'?lang=tr'
    with pw.chromium.launch(executable_path=os.getenv('KM_CHROME'),args=['--enable-unsafe-swiftshader']) as browser:
        c=browser.new_context(is_mobile=True,has_touch=True,viewport={'width':844,'height':390},service_workers='block')
        c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(host) else r.abort())
        c.route_web_socket('**/*',lambda _:None)
        p=c.new_page()
        errors=[]
        p.on('pageerror',lambda err:errors.append(str(err)))
        p.route(url,lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
        p.add_init_script("""const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);Element.prototype.requestFullscreen=()=>Promise.reject('test');for(const prefix of ['','d2v1:']){localStorage.setItem(prefix+'km_s1_seen','1');localStorage.setItem(prefix+'km_exp77','3')}""")
        p.goto(url,wait_until='domcontentloaded',timeout=140000)
        print('loaded',errors)
        p.evaluate('check932.prep()')
        if demo:
            p.locator('#bNew').click(timeout=60000)
            p.locator('#cName').fill('Taro')
            p.locator('#clsCards [data-cls=sovalye]').evaluate('e=>e.click()')
            p.locator('#cGo').click(timeout=90000)
        else:p.evaluate('check932.start()')
        for _ in range(300):
            if p.evaluate("['ship176','play'].includes(check932.active())"):break
            p.wait_for_timeout(300)
        else: raise AssertionError(errors)
        p.evaluate('check932.open()')
        p.wait_for_timeout(900)
        p.locator('#kmWellLoad297').wait_for(state='hidden',timeout=180000)
        p.evaluate('check932.settings()')
        p.wait_for_timeout(500)
        print('panel',errors)
        p.screenshot(path='/tmp/konfor932-home.png')
        p.locator('#open932').tap(timeout=12000)
        d=p.locator('#comfort932')
        d.locator('nav button').first.tap()
        assert d.locator(':checked').count()==6
        p.evaluate('check932.sample()')
        print('numbers', result:=p.evaluate('check932.damage()'))
        assert result[0]<=1 and result[1]==2
        for w,h in [(844,390),(568,320),(390,844),(1366,768)]:
            p.set_viewport_size(dict(width=w,height=h))
            p.wait_for_timeout(250)
            p.screenshot(path=f'/tmp/konfor932-{w}.png')
            assert d.evaluate('e=>e.scrollWidth<=e.clientWidth+1 && e.querySelector("section").scrollWidth<=e.querySelector("section").clientWidth+1')
            d.locator('nav button').nth(1).tap(timeout=5000)
            assert d.locator(':checked').count()==5
        d.locator('header button').tap()
        p.locator('#open932').tap()
        print('log',d.locator('details').text_content()[:140])
        assert '932 Test ×2' in d.text_content()
        d.locator('nav button').last.tap()
        assert not d.locator(':checked').count()
        p.keyboard.press('Escape')
        assert not d.is_visible()
        p.evaluate('check932.close()')
        assert not p.locator('#open932').count()
        assert not errors,errors
        print('PASS',root)
