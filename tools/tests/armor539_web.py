"""Real Chromium mobile hero GLBs and Three.js equip sandbox. No external requests."""
import os,threading
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(os.getenv('KM_539_ROOT',str(Path(__file__).resolve().parents[2])))
assets=Path(os.getenv('KM_BOSS_ASSET_ROOT',str(root)))
page=(root/'index.html').read_text()
if os.getenv('KM_539_SOURCE') and 'const ARMOR539=' not in page:
 source=Path(os.environ['KM_539_SOURCE']).read_text()
 i=page.rfind('})();')
 page=page[:i]+'\n'+source+'\n'+page[i:]
assert 'const ARMOR539=' in page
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
  for cls in os.getenv('KM_539_CLASSES','sovalye,cadi').split(','):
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
    ev("SHIP176.pass=1;SET.startLoad473=false;SET.k21cin=false;intro27Start=done=>{if(done)done();return true;};window.render520=render;render=()=>{};renderer.compile=()=>{};true")
    ev(f"startGame(newPlayer('{cls}','Orin'),false);true")
    p.wait_for_function("expr=>KMQA520(expr)",arg=f"MODE==='play'&&P.cls==='{cls}'&&!!P.rig?.kg170",polling=150,timeout=40000)
    print('entered',cls,flush=True)
    assert ev("""(()=>{const it=makeGear(100,4,'armor');it.il=100;it.rar=4;it.unid=false;P.inv=[it];return it.kind==='gear'&&it.slot==='armor';})()""")
    p.locator('#bInv').evaluate('e=>e.click()')
    q=lambda sel:p.locator('#pBody '+sel).first
    q('.bag5 [data-i="0"]').tap(timeout=18000)
    q('[data-act="eq:armor"]').tap(timeout=30000)
    ev('updatePlayerVisual(1/60);true')
    p.wait_for_function('expr=>KMQA520(expr)',arg="P.rig?.kg170?.parts.kg_armor?.isSkinnedMesh",polling=120,timeout=20000)
    q('[data-eq="armor"]').tap(timeout=30000)
    if os.getenv('KM_539_EMANET'):
     q('[data-emanet520]').tap(timeout=18000)
     assert ev("window.prior539=P.rig.root.getObjectByName('emanet520_sov-naos');!!prior539&&prior539.visible&&prior539.layers.mask===1")
    dropdown=q('select[data-armor539]')
    assert dropdown.locator('option').count()==31
    refs=ev("""(()=>{const K=P.rig.kg170,a=K.parts.kg_armor;
      window.a539refs={a,base:a.geometry,stock:a.material,sk:a.skeleton,E:JSON.stringify(P.eq),boots:K.parts.kg_boots,cape:K.forged223?.cape};
      const early={il:1,rar:0,slot:'armor',kind:'gear'},low=ARMOR539.options(P.cls,early),source=K.parts.kg_start_armor||a;
      const info=[low.length,low[0]?.tier,!!ARMOR539.make(source,low[0],P.cls)];
      window.fitted539=[];
      for(const d of ARMOR539.options(P.cls,P.eq.armor)){
       const look=ARMOR539.make(a,d,P.cls);if(!look)throw Error('no fit: '+d.id);
       fitted539.push(look.metrics.maxRelief);look.geometry.dispose();look.material.dispose();
      }return [info,fitted539.length,Math.max(...fitted539)];})()""")
    assert refs[0]==[6,1,True] and refs[1]==30 and 0<refs[2]<=.006001,refs
    id=dropdown.locator('option').nth(25).get_attribute('value')
    dropdown.select_option(id)
    state=ev("""(()=>{
     const {a,base,stock,sk,E,boots,cape}=a539refs,K=P.rig.kg170,fit=a.geometry;
     const A=fit.attributes,B=base.attributes,equal=(a,b)=>a.array.every((v,i)=>v===b.array[i]);
     const same=fit!==base&&a.material!==stock&&a.skeleton===sk&&a.visible&&K.parts.kg_armor===a
      &&A.position===B.position&&A.normal===B.normal&&equal(A.skinWeight,B.skinWeight)&&equal(A.skinIndex,B.skinIndex)&&equal(A.uv,B.uv)&&equal(fit.index,base.index)
      &&JSON.stringify(P.eq)===E&&K.parts.kg_boots===boots&&K.forged223?.cape===cape;
     const bone=sk.bones.find(b=>b.name==='spine_03'),prev=bone.rotation.z;
     let i=0;while(i<A.position.count&&A.armorRelief539.getX(i)<.0018)i++;
     const v=new THREE.Vector3(),initial=(v.fromBufferAttribute(A.position,i),v.z+=A.armorRelief539.getX(i),a.boneTransform(i,v)).clone();
     bone.rotation.z=prev+.3;K.s.updateMatrixWorld(true);sk.update();
     const moved=(v.fromBufferAttribute(A.position,i),v.z+=A.armorRelief539.getX(i),a.boneTransform(i,v)).distanceTo(initial);
     bone.rotation.z=prev;K.s.updateMatrixWorld(true);sk.update();
     return [same,moved,fit.attributes.position.count];})()""")
    assert state[0] and state[1]>.001 and state[2]>0,state
    if os.getenv('KM_539_EMANET'):assert ev('prior539.visible&&prior539.layers.mask===0')
    ev("renderer.render(scene,camera);true")
    if os.getenv('KM_539_PROOF'):
     import base64
     for family in range(6):
      i=family*5+5;dropdown.select_option(dropdown.locator('option').nth(i).get_attribute('value'))
      shot=ev("""(()=>{const r=P.rig,o=r.root,host=o.parent,sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,851/393,.01,20);
       const sun=new THREE.DirectionalLight(0xffe7c4,1.30),rim=new THREE.DirectionalLight(0x9bcaff,.64);sun.position.set(3,5,2);rim.position.set(-3,3,-2);
       sc.background=new THREE.Color(0x242928);sc.add(new THREE.HemisphereLight(0xe1d7c1,0x4c5560,1.12),sun,rim,o);
       const y=r.yaw.rotation.y;try{r.yaw.rotation.y=.19;cam.position.set(o.position.x+.04,o.position.y+1.45,o.position.z+4.3);cam.lookAt(o.position.x,o.position.y+1.04,o.position.z);
        renderer.render(sc,cam);return renderer.domElement.toDataURL('image/jpeg',.88);
       }finally{r.yaw.rotation.y=y;host.add(o);}})()""")
      Path(os.environ['KM_539_PROOF'],cls+'-'+str(family)+'.jpg').write_bytes(base64.b64decode(shot.split(',')[1]))
    dropdown.select_option('')
    restore=ev("""[a539refs.a.geometry===a539refs.base,a539refs.a.material===a539refs.stock,JSON.stringify(P.eq)===a539refs.E, a539refs.a.visible]""")
    assert all(restore[:3]),(restore,ev("JSON.stringify(P.eq)"),ev("a539refs.E"))
    if os.getenv('KM_539_EMANET'):assert ev('prior539.visible&&prior539.layers.mask===1')
    assert not errors,errors
    print(cls,'30 fitted models + early pilot, real GLB, native equip, original bones/motion, restore',state,flush=True)
