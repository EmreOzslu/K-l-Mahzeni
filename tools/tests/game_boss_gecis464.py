"""Mobile Chromium: floor 5 arena round trips and 400 first-region floor layouts."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_BOSS_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
old=(Path(os.environ['_UNUSED_BASE']).read_text() if os.getenv('_UNUSED_BASE') else None)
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
   end=original.rfind('})();');page=original[:end]+"window.bossQA=s=>eval(s);"+original[end:]
   with browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url or '/assets/anim/' in r.request.url or '/assets/artbook/' in r.request.url) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    p.on("console",lambda m: print("browser:",m.text,flush=True) if m.type=="error" and "Failed to load resource" not in m.text else None)
    p.route(url+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
    p.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    p.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
    p.wait_for_function("()=>typeof bossQA==='function'")
    ev=lambda s:p.evaluate('s=>bossQA(s)',s)
    ev("window.drawRestQA=render;render=()=>{};renderer.compile=()=>{};true")
    p.locator('#bNew').click(timeout=15000)
    p.locator('#cName').fill('Mahzen Provası')
    ev("SHIP176.pass=1;true")
    p.locator('#cGo').evaluate('el=>el.onclick()')
    p.wait_for_function("()=>bossQA(\"MODE==='play'&&Z===TOWN\")",polling=100,timeout=20000)
    ev('SET.k21cin=false;true')
    def floor(n):
     ev(f'enterFloor({n},4242);true')
     p.wait_for_function(f'()=>bossQA("Z.kind===\\\'dungeon\\\'&&Z.floor==={n}")',polling=100,timeout=20000)
    sweep=ev('''(()=>{
     const rows=[];
     function reach(z,x,y){
      const W=z.W,H=z.H,ix=(x|0),iy=(y|0),from=(z.start.z|0)*W+(z.start.x|0),end=iy*W+ix;
      const seen=new Uint8Array(W*H),q=[from];seen[from]=1;
      for(let i=0;i<q.length;i++){
       const k=q[i];if(k===end)return true;const a=k%W,b=(k/W)|0;
       for(const [dx,dz] of [[-1,0],[1,0],[0,-1],[0,1]]){
        const a1=a+dx,b1=b+dz,j=b1*W+a1;
        if(a1<0||a1>=W||b1<0||b1>=H||seen[j]||z.grid[j]===1)continue;
        seen[j]=1;q.push(j);
       }
      }
      return false;
     }
     for(let f=1;f<=50;f++)for(let s=0;s<8;s++){
      const z=newZone('dungeon',{act:floorAct(f),alvl:floorAlvl(f),floor:f,boss:f===50});
      z.ff=f;z.seed=4242+997*s;seeded(z.seed,()=>genDungeon(z));
      const dest=z.boss?z.arena:{x:z.exitRoom?.cx+.5,z:z.exitRoom?.cy+.5};
      if(!dest||!Number.isFinite(dest.x)||!reach(z,dest.x,dest.z))rows.push([f,s,dest]);
     }return rows;
    })()''')
    print('grid check: 400 generated floor layouts;',len(sweep),'unreachable centers',sweep[:10],flush=True)
    assert not sweep,sweep
    floor(5)
    ev('''(()=>{for(const e of Z.enemies)e.dead=true;P.x=Z.lord.x;P.z=Z.lord.z;lordSpawn(Z);
      const d=Z.inter.find(i=>i.kind==='bossdoor');window.lordDoorQA=d;return d?.kind;})()''')
    assert ev("window.lordDoorQA?.kind")=='bossdoor'
    ev("lordDoorQA.act();true")
    p.wait_for_timeout(300)
    ev("lordDoorQA.act();bossRoomEnter(Z);true")
    def ready(expr):
     p.wait_for_function("s=>bossQA(s)",arg=expr,polling=70,timeout=15000)
    ready('!!Z.lordArena')
    ev("P.x=Z.arena.x;P.z=Z.arena.z;true")
    ready('!!Z.lordAt57')
    ev("window.arenaQA=Z;goTown();true")
    ready('Z===TOWN')
    assert not ev("document.body.classList.contains('bossroom')")
    ready('performance.now()>arenaQA.lordAt57')
    assert not ev("!!arenaQA.lord.e")
    ev("returnToDungeon();true")
    ready('Z===arenaQA&&!!Z.lord.e')
    ev("killEnemy(Z.lord.e);true")
    ready('!!Z.lordExitAt57')
    ev("goTown();true")
    ready('Z===TOWN&&performance.now()>arenaQA.lordExitAt57')
    assert ev("arenaQA.inter.filter(i=>i.pk==='bossexit').length")==0
    ev("returnToDungeon();true")
    ready("Z===arenaQA&&Z.inter.some(i=>i.pk==='bossexit')")
    assert ev("Z.inter.filter(i=>i.pk==='bossexit').length")==1
    ev("window.exitQA=Z.inter.find(i=>i.pk==='bossexit');exitQA.act();true")
    p.wait_for_timeout(300)
    ev("exitQA.act();true")
    ready("Z.floor===6&&Z.kind==='dungeon'")
    floor(50)
    assert ev("Z.act===0&&Z.ff===50&&!!Z.arena&&Z.boss")
    assert not errors,errors
    print('floor 5: repeated door, town before lord spawn, town before portal, floor 6 descent; floor 50 arena',flush=True)
