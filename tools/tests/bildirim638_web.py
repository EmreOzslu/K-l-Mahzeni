"""Routines are delayed and deduplicated; untagged warning/reward calls stay immediate."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
html=(Path(__file__).resolve().parents[2]/'index.html').read_text()
at=html.rfind('})();')
html=html[:at]+"window.notifyQA638=s=>eval(s);"+html[at:]
url='http://127.0.0.1:37638/?lang=tr'
args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
kw={'args':args}
if os.getenv('KM_CHROMIUM'):kw['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**kw) as b:
 for mobile in [True,False]:
  with b.new_context(viewport={'width':851 if mobile else 1440,'height':393 if mobile else 900},is_mobile=mobile,has_touch=mobile,service_workers='block') as c:
   c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
   p.goto(url,wait_until='domcontentloaded',timeout=60000);p.wait_for_function("typeof notifyQA638==='function'")
   ev=lambda s:p.evaluate('s=>notifyQA638(s)',s)
   ev("""MODE='play';P=newPlayer('sovalye','QA');PANEL=null;Z={kind:'dungeon',enemies:[{x:P.x,z:P.z}]};SET.ntf=1;
    document.body.classList.toggle('hud-mob',matchMedia('(pointer:coarse)').matches);$('#msgs').replaceChildren();""")
   title=lambda: p.locator('#banner h2').text_content(timeout=3500)
   ev("banner('Lanetli sandık','Dalgalar geliyor');NOTICE638.routine('merc-level','Yoldaş','Seviye 2');NOTICE638.routine('merc-level','Yoldaş','Seviye 3');")
   if mobile:
    assert title()=='Lanetli sandık'
    ev("banner('Saldırı uyarısı','Dışarı çık');Z.enemies=[];")
    p.wait_for_function("document.querySelector('#banner h2')?.textContent==='Saldırı uyarısı'",timeout=5500)
    p.wait_for_function("document.querySelector('#banner h2')?.textContent==='Yoldaş'",timeout=6500)
    assert p.locator('#banner p').text_content()=='Seviye 3'
    ev("Z.enemies=[{x:P.x,z:P.z}];NOTICE638.routine('merc-late','Eski bölge','Bekle');Z={kind:'town',enemies:[]};")
    p.wait_for_timeout(1000);assert title()=='Yoldaş'
    ev("banner('Yeni tehdit','Hemen göster');")
    assert title()=='Yeni tehdit'
    ev("SET.ntf=2;NOTICE638.routine('test','Hepsi','Sırada');")
    p.wait_for_function("document.querySelector('#banner h2')?.textContent==='Hepsi'",timeout=5500)
    ev("SET.ntf=1")
   else:p.wait_for_function("document.querySelector('#banner h2')?.textContent==='Yoldaş'",timeout=5500)
   n=ev("""LLOG.replaceChildren();msg('Çanta dolu');msg('Çanta dolu');msg('Kayıt uyarısı');msg('Kayıt uyarısı');
    ['Çanta dolu','Kayıt uyarısı'].map(t=>[...LLOG.children].filter(el=>el.textContent.startsWith(t)).reduce((sum,el)=>sum+(+el.dataset.n68||1),0))""")
   assert n==([1,2] if mobile else [2,2]),(mobile,n)
   assert not errors,errors
   print('mobile priority, dedup, coalescing, zone expiry, full-volume option' if mobile else 'desktop calls unchanged',flush=True)
