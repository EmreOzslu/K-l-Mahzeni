"""Real Chromium mobile hero GLBs and Three.js equip sandbox. No external requests."""
import os,threading
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(os.getenv('KM_531_ROOT',str(Path(__file__).resolve().parents[2])))
assets=Path(os.getenv('KM_BOSS_ASSET_ROOT',str(root)))
page=(root/'index.html').read_text()
if os.getenv('KM_531_SOURCE') and 'const KMLOOK531=' not in page:
 source=Path(os.environ['KM_531_SOURCE']).read_text()
 cat=Path(os.environ['KM_531_CATALOG_DIR'])
 if 'const KMEQUIP200=' not in page:
  catalog=(cat/'knight.js').read_text()+"\n"+(cat/'witch.js').read_text()+"\n"
  catalog+="const KMEQUIP200=(()=>{const k=knightSet(THREE),w=witchSet(THREE);return{list:c=>c==='sovalye'?k:c==='cadi'?w:[],get:id=>[...k,...w].find(e=>e.id===id)||null}})();"
 else:catalog=''
 i=page.rfind('})();')
 page=page[:i]+catalog+'\n'+source+'\n'+page[i:]
assert 'const KMLOOK531=' in page
i=page.rfind('})();')
page=page[:i]+'\nwindow.KMQA520=s=>eval(s);\n'+page[i:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionResetError):pass
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as http,sync_playwright() as w:
 threading.Thread(target=http.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{http.server_port}/'
 with w.chromium.launch(**opts) as b:
  for cls in os.getenv('KM_531_CLASSES','sovalye,cadi').split(','):
   ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
   with b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,user_agent=ua,service_workers='block') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith("blob:"+url) or r.request.url.startswith(url) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/anim/' in r.request.url or '/assets/hareket/' in r.request.url or '/assets/ic12/' in r.request.url or r.request.url.endswith('antique_estoc.glb')) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.route(url+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
    p.add_init_script("""const raf520=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf520(cb);
     localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    p.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=60000)
    p.wait_for_function("()=>typeof KMQA520==='function'")
    ev=lambda s:p.evaluate('s=>KMQA520(s)',s)
    ev("SHIP176.pass=1;SET.k21cin=false;window.render520=render;render=()=>{};renderer.compile=()=>{};true")
    ev(f"startGame(newPlayer('{cls}','Orin'),false);true")
    p.wait_for_function("expr=>KMQA520(expr)",arg=f"MODE==='play'&&P.cls==='{cls}'&&!!P.rig?.kg170",polling=150,timeout=40000)
    print('entered',cls,flush=True)
    assert ev("""(()=>{const cls=P.cls,target=cls==='cadi'?'staff':'sword';
     for(let i=0;i<300;i++){const it=makeGear(60,1,'weapon');if(it.cls===cls&&it.m===target){P.inv=[it];return true;}}return false;})()""")
    p.locator('#bInv').evaluate('e=>e.click()')
    q=lambda sel:p.locator('#pBody '+sel).first
    q('.bag5 [data-i="0"]').tap(timeout=18000)
    q('[data-act="eq:weapon"]').tap(timeout=30000)
    ev('updatePlayerVisual(1/60);true')
    p.wait_for_function('expr=>KMQA520(expr)',arg="!!P.rig?.kg170&&!!P.rig?.weapon",polling=120,timeout=20000)
    q('[data-eq="weapon"]').tap(timeout=30000)
    dropdown=q('select[data-look531]')
    assert dropdown.locator('option').count()==(21 if cls=='cadi' else 5)
    ev("""window.host531=P.rig.weapon;window.masks531=host531.children.map(o=>[o,o.layers.mask]);window.eq531=JSON.stringify(P.eq);true""")
    id=dropdown.locator('option').nth(1).get_attribute('value')
    dropdown.select_option(id)
    shown=ev("""(()=>{
     const r=P.rig;eq170(r,r.kg170);updatePlayerVisual(1/60);eq170(r,r.kg170);
     const found=r.weapon.getObjectByName('km-look531-'+""" +repr(id)+"""),hosts=r.weapon===host531;
     return [hosts,!!found,found?.parent===host531,host531.children.filter(k=>k!==found).every(k=>{let ok=true;k.traverse(x=>{if(x.isMesh&&x.layers.mask!==0)ok=false;});return ok;}),JSON.stringify(P.eq)===eq531,r.kg170.parts.kg_armor.isSkinnedMesh];
    })()""")
    assert shown==[True]*6,shown
    ev("renderer.render(scene,camera);true")
    dropdown.select_option('')
    assert ev("""!host531.children.some(o=>o.name.startsWith('km-look531-'))&&masks531.every(([o,m])=>o.layers.mask===m)&&JSON.stringify(P.eq)===eq531""")
    assert not errors,errors
    print(cls,'actual hero GLB, native equip → select rigid model → render → original restore',flush=True)
