#!/usr/bin/env python3
"""Real knight, three normal Yarma casts and camera. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. KM_446_PROOF optionally names a local proof directory."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading,json,base64,gzip
qa=Path(os.environ['KM_446_PROOF']) if os.environ.get('KM_446_PROOF') else None
if qa:qa.mkdir(exist_ok=True,parents=True)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/446_sovalye_donus.js').read_text().strip()
assert i>=0 and source and page.count(source)==1, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace446=s=>eval(s);'+page[i:]
# Expose the native geometric sampler read-only to independently compare
# the last outer rail vertex to the currently displayed tip.
page=page.replace(' function samplingBox(w,type){',' window.rail446=samplingBox; function samplingBox(w,type){',1)

def angle(a,b):
 return 2*math.degrees(math.acos(min(1,abs(sum(x*y for x,y in zip(a,b))))))
def compare(profile,before,after):
 assert len(before)==len(after),(len(before),len(after))
 base=next((i for i,x in enumerate(before) if x['f']>1 and not x['act']),None)
 assert base is not None and before[base-1]['stage']==2
 off=profile in ('miss','low','reduce','roll')
 changed=[]
 for a,b in zip(before,after):
  for key in ('m','skill','act','phase','stamp','owned','miss','stage','view','arm','tip','wq','grip','hold','err','draw','count','anchor','confirmed','active','w','yaw','extras'):
   assert a[key]==b[key],(profile,a['f'],key,a[key],b[key])
  for i in [0,1,2,3,4,5,12,13,14,15,16,17]:
   assert a['q'][i]==b['q'][i] and a['b'][i]==b['b'][i], (profile,a['f'],i)
  if b['q']!=a['q'] or a['feet']!=b['feet']:
   assert b['y446'] and not b['act'] and b['stamp']==before[base]['stamp'] and not off,(profile,b['f'],b['y446'])
   changed.append(b['f'])
 assert all(not b['y446'] for b in after if b['act'] or b['m'][12]>0 or b['extras'][5]>.05)
 assert bool(changed)!=off,(profile,changed)
 print('PARITY',profile,len(after),'exit',before[base]['f'],'changes',changed)
 if off:return
 if profile in ('late','move'):
  assert changed[-1]<47 and any(b['m'][12]>0 or b['extras'][5]>.05 for b in after[base:])
  return
 def sl(x):return x[base-1:base+13]
 def values(rows):
  pairs=list(zip(sl(rows),sl(rows)[1:]))
  peak=lambda f:max(f(a,b) for a,b in pairs)
  foot=lambda a,b:max(math.dist(x,y) for x,y in zip(a['feet'],b['feet']))
  flat=lambda a,b:max(math.hypot(x[0]-y[0],x[2]-y[2]) for x,y in zip(a['feet'],b['feet']))
  return [foot(*pairs[0]),peak(foot),peak(flat),peak(lambda a,b:max(angle(x,y) for x,y in zip(a['q'][6:12],b['q'][6:12]))),peak(lambda a,b:max(math.dist(x,y) for x,y in zip(a['projection'][6:12],b['projection'][6:12]))),sum(flat(a,b) for a,b in pairs),peak(lambda a,b:max(angle(x,y) for x,y in zip(a['limbs'],b['limbs']))),peak(lambda a,b:max(angle(x,y) for x,y in zip(a['limbs'][4:],b['limbs'][4:])))]
 x,y=values(before),values(after)
 print('STEP / MAX / HORIZONTAL / DEGREES / PX / PATH / WORLD / FOOTWORLD',[[round(z,5) for z in q] for q in [x,y]])
 print('MAX y error',max(abs(u[1]-v[1]) for a,b in zip(before,after) for u,v in zip(a['feet'],b['feet'])))

 if profile in ('mid','high'):
  assert all(a['boots'] and b['boots'] and all(len(v)==3 for v in a['boots']+b['boots']) for a,b in zip(sl(before),sl(after))), 'missing skinned boots'
  def boot(rows):
   d=sl(rows)
   m=min(v[1] for a in d for v in a['boots'])
   return [m,max(abs(v[1]-u[1]) for a,b in zip(d,d[1:]) for v,u in zip(a['boots'],b['boots'])),max(math.dist(v,u) for a,b in zip(d,d[1:]) for v,u in zip(a['boots'],b['boots']))]
  u,v=boot(before),boot(after)
  print('BOOT',[[round(q,5) for q in k] for k in (u,v)])
  assert y[0]<x[0]*.62 and y[1]<x[1]*.66 and y[2]<x[2]*.55 and y[4]<x[4]*.8
  assert y[3]<x[3]+.05 and y[6]<x[6]+.05 and y[7]<x[7]+.05
  assert v[0]>=u[0]-.001 and v[2]<u[2]*.85
  assert all(not x['extras'][0] and not x['extras'][2] for x in after)
  assert all(b['stamp']==3 and b['confirmed'] for b in after if b['y446'])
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

 # Control is the exact same build without the presentation-only module.
 for profile,patched in [(name,change) for name in os.getenv('KM_446_PROFILES','mid,low,reduce,miss,roll,late').split(',') for change in (False,True)]:
  print(profile,'candidate' if patched else 'control',flush=True)
  b=w.chromium.launch(**opts)
  html=page if patched else page.replace(source,'')
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%(profile if profile in ('high','low') else 'mid'))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=80000)
  ev=lambda s:p.evaluate('s=>__trace446(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace446(s)',arg=flag,polling=100,timeout=75000)
   except Exception as exc:
    state=ev("[MODE,P?.cls,!!P?.rig?.kg170,Z?.kind,KG170.err,KG170.C?.sovalye?.st]")
    raise AssertionError((stage,state,errs)) from exc
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click();p.locator('#cName').fill('Taro')
  card=p.locator('#clsCards [data-cls="sovalye"]')
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="sovalye"]')?.onclick==='function'""")
  for _ in range(5):
   if ev("SELCLS==='sovalye'"):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='sovalye'")
  p.locator('#cGo').click()
  p.wait_for_function("""()=>!!document.querySelector('#shipIntro176 .shipSkip176')||
   __trace446("MODE==='play'&&!SHIP176.active")""",polling=120,timeout=90000)
  if p.locator('#shipIntro176 .shipSkip176').count():
   p.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()')
  ready('town')
  assert ev("bank173('sovalye').p.then(d=>!!d)")
  ev('window.profile446='+json.dumps(profile))

  setup=ev("""(()=>{
   fixtureRandom();enterFloor(1,55);for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;Z.brk.length=0;
   refreshSkillBtns();calcStats();
   return [Z.kind,P.load.slice(),P.eq.weapon.base,P.rig.wm10];

  })()""")
  assert setup[0]=='dungeon' and setup[1][0]=='s_yarma' and setup[3]=='sword'
  ready('dungeon')
  if not patched:starter=ev('JSON.stringify(P.eq)')
  else:ev('P.eq='+starter+';calcStats();true')
  out=ev("""(()=>{
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const originalNow=Date.now;Date.now=()=>1797000000000+t;buildPlayerRig();fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;P.busy=P.roll=P.hurt=P.moving=0;P.whirl=P.dashS=P.leap=P.act=P.pend=null;
   P.face=P.rig.yaw.rotation.y=.85;P.rig.g15=null;P.mp=ST.maxMp;P.hp=80;P.lastHit=0;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
   P.x=room.cx+.5-Math.sin(.85)*1.3;P.z=room.cy+.5-Math.cos(.85)*1.3;
   if(blocked(P.x,P.z,.3)||blocked(P.x+Math.sin(.85)*2.2,P.z+Math.cos(.85)*2.2,.3))throw Error('blocked lane');
   const enemy=spawnEnemy(Z,'zombie',P.x+Math.sin(.85)*2.2,P.z+Math.cos(.85)*2.2,0,{hpMul:1000});
   if(window.profile446==='miss'){enemy.rig.root.visible=false;Z.enemies.length=0;}
   INP.lockE=null;INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
   const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'Space',bubbles:true,cancelable:true}));
   const rows=[],bones=['pelvis','spine_01','spine_02','spine_03','neck_01','head','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r'];
   const q=o=>o.quaternion.toArray(),pos=o=>V().setFromMatrixPosition(o.matrixWorld),wq=o=>o.getWorldQuaternion(new THREE.Quaternion()).toArray();
   const start=[P.x,P.z],d=1/(window.profile446==='fps30'?30:window.profile446==='fps120'?120:60);
   const v=V();
   function sole(inv){
    const a=[Infinity,Infinity],foot=[[],[]];
    for(const id of ['kg_shoes','kg_start_boots']){
     const m=K.parts[id];if(!m?.visible||!m.isSkinnedMesh)continue;
     const at=m.geometry.attributes.position;
     for(let i=0;i<at.count;i++){
      v.fromBufferAttribute(at,i);m.boneTransform(i,v);
      v.applyMatrix4(m.matrixWorld).applyMatrix4(inv);
      const k=at.getX(i)>0?0:1;
      if(v.y<a[k]){a[k]=v.y;foot[k]=v.toArray();}
     }
    }return foot;
   }
   let third=-1;
   for(let i=-34;i<360;i++){
    if(window.profile446==='roll'&&third>=0&&i===third+28)doRoll();
    if(window.profile446==='late'&&third>=0&&i===third+47)doRoll();
    if(window.profile446==='move'&&third>=0&&i===third+47)INP.joy={id:446,vx:-.65,vy:-.65};
    if(i===0)key('keydown');if(third>=0&&i===third+1)key('keyup');last=t+=1000*d;T+=d;
    window.frameRand(100+Math.round(T*60));updatePlayer(d);window.frameRand(400+Math.round(T*60));updateTimers(d);window.frameRand(800+Math.round(T*60));updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(r);TRACE271.frame(r,last);
    if(KG170.err||r!==P.rig)throw Error('rig failed');
    if(third<0&&P.act&&P.combo===2)third=i;
    if(i>=-2){
     const W=r.weapon,inv=r.yaw.matrixWorld.clone().invert(),rel=o=>pos(o).applyMatrix4(inv).toArray();
     const bindZ=EPIC266.hand(r)??-.12;
     const grip=[pos(r.handR).distanceTo(pos(W)),pos(r.handL).distanceTo(V().set(0,0,bindZ).applyMatrix4(W.matrixWorld))];
     const tip=window.rail446(W,0).tip.clone().applyMatrix4(W.matrixWorld);
     const trail=scene.getObjectByName('weaponSweep271:0'),idx=trail?.geometry?.drawRange?.count||0;
     const err=trail?.visible&&idx>=6?V().fromBufferAttribute(trail.geometry.attributes.position,idx-2).distanceTo(tip):null;
     const hold=['L','R'].map(s=>{const g=K.grip[s];return pos(g[2]).distanceTo(pos(g[4]).lerp(pos(g[5]),.55).lerp(pos(g[6]),1/7).lerp(pos(g[7]),1/8))});
     rows.push({i,f:third<0?-1:i-third,m:[P.x,P.z,P.hp,P.mp,P.face,P.act,P.actT,P.actDur,P.actContact07,P.busy,P.combo,P.comboT,P.roll,P.ifr,P.actStamp,P.cds.s_yarma,P.pend?.t,enemy.hp,enemy.x,enemy.z,enemy.dead,INP.lockE===enemy,...(r.root.matrixWorld.toArray()),...camera.matrixWorld.toArray()],
      skill:P.actSk?.key,act:P.act,phase:P.act?TEMAS272.phase(P):0,stamp:P.actStamp,owned:!!DUEL279.owns(),miss:!!r.whiff324?.on,stage:P.combo,
      view:r.m215?.view?.act,stamp215:r.m215?.stamp,arm:[r.weapon?.visible,r.weapon?.parent===r.handR,r.shield?.visible,!!r.weaponL10,r.wm10,W.name,W.children.length,!!W.kor182],
      b:bones.map(n=>rel(B(n))),q:bones.map(n=>q(B(n))),feet:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).toArray()),
      tip:tip.toArray(),projection:bones.map(n=>{const v=pos(B(n)).project(camera);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]}),
      wq:wq(W),grip,hold,err,draw:!!trail?.visible,count:idx,anchor:bindZ,confirmed:!!currentCast271?.confirmed,
      boots:third>=0&&P.actT>=P.actDur*.78?sole(inv):null,limbs:bones.slice(6,12).map(n=>wq(B(n))),y446:K.donus446?.active||false,extras:[!!BECERI435.row,typeof OZGUN441==='undefined'?null:OZGUN441.last||null,!!ACRO434.pick(P),P.hurt,!!P.dashS,P.moving,P.actContactStamp07,!!P.leap,K.pin,r.m215?.view?.actT,r.m215?.view?.actDur,r.vA?.n,T,last,currentCast271?.stamp,currentCast271?.fin,TEMAS272.phase(P),!!P.ail?.frozen],active:!!K.yarma396?.active,w:K.yarma396?.w||0,yaw:r.yaw.rotation.y});

    }
    if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
    if(third>=0&&i>third+69)break;
   }
   Date.now=originalNow;return {rows,third,start,end:[P.x,P.z],low:LOW,reduce:KOR182.reduce.matches,base:P.eq.weapon.base}
  })()""")
  assert not errs and out['low']==(profile=='low') and out['reduce']==(profile=='reduce'),(profile,errs)
  if qa:
   name='ab-'+profile+str(int(patched))
   (qa/(name+'.json.gz')).write_bytes(gzip.compress(json.dumps(out).encode(),compresslevel=2))
  print('third',out['third'],'rows',len(out['rows']),flush=True)
  b.close()
  if not patched:control=out['rows']
  else:
   compare(profile,control,out['rows'])
   print('PASS',profile,flush=True)
