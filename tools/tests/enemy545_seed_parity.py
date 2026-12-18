from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[2]
native=(root/'index.html').read_text()
cut=native
for f in (root/'src/js/x').glob('54[45]*'):
 s=f.read_text().strip(); assert cut.count(s)==1;cut=cut.replace(s,'')
cut=cut.replace("&&(!o.los545||KMYAR545.clearHit(o,P.x,P.z))",'')
def hook(h):
 i=h.rfind('})();')
 return h[:i]+'window.enemyQA545=s=>eval(s);'+h[i:]
url='http://127.0.0.1:37345/'
with sync_playwright() as w,w.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 results=[]
 for h in (cut,native):
  with b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block') as c:
   h=hook(h)
   c.route('**/*',lambda r:r.fulfill(body=h,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page(); p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,startLoad473:false}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
   p.goto(url,wait_until='domcontentloaded',timeout=45000)
   results.append(p.evaluate("""()=>enemyQA545(`(()=>{
   MODE='qa';SET.k21cin=false;P=newPlayer('sovalye','QA');Z=TOWN;P.x=30;P.z=31;calcStats();
   const old=spawnZone, rows=[];let draws, slots;
   spawnZone=function(z){const rr=Math.random;draws=0;Math.random=()=>{draws++;return rr();};try{return old.apply(this,arguments)}finally{Math.random=rr;slots=z.enemies.map(o=>[o.t,o.x,o.z,o.rar,!!o.guard]);}};
   for(let n=3;n<=12;n++){seeded(49200+n,()=>enterFloor(n,9042+n));rows.push({n,draws,slots,total:Z.enemies.length});}
   spawnZone=old;return rows;
   })()`)"""))
 for a,b in zip(*results):
  assert a['draws']==b['draws'] and len(a['slots'])==len(b['slots']) and a['total']==b['total'],(a,b)
  assert all(x[1:]==y[1:] for x,y in zip(a['slots'],b['slots'])),(a,b)
  assert 1<=sum(x[0]!=y[0] for x,y in zip(a['slots'],b['slots']))<=4,(a,b)
  print(a['n'],a['draws'],b['draws'],len(a['slots']),len(b['slots']),a['total'],b['total'],sum(x[1:]!=y[1:] for x,y in zip(a['slots'],b['slots'])),sum(x[0]!=y[0] for x,y in zip(a['slots'],b['slots'])),flush=True)
