import os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
game=(Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[2]/'index.html').read_text()
if len(sys.argv)>3 and 'const peerOpen77=' not in game:
 old,new=[Path(x).read_text().strip() for x in sys.argv[2:4]]
 marker='/* ---------- 1) telemetri hapı ---------- */'
 limit="if(typeof rm9Reconnect"
 a=game.index(marker);z=game.index(limit,a)
 game=game[:a]+new[new.index(marker):new.index(limit)]+game[z:]
i=game.rfind('})();')
assert i>0
game=game[:i]+"window.hoverQA509=s=>eval(s);"+game[i:]
url='http://127.0.0.1:37059/'
with sync_playwright() as p,p.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 c=b.new_context(viewport={'width':960,'height':540},service_workers='block')
 c.route('**/*',lambda r:r.fulfill(body=game,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
 c.route_web_socket('**/*',lambda _:None)
 page=c.new_page()
 page.add_init_script("localStorage.setItem('km_s1_seen','1');const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url,wait_until='domcontentloaded',timeout=45000)
 page.wait_for_function("typeof hoverQA509==='function'")
 ev=lambda s:page.evaluate('s=>hoverQA509(s)',s)
 result=ev("""MODE='play';const fn=XTICK.find(x=>x.toString().includes('TL77.el'));
 TL77.bat={level:.31,charging:false};TL77.t=-100;fn();
 const el=document.getElementById('tl77'),span=el.querySelector('span'),stable=el.innerHTML;
 TL77.bat.level=.32;TL77.t=-100;fn();
 const stableNode=span===el.querySelector('span')&&stable===el.innerHTML;
 TL77.bat.charging=true;TL77.t=-100;fn();
 [stableNode,el.innerHTML!==stable,el.querySelectorAll('svg').length,el.querySelector('span').textContent]""")
 assert result[:3]==[True,True,2] and len(result[3])==5,(result,errors)
 assert not errors,errors
 print('Actual served index, desktop Chromium: battery pulse retains identical clock DOM, charging changes icon.')
