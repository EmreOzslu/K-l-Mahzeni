import os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
game=(Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[2]/'index.html').read_text()
if len(sys.argv)>2:
 new=Path(sys.argv[2]).read_text()
 marker='class PSys{'
 limit='const PA=new PSys'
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
 result=ev("""(()=>{const g=new THREE.Scene(),c=new THREE.PerspectiveCamera(65,1,.1,30);
 c.position.set(0,0,3);c.lookAt(0,0,0);const p=new PSys(3200,false);g.add(p.pts);
 const rt=new THREE.WebGLRenderTarget(16,16),pixels=new Uint8Array(1024);
 const sample=()=>{renderer.setRenderTarget(rt);renderer.render(g,c);renderer.readRenderTargetPixels(rt,0,0,16,16,pixels);return [renderer.info.render.points,[...pixels]];};
 const empty=sample()[0];for(let k=0;k<35;k++)p.emit((k%5-2)*.15,(k%7-3)*.15,0,0,0,0,.4,.06,[.4,.7,.9],0,0,0,.3);
 p.update(.02);const a=sample();p.geo.setDrawRange(0,p.n);const b=sample();
 p.clear();const end=sample()[0];renderer.setRenderTarget(null);rt.dispose();
 return [empty,a[0],b[0],a[1].join(',')===b[1].join(','),a[1].some((v,i)=>i%4===0&&v>0),end];})()""")
 assert result==[0,35,3200,True,True,0], (result,errors)
 assert not errors,errors
 print('Real WebGL: 0/35/3200 submitted vertices, same nonempty RGBA raster, clear back to 0.')
