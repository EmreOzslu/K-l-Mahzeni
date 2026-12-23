"""Real game GLB lower-body regression: four Witch spells, stationary or pivoted visual A/B."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_MOCAP_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
old=(Path(os.environ['KM_MOCAP_BASE']).read_text() if os.getenv('KM_MOCAP_BASE') else None)
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionResetError):pass
args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
options={'args':args}
if os.getenv('KM_CHROMIUM'):options['executable_path']=os.environ['KM_CHROMIUM']
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as server, sync_playwright() as playwright:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{server.server_port}/'
 with playwright.chromium.launch(**options) as browser:
  for original in filter(lambda x:x is not None,[old,fixed]):
   baseline=original is old
   end=original.rfind('})();');page=original[:end]+"window.skillClockQA=s=>eval(s);"+original[end:]
   with browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/anim/' in r.request.url or '/assets/artbook/' in r.request.url) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.route(url+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
    p.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    p.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
    p.wait_for_function("()=>typeof skillClockQA==='function'")
    ev=lambda s:p.evaluate('s=>skillClockQA(s)',s)
    ev("window.drawRestQA=render;render=()=>{};renderer.compile=()=>{};true")
    p.locator('#bNew').click(timeout=15000)
    p.locator('[data-cls=cadi]').evaluate('el=>el.onclick({detail:1})')
    p.locator('#cName').fill('Hareket Provası')
    ev("SHIP176.pass=1;true")
    p.locator('#cGo').evaluate('el=>el.onclick()')
    p.wait_for_function("()=>skillClockQA(\"MODE==='play'&&Z===TOWN\")",polling=100,timeout=20000)
    ev('SET.k21cin=false;true')
    def floor(n):
     ev(f'enterFloor({n},4242);true')
     p.wait_for_function(f'()=>skillClockQA("Z.kind===\\\'dungeon\\\'&&Z.floor==={n}")',polling=100,timeout=20000)

    floor(1)
    p.wait_for_function("s=>skillClockQA(s)",arg="P.cls==='cadi'&&!!P.rig?.kg170?.s&&P.rig.kg170.s.visible",polling=80,timeout=30000)
    state=ev('''(()=>{
     const d=1/60, out={},originalNow=Date.now,oldRandom=Math.random;
     let t=190000;Date.now=()=>1797000000000+t;SET.shake=true;SET.motion180=true;
     for(const e of Z.enemies)e.dead=true;
     const room=Z.rooms[0],x=room.cx+.5,z=room.cy+.5;
     for(const id of ['c_kivilcim','c_atestopu','c_buzhalka','c_zincir']){
      for(const [turn,enabled] of [[false,false],[false,true],[true,false],[true,true]]){
       T=50;let seed=71;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
       SET.cadi466=true;SET.cadiPivot468=enabled;SET.impact=1;clearTransient();P.x=x;P.z=z;P.face=.8;
       P.roll=0;P.whirl=null;P.dashS=0;P.leap=null;P.busy=0;P.pend=null;P.act=null;P.mp=ST.maxMp;P.hp=ST.maxHp;P.moving=0;P.hurt=0;P.cds[id]=0;P.comboT=0;P.combo=0;
       INP.mv.x=INP.mv.z=0;INP.lockE=null;INP.auto0=INP.mDown=INP.rDown=false;INP.hold.fill(false);HS=SLOW=0;
       buildPlayerRig();const r=P.rig,K=r.kg170;
       if(!K)throw Error('rig reattach failed');r.yaw.rotation.y=.8;
       P.load[id==='c_kivilcim'?0:1]=id;
       const rows=[];
       for(let i=-24;i<76;i++){
        if(i===0&&!(CHG10.fire=true,[useSkill(id==='c_kivilcim'?0:1),CHG10.fire=false])[0])throw Error(id);
        last=t+=1000*d;T+=d;updatePlayer(d);updateTimers(d);
        if(i===0){P.face=.8;r.yaw.rotation.y=.8;}
        if(i===6&&turn)P.face=.8+Math.PI*.50;
        if(i===18&&turn)P.face=.8;
        updatePlayerVisual(d);u170(r);
        if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
        if(i>=0){
         const feet=K.sole.map(f=>f.fl.clone().applyMatrix4(f.f.matrixWorld).toArray());
         rows.push({m:[P.x,P.z,P.hp,P.mp,P.act,P.actT,P.actDur,P.actContact07,P.busy,P.cds[id],!!P.leap,P.face,r.yaw.rotation.y],
          w:K.agirlik466?.body||0,pin:K.agirlik466?.plant||0,feet});
        }
       }
       (out[id]??=[]).push(rows);
      }
     }
     Date.now=originalNow;Math.random=oldRandom;
     return out;
    })()''')
    assert not errors,errors
    from math import hypot
    from math import dist
    for name,(a,b,c,d) in state.items():
     assert [v['m'] for v in a]==[v['m'] for v in b],name
     assert [v['m'] for v in c]==[v['m'] for v in d],name
     still=[i for i,v in enumerate(b) if v['w']>.03]
     wide=[i for i,v in enumerate(d) if v['m'][4] and abs(v['m'][-1]-.8)>.47 and v['w']>.025]
     assert len(still)>8 and len(wide)>3,(name,len(still),len(wide))
     assert all(abs(a[i]['w']-b[i]['w'])<1e-8 and abs(a[i]['pin']-b[i]['pin'])<1e-8 for i in still),name
     assert all(c[i]['w']<.001 and d[i]['pin']<.001 for i in wide),name
     assert max(dist(c[i]['feet'][k],d[i]['feet'][k]) for i in wide for k in (0,1))>.008,name
     pivot=wide[0]
     assert all(row['pin']<.001 for row in d[pivot:]),name
     print(name,'unchanged stationary frames',len(still),'retained animated pivot frames',len(wide),flush=True)
