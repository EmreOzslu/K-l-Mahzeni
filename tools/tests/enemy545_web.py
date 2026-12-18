"""Mobile Chromium: actual dungeon opponents, attack warning, impact and wall cover."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_GAME_ROOT',str(Path(__file__).resolve().parents[2])))
page=(root/'index.html').read_text()
patch=Path(os.environ['KM_ENEMY_SOURCE']) if os.getenv('KM_ENEMY_SOURCE') else None
if patch:
 old=(patch/'combat-base.js').read_text().strip();new=(patch/'07_combat.js').read_text().strip()
 if old in page:page=page.replace(old,new,1)
 elif new not in page:assert 'o.los545' in page
 if 'const KMYAR545=' not in page:
  at=page.rfind('})();')
  page=page[:at]+'\n'+(patch/'545_mahzen_yaratiklari.js').read_text()+'\n'+page[at:]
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
 result=ev('''(()=>{
  MODE='play';P=newPlayer('sovalye','QA');P.x=10.5;P.z=12.4;
  Z=newZone('dungeon',{act:0,alvl:4,floor:3});Z.seed=4242;Z.ff=3;
  Z.W=Z.H=32;Z.grid=new Uint8Array(1024);Z.seen=new Uint8Array(1024);
  calcStats(); const all=[];
  for(const id of KMYAR545.ids){
   P.hp=ST.maxHp;P.ifr=0;const hp=P.hp;
   P.x=10.5;P.z=12.4;
   const e=spawnEnemy(Z,id,10.5,10.5,0,{aggro:true});e.cd=0;
   KMYAR545.step(e,.016,1.9,0,1.9,1);
   const shapes=Z.tele.map(o=>o.shape).join(',');
   updateTele(.51);const tooEarly=Math.abs(P.hp-hp)>1e-8;
   updateTele(.60);const hit=P.hp<hp;
   KMYAR545.step(e,e.actDur+.01,1.9,0,1.9,1);e.cd=0;P.ifr=0;P.hp=hp;
   KMYAR545.step(e,.016,1.9,0,1.9,1);
   if(!Z.tele.length)throw Error('second windup '+id);Z.grid[11*32+10]=1;updateTele(1.2);
   const wallSafe=P.hp===hp;Z.grid[11*32+10]=0;
   all.push([id,e.rig.kind,shapes,!tooEarly,hit,wallSafe,!!e.rig.root.parent]);
  }
  return all;
 })()''')
 print(result,flush=True)
 assert [r[1] for r in result]==['golem','beast','beast','hum','wraith','golem']
 assert [r[2] for r in result]==['cone','line','ring','line','circle','line,line']
 assert all(all(r[3:]) for r in result),(result,errors)
 assert not errors,errors
