#!/usr/bin/env python3
"""407 · Knight cape: 8 visual loadouts, town, then the three dungeon hits.
Use KM_CHROMIUM for a specific binary. KM_407_PROOF optionally saves a pose sheet.
Proximity probes are conservative proxies in chest-bind units, not mesh collisions.
Visual equipment is applied at draw time on one actor so stats cannot affect the comparison.
"""
from pathlib import Path
import os,threading,base64
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from functools import partial
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
proof=Path(os.environ['KM_407_PROOF']) if os.getenv('KM_407_PROOF') else None
if proof:proof.mkdir(exist_ok=True,parents=True)
live=(root/'index.html').read_text()
extra=(root/'src/js/x/407_sovalye_pelerin.js').read_text().strip()
driver=(root/'src/js/x/213_pelerin_akisi.js').read_text().strip()
assert live.count(extra)==live.count(driver)==1,'Run tools/build.py --check first'
# Restore 213's old path only: excluded Ejder, no deferred pass, original carry tilt.
old='\n'.join(line for line in driver.splitlines() if 'stage407(' not in line and "3524:['sovalye'" not in line)
old=old.replace("r.kgc==='sovalye'?.042:.33",'.33')
base=live.replace(extra,'').replace(driver,old)
profile=os.getenv('KM_407_PROFILE','mid')
common=r""" let selected=0;
 const d=1/60, step=()=>{
   last=t+=1000*d;T+=d;
   window.frameRand(100+Math.round(T*60));updatePlayer(d);window.frameRand(400+Math.round(T*60));updateTimers(d);window.frameRand(800+Math.round(T*60));updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);P.eq.armor=kits407[selected];u170(r);P.eq.armor=first407;
   if(KG170.err||r!==P.rig)throw Error('rig failed');
   r.root.updateMatrixWorld(true);
 };
 const restore=()=>{if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);};
 const base=K.parts.kg_base,sk=base.skeleton,idx=sk.bones.indexOf(B('spine_03')),chest=new THREE.Matrix4();
 const bind=()=>chest.copy(sk.bones[idx].matrixWorld).multiply(sk.boneInverses[idx]).multiply(base.bindMatrix).invert();
 const result={},v=V();

 const D=V(),T1=V();
 const l=['l','r'].map(s=>[B('upperarm_'+s),B('lowerarm_'+s),B('hand_'+s)].map(b=>({b,p:V()})));
 function tube(v,a,b){
  D.subVectors(b,a);T1.subVectors(v,a);
  return T1.addScaledVector(D,-clamp(T1.dot(D)/D.lengthSq(),0,1)).length();
 }
 function state(i,k){
  let m=K.forged223?.cape?.visible?K.forged223.cape:K.panel213?.visible?K.panel213:K.parts.kg_armor;
  const g=m.geometry,p=g.attributes.position,n=p.count;
  const [lo,hi,top,bot]={14097:[13634,14097,1.478,.399],6991:[2866,3503,1.53,.513],3068:[1320,1620,1.51,.55],3524:[1770,2066,1.507,.475],225:[0,225,1.494,.88]}[n];
  bind();for(const side of l)for(const a of side)a.p.setFromMatrixPosition(a.b.matrixWorld).applyMatrix4(chest);
  let minGap=Infinity,inside=0,minFloor=Infinity,arm=Infinity,close=0,embedded=0,seam=[],neckDepth=0,neckN=0;
  for(let j=lo;j<hi;j++){
   if(n===3524&&j>=1891&&j<1945)continue;
   v.fromBufferAttribute(p,j);
   if(n===225?j<30:v.y>top-.016){seam.push(v.x,v.y,v.z);neckDepth+=v.z;neckN++;}
   
   m.boneTransform(j,v);v.applyMatrix4(m.matrixWorld);
   minFloor=Math.min(minFloor,v.y-r.root.matrixWorld.elements[13]);
   v.applyMatrix4(chest);
   if(!Number.isFinite(v.x+v.y+v.z))throw Error('invalid pose');
   if(v.y>.88&&v.y<1.73&&v.x>-.12&&v.x<.30){
    minGap=Math.min(minGap,v.z+.375);
    if(v.z<-.375)inside++;
   }
   if(v.y>1.2&&v.y<1.4&&Math.abs(v.x)<.14&&v.z>-.12)embedded++;
   if(v.y>.78&&v.y<1.51){
    const side=l[v.x>0?0:1],d=Math.min(tube(v,side[0].p,side[1].p),tube(v,side[1].p,side[2].p));arm=Math.min(arm,d);
    if(d<.085)close++;
   }

  }
  if(!k.seam){k.seam=seam;k.neck=neckDepth/neckN;}
  if(seam.some((x,i)=>x!==k.seam[i]))k.drift++;
  k.shield=Math.min(k.shield,minGap);
  k.arm=Math.min(k.arm,arm);k.floor=Math.min(k.floor,minFloor);k.through+=inside;k.close+=close;k.back+=embedded;
  const at=n===3524?2060:hi-4,pt=V().fromBufferAttribute(p,at);
  if(k.prev)k.jump=Math.max(k.jump,k.prev.distanceTo(pt));
  k.prev=pt;k.from??=pt;k.extent=Math.max(k.extent,k.from.distanceTo(pt));
  if(i===59)k.run=pt.distanceTo(k.from);
  if(i===157)k.stop=pt.distanceTo(k.from);
  if(i===100)k.turn=pt.distanceTo(k.from);
  if(i===60){const version=p.version;P.eq.armor=kits407[selected];u170(r);P.eq.armor=first407;if(p.version!==version)throw Error('extra upload');}
 }
"""
town=r"""(()=>{
 fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
 TIMERS.length=0;PANEL=null;P.x=4.5;P.z=24.3;
 for(let z=1;z<=24;z++)for(let x=3;x<=5;x++)Z.grid[z*Z.W+x]=0;klip125.u=0;klip125.tI=0;
 P.eq.armor=first407; buildPlayerRig();fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;
 P.face=P.rig.yaw.rotation.y=Math.PI;P.rig.g15=null;
 INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
 updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
 const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
"""+common+r""" const plate=document.createElement('canvas'),draw=plate.getContext('2d');
 plate.width=1152;plate.height=1032;
 const sc=new THREE.Scene(),origParent=r.root.parent;
 const hemi=new THREE.HemisphereLight(0xffeedd,0xa6c1e3,1.7);
 const key=new THREE.DirectionalLight(0xffefe2,2.4);key.position.set(6,5,4);sc.add(hemi,key);
 const cam=new THREE.OrthographicCamera(-1.39,1.39,1.39,-1.39,.01,30);
 if(window.shots407)renderer.setSize(430,430,false);
 const ids=[2,4,5],frames=[13,58,90,110];
 function shot(id,i){
  const col=frames.indexOf(i),row=ids.indexOf(id);
  if(row===-1||col===-1)return;
  sc.background=new THREE.Color((row+col)%2?0x34383e:0x3d4046);
  const target=V().set(0,.964,0).applyMatrix4(K.s.matrixWorld);
  const old=!!r.shield?.visible,weapon=r.weapon.visible;
  sc.add(r.root);
  const dir=V().set([-.2,3.9,-2.5,2.7][col],[.45,.1,1.1,.3][col],[-4,-1.4,-3.3,-3.2][col]).transformDirection(r.yaw.matrixWorld);
  cam.position.copy(target).addScaledVector(dir,5);cam.lookAt(target);cam.updateMatrixWorld(true);
  if(col===0){if(r.shield)r.shield.visible=false;r.weapon.visible=false;}
  renderer.render(sc,cam);
  const src=renderer.domElement,xx=col*288,yy=row*344;
  draw.drawImage(src,0,0,src.width,src.height,xx,yy,288,288);
  if(r.shield)r.shield.visible=old;r.weapon.visible=weapon;origParent.add(r.root);
  draw.fillStyle='#181b1e';draw.fillRect(xx,yy+288,288,56);
  draw.fillStyle='#ead2a8';draw.font='bold 16px sans-serif';draw.fillText(kits407[id].base,xx+13,yy+311);
  draw.fillStyle='#e3e5ea';draw.font='14px sans-serif';draw.fillText(['Omuz dikişi • sırt açık','Koşu','Yön değiştirme','Fren'][col],xx+13,yy+333);
 }
 for(const id of [1,2,3,4,5,7,8,9]){
  selected=id;
  const k=result[id]={arm:99,shield:99,floor:99,drift:0,through:0,close:0,back:0,jump:0,extent:0};
  INP.joy=null;P.x=4.5;P.z=24.3;P.face=r.yaw.rotation.y=Math.PI;P.moving=0;T+=1;
  for(let i=0;i<158;i++){
   if(i===20)INP.joy={id:407,vx:0,vy:-1};if(i===65)INP.joy={id:407,vx:1,vy:0};
   if(i===86)INP.joy={id:407,vx:-1,vy:0};if(i===106)INP.joy=null;
   step();if(i>=2)state(i,k);if(window.shots407)shot(id,i);restore();
  }
  delete k.prev;delete k.from;delete k.seam;
  for(const n in k)k[n]=+k[n].toFixed(4);
 }
 if(window.shots407)result.plate=plate.toDataURL('image/jpeg',.95);return result;
})()"""
fight=r"""(()=>{
   P.eq.armor=first407;INP.joy=null;fixtureRandom();enterFloor(1,55);for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;Z.brk.length=0;refreshSkillBtns();calcStats();
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const originalNow=Date.now;Date.now=()=>1797000000000+t;buildPlayerRig();fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;P.busy=P.roll=P.hurt=P.moving=0;P.whirl=P.dashS=P.leap=P.act=P.pend=null;
   P.face=P.rig.yaw.rotation.y=.85;P.rig.g15=null;P.mp=ST.maxMp;P.hp=80;P.lastHit=0;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
   P.x=room.cx+.5-Math.sin(.85)*1.3;P.z=room.cy+.5-Math.cos(.85)*1.3;
   if(blocked(P.x,P.z,.3)||blocked(P.x+Math.sin(.85)*2.2,P.z+Math.cos(.85)*2.2,.3))throw Error('blocked lane');
   const enemy=spawnEnemy(Z,'zombie',P.x+Math.sin(.85)*2.2,P.z+Math.cos(.85)*2.2,0,{hpMul:1000});

   INP.lockE=null;INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
   const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'Space',bubbles:true,cancelable:true}));
"""+common+r""" selected=+window.outfit407||5;
 const k=result[selected]={arm:99,shield:99,floor:99,drift:0,through:0,close:0,back:0,jump:0,extent:0};
 let third=-1;
 const gameplay=[];
 for(let i=-34;i<159;i++){
  if(i===0)key('keydown');if(third>=0&&i===third+1)key('keyup');step();
  if(third<0&&P.act&&P.combo===2)third=i;
  state(i,k);
  gameplay.push([i,P.x,P.z,P.face,P.hp,P.mp,P.act,P.actT,P.actDur,P.combo,P.busy,P.roll,enemy.hp,enemy.x,enemy.z,...r.weapon.matrixWorld.toArray()]);
  restore();
 }
 if(third===-1)throw Error('missing combo');
 delete k.prev;delete k.from;delete k.seam;
 for(const n in k)k[n]=+k[n].toFixed(4);
 result.third=third;result.gameplay=gameplay;
 return result;
})()"""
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
 if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 for label,h in [('before',base),('after',live)]:
  i=h.rfind('})();')
  assert i>=0
  h=h[:i]+'window._c407=s=>eval(s);'+h[i:]
  b=w.chromium.launch(**opts)
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=h,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%('mid' if profile=='reduce' else profile))
  print('loading page', flush=True); p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=40000)
  ev=lambda s:p.evaluate('s=>_c407(s)',s)
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click();p.locator('#cName').fill('Taro')
  card=p.locator('#clsCards [data-cls="sovalye"]')
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="sovalye"]')?.onclick==='function'""")
  for _ in range(5):
   if ev("SELCLS==='sovalye'"):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='sovalye'")
  print('game entry',flush=True); p.locator('#cGo').click()
  try:p.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()',timeout=10000)
  except Exception:assert ev("MODE==='play'&&!SHIP176.active")
  p.wait_for_function("""()=>_c407("P.cls==='sovalye'&&!!P.rig.kg170&&MODE==='play'")""",polling=150,timeout=65000)
  assert ev("bank173('sovalye').p.then(d=>!!d)")
  if profile!='low':assert ev("loadGLB('kite_shield').then(x=>!!x)")
  p.wait_for_function("""()=>_c407("klip125.ok && !!P.rig.kg170")""",polling=150,timeout=65000)
  if label=='before':starter=ev('JSON.stringify(P.eq)')
  else:ev("P.eq="+starter+";calcStats();P.hp=ST.maxHp;true")
  setup=ev("""(async()=>{
    window.first407=P.eq.armor;
    window.kits407=[first407,...['Kış','Deri Yelek','Zincir Zırh','Kıyamet Plakası','Ejder Pulu Zırh','Pul Zırh'].map((base,i)=>({...first407,kmStarter225:0,uid:null,base,il:7,rar:[3,1,1,3,3,1][i]})),...[4,5,6,3].map(tier=>({...first407,kmStarter225:0,uid:null,base:'Yeni',il:7,rar:4,km222:{slot:'armor',cls:'sovalye',tier}}))];
    const K=P.rig.kg170;
    for(const a of kits407){P.eq.armor=a;eq170(P.rig,K);}
    for(let j=0;j<120;j++){
     const ok=[746,1570,3068,3524,2722].every((n,i)=>{P.eq.armor=kits407[i+2];eq170(P.rig,K);return K.parts.kg_armor.geometry.attributes.position.count===n;});
     if(ok)break;await new Promise(r=>setTimeout(r,60));
    }
    const rr=kits407.map(a=>{P.eq.armor=a;eq170(P.rig,K);return [a.base,K.parts.kg_armor.geometry.attributes.position.count,K.parts.kg_start_armor.geometry.attributes.position.count,K.panel213?.visible,K.forged223?.cape?.visible]});P.eq.armor=first407;return rr;
  })()""")
  assert [v[1] for v in setup[2:7]]==[746,1570,3068,3524,2722],setup
  assert setup[0][2]==3206 and not setup[0][3] and not setup[0][4],setup[0]
  ev('window.shots407='+('true' if proof else 'false'))
  poses=ev(town)
  if proof:(proof/(label+'407.jpg')).write_bytes(base64.b64decode(poses.pop('plate').split(',')[-1]))
  clash=sum(z['through'] for z in poses.values())
  arm=sum(z['close'] for z in poses.values())
  trial=ev(fight)
  b.close()
  assert not errs and len(poses)==8 and len(trial['gameplay'])==193,errs
  print(label,profile,'town: 1248 frames, shield-zone',clash,'arm-zone',arm,
        'Ejder combat: 193 frames, arm-zone',trial['5']['close'],flush=True)
  if label=='before':
   control=trial;oldArm=arm;oldShield=clash
  else:
   assert all(not z['drift'] and z['floor']>0 and z['extent']>.005 for z in poses.values()),poses
   diffs=[(i,j,a,bv) for i,(x,y) in enumerate(zip(control['gameplay'],trial['gameplay'])) for j,(a,bv) in enumerate(zip(x,y)) if a!=bv]
   assert not diffs and trial['third']==control['third'],(len(diffs),diffs[:4])
   if profile=='mid':
    assert not clash and not arm and oldArm and oldShield,(oldArm,oldShield,poses)
    assert trial['5']['close']<control['5']['close']


