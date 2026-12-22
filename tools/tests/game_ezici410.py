#!/usr/bin/env python3
"""Real starter knight, native Ezici Darbe and camera. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. KM_410_PROOF optionally names a local proof directory."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading,json,base64
qa=Path(os.environ['KM_410_PROOF']) if os.environ.get('KM_410_PROOF') else None
if qa:qa.mkdir(exist_ok=True,parents=True)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/410_sovalye_ezici.js').read_text().strip()
shots=os.environ.get('KM_410_SHOTS')=='1'
if shots:assert qa
assert i>=0 and source and page.count(source)==1, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace410=s=>eval(s);'+page[i:]
# Expose the native geometric sampler read-only to independently compare
# the last outer rail vertex to the currently displayed tip.
page=page.replace(' function samplingBox(w,type){',' window.rail410=samplingBox; function samplingBox(w,type){',1)


def angle(a,b):
 return 2*math.degrees(math.acos(min(1,abs(sum(x*y for x,y in zip(a,b))))))
def metrics(rows,studio,contact):
 play=[r for r in rows if r['f']>=0 and r['act'] and r['skill']]
 assert len(play)>=24
 section=rows[1:len(play)+3]
 pairs=list(zip(section,section[1:]))
 miss=[]
 for r in play:
  at=r['m'][8];span=r['m'][7]-at;t=r['phase']
  u=round(47*t/at if t<=at else 47+53*(t-at)/span)
  miss.extend(angle(r['q'][k+1],studio[u][k])for k in range(3))
 delta=lambda a,b,k:math.dist(a['feet'][k],b['feet'][k])
 sole=sorted(min(delta(a,b,0),delta(a,b,1)) for a,b in pairs)
 peak=lambda indices:max(angle(a['q'][n],b['q'][n])for a,b in pairs for n in indices)
 event=next(r for r in rows if r['i']==contact)
 x,z=event['m'][-3][1:3]
 floor=event['m'][35]
 return dict(entry=max(angle(section[0]['q'][n],section[1]['q'][n])for n in range(12,16)),contactY=event['tip'][1]-floor,lowest=min(play,key=lambda r:r['tip'][1])['i'],
  toFX=math.dist([x,floor,z],event['tip']),arm=peak(range(12,16)),leg=peak(range(6,12)),wrist=peak((16,17)),
  guard=max(angle(section[-2]['q'][n],section[-1]['q'][n])for n in range(12,16)),
  studio=sum(miss)/len(miss),foot=max(min(f[1]for f in a['feet'])-a['m'][35]for a in play),
  slip95=sole[math.ceil(.95*len(sole))-1],palm=max(max(a['hold']+a['grip']) for a in play),
  twist=max(angle(a['wq'],b['wq'])for a,b in pairs))
def compare(profile,control,change,studio):
 assert len(control)==len(change)
 assert all(u['m']==v['m'] and u['arm']==v['arm'] and u['anchor']==v['anchor'] and u['yaw']==v['yaw'] and u.get('view')==v.get('view') and u['mount'][1:]==v['mount'][1:] and angle(u['mount'][0],v['mount'][0])<.00002 for u,v in zip(control,change))
 assert not any(r['active']for r in control)
 assert all(not r['active'] or r['skill'] and r['gate'] and r['view']=='scene353_ezici_darbe' and r['arm'][:6]==[True,True,False,False,'sword','Kül Kılıcı'] for r in change)
 if profile in ('low','reduce'):
  assert change==control
  return
 if profile=='roll':
  assert any(r['m'][12]>0 for r in change) and any(r['active']for r in change)
  assert not any(r['active']for r in change if r['f']>=22)
  return
 hits=[r['i']for prev,r in zip(change,change[1:])if prev['m'][17]>r['m'][17]]
 contact=next(r['i']for r in change if r['m'][-3] and r['m'][-3][0]=='s_ezici')
 assert hits==([] if profile=='miss' else [contact]),hits
 assert not any(r['active'] for r in change if not r['act'])
 assert sum(r['active']for r in change)>=30
 a,b=metrics(control,studio,contact),metrics(change,studio,contact)
 print('event',contact,'A/B',{k:(round(a[k],7),round(b[k],7)) for k in a},flush=True)
 assert b['lowest']==contact and 0<=b['contactY']<.13 and b['toFX']<a['toFX']*.22
 assert b['entry']<a['entry']*.56 and b['arm']<a['arm']*.67 and b['wrist']<21 and b['guard']<a['guard']*.45 and b['leg']<a['leg']*.62 and b['twist']<a['twist']*.8
 assert b['slip95']<a['slip95']*.78 and b['foot']<.105 and b['palm']<.000002 and b['studio']<1.1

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
 pose=pose[:idx]+'window.__studio410=f=>eval(f);'+pose[idx:]
 b=w.chromium.launch(**opts);c=b.new_context(viewport={'width':851,'height':393},service_workers='block')
 c.route('**/*',lambda r:r.continue_()if r.request.url.startswith(origin) else r.abort());c.route_web_socket('**/*',lambda ws:None)
 p=c.new_page()
 p.route("**/editor/poz.js*",lambda r:r.fulfill(body=pose,content_type="application/javascript"))
 p.on('pageerror',lambda e:print('pageerror',e))
 p.goto(origin+'editor/poz.html?sinif=sovalye&prova=dovus&klip=dovus_s_ezici_buyuk')
 p.wait_for_function('()=>window.__studio410&&!!__studio410("action&&model&&choreography?.study")',polling=100,timeout=60000)
 out=p.evaluate('s=>__studio410(s)',"""(()=>{
  playing=false;
  const list=['spine_01','spine_02','spine_03','clavicle_r','clavicle_l','neck_01','head','pelvis','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r'],rows=[];
  for(let i=0;i<=100;i++){phase=i/100;apply(true);rows.push(list.map(n=>bones.get(n).quaternion.toArray()));}
  return {current,id:choreography.id,rows}
 })()""")
 assert out['current']=='sovalye' and out['id']=='dovus_s_ezici_buyuk'
 studio=out['rows'];b.close()
 if qa:(qa/'studio.json').write_text(json.dumps(out))
 # Re-sample the actual 355 pose editor, not another copy of the adapter.
 baked=json.loads(source.split('const samples=',1)[1].split(';',1)[0])
 for point in baked:
  expected=[v for q in studio[point[0]][:12] for v in q]
  assert len(point)==49 and max(abs(x/32767-y)for x,y in zip(point[1:],expected))<.00002


 # Control is the exact same build without the presentation-only module.
 for profile,patched in [(name,change) for name in os.getenv('KM_410_PROFILES','mid,high,low,reduce,miss,roll').split(',') for change in (False,True)]:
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
  ev=lambda s:p.evaluate('s=>__trace410(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace410(s)',arg=flag,polling=100,timeout=75000)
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
  ev('window.profile410='+json.dumps(profile)+';window.proof410='+json.dumps(shots and profile=='mid'))

  setup=ev("""(()=>{
   fixtureRandom();enterFloor(1,55);for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;Z.brk.length=0;
   refreshSkillBtns();calcStats();
   return [Z.kind,P.load.slice(),P.eq.weapon.base,P.rig.wm10];

  })()""")
  assert setup[0]=='dungeon' and setup[1][1]=='s_ezici' and setup[3]=='sword'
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
   if(window.profile410==='miss'){enemy.rig.root.visible=false;Z.enemies.length=0;}
   INP.lockE=null;INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
   const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
   let ground=null;const land=TEMAS272.land;TEMAS272.land=function(s,x,z){ground=[s.key,x,z,P.actT,T];return land.apply(this,arguments);};
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'Digit1',bubbles:true,cancelable:true}));
   const rows=[],bones=['pelvis','spine_01','spine_02','spine_03','neck_01','head','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r'];
   const q=o=>o.quaternion.toArray(),pos=o=>V().setFromMatrixPosition(o.matrixWorld),wq=o=>o.getWorldQuaternion(new THREE.Quaternion()).toArray();
   const start=[P.x,P.z],d=1/60;
   const plate=document.createElement('canvas'),draw=plate.getContext('2d');
   plate.width=1440;plate.height=560;
   const samples=[0,6,10,14,17,19,20,21,22,23,26,36];if(window.proof410)renderer.setSize(851,393,false);
   function renderProof(frame){
    const i=samples.indexOf(frame);if(i<0)return;
    render();
    const canvas=renderer.domElement,focus=pos(r.root);focus.y+=1.2;focus.project(camera);
    const cx=(focus.x+1)*.5*canvas.width,cy=(1-focus.y)*.5*canvas.height;
    const sz=128*canvas.width/innerWidth,xx=(i%6)*240,yy=Math.floor(i/6)*280;
    draw.fillStyle='#212a35';draw.fillRect(xx,yy,240,280);
    draw.drawImage(canvas,cx-sz/2,cy-sz/2,sz,sz,xx,yy,240,240);
    draw.fillStyle='#d9e2e9';draw.font='14px sans-serif';
    draw.fillText('#'+frame+'   '+(frame<23?'Hazırlık':frame===23?'Temas':P.act?'Toparlanma':'Gard'),xx+18,yy+263);
   }
   let began=-1,ended=-1;
   for(let i=-34;i<68;i++){
    if(window.profile410==='roll'&&began>=0&&i===began+22){key('keyup');doRoll();}
    if(i===0)key('keydown');if(i===1)key('keyup');last=t+=1000*d;T+=d;
    window.frameRand(100+Math.round(T*60));updatePlayer(d);window.frameRand(400+Math.round(T*60));updateTimers(d);window.frameRand(800+Math.round(T*60));updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(r);TRACE271.frame(r,last);
    if(KG170.err||r!==P.rig)throw Error('rig failed');
    if(began<0&&P.actSk===SKILLS.s_ezici&&P.act)began=i;
    if(began>=0&&ended<0&&!P.act)ended=i;
    if(i>=-2){
     const W=r.weapon,inv=r.yaw.matrixWorld.clone().invert(),rel=o=>pos(o).applyMatrix4(inv).toArray();
     const bindZ=EPIC266.hand(r)??-.12;
     const grip=[pos(r.handR).distanceTo(pos(W)),pos(r.handL).distanceTo(V().set(0,0,bindZ).applyMatrix4(W.matrixWorld))];
     const tip=window.rail410(W,0).tip.clone().applyMatrix4(W.matrixWorld);
     const trail=scene.getObjectByName('weaponSweep271:0'),idx=trail?.geometry?.drawRange?.count||0;
     const err=trail?.visible&&idx>=6?V().fromBufferAttribute(trail.geometry.attributes.position,idx-2).distanceTo(tip):null;
     const hold=['L','R'].map(s=>{const g=K.grip[s];return pos(g[2]).distanceTo(pos(g[4]).lerp(pos(g[5]),.55).lerp(pos(g[6]),1/7).lerp(pos(g[7]),1/8))});
     rows.push({i,f:began<0?-1:i-began,m:[P.x,P.z,P.hp,P.mp,P.face,P.act,P.actT,P.actDur,P.actContact07,P.busy,P.combo,P.comboT,P.roll,P.ifr,P.actStamp,P.cds.s_ezici,P.pend?.t,enemy.hp,enemy.x,enemy.z,enemy.dead,INP.lockE===enemy,...(r.root.matrixWorld.toArray()),...camera.matrixWorld.toArray(),ground,!!P.dead,P.ail?.frozen],
      skill:P.actSk===SKILLS.s_ezici,act:P.act,phase:P.act?TEMAS272.phase(P):0,stamp:P.actStamp,owned:!!DUEL279.owns(),miss:!!r.whiff324?.on,stage:P.combo,
      view:r.m215?.view?.act,mount:[W.quaternion.toArray(),W.position.toArray(),W.scale.toArray(),r.shield?.parent===r.handL],arm:[r.weapon?.visible,r.weapon?.parent===r.handR,r.shield?.visible,!!r.weaponL10,r.wm10,W.name,W.children.length,!!W.kor182],
      b:bones.map(n=>rel(B(n))),q:bones.map(n=>q(B(n))),feet:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).toArray()),
      tip:tip.toArray(),projection:bones.map(n=>{const v=pos(B(n)).project(camera);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]}),
      wq:wq(W),grip,hold,err,draw:!!trail?.visible,count:idx,anchor:bindZ,confirmed:!!currentCast271?.confirmed,
      gate:!!gate180(P,r),s:!!K.s?.visible,active:!!K.ezici410?.active,w:K.ezici410?.w||0,yaw:r.yaw.rotation.y});
     if(window.proof410&&began>=0)renderProof(i-began);
    }
    if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
    if(ended>=0&&i>=ended+14)break;
   }
   Date.now=originalNow;return {rows,began,ended,plate:window.proof410?plate.toDataURL():'',start,end:[P.x,P.z],low:LOW,reduce:KOR182.reduce.matches,base:P.eq.weapon.base}
  })()""")
  assert not errs and out['low']==(profile=='low') and out['reduce']==(profile=='reduce'),(profile,errs)
  if qa:
   name='ab-'+profile+str(int(patched))
   plate=out.pop('plate')
   if plate:
    (qa/(name+'.png')).write_bytes(base64.b64decode(plate.split(',')[-1]))
    if not patched:original=plate
    else:
     proof=p.evaluate("""async images=>{
      const cvs=document.createElement('canvas');cvs.width=996;cvs.height=558;
      const g=cvs.getContext('2d');g.fillStyle='#13181d';g.fillRect(0,0,cvs.width,cvs.height);
      const choices=[3,7,9,10],names=['Hazırlık · 14','İniş · 21','Temas · 23','Dönüş · 26'];
      for(let row=0;row<2;row++){
       const source=new Image();source.src=images[row];await source.decode();
       for(let j=0;j<4;j++){
        const i=choices[j],x=12+j*244,y=36+row*274;
        g.fillStyle=row?'#f5d493':'#d0d3d6';g.font='bold 16px sans-serif';
        g.fillText((row?'Sonra':'Önce')+'   /   '+names[j],x+4,y-9);
        g.drawImage(source,(i%6)*240,Math.floor(i/6)*280,240,240,x,y,240,240);
       }
      }
      return cvs.toDataURL('image/jpeg',.94);
     }""",[original,plate])
     (qa/'ezici.jpg').write_bytes(base64.b64decode(proof.split(',')[-1]))
   (qa/(name+'.json')).write_text(json.dumps(out))
  print('ended',out['ended'],'rows',len(out['rows']),flush=True)
  b.close()
  if not patched:control=out['rows']
  else:
   compare(profile,control,out['rows'],studio)
   print('PASS',profile,flush=True)
