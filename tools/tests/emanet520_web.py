"""Real Chromium mobile hero GLBs and Three.js equip sandbox. No external requests."""
import os,threading
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(os.getenv('KM_520_ROOT',str(Path(__file__).resolve().parents[2])))
src=Path(os.getenv('KM_520_SOURCE',str(root/'src/js/x')))
assets=Path(os.getenv('KM_BOSS_ASSET_ROOT',str(root)))
page=(root/'index.html').read_text()
new=(src/'520_bes_emanet.js').read_text().strip()
assert new in page, 'Rebuild index.html before running this test'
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
  for cls in os.getenv('KM_520_CLASSES','sovalye,cadi').split(','):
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
    if os.getenv('KM_520_DIRECT'):
     ev(f"startGame(newPlayer('{cls}','Orin'),false);true")
    else:
     p.locator('#bNew').click(timeout=15000)
     p.locator(f'#clsCards [data-cls="{cls}"]').evaluate('el=>el.onclick({detail:1})')
     p.locator('#cName').fill('Orin')
     p.locator('#cGo').evaluate('el=>el.onclick()')
    p.wait_for_function("expr=>KMQA520(expr)",arg=f"MODE==='play'&&P.cls==='{cls}'&&!!P.rig?.kg170",polling=150,timeout=40000)
    print('entered',cls,flush=True)
    setup=ev("""(()=>{
     const cls=P.cls,ds=EMANET520.items.filter(x=>x.cls===cls);
     P.inv=[];
     for(const d of ds){
      let found;
      for(let i=0;i<200;i++){
       const it=makeGear(60,1,d.slot);
       if(EMANET520.match(cls,it)===d){found=it;break;}
      }
      if(!found)throw Error('no native item '+d.id);
      P.inv.push(found);
     }
     return P.inv.map(it=>[it.name,it.slot,it.m]);
    })()""")
    print('native items',setup,flush=True)
    p.wait_for_timeout(750)
    p.locator('#bInv').evaluate('e=>e.click()')
    p.wait_for_timeout(500)
    print('panel',ev("[PANEL,document.querySelector('#panel').className,document.querySelector('#pBody')?.clientHeight]"),flush=True)
    selector=lambda s:p.locator('#pBody '+s).first
    key='[data-emanet520]'
    for name,slot,m in setup:
     cell=selector('.bag5 [data-i="0"]')
     print('equip',slot,flush=True);cell.tap(timeout=18000)
     selector('[data-act="eq:'+slot+'"]').tap(timeout=30000)
     assert ev('P.eq.'+slot+'.name')==name
     ev('updatePlayerVisual(1/60);true')
     p.wait_for_function('expr=>KMQA520(expr)',arg="!!P.rig?.kg170",polling=120,timeout=20000)
    ev('updatePlayerVisual(1/60);true')
    p.wait_for_function('expr=>KMQA520(expr)',arg="!!P.rig?.kg170",polling=120,timeout=20000)
    # 66_combat3 settles a newly equipped weapon class every 1500 ms.
    # Sample the baseline after the game's own stat update, never mid-transition.
    p.wait_for_function('expr=>KMQA520(expr)',arg='WCL===wClass()',polling=120,timeout=10000)
    before=ev("JSON.stringify([P.eq,P.inv,statSnap()])")
    for _,slot,_ in setup:
     selector('[data-eq="'+slot+'"]').tap(timeout=30000)
     button=selector(key)
     assert button.get_attribute('aria-pressed')=='false'
     print('wear',slot,flush=True);button.tap(timeout=18000)
     assert button.get_attribute('aria-pressed')=='true'
    result=ev("""(()=>{
     const r=P.rig,K=r.kg170;
     eq170(r,K);updatePlayerVisual(1/60);eq170(r,K);
     return EMANET520.items.filter(d=>d.cls===P.cls).map(d=>{
      const n='emanet520_'+d.id,m=r.root.getObjectByName(n);
      let visible=!!m;
      for(let o=m;o;o=o.parent)if(!o.visible)visible=false;
      return [d.id,visible,!!m&&(d.m?m.parent===r.weapon:m.skeleton===K.parts['kg_'+d.slot].skeleton),
       m?.geometry?.index.count/3,(()=>{let i=0;r.root.traverse(o=>{if(o.name===n)i++});return i})(),r.wm10,r.wm498];
     });
    })()""")
    print('mounted',result,flush=True)
    assert all(shown and bound and 0<n<850 and count==1 for _,shown,bound,n,count,*_ in result)
    assert ev("JSON.stringify([P.eq,P.inv,statSnap()])")==before
    ev("renderer.render(scene,camera);true")
    if os.getenv('KM_520_PROOF'):
     import base64
     shot=ev("""(()=>{
      const r=P.rig,o=r.root,host=o.parent,sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,851/393,.01,20);
      const sun=new THREE.DirectionalLight(0xffebcc,1.6);
      sun.position.set(3,5,2);
      const rim=new THREE.DirectionalLight(0x9bcaff,.8);
      rim.position.set(-3,3,-2);sc.background=new THREE.Color(0x202328);
      sc.add(new THREE.HemisphereLight(0xffecd0,0x7585a7,1.3),sun,rim,o);
      const a=r.yaw.rotation.y;
      try{
       r.yaw.rotation.y=.24;
       cam.position.set(o.position.x,o.position.y+1.42,o.position.z+5.2);
       cam.lookAt(o.position.x,o.position.y+1.28,o.position.z);
       renderer.render(sc,cam);return renderer.domElement.toDataURL('image/jpeg',.9);
      }finally{r.yaw.rotation.y=a;host.add(o);}
     })()""")
     Path(os.environ['KM_520_PROOF'],cls+'.jpg').write_bytes(base64.b64decode(shot.split(',')[1]))
    for _,slot,_ in setup:
     selector('[data-eq="'+slot+'"]').tap(timeout=30000)
     print('restore',slot,flush=True);selector(key).tap(timeout=18000)
     assert selector(key).get_attribute('aria-pressed')=='false'
    assert ev("""(()=>{const r=P.rig;eq170(r,r.kg170);
     return EMANET520.items.filter(d=>P.cls===d.cls).every(d=>!r.root.getObjectByName('emanet520_'+d.id)?.visible);})()""")
    assert ev("JSON.stringify([P.eq,P.inv,statSnap()])")==before
    assert not errors,errors
    print(cls,'restored',flush=True)
