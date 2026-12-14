import os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
game=(Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[2]/'index.html').read_text()
if len(sys.argv)>3 and 'Reject the distant square first' not in game:
 old,new=[Path(x).read_text().strip() for x in sys.argv[2:4]]
 marker='/* minimap (circular, inside the thorn ring) */'
 a=game.index(marker)
 tail=' mmc.fillStyle=mmShade275;mmc.fillRect(0,0,cw,cw);}'
 z=game.index(tail,a)+len(tail)
 game=game[:a]+new[new.index(marker):]+game[z:]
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
 result=ev("""MODE='play';P=newPlayer('sovalye','QA');P.x=40;P.z=40;
 cam.zoom=1;
 Z={kind:'dungeon',W:80,H:80,grid:new Uint8Array(6400).fill(1),seen:new Uint8Array(6400).fill(1),inter:[],enemies:[{x:47,z:40,rar:0},{x:55,z:55,rar:3}]};
 drawMap();const px=(x,y)=>[...mmc.getImageData(x,y,1,1).data];
 const colors=[px(129,100),px(163,163)];
 Z.enemies[0].dead=true;Z.enemies.pop();drawMap();[...colors,px(129,100),px(163,163)]""")
 assert result[0][0]>result[2][0]+40 and result[0][0]>2*result[0][1] and result[1]==result[3], (result,errors)
 assert not errors,errors
 print('Actual served index, Chromium Canvas: nearby dot visible, diagonal out-of-range dot absent, dead dot cleared.')
