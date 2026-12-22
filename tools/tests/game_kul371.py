#!/usr/bin/env python3
"""Real knight, normal Ash Leap cast and camera. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. KM_371_PROOF optionally names a local proof directory."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading,json,base64
qa=Path(os.environ['KM_371_PROOF']) if os.environ.get('KM_371_PROOF') else None
if qa:qa.mkdir(exist_ok=True,parents=True)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/371_kul_gecis.js').read_text().strip()
assert i>=0 and source and page.count(source)==1, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace371=s=>eval(s);'+page[i:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass
# Independent 355 study measurements, not sampled from the runtime table.
# In editor/poz.html, sinif=sovalye, prova=dovus, klip=dovus_s_hamle_toparlan:
# evaluate apply(true) in 1% increments. Head-pelvis pitch in world forward
# at phases 44% + t*(125% before / 300% after), t in seconds from native landing.
EXPECTED=[33.965,36.043,38.067,40.093,42.092,43.500,44.522,45.108,
          45.270,42.580,38.174,34.458,29.904,23.752,18.392,14.710]

def pitch(row):
 hip,head=row['bones'][0][5:8],row['bones'][5][5:8]
 f=row['face']
 return math.degrees(math.atan2((head[0]-hip[0])*math.sin(f)+(head[2]-hip[2])*math.cos(f),head[1]-hip[1]))

def compare(profile,old,new):
 assert len(old)==len(new)==73
 for a,b in zip(old,new):
  for key in ('i','x','z','root','body','cam','mp','h','busy','cd','inf','act','t','duration','sk','leap','hp','face','wp'):
   assert a.get(key)==b.get(key),(profile,a['i'],key,a.get(key),b.get(key))
  for k in (0,6,7,8,9,10,11):
   assert a['bones'][k]==b['bones'][k],(profile,a['i'],a['bones'][k][0])
  assert max(a['gap']+b['gap'])<1e-8
  if profile=='reduce':assert a['bones']==b['bones']
  if a['i']<19 or a['i']>=36:assert a['bones'][:6]==b['bones'][:6]
 hits=[r['i'] for i,r in enumerate(new) if i>0 and r['hp']<new[i-1]['hp']]
 assert hits==[28] and new[29]['leap'] and not new[30]['leap'],hits
 if profile=='reduce':
  print('  reduced: identical, 73 frames x 18 bones');return
 a,b=([pitch(r) for r in rows if 20<=r['i']<=35] for rows in [old,new])
 rms=lambda v:math.sqrt(sum((x-y)**2 for x,y in zip(v,EXPECTED))/len(v))
 peak=lambda v:max(abs(y-x) for x,y in zip(v,v[1:]))
 visibility=math.dist(old[29]['proj'][5],new[29]['proj'][5])
 assert rms(b)<1.5 and rms(b)<.3*rms(a) and peak(b)<peak(a) and visibility>4
 assert max(range(len(b)),key=b.__getitem__) in (7,8)
 assert all(y>=x-.1 for x,y in zip(b[:8],b[1:9])) and all(y<x for x,y in zip(b[8:],b[9:]))
 print('  contact #28, RMS %.2f -> %.2f deg, step %.2f -> %.2f deg, last airborne %.2f px'%
       (rms(a),rms(b),peak(a),peak(b),visibility),flush=True)

with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=root)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{server.server_port}/'
 args=['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 opts={'args':args}
 if os.environ.get('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']

 # Control is the exact same build without the presentation-only module.
 for profile,patched in [(name,change) for name in ('mid','low','reduce') for change in (False,True)]:
  print(profile,'candidate' if patched else 'control',flush=True)
  b=w.chromium.launch(**opts)
  html=page if patched else page.replace(source,'')
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%('mid' if profile=='reduce' else profile))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=40000)
  ev=lambda s:p.evaluate('s=>__trace371(s)',s)
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click();p.locator('#cName').fill('Taro')
  card=p.locator('#clsCards [data-cls="sovalye"]')
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="sovalye"]')?.onclick==='function'""")
  for _ in range(5):
   if ev("SELCLS==='sovalye'"):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='sovalye'")
  p.locator('#cGo').click()
  try:p.locator('#shipIntro176 .shipSkip176').click(timeout=4000)
  except Exception:assert ev("MODE==='play'&&!SHIP176.active")
  p.wait_for_function("""()=>__trace371("P.cls==='sovalye'&&!!P.rig.kg170&&MODE==='play'")""",timeout=40000)
  assert ev("bank173('sovalye').p.then(d=>!!d)")
  setup=ev("""(()=>{
   fixtureRandom();enterFloor(5,55);for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;Z.brk.length=0;
   P.lvl=3;refreshSkillBtns();calcStats();
   return [Z.kind,P.load.slice(),P.eq.weapon.base,P.rig.wm10];

  })()""")
  assert setup[0]=='dungeon' and 's_hamle' in setup[1] and setup[3]=='sword'
  p.wait_for_function("""()=>__trace371("P.cls==='sovalye'&&!!P.rig.kg170&&MODE==='play'")""",timeout=30000)
  out=ev("""(()=>{
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const originalNow=Date.now;Date.now=()=>1797000000000+t;buildPlayerRig();fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;P.busy=P.roll=P.hurt=P.moving=0;P.whirl=P.dashS=P.leap=P.act=P.pend=null;
   P.face=P.rig.yaw.rotation.y=.85;P.rig.g15=null;P.mp=ST.maxMp;P.hp=80;P.lastHit=0;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
   P.x=room.cx+.5-Math.sin(.85)*2.5;P.z=room.cy+.5-Math.cos(.85)*2.5;
   if(blocked(P.x,P.z,.3)||blocked(P.x+Math.sin(.85)*5,P.z+Math.cos(.85)*5,.3))throw Error('blocked lane');
   const enemy=spawnEnemy(Z,'zombie',P.x+Math.sin(.85)*5,P.z+Math.cos(.85)*5,0,{hpMul:1000});
   INP.lockE=enemy;INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
   const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'Digit'+P.load.indexOf('s_hamle'),bubbles:true,cancelable:true}));
   const rows=[],bones=['pelvis','spine_01','spine_02','spine_03','neck_01','head','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r'];
   const q=o=>o.quaternion.toArray(),pos=o=>V().setFromMatrixPosition(o.matrixWorld),wq=o=>o.getWorldQuaternion(new THREE.Quaternion()).toArray();
   const start=[P.x,P.z],d=1/60;
   const plate=document.createElement('canvas'),draw=plate.getContext('2d');
   plate.width=1440;plate.height=840;
   const samples=[-1,5,16,22,25,27,28,29,30,31,32,33,34,36,38,40,45,56];
   function renderProof(frame){
    const i=samples.indexOf(frame);if(i<0||KOR182.reduce.matches||LOW&&![25,27,28,30,32].includes(frame))return;
    render();
    const canvas=renderer.domElement,focus=pos(r.root);focus.y+=1.2;focus.project(camera);
    const cx=(focus.x+1)*.5*canvas.width,cy=(1-focus.y)*.5*canvas.height;
    const sz=128*canvas.width/innerWidth,xx=(i%6)*240,yy=Math.floor(i/6)*280;
    draw.fillStyle='#212a35';draw.fillRect(xx,yy,240,280);
    draw.drawImage(canvas,cx-sz/2,cy-sz/2,sz,sz,xx,yy,240,240);
    draw.fillStyle='#d9e2e9';draw.font='14px sans-serif';
    draw.fillText('#'+frame+'   '+(P.leap?'hareket':P.act?'toparlanma':'bekleme'),xx+18,yy+263);
   }
   for(let i=-30;i<=70;i++){
    if(i===0)key('keydown');if(i===1)key('keyup');last=t+=1000*d;T+=d;
    window.frameRand(100+Math.round(T*60));updatePlayer(d);window.frameRand(400+Math.round(T*60));updateTimers(d);window.frameRand(800+Math.round(T*60));updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(r);
    if(KG170.err||r!==P.rig)throw Error('rig failed');
    if(i>=-2){
     rows.push({i,x:P.x,z:P.z,h:P.hp,mp:P.mp,busy:P.busy,cd:P.cds.s_hamle,inf:P.ifr,act:P.act,duration:P.actDur,t:P.actT,sk:P.actSk?.key,tag:r.vA?.n,
      leap:P.leap&&[P.leap.t,P.leap.dur,P.leap.x1,P.leap.z1],projs:PROJ.length,landing:!!P.leap,owner:K.kul371?.serial,wp:[r.weapon?.visible,r.weapon?.parent===r.handR,r.shield?.visible,!!r.weaponL10],hp:enemy.hp,inCam:camera.position.toArray(),cam:camera.matrixWorld.toArray(),vis:K.s.visible,face:P.face,lay:!!r.motion279?.on,root:[...pos(r.root).toArray(),...wq(r.root)],body:[...pos(r.body).toArray(),...wq(r.body)],
      bones:bones.map(n=>[n,...q(B(n)),...pos(B(n)).toArray(),...wq(B(n))]),hand:[...pos(r.handL).toArray(),...pos(r.handR).toArray()],gap:['L','R'].map(s=>{const g=K.grip[s];return pos(g[2]).distanceTo(pos(g[4]).lerp(pos(g[5]),.55).lerp(pos(g[6]),1/7).lerp(pos(g[7]),1/8))}),proj:bones.map(n=>{const v=pos(B(n)).project(camera);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]})});
     renderProof(i);
    }
    if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
   }
   Date.now=originalNow;return {rows,plate:plate.toDataURL(),start,end:[P.x,P.z],low:LOW,reduce:KOR182.reduce.matches}
  })()""")
  assert not errs and out['low']==(profile=='low') and out['reduce']==(profile=='reduce'),(profile,errs)
  if qa and profile!='reduce':
   (qa/('ab-'+profile+str(int(patched))+'.png')).write_bytes(base64.b64decode(out['plate'].split(',')[-1]))
  b.close()
  if not patched:control=out['rows']
  else:compare(profile,control,out['rows'])
