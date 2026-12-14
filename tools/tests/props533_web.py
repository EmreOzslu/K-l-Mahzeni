"""Mobile Chromium: actual dungeon prop meshes, behavioral parity and before/after render."""
from pathlib import Path
import os,sys,base64
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_GAME_ROOT',str(Path(__file__).resolve().parents[2])))
page=(root/'index.html').read_text()
patch=Path(os.environ['KM_PROP_SOURCE']) if os.getenv('KM_PROP_SOURCE') else None
if patch:
 for a,b in [('fun-base.js','21_fun2.js'),('dov-base.js','99zzzzzz_dov16.js')]:
  old=(patch/a).read_text().strip();new=(patch/b).read_text().strip()
  if os.getenv('KM_PROP_BASELINE'):old,new=new,old
  if old in page:page=page.replace(old,new,1)
  else:assert new in page
i=page.rfind('})();')
page=page[:i]+"window.propQA533=s=>eval(s);"+page[i:]
url='http://127.0.0.1:37533/'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
fixture="""(()=>{Z=newZone('dungeon',{act:0,alvl:5,floor:2});Z.W=Z.H=32;Z.grid=new Uint8Array(1024);Z.rooms=[{x:6,y:6,w:10,h:10}];MODE='play';P=newPlayer('sovalye','QA');
 seeded(533,()=>{FEV.mantar(Z);FEV.altinFici(Z);FEV.zar(Z);});
 const styled=typeof dungeonProp533==='function';
 const altar=inter(Z,12,12,'alt16','Kanlı Sunak',styled?0x8a4936:0xff3020,function(){this.zn16=Z;altarOpen16(this);},styled?g=>legacyProp533(g,'altar'):undefined);
 const pot=PADS.find(p=>p.zz===Z),bar=Z.inter.find(i=>i.kind==='gbar'),die=Z.inter.find(i=>i.kind==='dice');
 const g=[pot.g,bar.g,die.g,altar.g];
 const state=[PADS.filter(p=>p.zz===Z).length,Z.inter.length,bar.r,die.r,altar.r,typeof bar.act,typeof die.act,typeof altar.act,
  g.map(o=>[o.position.x,o.position.z]),g.map(o=>o.userData.dungeonProp533??null),Z.grid.reduce((a,b)=>a+b,0)];
 return state;})()"""
shot="""(()=>{const g=new THREE.Scene();g.background=new THREE.Color(0x242525);
 g.add(new THREE.HemisphereLight(0xddd3bc,0x37343b,.73));
 const l=new THREE.DirectionalLight(0xffecd4,.78);l.position.set(3,5,6);g.add(l);
 const objects=[PADS.find(p=>p.zz===Z).g,...['gbar','dice','alt16'].map(k=>Z.inter.find(i=>i.kind===k).g)];
 for(let i=0;i<objects.length;i++){const o=objects[i].clone();o.position.set((i-1.5)*1.53,0,0);g.add(o);}
 const c=new THREE.OrthographicCamera(-3.3,3.3,1.05,-1.05,.01,40);c.position.set(1.1,3.5,7);c.lookAt(0,.70,0);
 renderer.setSize(920,348,false);renderer.render(g,c);return renderer.domElement.toDataURL('image/png');})()"""
with sync_playwright() as w,w.chromium.launch(**opts) as b:
 c=b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block')
 c.route('**/*',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
 c.route_web_socket('**/*',lambda _:None)
 p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
 p.goto(url,wait_until='domcontentloaded',timeout=45000);p.wait_for_function("typeof propQA533==='function'")
 ev=lambda s:p.evaluate('s=>propQA533(s)',s)
 state=ev(fixture)
 # Placement, count, original action callbacks & reachability remain unchanged.
 assert state[:8]==[3,5,1.8,1.8,1.8,'function','function','function'] and state[-1]==0,(state,errors)
 if not os.getenv('KM_PROP_BASELINE'):assert state[9]==['pad','keg','die','altar']
 if os.getenv('KM_PROP_PROOF'):Path(os.environ['KM_PROP_PROOF']).write_bytes(base64.b64decode(ev(shot).split(',')[1]))
 assert ev("""(()=>{const o=Z.inter.find(i=>i.kind==='gbar');o.act();return o.used&&!o.g.visible;})()""")
 assert ev("""(()=>{const o=Z.inter.find(i=>i.kind==='dice');o.act();return o.used;})()""")
 assert ev("""(()=>{const o=Z.inter.find(i=>i.kind==='alt16');o.act();return !!document.querySelector('[data-alt16="hiz"]');})()""")
 assert ev("""(()=>{const o=PADS.find(p=>p.zz===Z);P.x=o.x;P.z=o.z;P.face=0;XTICK.find(f=>f.toString().includes('for(const p of PADS)'))(.02);const sent=o.cd>0;updateTimers(.42);return sent&&P.z>o.z+5.9;})()""")
 assert not errors,errors
 print(state)
