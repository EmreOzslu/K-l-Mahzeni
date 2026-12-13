#!/usr/bin/env python3
"""Real knight, normal starter equipment, actual town camera. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. KM_417_PROOF optionally names a local proof directory."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading,json,base64,gzip
qa=Path(os.environ['KM_417_PROOF']) if os.environ.get('KM_417_PROOF') else None
if qa:qa.mkdir(exist_ok=True,parents=True)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
photos=os.environ.get('KM_417_SHOTS')=='1'
if photos: assert qa is not None, 'Set KM_417_PROOF to an output directory'
cuts=os.environ.get('KM_417_CUTS')=='1'
assert not (photos and cuts)
profiles=tuple(os.getenv('KM_417_PROFILES','mid,high,low,reduce').split(','))
newsrc=(root/'src/js/x/417_sovalye_kosu_donus.js').read_text().strip()
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/389_sovalye_uzun_kosu.js').read_text().strip()
assert i>=0 and source and page.count(source)==1 and page.count(newsrc)==1, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace417=s=>eval(s);'+page[i:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass


import sys
import numpy as np
sys.path.insert(0,str(root/'tools'))

def arr(rows,k):return np.asarray([r[k] for r in rows],float)
def peak(rows):
 q=arr(rows,'q')
 return np.degrees(2*np.arccos(np.clip(np.abs((q[1:]*q[:-1]).sum(axis=-1)),0,1))).max()
def refs(rows,name):
 from mocap_kosudonus417 import points
 q=points(name);tilt=q[:,4]-(q[:,14]+q[:,18])*.5;side=q[:,7]-q[:,11]
 f=lambda a:np.interp(arr(rows,'key'),np.arange(len(q)),a)
 return f(np.degrees(np.arctan2(tilt[:,0],tilt[:,1]))),f(np.degrees(np.arctan2(-side[:,2],side[:,0])))
def torso(rows):
 p=arr(rows,'bones')
 tilt=p[:,4]-(p[:,6]+p[:,7])*.5;side=p[:,12]-p[:,13]
 return np.degrees(np.arctan2(tilt[:,0],tilt[:,1])),np.degrees(np.arctan2(-side[:,2],side[:,0]))
def compare(profile,old,new):
 a,b=old['rows'],new['rows']
 assert len(a)==len(b)==(420 if cuts else 380)
 assert old['loadout']==new['loadout'] and new['loadout'][1:7]==[0,1,'Kül Kılıcı',0,1,'sword']
 assert 'kg_start_boots' in new['mesh'] and 'kg_shoes' in new['mesh']
 for x,y in zip(a,b):
  u,v=x['mechanics'],y['mechanics']
  assert len(u)==len(v)==76
  assert all(p==q or (i in (41,57) and abs(p-q)<1e-8) for i,(p,q) in enumerate(zip(u,v))),(x['i'],'root/angle/camera')
 for key in ('idle','walk','w','phase','pin','head','yaw','tw','gaze','oph','ob','ost','tail','omuz','pause','fren','atil','slow','trans'):
  np.testing.assert_allclose(arr(a,key),arr(b,key),atol=1e-8,rtol=0)
 assert arr(b,'gap').max()<1e-6 and np.isfinite(arr(b,'q')).all()
 for key in ('worldsole','worldfloor'):
  np.testing.assert_allclose(arr(a,key),arr(b,key),atol=1e-6,rtol=0)
 legs=[0,6,7,8,9,10,11]
 np.testing.assert_allclose(arr(a,'q')[:,legs],arr(b,'q')[:,legs],atol=1e-7,rtol=0)
 if profile in ('low','reduce'):
  assert new['verified']==len(b) and not any(x['turn'] or x['yw'] for x in b)
  print(profile,len(b),'same-frame fallback checks, no pose writes',flush=True)
  return
 assert new['loadout'][7:]==[True,True] and all(r['back'] and r['torso'] and all(r['mount']) for r in a+b)
 from scipy.spatial.transform import Rotation as Rot
 A,B=arr(a,'socket'),arr(b,'socket')
 F,G=[z[:,:16].reshape(-1,4,4).transpose(0,2,1)[:,:3,:3] for z in (A,B)]
 assert np.min(np.linalg.det(F))>0 and np.min(np.linalg.det(G))>0
 R,S=Rot.from_matrix(F),Rot.from_matrix(G)
 spin=lambda q:np.degrees((q[:-1].inv()*q[1:]).magnitude()).max()
 mis=lambda q:np.degrees((q.inv()*Rot.from_euler('ZYX',[-.068,np.pi/2,.11])).magnitude()).max()
 stretch=lambda f:np.max(abs(np.diff(np.linalg.norm(f,axis=1),axis=0)))
 mount=np.abs(A[:,12:]-B[:,12:]).max()
 print(profile,'same inputs, yaw, chase camera, lower body and soles:',len(b),'mount',round(mount,6),'spin',round(spin(R),3),round(spin(S),3),'misalign',round(mis(R),3),round(mis(S),3),'stretch',round(stretch(F),4),round(stretch(G),4),flush=True)
 assert mount<1e-5 and spin(S)<spin(R)+.5 and mis(S)<mis(R)+1.25 and stretch(G)<stretch(F)+.01
 assert all(r['w']==1 or not r['yw'] or cuts for r in b)
 if cuts:
  for start,stop,tag in ((130,139,'L45'),(178,187,'R90'),(226,235,'L90'),(315,324,'R45')):
   assert b[start+6]['turn']==tag,(start,b[start+6]['turn'])
   tail=arr(b[stop-1:stop+9],'yw')
   assert tail[0]>.2 and tail[-1]==0 and np.all(np.diff(tail)<=1e-8),(tag,tail)
   assert peak(b[start-1:stop+9])<=peak(a[start-1:stop+9])+.5
  print(profile,'four cuts, reversed stick, stop and restart OK')
 for first,tag in ((130,'L45'),(178,'R45'),(226,'R90'),(274,'L90')):
  x=a[first-1:first+35];y=b[first-1:first+35]
  if cuts:continue
  chosen=[i for i,r in enumerate(y) if r['turn']==tag and r['yw']>.55]
  assert len(chosen)>=12,(tag,chosen)
  p=np.linalg.norm(arr(y,'screen')-arr(x,'screen'),axis=-1).max()
  err=lambda rows:[np.abs(t[chosen]-u[chosen]).mean() for t,u in zip(torso(rows),refs(y,tag))]
  v,w=err(x),err(y)
  print(profile,tag,len(chosen),'visible frames; screen px',round(p,2),'MAE lean/shoulder',np.round(v,2),'to',np.round(w,2),'peak deg/frame',round(peak(x),2),round(peak(y),2),flush=True)
  assert p>2 and w[0]<v[0] and w[1]<v[1] and peak(y)<peak(x)+.5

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
  html=page if patched else page.replace(newsrc,'')
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or (photos and '/assets/tex/' in r.request.url) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();p.set_default_timeout(65000);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%('mid' if profile=='reduce' else profile))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=90000)
  ev=lambda s:p.evaluate('s=>__trace417(s)',s)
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
   __trace417("MODE==='play'&&!SHIP176.active")""",polling=120,timeout=90000)
  if p.locator('#shipIntro176 .shipSkip176').count():
   p.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()')
  p.wait_for_function("""()=>__trace417("P.cls==='sovalye'&&!!P.rig.kg170&&MODE==='play'")""",polling=150,timeout=110000)
  assert ev("bank173('sovalye').p.then(d=>!!d)")
  if profile!='low':assert ev("loadGLB('kite_shield').then(x=>!!x)")
  ev("window.proof417="+json.dumps(photos)+";window.cuts417="+json.dumps(cuts))
  p.wait_for_function("""()=>__trace417("klip125.ok && !!P.rig.kg170")""",polling=150,timeout=110000)
  if not patched:starter=ev("JSON.stringify(P.eq)")
  else:ev("P.eq="+starter+";calcStats();P.hp=ST.maxHp;true")
  out=ev("""(()=>{
   if(Z.kind!=='town')throw Error('not town');
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const originalNow=Date.now;Date.now=()=>1797000000000+t;
   TIMERS.length=0;PANEL=null;if(window.proof417){P.x=25.4;P.z=34.5;}
   else {
    // Use the same long, obstacle-free test lane for both runs.
    P.x=7.5;P.z=28.5;
    for(let z=6;z<=30;z++)for(let x=3;x<=12;x++)Z.grid[z*Z.W+x]=0;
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
   if(typeof KOSUDONUS417!=='undefined'&&(LOW||KOR182.reduce.matches)){
    // Compare in the *same* frame too: the launch-time legacy head track
    // can start at a different phase in a separate cold browser process.
    const native=KOSUDONUS417.update;
    const snapshot=()=>[...K.s.position.toArray(),...K.bones.flatMap(o=>o.b.quaternion.toArray())];
    KOSUDONUS417.update=function(){
     const before=snapshot();native.apply(this,arguments);const after=snapshot();
     if(before.some((x,i)=>x!==after[i])||KOSUDONUS417.state(K))throw Error('fallback wrote a pose');
     verified++;
    };
   }
   const plate=document.createElement('canvas'),draw=plate.getContext('2d');
   plate.width=1040;plate.height=290;
   const shots=[],samples=[145,193,235,282];if(window.proof417)renderer.setSize(851,393,false);
   function renderProof(frame){
    const i=samples.indexOf(frame);if(i<0||KOR182.reduce.matches||LOW||!window.proof417)return;
    restore();render();
    const canvas=renderer.domElement,focus=pos(r.root);shots.push([frame,canvas.toDataURL('image/png')]);focus.y+=1.15;focus.project(camera);
    const cx=(focus.x+1)*.5*canvas.width,cy=(1-focus.y)*.5*canvas.height;
    const sz=90*canvas.width/innerWidth,xx=i*260,yy=0;
    draw.fillStyle='#212a35';draw.fillRect(xx,yy,260,290);
    draw.drawImage(canvas,cx-sz/2,cy-sz/2,sz,sz,xx,yy,260,260);
    draw.fillStyle='#d9e2e9';draw.font='bold 16px sans-serif';
    draw.fillText(['45° sola','45° sağa','90° sağa','90° sola'][i]+'   ·   #'+frame,xx+43,yy+282);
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
   for(;i<(window.cuts417?420:380);i++){
    const plan=window.cuts417?[[65,0],[130,1],[139,0],[178,-2],[187,0],[226,2],[235,null],[268,0],[315,-1],[324,2],[363,null]]:[[65,0],[130,1],[178,0],[226,-2],[274,0],[325,null]];
    for(const [first,side] of plan)if(i===first)INP.joy=side==null?null:{id:417,vx:-Math.sin(side*Math.PI/4),vy:-Math.cos(side*Math.PI/4)};
    step();
    if(typeof KOSUDONUS417!=='undefined'&&KOSUDONUS417.state(K)?.w>0){
     const snap=()=>JSON.stringify(K.run379.tracks.map(o=>o.quaternion.toArray())),before=snap();
     KOSUDONUS417.update(r,K,P,last);
     if(snap()!==before)throw Error('417 rewrote the same rendered pose');
    }
    if(r.shield)r.shield.updateWorldMatrix(true,true);
    const inv=r.yaw.matrixWorld.clone().invert();
    const rel=o=>pos(o).applyMatrix4(inv).toArray();
    const screen=o=>{const p=pos(o).project(camera);return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2]};
    const gap=['L','R'].map(s=>{const g=K.grip[s];return pos(g[2]).distanceTo(pos(g[4]).lerp(pos(g[5]),.55).lerp(pos(g[6]),1/7).lerp(pos(g[7]),1/8))});
    const tool=m=>m?.visible?[rel(m),screen(m),m.children.length]:null;
    const anchor=SIRTKALKAN388.state.get(r.shield),back=!!anchor?.active;
    const socket=back?anchor.bone.matrixWorld.clone().multiply(anchor.bindInv).multiply(anchor.base.bindMatrix).invert().multiply(r.shield.matrixWorld):null;
    const pause=(r.bt7||0);
    rows.push({i,back,pause,socket:back?[...socket.toArray(),pos(r.weapon).distanceTo(pos(B('spine_03')))]:null,runGate:IDLE375.gate(r,K,P),fren:K.fren387?.w||0,atil:K.atil399?.w||0,trans:K.yurukosu386?.weight||0,slow:K.yavasla398?.w||0,bank:K.gecis381?.tracks?.length||-1,omuz:K.omuz385?.weight||0,oph:K.omuz385?.phase||0,ob:K.omuz385?.blend||0,ost:K.omuz385?.stamp??-1,gaze:K.bakin382?.w||0,tail:K.gecis381?.tail||0,turn:typeof KOSUDONUS417!=='undefined'?(KOSUDONUS417.state(K)?.c?.name||''):'',yw:typeof KOSUDONUS417!=='undefined'?(KOSUDONUS417.state(K)?.w||0):0,loop:K.donus384?.loop??1,key:typeof KOSUDONUS417!=='undefined'?(KOSUDONUS417.state(K)?.key||0):0,yaw:r.yaw.rotation.y,head:P.face,goal:angDiff(P.face,r.yaw.rotation.y),name:K.gecis381?.play||'',tw:K.gecis381?.weight||0,tt:K.gecis381?.t||0,phase:K.run379?.phase||0,w:K.run379?.weight||0,walk:FULLWALK377.mix,idle:K.idle375?.weight||0,arm:K.knight369?.stamp===last,
     mechanics:[P.x,P.z,P.face,P.hp,P.mp,P.act,P.actT,P.busy,P.roll,P.moving,r.ph,klip125.u,...r.root.matrixWorld.toArray(),...r.yaw.matrixWorld.toArray(),...r.body.matrixWorld.toArray(),...camera.matrixWorld.toArray()],
     bones:bones.map(n=>rel(B(n))),q:bones.map(n=>q(B(n))),gap,sole:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).applyMatrix4(inv).toArray()),
     worldsole:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).toArray()),worldfloor:sole(new THREE.Matrix4()),screen:bones.map(n=>screen(B(n))),mount:[tool(r.weapon),tool(r.shield)],pin:K.pin,
     bind:r.shield?.visible?[pos(r.shield).distanceTo(pos(r.handL)),pos(r.shield).distanceTo(pos(B('lowerarm_r'))),pos(r.weapon).distanceTo(pos(B('spine_03')))]:null,
     torso:K.mount213?.a.visible,oldGate:KNIGHTTOWN369.gate(r,K,P)});
    renderProof(i);restore();
   }
   Date.now=originalNow;
   return {rows,shots,verified,plate:window.proof417?plate.toDataURL():'',quality:QL,low:LOW,reduce:KOR182.reduce.matches,mesh:Object.keys(K.parts),
    loadout:[P.eq.armor.base,P.eq.armor.rar,P.eq.armor.il,P.eq.weapon.base,P.eq.weapon.rar,P.eq.weapon.il,r.wm10,r.shield?.parent===r.elbowL,r.weapon?.parent===r.chest]};
  })()""")
  assert out['quality']==('mid' if profile=='reduce' else profile),(out['quality'],profile)
  assert not errs and out['low']==(profile=='low') and out['reduce']==(profile=='reduce'),(profile,errs)
  if qa:
   name='ab-'+profile+str(int(patched))
   if photos and profile=='mid' and patched:
    ab=p.evaluate("""async ([az,bz])=>{
     const can=document.createElement('canvas');can.width=1148;can.height=580;
     const ctx=can.getContext('2d');ctx.fillStyle='#11171d';ctx.fillRect(0,0,1148,580);
     for (let i=0;i<2;i++){
      const img=new Image();img.src=[az,bz][i];await img.decode();
      ctx.drawImage(img,108,i*290);ctx.fillStyle=i?'#a3f1de':'#dae0de';
      ctx.font='bold 21px sans-serif';ctx.fillText(i?'Yeni':'Önce',22,142+i*290);
     }
     return can.toDataURL('image/jpeg',.94);
    }""",[control['plate'],out['plate']])
    (qa/'kosu-donus.jpg').write_bytes(base64.b64decode(ab.split(',')[-1]))
   if out['plate'] and profile=='mid':(qa/(name+'.png')).write_bytes(base64.b64decode(out['plate'].split(',')[-1]))
   for num,url in out.pop('shots'):(qa/(name+'-'+str(num)+'.png')).write_bytes(base64.b64decode(url.split(',')[-1]))
   with gzip.open(qa/(name+'.json.gz'),'wt',compresslevel=4) as f:json.dump(out,f)
  if not patched:control=out
  else:compare(profile,control,out)
  b.close()
