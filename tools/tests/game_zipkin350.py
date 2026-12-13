#!/usr/bin/env python3
"""Offline actual Arbaletçi GLB, in-game cast and release parity."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/350_zipkin_salim.js').read_text().strip()
assert i>=0 and page.count(source)==1, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__staff350=s=>eval(s);'+page[i:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=root)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{server.server_port}/'
 args=['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 opts={'args':args}
 if os.environ.get('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 b=w.chromium.launch(**opts)
 # Control is this same build without the presentation-only module. No file writes.
 for profile,patched in [('mid',False),('mid',True),('low',False),('low',True)]:
  html=page if patched else page.replace(source,'')
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  c.route_web_socket('**/*',lambda s:s.close())
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%profile)
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=40000)
  ev=lambda s:p.evaluate('s=>__staff350(s)',s)
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click();p.locator('#cName').fill('Taro')
  card=p.locator('#clsCards [data-cls="arbalet"]')
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="arbalet"]')?.onclick==='function'""")
  for _ in range(5):
   if ev("SELCLS==='arbalet'"):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='arbalet'")
  p.locator('#cGo').click()
  try:p.locator('#shipIntro176 .shipSkip176').click(timeout=4000)
  except Exception:assert ev("MODE==='play'&&!SHIP176.active")
  p.wait_for_function("""()=>__staff350("P.cls==='arbalet'&&!!P.rig.kg170&&MODE==='play'")""",timeout=40000)
  # Real character, trained at a fixed local encounter. Only the test unlocks slot 2;
  # live keyboard input, updatePlayer, timers, rig and the equipment solver run unchanged.
  out=ev("""(()=>{
   let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   Z.kind='dungeon';PANEL=null;Z.enemies.length=0;PROJ.length=0;
   P.lvl=4;P.load[2]='b_harpun';P.cds.b_harpun=0;P.busy=P.roll=P.hurt=P.moving=0;P.lastHit=9;P.whirl=P.dashS=P.leap=P.act=P.pend=null;
   P.face=P.rig.yaw.rotation.y=0;P.rig.g15=null;P.mp=ST.maxMp;P.hp=80;P.lastHit=0;
   P.x=Math.floor(P.x)+.5;P.z=Math.floor(P.z)+.5;
   for(let dx=-3;dx<=3;dx++)for(let dz=-3;dz<=3;dz++){const x=Math.floor(P.x)+dx,z=Math.floor(P.z)+dz;if(x>=0&&z>=0&&x<Z.W&&z<Z.H)Z.grid[z*Z.W+x]=0;}
   updateCamera(.2,true);camera.updateMatrixWorld(true);
   updatePlayerVisual(1/60);const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),bones=n=>K.bones.find(o=>o.n===n).b;
   const pos=o=>o.getWorldPosition(V()),rel=o=>pos(o).sub(new THREE.Vector3(P.x,0,P.z)).toArray();
   const record=[],fire=[],snap=spawnProj;
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'Digit2',bubbles:true,cancelable:true}));
   let frame=0;
   spawnProj=function(o){if(o?.s?.sk===SKILLS.b_harpun)fire.push([frame,P.actT,P.actContact07,P.actStamp,o.kind,o.x,o.y,o.z,o.ang,o.spd,o.life,o.pierce,o.r,o.s.pk,P.mp]);return snap.apply(this,arguments);};
   function step(log){
    const d=1/60;last=t+=1000*d;T+=d;updatePlayer(d);updateTimers(d);updatePlayerVisual(d);if(r!==P.rig)throw Error('stale rig');u170(r);
    if(KG170.err)throw Error('Rig draw failed');
    if(log){
     const w=r.weapon,point=new THREE.Vector3(0,-.025,.27).applyMatrix4(w.matrixWorld);
     const dist=pos(r.handL).distanceTo(point);
     record.push({gap:dist,head:rel(bones('head')),left:rel(r.handL),right:rel(r.handR),
      state:[P.x,P.z,P.hp,P.mp,P.cds.b_harpun,P.actT,P.actDur,P.actStamp,P.actContact07,P.pend?.t||0]});
    }
    if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
   }
   try{
    for(let f=0;f<30;f++)step(false);
    key('keydown');step(true);key('keyup');
    for(frame=1;frame<52;frame++)step(true);
    return {fire,record,mid:MID,low:LOW,wm:r.wm10,model:K.bones.length,ready:[K.s.visible,!!K.grip?.L,r.weapon.visible]};
   }finally{spawnProj=snap;}
  })()""")
  assert not errs and out['wm']=='xbow' and out['model']>0 and all(out['ready']), (errs,out['ready'])
  assert out['low']==(profile=='low') and len(out['fire'])==1, out['fire']
  shot=out['fire'][0]
  assert shot[0]==6 and abs(shot[1]-.1)<1e-6 and shot[2]==.1,shot
  c.close()
  if not patched:
   old=out
   continue
  assert old['fire']==out['fire'],(old['fire'],out['fire'])
  for a,b2 in zip(old['record'],out['record']):
   assert a['state']==b2['state'], (a['state'],b2['state'])
  def peak(o,k):
   return max(math.dist(a[k],z[k]) for a,z in zip(o['record'][:36],o['record'][1:]))
  def gap(o):return max(f['gap'] for f in o['record'][:37])
  assert gap(old)>.10 and gap(out)<.003, (gap(old),gap(out))
  for k in ('head','left','right'):
   assert 0<peak(out,k)<peak(old,k), (profile,k,peak(out,k),peak(old,k))
  print(profile,'shot @',round(shot[1],3),'s, peak support gap:',gap(old),'->',gap(out),
        'head step:',round(peak(old,'head'),4),'->',round(peak(out,'head'),4),flush=True)
 b.close()
 server.shutdown()
