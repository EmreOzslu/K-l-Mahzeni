"""New epoch on a real title screen, with only fabricated legacy records."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import os
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
assert i>0
page=page[:i]+'window.__read423=s=>eval(s);'+page[i:]
with ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=root)) as s,sync_playwright() as p:
 Thread(target=s.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{s.server_port}/'
 b=p.chromium.launch(executable_path=os.environ.get('KM_CHROMIUM'),args=['--no-sandbox','--disable-crash-reporter','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 c=b.new_context(viewport={'width':851,'height':393},service_workers='block')
 c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and '/assets/' not in r.request.url else r.abort())
 c.route_web_socket('**/*',lambda w:None)
 q=c.new_page();errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
 q.route(origin+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8',headers={'Content-Security-Policy':"connect-src 'self' blob: data:"}))
 q.add_init_script("""const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
  const specimen=JSON.stringify({name:'Backup Fixture',cls:'sovalye',lvl:53,_t:101});
  if(!localStorage.getItem('kulmahzeni_v3'))localStorage.setItem('kulmahzeni_v3',specimen);
  localStorage.setItem('km_slot','1');localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
  localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));""")
 q.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=65000)
 q.wait_for_function("typeof window.__read423==='function'")
 ev=lambda s:q.evaluate('s=>__read423(s)',s)
 assert ev("MODE==='title'&&SLOT===0&&Array.from({length:NSLOT},(_,i)=>slotMeta(i)).every(x=>x===null)")
 assert ev("JSON.parse(localStorage.getItem('kulmahzeni_v3')).lvl===53")
 ev("setSlot(2);localStorage.setItem(SAVEK,JSON.stringify({name:'New Fixture',cls:'sovalye',lvl:1,_t:102}));true")
 q.reload(wait_until='domcontentloaded',timeout=65000)
 q.wait_for_function("typeof window.__read423==='function'")
 assert ev("SLOT===2&&slotMeta(2).name==='New Fixture'&&slotMeta(0)===null")
 assert ev("JSON.parse(localStorage.getItem('kulmahzeni_v3')).name==='Backup Fixture'")
 assert not errors,errors
 print('423 browser: empty first boot, new record survives reload, legacy remains unchanged')
 b.close()
