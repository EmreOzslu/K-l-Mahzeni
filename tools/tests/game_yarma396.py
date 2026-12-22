#!/usr/bin/env python3
"""Real knight, three normal Yarma casts and camera. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. KM_396_PROOF optionally names a local proof directory."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading,json,base64
qa=Path(os.environ['KM_396_PROOF']) if os.environ.get('KM_396_PROOF') else None
if qa:qa.mkdir(exist_ok=True,parents=True)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/396_sovalye_yarma.js').read_text().strip()
shots=os.environ.get('KM_396_SHOTS')=='1'
if shots:assert qa
assert i>=0 and source and page.count(source)==1, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace396=s=>eval(s);'+page[i:]
# Expose the native geometric sampler read-only to independently compare
# the last outer rail vertex to the currently displayed tip.
page=page.replace(' function samplingBox(w,type){',' window.rail396=samplingBox; function samplingBox(w,type){',1)

def angle(a,b):
 return 2*math.degrees(math.acos(min(1,abs(sum(x*y for x,y in zip(a,b))))))
def metrics(rows,studio):
 # End before the idle bridge. Use the same visual time that drives the clip.
 e=[]
 for r in rows[19:42]:
  u=.44+.56*(r['phase']-r['m'][8])/(r['m'][7]-r['m'][8])
  ref=studio[round(100*u)]
  e.extend(angle(r['q'][i+1],ref[i]) for i in range(3))
 x=rows[19:45]
 step=lambda a,b,j:math.dist(a['feet'][j],b['feet'][j])
 angular=lambda part:max(angle(a['q'][i],b['q'][i]) for a,b in zip(x,x[1:]) for i in part)
 slip=sorted(math.dist(a['feet'][0][::2],b['feet'][0][::2]) for a,b in zip(x[:10],x[1:11]))
 # 271 deliberately skips samples under sqrt(.001) and fades *old* points after
 # its active window: neither case should be reported as a moving mount error.
 rail=[r['err'] for r in rows if r['act'] and r['draw'] and r['err'] is not None and
  max(.08,r['m'][8]/r['m'][7]-.30)<=r['m'][6]/r['m'][7]<=min(.91,r['m'][8]/r['m'][7]+.41)]
 assert len(rail)>=20
 return dict(studio=sum(e)/len(e),slip95=slip[8]*.45+slip[9]*.55,
  arm=angular(range(12,18)),leg=angular(range(6,12)),spine=angular(range(1,4)),
  exit=max(step(rows[43],rows[44],j)for j in range(2)),
  palm=max(max(r['hold']+r['grip'])for r in rows[:44]),trace=max(rail))
def compare(profile,control,change,studio):
 assert len(control)==len(change)>=135
 assert all(a['m']==b['m'] and a['yaw']==b['yaw'] for a,b in zip(control,change)),profile
 assert all(not x['arm'][2] and x['arm'][:2]+x['arm'][3:6]==[True,True,False,'sword','Kül Kılıcı'] for x in change if x['act'])
 third=[x for x in change if x['f']>=0]
 assert len(third)>=46 and third[0]['stage']==2
 if profile=='miss':
  assert any(x['miss'] for x in third) and control==change
  return
 hits=[(v['i'],v['stage'])for u,v in zip(change,change[1:])if u['m'][17]>v['m'][17] and not v['m'][12]]
 assert [i for _,i in hits]==[0,1,2] and third[19]['i']==hits[-1][0],hits
 if profile in ('low','reduce'):
  assert control==change
  return
 assert all(x==y for x,y in zip(control,change) if y['f']<=19)
 assert all(not x['active'] or x['confirmed'] and x['owned'] and x['view']=='c17_267_sword_2' for x in change)
 if profile=='roll':
  assert any(r['active'] for r in third[:28]) and third[28]['m'][12]>0
  assert all(x==y for x,y in zip(control,change) if y['f']>=28)
  return
 assert sum(x['active'] for x in third)>18 and all(not x['active'] for x in third[44:])
 a,b=metrics([x for x in control if x['f']>=0],studio),metrics(third,studio)
 assert b['studio']<a['studio']*.45 and b['slip95']<a['slip95']*.5 and b['exit']<a['exit']*.4
 assert all(b[k]<a[k] for k in ('arm','leg','spine'))
 assert b['palm']<2e-6 and b['trace']<.0317
 print(profile,hits,'A/B', {k:(round(a[k],7),round(b[k],7)) for k in a},flush=True)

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

 pose=(root/'editor/poz.js').read_text();idx=pose.rfind('})();')
 pose=pose[:idx]+'window.__studio396=f=>eval(f);'+pose[idx:]
 b=w.chromium.launch(**opts);c=b.new_context(viewport={'width':851,'height':393},service_workers='block')
 c.route('**/*',lambda r:r.continue_()if r.request.url.startswith(origin) else r.abort());c.route_web_socket('**/*',lambda ws:None)
 p=c.new_page()
 p.route("**/editor/poz.js*",lambda r:r.fulfill(body=pose,content_type="application/javascript"))
 p.on('pageerror',lambda e:print('pageerror',e))
 p.goto(origin+'editor/poz.html?sinif=sovalye&prova=dovus&klip=dovus_s_yarma_agir')
 p.wait_for_function('()=>window.__studio396&&!!__studio396("action&&model&&choreography?.study")',polling=100,timeout=60000)
 out=p.evaluate('s=>__studio396(s)',"""(()=>{
  playing=false;
  const list=['spine_01','spine_02','spine_03'],rows=[];
  for(let i=0;i<=100;i++){phase=i/100;apply(true);rows.push(list.map(n=>bones.get(n).quaternion.toArray()));}
  return {current,id:choreography.id,rows}
 })()""")
 assert out['current']=='sovalye' and out['id']=='dovus_s_yarma_agir'
 studio=out['rows'];b.close()

 # Control is the exact same build without the presentation-only module.
 for profile,patched in [(name,change) for name in os.getenv('KM_396_PROFILES','mid,high,low,reduce,miss,roll').split(',') for change in (False,True)]:
  print(profile,'candidate' if patched else 'control',flush=True)
  b=w.chromium.launch(**opts)
  html=page if patched else page.replace(source,'')
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or (shots and '/assets/tex/' in r.request.url) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%(profile if profile in ('high','low') else 'mid'))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=40000)
  ev=lambda s:p.evaluate('s=>__trace396(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace396(s)',arg=flag,polling=100,timeout=75000)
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
  try:p.locator('#shipIntro176 .shipSkip176').click(timeout=18000)
  except Exception:assert ev("MODE==='play'&&!SHIP176.active")
  ready('town')
  assert ev("bank173('sovalye').p.then(d=>!!d)")
  ev('window.profile396='+json.dumps(profile)+';window.proof396='+json.dumps(shots and profile=='mid'))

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
   if(window.profile396==='miss'){enemy.rig.root.visible=false;Z.enemies.length=0;}
   INP.lockE=null;INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
   const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'Space',bubbles:true,cancelable:true}));
   const rows=[],bones=['pelvis','spine_01','spine_02','spine_03','neck_01','head','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r'];
   const q=o=>o.quaternion.toArray(),pos=o=>V().setFromMatrixPosition(o.matrixWorld),wq=o=>o.getWorldQuaternion(new THREE.Quaternion()).toArray();
   const start=[P.x,P.z],d=1/60;
   const plate=document.createElement('canvas'),draw=plate.getContext('2d');
   plate.width=1440;plate.height=840;
   const samples=[16,18,19,21,23,24,25,26,27,28,29,31,33,35,37,39,43,44];if(window.proof396)renderer.setSize(851,393,false);
   function renderProof(frame){
    const i=samples.indexOf(frame);if(i<0)return;
    render();
    const canvas=renderer.domElement,focus=pos(r.root);focus.y+=1.2;focus.project(camera);
    const cx=(focus.x+1)*.5*canvas.width,cy=(1-focus.y)*.5*canvas.height;
    const sz=128*canvas.width/innerWidth,xx=(i%6)*240,yy=Math.floor(i/6)*280;
    draw.fillStyle='#212a35';draw.fillRect(xx,yy,240,280);
    draw.drawImage(canvas,cx-sz/2,cy-sz/2,sz,sz,xx,yy,240,240);
    draw.fillStyle='#d9e2e9';draw.font='14px sans-serif';
    draw.fillText('#'+frame+'   '+(frame<19?'Hareket':frame===19?'Temas':P.act?'Toparlanma':'Gard'),xx+18,yy+263);
   }
   let third=-1;
   for(let i=-34;i<162;i++){
    if(window.profile396==='roll'&&third>=0&&i===third+28)doRoll();
    if(i===0)key('keydown');if(third>=0&&i===third+1)key('keyup');last=t+=1000*d;T+=d;
    window.frameRand(100+Math.round(T*60));updatePlayer(d);window.frameRand(400+Math.round(T*60));updateTimers(d);window.frameRand(800+Math.round(T*60));updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(r);TRACE271.frame(r,last);
    if(KG170.err||r!==P.rig)throw Error('rig failed');
    if(third<0&&P.act&&P.combo===2)third=i;
    if(i>=-2){
     const W=r.weapon,inv=r.yaw.matrixWorld.clone().invert(),rel=o=>pos(o).applyMatrix4(inv).toArray();
     const bindZ=EPIC266.hand(r)??-.12;
     const grip=[pos(r.handR).distanceTo(pos(W)),pos(r.handL).distanceTo(V().set(0,0,bindZ).applyMatrix4(W.matrixWorld))];
     const tip=window.rail396(W,0).tip.clone().applyMatrix4(W.matrixWorld);
     const trail=scene.getObjectByName('weaponSweep271:0'),idx=trail?.geometry?.drawRange?.count||0;
     const err=trail?.visible&&idx>=6?V().fromBufferAttribute(trail.geometry.attributes.position,idx-2).distanceTo(tip):null;
     const hold=['L','R'].map(s=>{const g=K.grip[s];return pos(g[2]).distanceTo(pos(g[4]).lerp(pos(g[5]),.55).lerp(pos(g[6]),1/7).lerp(pos(g[7]),1/8))});
     rows.push({i,f:third<0?-1:i-third,m:[P.x,P.z,P.hp,P.mp,P.face,P.act,P.actT,P.actDur,P.actContact07,P.busy,P.combo,P.comboT,P.roll,P.ifr,P.actStamp,P.cds.s_yarma,P.pend?.t,enemy.hp,enemy.x,enemy.z,enemy.dead,INP.lockE===enemy,...(r.root.matrixWorld.toArray()),...camera.matrixWorld.toArray()],
      skill:P.actSk?.key,act:P.act,phase:P.act?TEMAS272.phase(P):0,stamp:P.actStamp,owned:!!DUEL279.owns(),miss:!!r.whiff324?.on,stage:P.combo,
      view:r.m215?.view?.act,stamp215:r.m215?.stamp,arm:[r.weapon?.visible,r.weapon?.parent===r.handR,r.shield?.visible,!!r.weaponL10,r.wm10,W.name,W.children.length,!!W.kor182],
      b:bones.map(n=>rel(B(n))),q:bones.map(n=>q(B(n))),feet:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).toArray()),
      tip:tip.toArray(),projection:bones.map(n=>{const v=pos(B(n)).project(camera);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]}),
      wq:wq(W),grip,hold,err,draw:!!trail?.visible,count:idx,anchor:bindZ,confirmed:!!currentCast271?.confirmed,
      active:!!K.yarma396?.active,w:K.yarma396?.w||0,yaw:r.yaw.rotation.y});
     if(window.proof396&&third>=0)renderProof(i-third);
    }
    if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
    if(third>=0&&i>third+46)break;
   }
   Date.now=originalNow;return {rows,third,plate:window.proof396?plate.toDataURL():'',start,end:[P.x,P.z],low:LOW,reduce:KOR182.reduce.matches,base:P.eq.weapon.base}
  })()""")
  assert not errs and out['low']==(profile=='low') and out['reduce']==(profile=='reduce'),(profile,errs)
  if qa:
   name='ab-'+profile+str(int(patched))
   plate=out.pop('plate')
   if plate:(qa/(name+'.png')).write_bytes(base64.b64decode(plate.split(',')[-1]))
   (qa/(name+'.json')).write_text(json.dumps(out))
  print('third',out['third'],'rows',len(out['rows']),flush=True)
  b.close()
  if not patched:control=out['rows']
  else:
   compare(profile,control,out['rows'],studio)
   print('PASS',profile,flush=True)
