#!/usr/bin/env python3
"""Playwright / Chromium, local-only 576 capture. Run tools/build.py first.
Set KM_CHROMIUM for an existing browser, KM_MOCAP_ASSET_ROOT for matching local assets.
Optional first argument: unbundled base index.html (inject the exact candidate at end).
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,os,sys,threading

root=Path(__file__).resolve().parents[2]
assets=Path(os.environ.get('KM_MOCAP_ASSET_ROOT',root))
html=(Path(sys.argv[1]) if len(sys.argv)>1 else root/'index.html').read_text()
source=(root/'src/js/x/576_cadi_gecis.js').read_text().strip()
i=html.rfind('})();')
assert i>=0
if source not in html:
 assert len(sys.argv)>1 and '/* begin 576 */' not in html
 html=html[:i]+'\n'+source+'\n'+html[i:]
i=html.rfind('})();')
html=html[:i]+'\nwindow.__view576=s=>eval(s);\n'+html[i:]
# Observe the very same rig immediately after its native stance, before 576.
needle='const result=original.apply(this,arguments);'
assert html.count(source)==1 and source.count(needle)==1
html=html.replace(source,source.replace(needle,needle+'window.pre576?.(K);'))

class Local(SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionError):pass

with ThreadingHTTPServer(('127.0.0.1',0),partial(Local,directory=assets)) as http,sync_playwright() as pw:
 threading.Thread(target=http.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{http.server_port}/'
 opts={'args':['--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--renderer-process-limit=1']}
 if os.environ.get('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 for profile in os.getenv("KM_576_PROFILES","mid,low,reduce").split(","):
  assert profile in ("mid","low","reduce")
  b=pw.chromium.launch(**opts)
  c=b.new_context(reduced_motion="reduce" if profile=="reduce" else "no-preference",viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith('blob:'+origin) or r.request.url.startswith(origin) and ('/assets/' not in r.request.url or any(k in r.request.url for k in ['/assets/hero/','/assets/fonts/','/assets/ic12/','/assets/anim/','/assets/hareket/'])) else r.abort())
  c.route_web_socket('**/*',lambda ws:None)
  page=c.new_page();errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('console',lambda m:errors.append(m.text[:300]) if (m.type=='error' and any(t in m.text for t in ['WebGL','Shader','TypeError'])) or 'sovalye170' in m.text else None)
  page.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8',headers={'Content-Security-Policy':"connect-src 'self' blob: data:"}))
  page.add_init_script("""const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%('low' if profile=='low' else 'mid'))
  page.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=65000)
  ev=lambda s:page.evaluate("s=>__view576(s)",s)
  ev("renderer.compile=()=>{};SET.k21cin=false;SET.startLoad473=false;true")
  page.locator('#bNew').click();page.locator('#cName').fill('Mira')
  choice=page.locator('#clsCards [data-cls="cadi"]')
  page.wait_for_timeout(510)
  for _ in range(4):
   choice.click(timeout=5000)
   if ev("SELCLS==='cadi'"):break
   page.wait_for_timeout(450)
  assert ev("SELCLS==='cadi'"),errors
  page.locator('#cGo').click()
  page.wait_for_function("""()=>!!document.querySelector('#shipIntro176 .shipSkip176')||__view576("MODE==='play'&&!SHIP176.active")""",polling=120,timeout=55000)
  if page.locator('#shipIntro176 .shipSkip176').count():page.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()')
  page.wait_for_function("""()=>__view576("P?.cls==='cadi'&&!!P.rig?.kg170&&MODE==='play'&&!SHIP176.active")""",polling=120,timeout=45000)
  print('entry',ev("[P.cls,MODE,Z.kind,SET.q,P.rig.kg170.bones.length]"),errors,flush=True)
  assert ev("bank173('cadi').p.then(d=>!!d)")
  page.wait_for_function("""()=>__view576("klip125.ok && !!P.rig.kg170")""",polling=100,timeout=30000)
  probe=ev("""(()=>{
   const p=P;
   if(Z.kind!=='town'||!p.rig.kg170.s.visible)throw Error('entry');
   let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   PANEL=null;p.lastHit=9;p.face=p.rig.yaw.rotation.y=Math.PI;
   // Find a clear dogleg on the generated street. Never overwrite map cells.
   const extent=ST.move*.78+1;
   function clear(x,z){
    for(let s=0;s<=extent;s+=.16)if(blocked(x,z-s,.4))return false;
    for(let s=0;s<=extent;s+=.16)if(blocked(x-s,z-ST.move*.60,.55))return false;
    return true;
   }
   let start=null;
   for(let i=0;i<10&&!start;i++)for(let x=-i;x<=i&&!start;x++)for(let z=-i;z<=i;z++){
    if(clear(p.x+x,p.z+z)){start=[p.x+x,p.z+z];break;}
   }
   if(!start)throw Error('no open test street');
   [p.x,p.z]=start;
   // First update may replace the starter rig after equipping class gear.
   for(let j=0;j<40;j++){
    T+=1/60;last=t+=1000/60;updatePlayer(1/60);updatePlayerVisual(1/60);
    if(p.rig.kg170)u170(p.rig);
   }
   const r=p.rig,K=r.kg170;
   if(!K?.s.parent||K.bones.length!==53)throw Error('rig not ready');
   renderer.setSize(260,128,false);
   const bones=n=>K.bones.find(o=>o.n===n).b;
   const pos=n=>bones(n).getWorldPosition(new THREE.Vector3()),quat=n=>bones(n).getWorldQuaternion(new THREE.Quaternion());
   const state=()=>JSON.stringify([p.x,p.z,p.face,p.hp,p.mp,p.act,p.busy,p.roll,p.inv.length,p.cds,p.moving]);
   const snap=()=>[pos('foot_l'),pos('foot_r'),pos('pelvis'),quat('head'),quat('spine_03'),state()];
   const deg=180/Math.PI,peaks=Array.from({length:5},()=>({n:0,head:0,chest:0,step:0,roll:0,draws:0}));
   let before,delta=0,prev=new THREE.Quaternion(),frames=0;
   window.pre576=k=>{if(k===K)before=snap()};
   window.replay576=(framesToRun,expected,stick)=>{
    if(stick)INP.joy={vx:stick[0],vy:stick[1]};
    const report={speed:0,found:[],dir:0,sign:0};
    for(let n=0;n<framesToRun;n++){
     const dt=1/60,x=p.x,z=p.z;last=t+=1000*dt;T+=dt;
     updatePlayer(dt);updatePlayerVisual(dt);before=null;
     if(n===11&&(!LOW&&!KOR182.reduce.matches||frames<36)){updateCamera(.2,true);camera.updateMatrixWorld(true);renderer.render(scene,camera);}
     else{u170(r);if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);}
     if(!before||KG170.err||r!==p.rig||K!==r.kg170||state()!==before[5])throw Error('rig/game state drift');
     const after=snap(),s=K.gecis576;
     const speed=Math.hypot(p.x-x,p.z-z)/dt;
     report.speed=Math.max(report.speed,speed);
     if(speed>.1)report.dir=Math.atan2(p.x-x,p.z-z)*deg;
     for(let j=0;j<3;j++)delta=Math.max(delta,before[j].distanceTo(after[j]));
     const q=before[4].clone().invert().multiply(after[4]).normalize();
     const id=s?.id??-1;
     if(id>=0&&id<5){
      if(!report.found.includes(id))report.found.push(id);
      if(n===11)peaks[id].draws++;
      const row=peaks[id];row.n++;
      row.head=Math.max(row.head,deg*before[3].angleTo(after[3]));
      row.chest=Math.max(row.chest,deg*before[4].angleTo(after[4]));
      row.step=Math.max(row.step,deg*prev.angleTo(q));
      if(Math.abs(s.out[2]*deg)>Math.abs(row.roll))row.roll=s.out[2]*deg;
      report.sign=s.sign;
     }
     prev.copy(q);frames++;
    }
    if(stick)INP.joy=null;
    if(expected!==null&&((LOW||KOR182.reduce.matches||SET.gecis576===false)?report.found.length:JSON.stringify(report.found)!==JSON.stringify(expected)))throw Error('event '+JSON.stringify([expected,report,p.x,p.z,K.gecis576?.id,!!p.pend,gate180(p,r),WALK432.gate(r,K,p),p.face,r.yaw.rotation.y]));
    return report;
   };
   window.summary576=()=>({peaks,delta,frames,low:!!LOW,reduce:KOR182.reduce.matches});
   return {start,speed:ST.move,low:!!LOW,reduce:KOR182.reduce.matches};
  })()""")
  print('route',probe,flush=True)
  replay=[]
  if profile=='mid':
   for key,n,event in [('w',36,0),('a',39,2),('d',39,4),('s',36,3),('',34,1)]:
    if key: page.keyboard.down(key)
    replay.append(ev('window.replay576(%d,[%d])'%(n,event)))
    if key: page.keyboard.up(key)
  else:
   replay=ev("""[[36,0,0,-1],[39,2,-1,0],[39,4,1,0],[36,3,0,1],[34,1,0,0]].map(([n,id,x,z])=>window.replay576(n,[id],[x,z]))""")
  assert all(abs(row['speed']-probe['speed'])<.01 for row in replay[:4]),replay
  assert replay[4]['speed']<.001
  assert [abs(round(row['dir'])) for row in replay]==[180,90,90,0,0]
  assert replay[1]['dir']<0<replay[2]['dir']
  if profile=='mid':
   slow=ev('window.replay576(32,[0],[0,-.31])')
   assert abs(slow['speed']/probe['speed']-.31)<.01
   ev('window.replay576(21,[])')
   ev('SET.gecis576=false;window.replay576(31,[],[0,-.67])')
   ev('window.replay576(20,[])')
  out=ev('window.summary576()')
  print(json.dumps({'events':replay,'result':out}),errors,flush=True)
  assert not errors and out['delta']<1e-6
  assert out['low']==(profile=='low') and out['reduce']==(profile=='reduce')
  rows=out['peaks']
  if profile=='mid':
   assert all(x['n']>=20 and x['draws'] and 5<x['chest']<26 and 4<x['head']<32 and x['step']<6 for x in rows),rows
   assert rows[2]['roll']< -5 and rows[3]['roll']>5
   assert rows[4]['chest']>14
  else:assert not any(x['n'] for x in rows)
  c.close();b.close()
