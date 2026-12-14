import os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
game=Path(sys.argv[1] if len(sys.argv)>1 else Path(__file__).resolve().parents[2]/'index.html').read_text()
i=game.rfind('})();')
assert i>0
game=game[:i]+"window.hoverQA509=s=>eval(s);"+game[i:]
url='http://127.0.0.1:37059/'
with sync_playwright() as p,p.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 c=b.new_context(viewport={'width':960,'height':540},service_workers='block')
 c.route('**/*',lambda r:r.fulfill(body=game,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
 c.route_web_socket('**/*',lambda _:None)
 page=c.new_page()
 page.add_init_script("localStorage.setItem('km_s1_seen','1');const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url,wait_until='domcontentloaded',timeout=45000)
 page.wait_for_function("typeof hoverQA509==='function'")
 ev=lambda s:page.evaluate('s=>hoverQA509(s)',s)
 result=ev("""P=newPlayer('sovalye','QA');P.x=2.5;P.z=2.5;PANEL=null;MODE='play';
 Z={kind:'dungeon',W:12,H:12,grid:new Uint8Array(144),enemies:[],inter:[]};
 for(let i=0;i<9;i++)Z.grid[i*12+4]=1;
 HOVI={x:8.5,z:2.5,used:false};clickWorld({shiftKey:false});
 const first=CLK.path;const saved=JSON.stringify(first);
 HOVI={x:9.5,z:10.5,used:false};clickWorld({shiftKey:false});
 [CLK.kind,first.length,CLK.path.length,JSON.stringify(first)===saved,astarScratch10b.gs.length,CLK.goal.x]""")
 assert result[0]=='inter' and result[1]>1 and result[2]>1 and result[3:] == [True,144,9.5], (result,errors)
 assert not errors,errors
 print('Actual served index, desktop Chromium WebGL: clickWorld to setGoal to A* retained old route, found two new wall-detour routes and reused 144-cell scratch.')
