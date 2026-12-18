"""Real Chromium mobile hero GLBs and Three.js equip sandbox. No external requests."""
import os,threading
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(os.getenv('KM_546_ROOT',str(Path(__file__).resolve().parents[2])))
assets=Path(os.getenv('KM_BOSS_ASSET_ROOT',str(root)))
page=(root/'index.html').read_text()
if os.getenv('KM_546_SOURCE') and 'const KMLOWER546=' not in page:
 source=Path(os.environ['KM_546_SOURCE']).read_text()
 i=page.rfind('})();')
 page=page[:i]+'\n'+source+'\n'+page[i:]
assert 'const KMLOWER546=' in page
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
  for cls in os.getenv('KM_546_CLASSES','sovalye,cadi').split(','):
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
    ev("""P.inv=[];for(const slot of ['boots','belt']){
     const it=makeGear(100,4,slot);it.il=100;it.rar=4;it.unid=false;P.inv.push(it);
    }true""")
    p.locator('#bInv').evaluate('e=>e.click()')
    q=lambda sel:p.locator('#pBody '+sel).first
    q('.bag5 [data-i="0"]').tap(timeout=18000)
    q('[data-act="eq:boots"]').tap(timeout=30000)
    q('.bag5 [data-i="0"]').tap(timeout=18000)
    q('[data-act="eq:belt"]').tap(timeout=30000)
    ev("""updatePlayerVisual(1/60);const K546=P.rig.kg170;
     window.keep546={parts:{},eq:JSON.stringify(P.eq),armor:K546.parts.kg_armor,cape:K546.forged223?.cape,materials:[]};
     for(const [k,m] of [['boots',K546.parts.kg_boots],['belt',K546.parts.kg_belt],['legs',K546.parts.kg_base]])
      keep546.parts[k]={m,g:m.geometry,mat:m.material,sk:m.skeleton};
     true""")
    metrics=ev("""(()=>{
     const all={};for(const kind of ['boots','belt','legs']){
      const slot=kind==='legs'?'boots':kind,it=P.eq[slot],ref=keep546.parts[kind].m,list=KMLOWER546.options(P.cls,it,kind);
      const early=KMLOWER546.options(P.cls,{...it,il:1,rar:0},kind);
      if(list.length!==15||early.length!==3||KMLOWER546.options(P.cls,{...it,unid:true},kind).length!==0)throw Error('tier gates '+kind);
      const families=new Set();let max=0,min=Infinity;
      for(const d of list){
       const v=KMLOWER546.make(ref,d,P.cls);if(!v)throw Error('No fit '+d.id);
       const g=v.geometry,attr=g.attributes,src=ref.geometry.attributes;
       if(g.index!==ref.geometry.index||attr.skinWeight!==src.skinWeight||attr.skinIndex!==src.skinIndex||attr.position!==src.position||
        attr.uv!==src.uv||attr.normal!==src.normal)throw Error('Stock topology changed '+d.id);
       for(let j=0;j<attr.position.count;j++)if(attr.position.getY(j)<=.055&&Math.abs(attr.kmRelief546.getX(j))+Math.abs(attr.kmRelief546.getY(j))!==0)throw Error('Sole changed');
       families.add(d.id.split('-')[2]);max=Math.max(max,v.metrics.maxOffset);min=Math.min(min,v.metrics.lowest);
       v.geometry.dispose();v.material.dispose();
      }all[kind]=[families.size,max,min];
     }return all;
    })()""")
    assert all(v[0]==3 and 0<v[1]<=.00521 and v[2]>.054 for v in metrics.values()),metrics
    q('[data-eq="boots"]').tap(timeout=10000)
    for k in ('boots','legs'):
     node=q(f'select[data-lower546="{k}"]')
     assert node.locator('option').count()==16
     node.select_option(node.locator('option').last.get_attribute('value'))
    q('[data-eq="belt"]').tap(timeout=10000)
    node=q('select[data-lower546="belt"]')
    assert node.locator('option').count()==16
    node.select_option(node.locator('option').last.get_attribute('value'))
    assert ev("(()=>{const before=Object.values(keep546.parts).map(({m})=>[m.geometry,m.material]);for(let i=0;i<20;i++)updatePlayerVisual(1/60);renderer.render(scene,camera);return Object.values(keep546.parts).every(({m},i)=>m.geometry===before[i][0]&&m.material===before[i][1])})()")
    state=ev("""(()=>{
     const K=P.rig.kg170;
     const result=Object.values(keep546.parts).map(({m,g,mat,sk})=>{
      const fit=m.geometry,A=fit.attributes;
      return g!==fit&&mat!==m.material&&sk===m.skeleton&&m.visible&&fit.index===g.index&&A.position===g.attributes.position;
     });
     const m=keep546.parts.boots.m, a=m.geometry.attributes,vs=new THREE.Vector3();
     const tracked=[];for(let j=0;j<a.position.count;j++)if(Math.hypot(a.kmRelief546.getX(j),a.kmRelief546.getY(j))>=.001)tracked.push(j);
     if(!tracked.length)throw Error('No representative');
     const get=p=>{vs.fromBufferAttribute(a.position,p);vs.x+=a.kmRelief546.getX(p);vs.z+=a.kmRelief546.getY(p);return m.boneTransform(p,vs)};
     m.skeleton.update();const before=tracked.map(j=>get(j).clone());
     for(const name of ['calf_l','calf_r','foot_l','foot_r']){const b=m.skeleton.bones.find(x=>x.name===name);if(b)b.rotation.x+=.31;}
     K.s.updateMatrixWorld(true);m.skeleton.update();const delta=Math.max(...tracked.map((j,i)=>get(j).distanceTo(before[i])));
     return [result,delta,JSON.stringify(P.eq)===keep546.eq,K.parts.kg_armor===keep546.armor,K.forged223?.cape===keep546.cape];
    })()""")
    assert all(state[0]) and state[1]>.002 and all(state[2:]),state
    q('select[data-lower546="belt"]').select_option('')
    assert ev('keep546.parts.belt.m.geometry===keep546.parts.belt.g&&keep546.parts.belt.m.material===keep546.parts.belt.mat')
    q('[data-eq="boots"]').tap(timeout=10000)
    for k in ('legs','boots'):q(f'select[data-lower546="{k}"]').select_option('')
    undo=ev('Object.entries(keep546.parts).map(([k,{m,g,mat}])=>[k,m.geometry===g,m.material===mat,!!m.geometry.attributes.kmRelief546,SEL?.slot])');assert all(x[1] and x[2] for x in undo),undo
    assert not errors,errors
    print(cls,metrics,state,'passed',flush=True)
