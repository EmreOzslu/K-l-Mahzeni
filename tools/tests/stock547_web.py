"""Mobile Chromium: actual dungeon prop meshes, behavioral parity and before/after render."""
from pathlib import Path
import os,sys,base64
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_GAME_ROOT',str(Path(__file__).resolve().parents[2])))
page=(root/'index.html').read_text()
if os.getenv('KM_STOCK_SOURCE'):
 patch=Path(os.environ['KM_STOCK_SOURCE'])
 old=(patch/'foe-base.js').read_text().strip();new=(patch/'102_dusman.js').read_text().strip()
 if old in page:page=page.replace(old,new,1)
 else:assert new in page
i=page.rfind('})();')
page=page[:i]+"window.propQA533=s=>eval(s);"+page[i:]
url='http://127.0.0.1:37533/'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 c=b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block')
 c.route('**/*',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
 c.route_web_socket('**/*',lambda _:None)
 p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
 p.goto(url,wait_until='domcontentloaded',timeout=45000);p.wait_for_function("typeof propQA533==='function'")
 ev=lambda s:p.evaluate('s=>propQA533(s)',s)

 state=ev("""(()=>{P=newPlayer('sovalye','QA');P.x=P.z=8.5;MODE='play';const all=[];
  for(const floor of [1,2,3]){
   const z=newZone('dungeon',{act:0,alvl:8,floor});z.W=z.H=32;z.grid=new Uint8Array(1024);z.seed=547;z.ff=floor;Z=z;
   const x=seeded(547+floor,()=>{const rows=[];
    for(const [i,t] of ['caster','brute','zombie'].entries()){
     const e=spawnEnemy(z,t,7+i*2,8,0,{aff:null}),r=e.rig,meshes=[],n=[];
     r.root.traverseVisible(o=>{if(o.isMesh){meshes.push(o.geometry.name);n.push((o.geometry.index?.count||o.geometry.attributes.position.count)/3);}});
     rows.push([e.t,e.x,e.z,e.hp,e.dmg,e.spd,e.cd,e.rar,e.r,e.face,meshes.length,n.reduce((a,b)=>a+b,0),r.stock547??null,meshes.filter(n=>n.startsWith('stock547')).length]);
    }return [rows,Math.random()];});all.push(x);
  }return all;})()""")
 if os.getenv('KM_STOCK_PROOF'):
  pic=ev("""(()=>{const fixture=new THREE.Scene();fixture.background=new THREE.Color(0x242526);
   fixture.add(new THREE.HemisphereLight(0xddd5c6,0x403e50,.89));
   const l=new THREE.DirectionalLight(0xffe8cb,1.2);l.position.set(3,5,6);fixture.add(l);
   const z=newZone('dungeon',{act:0,alvl:8,floor:1});z.W=z.H=32;z.grid=new Uint8Array(1024);Z=z;
   const e=seeded(547,()=>[spawnEnemy(z,'caster',-1,0,0,{aff:null}),spawnEnemy(z,'brute',1,0,0,{aff:null})]);
   for(const o of e){o.rig.root.position.y=0;o.rig.yaw.rotation.y=.30;fixture.add(o.rig.root);}
   const c=new THREE.OrthographicCamera(-2.12,2.12,1.24,-1.24,.01,30);c.position.set(.16,2.57,7);c.lookAt(0,.97,0);
   renderer.setSize(720,410,false);renderer.render(fixture,c);return renderer.domElement.toDataURL('image/jpeg',.88);})()""")
  Path(os.environ['KM_STOCK_PROOF']).write_bytes(base64.b64decode(pic.split(',')[1]))
 import json
 if os.getenv('KM_STOCK_BASELINE'):Path(os.environ['KM_STOCK_BASELINE']).write_text(json.dumps(state))
 else:
  for floor in (0,1):assert all(r[-2]==r[0] for r in state[floor][0][:2]),state
  assert state[2][0][0][-2:] == [None,0]
  if os.getenv('KM_STOCK_COMPARE'):
   before=json.loads(Path(os.environ['KM_STOCK_COMPARE']).read_text())
   for have,want in zip(state,before):
    assert have[1]==want[1]
    for r,q in zip(have[0],want[0]):assert r[:12]==q[:12],(r,q)
 assert not errors,errors
 print(state,flush=True)
