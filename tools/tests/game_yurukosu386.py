#!/usr/bin/env python3
"""Real knight, normal starter equipment, actual town camera. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. KM_386_PROOF optionally names a local proof directory."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading,json,base64
qa=Path(os.environ['KM_386_PROOF']) if os.environ.get('KM_386_PROOF') else None
if qa:qa.mkdir(exist_ok=True,parents=True)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
photos=os.environ.get('KM_386_SHOTS')=='1'
if photos: assert qa is not None, 'Set KM_386_PROOF to an output directory'
cuts=os.environ.get('KM_386_CUTS')=='1'
alternate=os.environ.get('KM_386_ALTERNATE')=='1'
early=os.environ.get('KM_386_EARLY')=='1'
assert photos+cuts+alternate+early<=1
profiles=('mid',) if photos or cuts or alternate or early else ('mid','high','low','reduce')
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/386_sovalye_yurukosu.js').read_text().strip()
assert i>=0 and source and page.count(source)==1, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace386=s=>eval(s);'+page[i:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass




import sys
import numpy as np
sys.path.insert(0,str(root/'tools'))
from mocap_yurukosu386 import points
from scipy.ndimage import gaussian_filter1d

def arr(rows,k):return np.asarray([r[k] for r in rows],float)
def peak(rows):
 q=arr(rows,'q')
 return np.degrees(2*np.arccos(np.clip(np.abs((q[1:]*q[:-1]).sum(axis=-1)),0,1))).max()
def support(rows):
 pos=arr(rows,'worldsole')
 step=np.linalg.norm(np.diff(pos[:,:,[0,2]],axis=0),axis=-1)
 side=pos[:,:,1].argmin(axis=1)
 # Do not treat a foot switch, or the trailing airborne shoe, as sliding.
 low=step[np.arange(len(step)),side[:-1]][side[1:]==side[:-1]]
 assert len(low)>18
 return np.array([np.quantile(low,.95),low.max(),low.sum()])
def compare(profile,old,new):
 a,b=old['rows'],new['rows']
 assert len(a)==len(b)==(245 if photos else 450)
 assert old['loadout']==new['loadout'] and new['loadout'][1:7]==[0,1,'Kül Kılıcı',0,1,'sword']
 assert 'kg_start_boots' in new['mesh'] and 'kg_shoes' in new['mesh']
 # Player, root, camera and facing are exact. Visual sway Y alone
 # after chaining the socket matrices is tested to 1e-8 game units.
 for x,y in zip(a,b):
  u,v=x['mechanics'],y['mechanics']
  assert len(u)==len(v)==76
  assert all(p==q or (i in (41,57) and abs(p-q)<1e-8) for i,(p,q) in enumerate(zip(u,v)))
 for key in ('idle','walk','w','phase','pin','head','yaw','tw','gaze','oph','ob','ost','tail','omuz','yw'):
  np.testing.assert_allclose(arr(a,key),arr(b,key),atol=1e-8,rtol=0)
 assert arr(b,'gap').max()<1e-6 and np.isfinite(arr(b,'q')).all()
 if profile in ('low','reduce'):
  assert new['verified']==450 and not any(r['play'] or r['vw'] for r in b)
  np.testing.assert_allclose(arr(a,'worldsole'),arr(b,'worldsole'),atol=1e-6,rtol=0)
  np.testing.assert_allclose(arr(a[80:],'bones'),arr(b[80:],'bones'),atol=1e-5,rtol=0)
  print(profile,'450 same-frame fallback checks OK',flush=True)
  return
 assert new['loadout'][7:]==[True,True]
 assert all(r['torso'] and all(r['mount']) for r in b)
 # The distance clocks stay warm but the incoming gate must not also
 # fully own the mesh during the C05 plateau.
 assert not any(r['vw']==1 and max(r['w'],r['idle'],r['tw'],r['gaze'],r['tail'],r['omuz'],r['yw'],r['walk'])==1 for r in b)
 if a[0].get('back',False):
  assert all(r['back'] for r in a+b)
  # 388 keeps the elbow parent. The anchor and scabbard distance
  # must match. Nonuniform parent scale precludes a byte-for-byte
  # rotation match after TRS decomposition: bound polar drift separately.
  from scipy.spatial.transform import Rotation as Rot
  oldbind,bind=arr(a,'bind'),arr(b,'bind')
  np.testing.assert_allclose(oldbind[:,12:],bind[:,12:],atol=1e-5,rtol=0)
  F,G=[z[:,:16].reshape(-1,4,4).transpose(0,2,1)[:,:3,:3] for z in (oldbind,bind)]
  assert np.min(np.linalg.det(F))>0 and np.min(np.linalg.det(G))>0
  oldrot,rot=Rot.from_matrix(F),Rot.from_matrix(G)
  spin=lambda q:np.degrees((q[:-1].inv()*q[1:]).magnitude()).max()
  drift=np.degrees((oldrot.inv()*rot).magnitude()).max()
  print('back socket: peak angle delta',round(drift,3),'deg, peak step',round(spin(oldrot),3),'->',round(spin(rot),3),flush=True)
  # Compare to the designed 388 angle, not to arm positions on the
  # outgoing gait: different arm poses can deviate in opposite directions.
  designed=Rot.from_euler('ZYX',[-.068,np.pi/2,.11])
  misalign=lambda q:np.degrees((q.inv()*designed).magnitude()).max()
  stretch=lambda f:np.max(abs(np.diff(np.linalg.norm(f,axis=1),axis=0)))
  assert spin(rot)<spin(oldrot)+.5 and misalign(rot)<misalign(oldrot)+1.25
  assert stretch(G)<stretch(F)+.01
  np.testing.assert_allclose(bind[:,12:15],np.broadcast_to([.055,1.30,bind[0,14]],(len(b),3)),atol=1e-5,rtol=0)
  assert -.436<bind[0,14]<-.404
 else:
  assert not any(r.get('back') for r in a+b)
  assert np.max(abs(arr(a,'bind')[:,1:]-arr(b,'bind')[:,1:]))<1e-5
  assert np.max(abs(arr(a,'bind')[:,0]-arr(b,'bind')[:,0]))<.01
 starts=(155,) if photos else (152,234,342) if cuts or early else (132,244,372) if alternate else (244,)
 for first in starts:
  sel=slice(first-1,first+34)
  A=a[sel];B=b[sel]
  if A[0].get('back',False):
   assert spin(rot[sel])<spin(oldrot[sel])+.5
   assert misalign(rot[sel])<misalign(oldrot[sel])+1.25
   assert stretch(G[sel])<stretch(F[sel])+.01
  active=[r for r in B if r['play']]
  body=[r for r in B if r['vw']==1]
  if early:
   # A brief boost must fade away without ever fully taking over the mesh.
   assert not body and 0<max(arr(active,'vw'))<1
   assert np.all(np.diff(arr(active,'vw')[np.argmax(arr(active,'vw')):])<=1e-6)
  else:assert len(body)>=(6 if cuts else 9)
  assert not B[-1]['play']
  assert np.all(np.diff(arr(active,'idx'))>0) and max(arr(active,'idx'))<29
  assert B[0]['omuz']==1 and B[1]['play'] and B[1]['omuz']==0
  before=support(A);after=support(B)
  assert (after<before).all(),(first,before,after)
  assert peak(B)<peak(A),(first,peak(A),peak(B))
  assert arr(B,'worldfloor')[:,:,1].min()>=arr(A,'worldfloor')[:,:,1].min()-.002
  px=np.linalg.norm(arr(B,'screen')-arr(A,'screen'),axis=-1).max()
  assert px>2
  print('C05',first,len(body),'full; XZ p95/peak/sum',before.round(4),'->',after.round(4),
        'peak angle',round(peak(A),2),round(peak(B),2),'px',round(px,2),flush=True)
  archive=os.environ.get('KM_386_ARCHIVE')
  if archive and body:
   # Compare original local traces, not names or model screen displacement.
   src=gaussian_filter1d(points(archive,bool(body[0]['lead'])),1.1,axis=0,mode='nearest')
   key=arr(body,'idx')
   ref=src[:,[7,5,8,15,19],2]-src[:,[11,0,7,14,18],2]
   signal=arr(body,'bones')[:,:,2]
   got=signal[:,[12,5,14,8,9]]-signal[:,[13,0,12,6,7]]
   expected=np.stack([np.interp(key,np.arange(len(src)),z) for z in ref.T])
   corr=np.diag(np.corrcoef(expected,got.T)[:5,5:])
   assert np.min(corr)>.90,corr
   print('source phase: shoulders, head, elbow, both knees',corr.round(3),flush=True)
  np.testing.assert_allclose(arr(A[-2:],'bones'),arr(B[-2:],'bones'),atol=1e-5,rtol=0)

with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=root)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{server.server_port}/'
 args=['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 opts={'args':args}
 if os.environ.get('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']

 # Control is the exact same build without the presentation-only module.
 for profile,patched in [(name,change) for name in profiles for change in (False,True)]:
  print(profile,'candidate' if patched else 'control',flush=True)
  b=w.chromium.launch(**opts)
  html=page if patched else page.replace(source,'')
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or (photos and '/assets/tex/' in r.request.url) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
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
  ev=lambda s:p.evaluate('s=>__trace386(s)',s)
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
  p.wait_for_function("""()=>__trace386("P.cls==='sovalye'&&!!P.rig.kg170&&MODE==='play'")""",timeout=40000)
  assert ev("bank173('sovalye').p.then(d=>!!d)")
  if profile!='low':assert ev("loadGLB('kite_shield').then(x=>!!x)")
  ev("window.proof386="+json.dumps(photos)+";window.cuts386="+json.dumps(cuts)+";window.alt386="+json.dumps(alternate)+";window.early386="+json.dumps(early))
  p.wait_for_function("""()=>__trace386("klip125.ok && !!P.rig.kg170")""",timeout=40000)
  if not patched:starter=ev("JSON.stringify(P.eq)")
  else:ev("P.eq="+starter+";calcStats();P.hp=ST.maxHp;true")
  out=ev("""(()=>{
   if(Z.kind!=='town')throw Error('not town');
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const originalNow=Date.now;Date.now=()=>1797000000000+t;
   TIMERS.length=0;PANEL=null;if(window.proof386){P.x=24.8;P.z=31.75;}
   else {
    // Use the same long, obstacle-free test lane for both runs.
    P.x=4.5;P.z=21.5;
    for(let z=3;z<=24;z++)for(let x=3;x<=5;x++)Z.grid[z*Z.W+x]=0;
   }
   klip125.u=0;klip125.tI=0;
   buildPlayerRig();fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;
   P.face=P.rig.yaw.rotation.y=Math.PI;P.rig.g15=null;
   INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
   const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
   const q=o=>o.quaternion.toArray(),pos=o=>V().setFromMatrixPosition(o.matrixWorld),wq=o=>o.getWorldQuaternion(new THREE.Quaternion()).toArray();
   const rows=[],bones=['pelvis','spine_01','spine_02','spine_03','neck_01','head','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r','clavicle_l','clavicle_r'];
   const d=1/60, step=()=>{
     last=t+=1000*d;T+=d;
     window.frameRand(100+Math.round(T*60));updatePlayer(d);window.frameRand(400+Math.round(T*60));updateTimers(d);window.frameRand(800+Math.round(T*60));updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(r);
     if(KG170.err||r!==P.rig)throw Error('rig failed');
   };
   const restore=()=>{if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);};
   let verified=0;
   if(typeof YURUKOSU386!=='undefined'&&(LOW||KOR182.reduce.matches)){
    // Compare in the *same* frame too: the launch-time legacy head track
    // can start at a different phase in a separate cold browser process.
    const native=YURUKOSU386.step;
    const snapshot=()=>[...K.s.position.toArray(),...K.bones.flatMap(o=>o.b.quaternion.toArray())];
    YURUKOSU386.step=function(){
     const before=snapshot();native.apply(this,arguments);const after=snapshot();
     if(before.some((x,i)=>x!==after[i])||K.yurukosu386)throw Error('fallback wrote a pose');
     verified++;
    };
   }
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'KeyW',bubbles:true,cancelable:true}));
   const plate=document.createElement('canvas'),draw=plate.getContext('2d');
   plate.width=1440;plate.height=576;
   const shots=[],samples=[153,154,155,158,161,164,166,169,172,175,180,187];if(window.proof386)renderer.setSize(851,393,false);
   function renderProof(frame){
    const i=samples.indexOf(frame);if(i<0||KOR182.reduce.matches||LOW||!window.proof386)return;
    restore();render();
    const canvas=renderer.domElement,focus=pos(r.root);shots.push([frame,canvas.toDataURL('image/png')]);focus.y+=1.15;focus.project(camera);
    const cx=(focus.x+1)*.5*canvas.width,cy=(1-focus.y)*.5*canvas.height;
    const sz=110*canvas.width/innerWidth,xx=(i%6)*240,yy=Math.floor(i/6)*288;
    draw.fillStyle='#212a35';draw.fillRect(xx,yy,240,288);
    draw.drawImage(canvas,cx-sz/2,cy-sz/2,sz,sz,xx,yy,240,240);
    draw.fillStyle='#d9e2e9';draw.font='15px sans-serif';
    draw.fillText('#'+frame+'   '+(K.yurukosu386?.play?'hızlanma':P.moving>3?'koşu':P.moving?'yürüyüş':'bekleme'),xx+18,yy+268);
   }
   const v=V();
   function sole(inv){
    // Actual deformed mesh, including the starter wraps and visible shoes.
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
   let i=0;
   for(;i<(window.proof386?245:450);i++){
    const plan=window.proof386?[[85,.43],[155,1],[220,0]]:
     window.early386?[[85,.43],[152,1],[155,.43],[234,1],[238,0],[289,.43],[342,1],[348,.43],[409,0]]:
     window.cuts386?[[85,.43],[152,1],[168,.43],[234,1],[249,0],[289,.43],[342,1],[364,.43],[409,0]]:
      window.alt386?[[85,.43],[132,1],[175,.43],[244,1],[288,.43],[372,1],[420,0]]:
      [[85,1],[149,0],[195,.43],[244,1],[300,.43],[352,0]];
    for(const [first,speed] of plan)if(i===first)INP.joy=!speed?null:{id:386,vx:0,vy:-speed};
    step();
    if(r.shield)r.shield.updateWorldMatrix(true,true);
    const inv=r.yaw.matrixWorld.clone().invert();
    const rel=o=>pos(o).applyMatrix4(inv).toArray();
    const screen=o=>{const p=pos(o).project(camera);return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2]};
    const gap=['L','R'].map(s=>{const g=K.grip[s];return pos(g[2]).distanceTo(pos(g[4]).lerp(pos(g[5]),.55).lerp(pos(g[6]),1/7).lerp(pos(g[7]),1/8))});
    const tool=m=>m?.visible?[rel(m),screen(m),m.children.length]:null;
    const anchor=typeof SIRTKALKAN388!=='undefined'&&SIRTKALKAN388.state.get(r.shield);
    const back=!!anchor?.active;
    const socket=back?anchor.bone.matrixWorld.clone().multiply(anchor.bindInv).multiply(anchor.base.bindMatrix).invert().multiply(r.shield.matrixWorld):null;
    rows.push({i,back,vw:K.yurukosu386?.weight||0,vt:K.yurukosu386?.t||0,play:K.yurukosu386?.play||false,idx:K.yurukosu386?.key??-1,lead:K.yurukosu386?.lead??-1,scale:V().setFromMatrixColumn(K.s.matrixWorld,1).length(),omuz:K.omuz385?.weight||0,oph:K.omuz385?.phase||0,ob:K.omuz385?.blend||0,ost:K.omuz385?.stamp??-1,gaze:K.bakin382?.w||0,tail:K.gecis381?.tail||0,turn:K.donus384?.play||'',yw:K.donus384?.weight||0,loop:K.donus384?.loop??1,key:K.donus384?.key||0,yaw:r.yaw.rotation.y,head:P.face,goal:angDiff(P.face,r.yaw.rotation.y),name:K.gecis381?.play||'',tw:K.gecis381?.weight||0,tt:K.gecis381?.t||0,phase:K.run379?.phase||0,w:K.run379?.weight||0,walk:FULLWALK377.mix,idle:K.idle375?.weight||0,arm:K.knight369?.stamp===last,
     mechanics:[P.x,P.z,P.face,P.hp,P.mp,P.act,P.actT,P.busy,P.roll,P.moving,r.ph,klip125.u,...r.root.matrixWorld.toArray(),...r.yaw.matrixWorld.toArray(),...r.body.matrixWorld.toArray(),...camera.matrixWorld.toArray()],
     bones:bones.map(n=>rel(B(n))),q:bones.map(n=>q(B(n))),gap,sole:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).applyMatrix4(inv).toArray()),
     worldsole:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).toArray()),worldfloor:sole(new THREE.Matrix4()),screen:bones.map(n=>screen(B(n))),mount:[tool(r.weapon),tool(r.shield)],pin:K.pin,
     bind:back?[...socket.toArray(),pos(r.weapon).distanceTo(pos(B('spine_03')))]:r.shield?.visible?[pos(r.shield).distanceTo(pos(r.handL)),pos(r.shield).distanceTo(pos(B('lowerarm_r'))),pos(r.weapon).distanceTo(pos(B('spine_03')))]:null,
     torso:K.mount213?.a.visible,oldGate:KNIGHTTOWN369.gate(r,K,P)});
    renderProof(i);restore();
   }
   Date.now=originalNow;
   return {rows,shots,verified,plate:window.proof386?plate.toDataURL():'',quality:QL,low:LOW,reduce:KOR182.reduce.matches,mesh:Object.keys(K.parts),
    loadout:[P.eq.armor.base,P.eq.armor.rar,P.eq.armor.il,P.eq.weapon.base,P.eq.weapon.rar,P.eq.weapon.il,r.wm10,r.shield?.parent===r.elbowL,r.weapon?.parent===r.chest]};
  })()""")
  assert out['quality']==('mid' if profile=='reduce' else profile),(out['quality'],profile)
  assert not errs and out['low']==(profile=='low') and out['reduce']==(profile=='reduce'),(profile,errs)
  if qa:
   name='ab-'+profile+str(int(patched))
   if out['plate'] and profile=='mid':(qa/(name+'.png')).write_bytes(base64.b64decode(out.pop('plate').split(',')[-1]))
   for num,url in out.pop('shots'):(qa/(name+'-'+str(num)+'.png')).write_bytes(base64.b64decode(url.split(',')[-1]))
   (qa/(name+'.json')).write_text(json.dumps(out))
  if not patched:control=out
  else:compare(profile,control,out)
  b.close()
