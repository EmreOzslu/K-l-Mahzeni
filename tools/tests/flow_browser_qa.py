import os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
game=(Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[2]/'index.html').read_text()
if len(sys.argv)>3 and 'flowDX07' not in game:
 new=Path(sys.argv[3]).read_text()
 marker='let FLOW='
 limit='/* ---------- enemies'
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
 result=ev("""MODE='play';P=newPlayer('sovalye','QA');P.x=2.5;P.z=2.5;
 Z={kind:'dungeon',W:12,H:12,grid:new Uint8Array(144)};
 for(let y=0;y<9;y++)Z.grid[y*12+4]=1;
 updateFlow(.41);const old=flowQueue07;const v=flowDir({x:5.5,z:2.5});
 const steps=FLOW[2*12+5];P.x=8.5;P.z=2.5;updateFlow(.41);
 [v,steps,FLOW[2*12+5],flowQueue07===old,flowDir({x:5.5,z:2.5})]""")
 assert result==[[0,1],16,3,True,[1,0]],(result,errors)
 assert not errors,errors
 print('Actual game HTML Chromium: enemy flow detours wall, reuses queue and changes direction after player move.')
