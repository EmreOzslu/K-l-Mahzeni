"""Real built game: six crypt pack replacements use their character meshes and native warnings."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
html=(root/'index.html').read_text()
i=html.rfind('})();')
html=html[:i]+'window.enemyQA545=s=>eval(s);'+html[i:]
url='http://127.0.0.1:37345/'
opt={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opt['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opt) as b:
 with b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block') as c:
  c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
  c.route_web_socket('**/*',lambda _:None)
  p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
   localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,startLoad473:false}));
   const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
  p.goto(url,wait_until='domcontentloaded',timeout=45000);p.wait_for_function("typeof enemyQA545==='function'")
  e=lambda s:p.evaluate('s=>enemyQA545(s)',s)
  result=e("""(()=>{
   if(typeof KMEN544==='undefined'||typeof KMYAR545==='undefined')throw Error('missing content');
   MODE='qa';SET.k21cin=false;P=newPlayer('sovalye','QA');Z=TOWN;P.x=30;P.z=31;
   calcStats();const ids=KMYAR545.ids,rows=[];
   for(let n=1;n<=8;n++){
    enterFloor(n,9042+n);
    const fresh=Z.enemies.filter(o=>ids.includes(o.t));
    if(n<3){if(fresh.length)throw Error('first two floors changed');continue;}
    const first=fresh.find(o=>o.t===ids[n-3]);
    if(!first||first.rar!==0||first.rig.kmen544?.id!==first.t)throw Error('appearance missing '+JSON.stringify({n,f:Z.floor,act:Z.act,kind:Z.kind,len:Z.enemies.length,eligible:KMYAR545.eligible(Z),fresh:fresh.map(a=>[a.t,!!a.rig.kmen544]),first:Z.enemies.slice(0,3).map(a=>a.t)}));
    const r=Z.rooms[0],x=r.cx+.5,z=r.cy-.75,d=first.t==='ters_omur'?2.25:1.72;
    first.x=x;first.z=z;P.x=x;P.z=z+d;first.cd=0;first.act=null;
    basicAI(first,1/60,d,0,d,1);
    const warnings=Z.tele.filter(o=>o.src===first).map(o=>[o.shape,o.delay]);
    if(!warnings.length)throw Error('attack missing '+first.t);
    first.rig.root.position.set(first.x,0,first.z);
    first.rig.root.visible=true;
    updateCamera(0,true);renderer.render(scene,camera);
    rows.push([n,first.t,first.rig.kmen544.draws,first.rig.kmen544.tri,warnings,renderer.getContext().getError()]);
   }
   return rows;
  })()""")
  assert len(result)==6 and all(row[-1]==0 for row in result),result
  assert not errors,errors
  print(result,flush=True)
