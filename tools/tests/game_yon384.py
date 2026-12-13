#!/usr/bin/env python3
"""Real knight, normal starter equipment, actual town camera. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. KM_384_PROOF optionally names a local proof directory."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading,json,base64
qa=Path(os.environ['KM_384_PROOF']) if os.environ.get('KM_384_PROOF') else None
if qa:qa.mkdir(exist_ok=True,parents=True)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
photos=os.environ.get('KM_384_SHOTS')=='1'
if photos: assert qa is not None, 'Set KM_384_PROOF to an output directory'
cuts=os.environ.get('KM_384_CUTS')=='1'
assert not (photos and cuts)
profiles=('mid',) if photos or cuts else ('mid','high','low','reduce')
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/384_sovalye_yon_gecisi.js').read_text().strip()
assert i>=0 and source and page.count(source)==1, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace384=s=>eval(s);'+page[i:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass


import sys
import numpy as np
sys.path.insert(0,str(root/'tools'))
from mocap_yon384 import points,CLIPS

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
 assert len(a)==len(b)==(260 if photos else 580)
 assert old['loadout']==new['loadout'] and new['loadout'][1:7]==[0,1,'Kül Kılıcı',0,1,'sword']
 assert 'kg_start_boots' in new['mesh'] and 'kg_shoes' in new['mesh']
 assert all(x['mechanics']==y['mechanics'] for x,y in zip(a,b))
 for key in ('idle','walk','w','phase','pin','head','yaw','tw','gaze','oph','ob','ost','tail'):
  np.testing.assert_allclose(arr(a,key),arr(b,key),atol=1e-8,rtol=0)
 assert arr(b,'gap').max()<1e-6 and np.isfinite(arr(b,'q')).all()
 if profile in ('low','reduce'):
  assert new['verified']==580 and not any(r['turn'] or r['yw'] for r in b)
  np.testing.assert_allclose(arr(a,'worldsole'),arr(b,'worldsole'),atol=1e-6,rtol=0)
  np.testing.assert_allclose(arr(a[80:],'bones'),arr(b[80:],'bones'),atol=1e-5,rtol=0)
  print(profile,'580 same-frame fallback checks OK',flush=True)
  return
 assert new['loadout'][7:]==[True,True]
 assert all(r['torso'] and all(r['mount']) for r in b)
 # Full turn ownership excludes all other full poses. The old blended walk
 # clock still advances exactly as if we had not turned.
 assert not any(r['turn'] and max(r['w'],r['idle'],r['tw'],r['gaze'],r['tail'])>0 for r in b)
 np.testing.assert_allclose(arr(b,'omuz')+arr(b,'yw'),arr(a,'omuz'),atol=1e-7,rtol=0)
 assert set(r['turn'] for r in b)=={'','walk_turn_l45','walk_turn_r45'}
 assert np.max(abs(arr(a,'bind')[:,1:]-arr(b,'bind')[:,1:]))<1e-5
 assert np.max(abs(arr(a,'bind')[:,0]-arr(b,'bind')[:,0]))<.009
 if cuts:
  for k in (179,242,402):
   assert b[k-1]['yw']==1 and b[k]['yw']>.98 and not b[k+13]['turn']
   A=a[k-1:k+16];B=b[k-1:k+16]
   assert peak(B)<peak(A) and peak(B)<8
   print('heading interrupt',k,round(peak(A),3),'->',round(peak(B),3),flush=True)
  assert b[310]['name']=='walk_stop' and not b[310]['turn']
  assert peak(b[309:326])<=peak(a[309:326])
  print('walk_stop owns stop after interrupted heading',flush=True)
  return
 if not photos:
  np.testing.assert_allclose(arr(a[395:],'bones'),arr(b[395:],'bones'),atol=1e-5,rtol=0)
 for first,suffix in ((164,'l'),(227,'r'),(295,'r'),(352,'l')):
  if first>=len(a):break
  tag='walk_turn_'+suffix+'45'
  A=a[first-1:first+34];B=b[first-1:first+34]
  body=[r for r in B if r['turn']==tag and r['yw']==1]
  assert len(body)>=8 and all(r['omuz']==0 for r in body)
  # Source: pelvis, shoulders, torso twist and the free elbow. Do not
  # confuse a screen-space change or matching clip names with a retarget.
  pts,_=points(tag);t=arr(body,'key')-CLIPS[tag][1]
  assert np.min(t)>0 and np.max(t)<len(pts)-1 and (np.diff(t)>0).all()
  def sig(q,l,r,a,d,e):
   def angle(i,j):
    p=q[:,i]-q[:,j];return np.unwrap(np.arctan2(-p[:,2],p[:,0]))
   hip=angle(l,r);shoulder=angle(a,d)
   return np.array([hip,shoulder,shoulder-hip,q[:,e,2]-q[:,a,2]])
  ref=sig(pts,14,18,7,11,8)
  expected=np.array([np.interp(t,np.arange(len(pts)),z) for z in ref])
  model=sig(arr(body,'bones'),6,7,12,13,14)
  corr=np.diag(np.corrcoef(expected,model)[:4,4:])
  assert np.min(corr)>.94,corr
  px=np.linalg.norm(arr(B,'screen')-arr(A,'screen'),axis=-1).max()
  assert px>2
  assert arr(B,'worldfloor')[:,:,1].min()>=arr(A,'worldfloor')[:,:,1].min()-.001
  before=support(A);after=support(B)
  assert (after<before).all(),(tag,before,after)
  assert peak(B)<peak(A)+.1,(tag,peak(A),peak(B))
  print(tag,len(body),'full, XZ p95/peak/sum',before.round(5),'->',after.round(5),
        'peak angle',round(peak(A),2),round(peak(B),2),'phase r',corr.round(3),'px',round(px,2),flush=True)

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
  ev=lambda s:p.evaluate('s=>__trace384(s)',s)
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
  p.wait_for_function("""()=>__trace384("P.cls==='sovalye'&&!!P.rig.kg170&&MODE==='play'")""",timeout=40000)
  assert ev("bank173('sovalye').p.then(d=>!!d)")
  if profile!='low':assert ev("loadGLB('kite_shield').then(x=>!!x)")
  ev("window.proof384="+json.dumps(photos)+";window.cuts384="+json.dumps(cuts))
  p.wait_for_function("""()=>__trace384("klip125.ok && !!P.rig.kg170")""",timeout=40000)
  if not patched:starter=ev("JSON.stringify(P.eq)")
  else:ev("P.eq="+starter+";calcStats();P.hp=ST.maxHp;true")
  out=ev("""(()=>{
   if(Z.kind!=='town')throw Error('not town');
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const originalNow=Date.now;Date.now=()=>1797000000000+t;
   TIMERS.length=0;PANEL=null;if(window.proof384){P.x=24.8;P.z=31.75;}
   else {
    // Use the same long, obstacle-free test lane for both runs.
    P.x=10.5;P.z=21.5;
    for(let z=5;z<=24;z++)for(let x=4;x<=17;x++)Z.grid[z*Z.W+x]=0;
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
   if(typeof YON384!=='undefined'&&(LOW||KOR182.reduce.matches)){
    // Compare in the *same* frame too: the launch-time legacy head track
    // can start at a different phase in a separate cold browser process.
    const native=YON384.step;
    const snapshot=()=>[...K.s.position.toArray(),...K.bones.flatMap(o=>o.b.quaternion.toArray())];
    YON384.step=function(){
     const before=snapshot();native.apply(this,arguments);const after=snapshot();
     if(before.some((x,i)=>x!==after[i])||K.donus384)throw Error('fallback wrote a pose');
     verified++;
    };
   }
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'KeyW',bubbles:true,cancelable:true}));
   const plate=document.createElement('canvas'),draw=plate.getContext('2d');
   plate.width=1440;plate.height=576;
   const shots=[],samples=[163,166,172,176,180,192,226,229,235,239,243,255];if(window.proof384)renderer.setSize(851,393,false);
   function renderProof(frame){
    const i=samples.indexOf(frame);if(i<0||KOR182.reduce.matches||LOW||!window.proof384)return;
    restore();render();
    const canvas=renderer.domElement,focus=pos(r.root);shots.push([frame,canvas.toDataURL('image/png')]);focus.y+=1.15;focus.project(camera);
    const cx=(focus.x+1)*.5*canvas.width,cy=(1-focus.y)*.5*canvas.height;
    const sz=110*canvas.width/innerWidth,xx=(i%6)*240,yy=Math.floor(i/6)*288;
    draw.fillStyle='#212a35';draw.fillRect(xx,yy,240,288);
    draw.drawImage(canvas,cx-sz/2,cy-sz/2,sz,sz,xx,yy,240,240);
    draw.fillStyle='#d9e2e9';draw.font='15px sans-serif';
    draw.fillText('#'+frame+'   '+(K.donus384?.play==='walk_turn_l45'?'sola':K.donus384?.play==='walk_turn_r45'?'sağa':P.moving?'yürüyüş':'bekleme'),xx+18,yy+268);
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
   for(;i<(window.proof384?260:580);i++){
    const plan=window.cuts384?[[85,0],[164,1],[179,0],[227,-1],[242,1],[295,0],[310,null],[334,0],[387,1],[402,2],[485,null]]:[[85,0],[164,1],[227,0],[295,-1],[352,0],[415,null]];
    for(const [first,side] of plan)if(i===first)INP.joy=side==null?null:{id:384,vx:-.43*Math.sin(side*Math.PI/4),vy:-.43*Math.cos(side*Math.PI/4)};
    step();
    if(r.shield)r.shield.updateWorldMatrix(true,true);
    const inv=r.yaw.matrixWorld.clone().invert();
    const rel=o=>pos(o).applyMatrix4(inv).toArray();
    const screen=o=>{const p=pos(o).project(camera);return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2]};
    const gap=['L','R'].map(s=>{const g=K.grip[s];return pos(g[2]).distanceTo(pos(g[4]).lerp(pos(g[5]),.55).lerp(pos(g[6]),1/7).lerp(pos(g[7]),1/8))});
    const tool=m=>m?.visible?[rel(m),screen(m),m.children.length]:null;
    rows.push({i,omuz:K.omuz385?.weight||0,oph:K.omuz385?.phase||0,ob:K.omuz385?.blend||0,ost:K.omuz385?.stamp??-1,gaze:K.bakin382?.w||0,tail:K.gecis381?.tail||0,turn:K.donus384?.play||'',yw:K.donus384?.weight||0,loop:K.donus384?.loop??1,key:K.donus384?.key||0,yaw:r.yaw.rotation.y,head:P.face,goal:angDiff(P.face,r.yaw.rotation.y),name:K.gecis381?.play||'',tw:K.gecis381?.weight||0,tt:K.gecis381?.t||0,phase:K.run379?.phase||0,w:K.run379?.weight||0,walk:FULLWALK377.mix,idle:K.idle375?.weight||0,arm:K.knight369?.stamp===last,
     mechanics:[P.x,P.z,P.face,P.hp,P.mp,P.act,P.actT,P.busy,P.roll,P.moving,r.ph,klip125.u,...r.root.matrixWorld.toArray(),...r.yaw.matrixWorld.toArray(),...r.body.matrixWorld.toArray(),...camera.matrixWorld.toArray()],
     bones:bones.map(n=>rel(B(n))),q:bones.map(n=>q(B(n))),gap,sole:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).applyMatrix4(inv).toArray()),
     worldsole:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).toArray()),worldfloor:sole(new THREE.Matrix4()),screen:bones.map(n=>screen(B(n))),mount:[tool(r.weapon),tool(r.shield)],pin:K.pin,
     bind:r.shield?.visible?[pos(r.shield).distanceTo(pos(r.handL)),pos(r.shield).distanceTo(pos(B('lowerarm_r'))),pos(r.weapon).distanceTo(pos(B('spine_03')))]:null,
     torso:K.mount213?.a.visible,oldGate:KNIGHTTOWN369.gate(r,K,P)});
    renderProof(i);restore();
   }
   Date.now=originalNow;
   return {rows,shots,verified,plate:window.proof384?plate.toDataURL():'',quality:QL,low:LOW,reduce:KOR182.reduce.matches,mesh:Object.keys(K.parts),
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
