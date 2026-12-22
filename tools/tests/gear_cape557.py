"""Real native-shell emulation inventory, stock/changed GLB and WebGL rendering."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading,base64
from playwright.sync_api import sync_playwright
root=Path(os.environ.get('KM_EQUIP_ROOT',Path(__file__).resolve().parents[2]))
assets=Path(os.environ.get('KM_BOSS_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
candidate=os.getenv('KM_CAPE_FIX')=='1'
if candidate:
 for f in ['213_pelerin_akisi.js','407_sovalye_pelerin.js']:
  old=(root/'src/js/x'/f).read_text();new=Path(__file__).with_name(f).read_text()
  if new not in fixed:
   assert fixed.count(old)==1,f
   fixed=fixed.replace(old,new,1)
if os.getenv('KM_BELT_SOURCE'):
 f='553_kusanilan_gorunum.js';old=(root/'src/js/x'/f).read_text()
 new=Path(os.environ['KM_BELT_SOURCE']).read_text();assert fixed.count(old)==1
 fixed=fixed.replace(old,new,1)
end=fixed.rfind('})();')
fixed=fixed[:end]+"\nwindow.equipQA553=s=>eval(s);"+fixed[end:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionResetError):pass
args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
options={'args':args}
if os.getenv('KM_CHROMIUM'):options['executable_path']=os.environ['KM_CHROMIUM']
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as server,sync_playwright() as pw:
 threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
 with pw.chromium.launch(**options) as browser:
  for cls in os.getenv('KM_EQUIP_CLASSES','sovalye').split(','):
   with browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block',user_agent='Mozilla/5.0 (Linux; Android 14; Pixel) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36 KulMahzeniAndroid/1') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or any('/assets/'+folder+'/' in r.request.url for folder in ['hero','anim','artbook','ui','season'])) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    c.add_init_script('window.KMAndroid={vibrate(){},setOrientation(){}}')
    c.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,startLoad473:false,blender170:true}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""".replace("q:'low'","q:'"+os.getenv('KM_GEAR_QUALITY','low')+"'"))
    page=c.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.on('console',lambda m:print('BROWSER',m.text,flush=True) if '170' in m.text or '553' in m.text or 'Shader Error' in m.text else None)
    page.route(lambda u:u.split('?',1)[0]==url,lambda r:r.fulfill(body=fixed,content_type='text/html; charset=utf-8'))
    page.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
    ready=lambda s:page.wait_for_function('s=>equipQA553(s)',arg=s,timeout=30000)
    try:page.wait_for_function("typeof equipQA553==='function'")
    except Exception:print('startup',errs,flush=True);raise
    ready("!$('#bNew').disabled")
    ev=lambda s:page.evaluate('s=>equipQA553(s)',s)
    ev("render=()=>{};renderer.compile=()=>{};renderer.debug.checkShaderErrors=true;SHIP176.pass=1;true")
    # Exercise the same startGame wrapper without unrelated creator/prologue gate.
    ev(f"startGame(newPlayer('{cls}','Donanım Provası',0),true);true")
    ready(f"MODE==='play'&&P?.cls==='{cls}'&&!!P.rig?.kg170")

    cape=os.getenv('KM_ONLY_CAPE','1')=='1'
    if cape:assert cls=='sovalye'
    slots=['armor'] if cape else os.getenv('KM_GEAR_SLOTS','helm,gloves,boots,belt,weapon').split(',')
    for slot in slots:
     ix=ev(f"""(()=>{{if(IN27.on)end27();
      const item=seeded(0x55712,()=>{{for(let i=0;i<500;i++){{const it=makeGear(6,1,'{slot}');
       if(it.uid||it.unid||it.km222||it.cadi452||it.cls&&it.cls!==P.cls)continue;
       if('{slot}'==='weapon'&&it.m!==(P.cls==='cadi'?'staff':'sword'))continue;
       return it;}}}});
      if(!item)throw Error('No plain {slot} drop');
      P.inv.push(item);ITAB='all';openPanel('inv');return {{i:P.inv.indexOf(item),id:item.id,name:item.name}};}})()""")
     page.wait_for_function("!document.querySelector('#panel').classList.contains('gwait')")
     try:page.locator(f'#pBody [data-i="{ix["i"]}"]').tap(timeout=15000)
     except Exception:print('panel',ev("({mode:MODE,p:PANEL,tab:ITAB,body:$('#pBody').innerText.slice(0,260),inv:P.inv.map(i=>i.slot)})"),errs,flush=True);raise
     page.locator(f'#pBody [data-act="eq:{slot}"]').tap(timeout=15000)
     assert ev(f"P.eq['{slot}']?.id==={ix['id']}")
     ev("closePanel();true")
     ready("!!P.rig?.kg170?.parts?.kg_base")
     if cape:
      ready("P.rig.kg170.parts.kg_armor.material.userData.defaultEquip553===true&&!!P.rig.kg170.flow213")
      if os.getenv('KM_GEAR_QUALITY')=='mid':ev("FGOV.grace=Infinity;FGOV.lv=0;true")
      o=ev("""(()=>{const r=P.rig,K=r.kg170;u170(r);const a=K.parts.kg_armor,f=K.flow213.f,d=K.drape407;
       const old=T,oldx=P.x,oldyaw=r.yaw.rotation.y,v=f.pos.version,oldclock=d.clock;
       if(typeof capeSurface213==='function'){
        const original=capeSurface213;capeSurface213=(mesh,flow)=>!!(mesh?.visible&&mesh.geometry===flow?.geom);
        d.panel=null;for(const o of d.arm)o.p.set(90,90,90);for(let j=0;j<4;j++){T+=.016;P.x+=.03;r.yaw.rotation.y+=.09;u170(r);}
        var control={active:d.panel===f,clock:d.clock-oldclock,versions:f.pos.version-v,guardRan:d.arm.every(o=>o.p.lengthSq()<100)};
        capeSurface213=original;
       }
       for(let j=0;j<4;j++){T+=.016;P.x+=.03;r.yaw.rotation.y+=.09;u170(r);}
       const evidence={control,sameGeo:a.geometry===f.geom,shared:a.geometry.attributes.position===f.pos,active:d.panel===f,clock:d.clock-oldclock,versions:f.pos.version-v,stock:K.parts.kg_start_armor.visible,flowStable:f===K.flow213.f,guardRan:d.arm.every(o=>o.p.lengthSq()<100),from:f.pos.count,drawn:a.geometry.attributes.position.count,guardRig:d.safe,governor:FGOV.lv,detail:!LOW&&FGOV.lv<2};
       T=old;P.x=oldx;r.yaw.rotation.y=oldyaw;return evidence;})()""")
      print('Cape A/B',candidate,o,flush=True)
      assert o['shared'] and not o['sameGeo'] and not o['stock'] and o['guardRig'],o
      assert o['active']==candidate,o
      if candidate:assert o['clock']>0 and o['versions']>0 and o['control']=={'active':False,'clock':0,'versions':0,'guardRan':False},o
      else:assert o['clock']==0 and o['versions']==0,o
      if candidate and os.getenv('KM_GEAR_QUALITY')=='mid':assert o['detail'] and o['guardRan'],o
     else:
      ready(f"{'!!P.rig.weapon?.visible' if slot=='weapon' else '!!P.rig.kg170.parts.kg_'+slot+'?.visible'}")
      r=ev(f"""(()=>{{const r=P.rig,K=r.kg170,group='{slot}'==='weapon'?r.weapon:K.parts['kg_{slot}'];
       const M=[];group.traverseVisible(o=>{{if(o.isMesh&&(o.layers.mask&1))M.push({{n:o.name,finish:!!o.material?.userData.defaultEquip553,vertices:o.geometry?.getAttribute('position')?.count||0}});}});
       return {{meshes:M.length,vertices:M.reduce((n,m)=>n+m.vertices,0),defaultFinish:M.filter(m=>m.finish).length,visible:group.visible,drawn:M.slice(0,3)}};}})()""")
      if os.getenv('KM_REQUIRE_PIXELS'):
       diff=ev(r"""(()=>{const r=P.rig,K=r.kg170,hero=r.root,prev=hero.parent,slot=SLOT557,mesh=slot==='weapon'?r.weapon:K.parts['kg_'+slot];
        const sc=new THREE.Scene();sc.background=new THREE.Color(0x151820);
        const cam=new THREE.PerspectiveCamera(38,1,.05,40),yaw=r.yaw.rotation.y;
        const world=hero.getWorldPosition(new THREE.Vector3()),head=K.bones.find(o=>o.n==='head').b.getWorldPosition(new THREE.Vector3());
        const h=head.y-world.y,aim=world.clone().add(new THREE.Vector3(0,h*.55,0));
        sc.add(new THREE.HemisphereLight(0xffe3c6,0xa098a4,1.0));
        const key=new THREE.DirectionalLight(0xffe8cd,1.65);key.position.copy(aim).add(new THREE.Vector3(1,3,4));sc.add(key,hero);
        const N=224,target=new THREE.WebGLRenderTarget(N,N),a=new Uint8Array(4*N*N),b=new Uint8Array(a.length);
        const visible=mesh.visible,old=renderer.getRenderTarget(),counts=[];
        const spine=K.bones.find(o=>o.n==='spine_01')?.b,pelvis=K.bones.find(o=>o.n==='pelvis')?.b,
         savedSpin=spine?.quaternion.clone(),savedHip=pelvis?.position.clone();
        try{
         renderer.setRenderTarget(target);
         for(const angle of [.66,2.4,-.55,2.75]){
          const bent=counts.length>=2;
          if(bent&&savedSpin&&savedHip){spine.quaternion.copy(savedSpin);spine.rotateX(.24);pelvis.position.copy(savedHip);pelvis.position.y-=.09;}
          cam.position.copy(aim).add(new THREE.Vector3(Math.sin(yaw+angle)*h*1.8,h*.32,Math.cos(yaw+angle)*h*1.8));cam.lookAt(aim);
          mesh.visible=true;renderer.render(sc,cam);renderer.readRenderTargetPixels(target,0,0,N,N,a);
          mesh.visible=false;renderer.render(sc,cam);renderer.readRenderTargetPixels(target,0,0,N,N,b);
          let different=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>=12)different++;
          counts.push(different);
         }
         return {frames:counts,gl:renderer.getContext().getError()};
        }finally{renderer.setRenderTarget(old);target.dispose();mesh.visible=visible;if(savedSpin)spine.quaternion.copy(savedSpin);if(savedHip)pelvis.position.copy(savedHip);prev.add(hero);}})()""".replace('SLOT557',repr(slot)))
       r['pixels']=diff
       assert diff['gl']==0,diff
      assert r['visible'] and r['meshes'] and r['vertices'],(cls,slot,r)
      print(cls,slot,ix['name'],r,flush=True)
    assert not errs,errs
