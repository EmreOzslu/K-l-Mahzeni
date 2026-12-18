import os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
game=(Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[2]/'index.html').read_text()
if len(sys.argv)>3:
 old,new=[Path(x).read_text().strip() for x in sys.argv[2:4]]
 if old in game:game=game.replace(old,new,1)
 else:assert new in game
i=game.rfind('})();')
assert i>0
game=game[:i]+"window.hoverQA509=s=>eval(s);"+game[i:]
url='http://127.0.0.1:37059/'
with sync_playwright() as p,p.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 c=b.new_context(viewport={'width':960,'height':540},service_workers='block')
 c.route('**/*',lambda r:r.fulfill(body=game,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
 c.route_web_socket('**/*',lambda _:None)
 page=c.new_page()
 page.add_init_script("localStorage.setItem('km_s1_seen','1');const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url,wait_until='domcontentloaded',timeout=45000)
 page.wait_for_function("typeof hoverQA509==='function'")
 ev=lambda s:page.evaluate('s=>hoverQA509(s)',s)
 result=ev("""(()=>{Z=newZone('dungeon',{act:0,alvl:5,floor:2});Z.W=Z.H=32;Z.grid=new Uint8Array(1024);MODE='play';P=newPlayer('sovalye','QA');P.x=P.z=6;P.hp=1;P.mp=1;
 const before={hp:P.hp,mp:P.mp,w:P.cur.wis||0},audio=[],prev=sfx;sfx=k=>audio.push(k);
 try {const seed=seeded(535,()=>{dropMilestone469({kind:'gear',rar:0,name:'qa',base:'qa',slot:'weapon',il:1},7,7);dropOrb(6,6,'mana');dropOrb(6,6,'life');
  for(const k of ['wis','alch','regal','chaos','exalt','divine','splinter','vaal','trans'])dropCur(k,6,6);
  return Math.random();
 });
 const read=o=>({scale:o.g.children.map(m=>[...m.scale]),alpha:o.g.children.map(m=>m.material.opacity),em:o.g.children.map(m=>m.material.emissive?.getHex()||0),labels:o.el?.textContent||''});
 const gear=read(Z.ground[0]),drops=Object.fromEntries(Z.ground.slice(1).map(o=>[o.ot||o.ck,read(o)]));
 const original={gear,drops,audio:audio.slice(),seed};
 for(const o of Z.ground.slice(1))pickup(o);
 return {...original,after:[P.hp>before.hp,P.mp>before.mp,(P.cur.wis||0)-before.w,Z.ground.length],picks:audio.slice(original.audio.length)};
 }finally{sfx=prev;}})()""")
 baseline=os.getenv('KM_DROP_BASELINE')
 if baseline:
  Path(baseline).write_text(__import__('json').dumps(result))
 else:
  q=result['drops']
  for k in ('mana','life'):
   assert q[k]['alpha']==[.7,.245] and q[k]['scale'][-1]==[.075,.075,.105]
  for k in ('wis','alch','regal','chaos'):assert q[k]['alpha']==[.7]
  for k in ('exalt','divine'):assert q[k]['alpha']==[1] and q[k]['em'][0]>0
  assert result['after']==[True,True,1,1]
  if os.getenv('KM_DROP_COMPARE'):
   before=__import__('json').loads(Path(os.environ['KM_DROP_COMPARE']).read_text())
   for k in ('gear','audio','seed','after','picks'):assert result[k]==before[k],(k,result[k],before[k])
   for k in ('exalt','divine','splinter','vaal','trans'):assert q[k]==before['drops'][k]
 assert not errors,errors
 print('actual drop Mesh scale and opacity; valuable glow, pickup and audio verified',flush=True)
