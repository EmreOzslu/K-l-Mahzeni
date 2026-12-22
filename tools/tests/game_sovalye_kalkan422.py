#!/usr/bin/env python3
"""Real starter Knight, Kalkan Hücumu and camera. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. KM_422_PROOF optionally names a local proof directory."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading,json,base64
qa=Path(os.environ['KM_422_PROOF']) if os.environ.get('KM_422_PROOF') else None
if qa:qa.mkdir(exist_ok=True,parents=True)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/422_sovalye_kalkan.js').read_text().strip()
assert page.count(source)==1
shots=os.environ.get('KM_422_SHOTS')=='1'
if shots:assert qa
assert i>=0, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace422=s=>eval(s);'+page[i:]
def angle(a,b):
 return 2*math.degrees(math.acos(min(1,abs(sum(x*y for x,y in zip(a,b))))))
# Decoded rows are unmodified samples from the committed 358 hand-authored study.
# Cross-check all 117 frames, including three independently authored landmarks.
def track422(src,bank):
 import re,struct
 clip=next(x for x in bank['items'] if x['id']=='dovus358_s_kalkan')
 assert clip['source']['kind']=='authored-study' and clip['source']['base']=='dash'
 assert clip['clip']['n']==117 and not clip['clip']['loop']
 names=json.loads(re.search(r'const names=(\[.+?\]);',src)[1])
 frames=json.loads(re.search(r'const frames=(\[.+?\]);',src)[1])
 assert names==clip['kemik'][2:13] and len(frames)==24
 assert frames==sorted(set(frames)) and {0,20,45,88,116} <= set(frames)
 data=base64.b64decode(re.search(r"const packed='([^']+)'",src)[1],validate=True)
 assert len(data)==len(names)*len(frames)*8
 raw={clip['kemik'][n]:base64.b64decode(t) for n,w,t in clip['clip']['t'] if w==4}
 assert data==b''.join(raw[n][8*j:8*j+8] for j in frames for n in names)
 def normal(q):
  l=sum(x*x for x in q)**-.5
  return [v*l for v in q]
 full={n:[normal(x) for x in struct.iter_unpack('<hhhh',raw[n])] for n in names}
 def at(k,j):
  a,b=math.floor(j),math.ceil(j);f=j-a
  return normal([u+f*(v-u) for u,v in zip(full[k][a],full[k][b])])
 err=0
 for k in names:
  for a,b in zip(frames,frames[1:]):
   for j in range(a,b):
    f=(j-a)/(b-a)
    linear=normal([u+f*(v-u) for u,v in zip(full[k][a],full[k][b])])
    err=max(err,angle(full[k][j],linear))
 assert err<.50,err
 print('SOURCE_MAX_DEG',round(err,3),flush=True)
 return names,at
names,at=track422(source,json.loads((root/'assets/hareket/talim416/p08.json').read_text()))
def summarize(control,rows,profile):
 assert len(control)==len(rows)
 pairs=list(zip(control,rows))
 for a,b in pairs:
  assert a['m']==b['m'],(profile,a['f'],b['f'],[(i,v) for i,v in enumerate(zip(a['m'],b['m'])) if v[0]!=v[1]])
  assert a['feet']==b['feet'] and a['q'][11:]==b['q'][11:],(profile,b['f'],'legs')
  assert a['shield']==b['shield'],(profile,b['f'],'shield mount')
 active=[(a,b) for a,b in pairs if b['active'] and b['t'] is not None]
 middle=[(a,b) for a,b in active if .16<=b['t']<=.79 and b['m'][5]]
 print('GAMEPLAY_MATCH',profile,len(pairs),'DASH',len(active),'ROOT / CAMERA / FEET / SHIELD LOCAL',flush=True)
 assert len(middle)>=3
 if profile!='low':assert all(b['shown'] and b['kids']>0 for a,b in middle)
 if profile in ('miss','wall'):
  assert not any(b['hit'] or b['dmg'] for a,b in pairs)
 else:
  assert any(b['hit'] and b['dmg']>0 for a,b in pairs)
 def peak(l):
  return max(max(angle(u,v) for u,v in zip(x['q'][:11],y['q'][:11])) for x,y in zip(l,l[1:]))
 def follow(which,ids):
  errs=[]
  for pair in middle:
   rec=pair[which]
   for i in ids:errs.append(angle(rec['q'][i],at(names[i],116*rec['t'])))
  return sum(errs)/len(errs)
 def disp(index):return max(math.dist(a['projected'][index],b['projected'][index]) for a,b in middle)
 off=profile in ('low','reduce')
 for a,b in pairs:
  if off or not b['active'] or not b['m'][5]:
   assert a['q']==b['q'] and a['wp']==b['wp'] and a['lp']==b['lp'],(profile,b['f'],'veto')
 if off:return
 if profile=='roll': assert any(b['m'][12]>0 and not b['m'][5] for a,b in active)
 if profile=='wall':
  assert math.dist(rows[0]['m'][:2],rows[-1]['m'][:2])<5.8
 def forward(r):
  x,z,_,_,a=r['m'][:5];v=r['lp']
  return (v[0]-x)*math.sin(a)+(v[2]-z)*math.cos(a)
 gain=sum(forward(b)-forward(a) for a,b in middle)/len(middle)
 print('SHIELD_FWD_DELTA',round(gain,3))
 assert gain>.03
 mae=[[follow(w,ids) for ids in (range(3),range(3,9),range(9,11))] for w in (0,1)]
 print('MEAN_DEG thorax / arms / gaze',[[round(v,2) for v in x] for x in mae])
 assert all(v<base*.8 for base,v in zip(*mae)),mae
 print('MOBILE_PX head / shield / hand',*[round(disp(i),2) for i in (10,18,19)])
 print('MAX_STEP_DEG',*[round(peak(l),2) for l in (control,rows)],flush=True)
 assert peak(rows)<peak(control)+1.0
 assert max(max(b['grip'],*b['hold'],b['elbow']) for a,b in middle)<1e-4
 assert disp(10)>1 and disp(18)>1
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
 for profile,patched in [(name,change) for name in os.getenv('KM_422_PROFILES','mid,high,low,reduce').split(',') for change in (False,True)]:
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
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=80000)
  ev=lambda s:p.evaluate('s=>__trace422(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace422(s)',arg=flag,polling=100,timeout=75000)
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
   __trace422("MODE==='play'&&!SHIP176.active")""",polling=120,timeout=90000)
  if p.locator('#shipIntro176 .shipSkip176').count():
   p.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()')
  ready('town')
  assert ev("bank173('sovalye').p.then(d=>!!d)")
  ev('window.profile422='+json.dumps(profile)+';window.proof422='+json.dumps(shots and profile=='mid'))

  setup=ev("""(()=>{
   fixtureRandom();enterFloor(1,55);for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;Z.brk.length=0;P.lvl=8;P.load[1]='s_kalkan';
   refreshSkillBtns();calcStats();
   return [Z.kind,P.load.slice(),P.eq.weapon.base,P.rig.wm10];

  })()""")
  assert setup[0]=='dungeon' and setup[1][1]=='s_kalkan' and setup[3]=='sword'
  ready('dungeon')
  out=ev("""(()=>{
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const originalNow=Date.now;Date.now=()=>1797000000000+t;buildPlayerRig();fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;P.busy=P.roll=P.hurt=P.moving=0;P.whirl=P.dashS=P.leap=P.act=P.pend=null;
   P.face=P.rig.yaw.rotation.y=.85;P.rig.g15=null;P.mp=ST.maxMp;P.hp=80;P.lastHit=0;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
   const fwd=x=>Math.sin(.85)*x,ahead=x=>Math.cos(.85)*x;
   let lane=false;
   for(const rm of [room,...Z.rooms]){
    for(let i=-2;i<=2&&!lane;i++)for(let j=-2;j<=2&&!lane;j++){
     const x=rm.cx+.5-fwd(3.1)+i,z=rm.cy+.5-ahead(3.1)+j;
     const hit=Array.from({length:33},(_,k)=>k*.2).find(v=>blocked(x+fwd(v),z+ahead(v),.3));
     if(window.profile422==='wall'?!(hit>2.5&&hit<4.9):hit!==undefined)continue;
     P.x=x;P.z=z;lane=true;
    }
    if(lane)break;
   }
   if(!lane)throw Error('no lane');
   const enemy=spawnEnemy(Z,'zombie',P.x+fwd(3.65),P.z+ahead(3.65),0,{hpMul:1000});
   if(window.profile422==='miss'||window.profile422==='wall'){enemy.rig.root.visible=false;Z.enemies.length=0;}
   const beforeHealth=enemy.hp;
   INP.lockE=null;INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
   const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'Digit1',bubbles:true,cancelable:true}));
   const rows=[],bones=['spine_01','spine_02','spine_03','clavicle_l','upperarm_l','lowerarm_l','clavicle_r','upperarm_r','lowerarm_r','neck_01','head','pelvis','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r'];
   const q=o=>o.quaternion.toArray(),pos=o=>V().setFromMatrixPosition(o.matrixWorld),wq=o=>o.getWorldQuaternion(new THREE.Quaternion()).toArray();
   const start=[P.x,P.z],d=1/(window.profile422==='fps30'?30:window.profile422==='fps120'?120:60);
   const plate=document.createElement('canvas'),draw=plate.getContext('2d');
   plate.width=1440;plate.height=560;
   const samples=[0,1,2,3,4,5,6,7,9,11,13,15];if(window.proof422)renderer.setSize(851,393,false);
   function renderProof(frame){
    const i=samples.indexOf(frame);if(i<0)return;
    render();
    const canvas=renderer.domElement,focus=pos(r.root);focus.y+=1.2;focus.project(camera);
    const cx=(focus.x+1)*.5*canvas.width,cy=(1-focus.y)*.5*canvas.height;
    const sz=128*canvas.width/innerWidth,xx=(i%6)*240,yy=Math.floor(i/6)*280;
    draw.fillStyle='#212a35';draw.fillRect(xx,yy,240,280);
    draw.drawImage(canvas,cx-sz/2,cy-sz/2,sz,sz,xx,yy,240,240);
    draw.fillStyle='#d9e2e9';draw.font='14px sans-serif';
    draw.fillText('#'+frame+'   '+(P.dashS?'Hücum':'Çıkış'),xx+18,yy+263);
   }
   let second=-1,third=-1;
   for(let i=-34;i<122;i++){
    if(second>=0&&window.profile422==='roll'&&i===second+7){key('keyup');doRoll();}
    if(i===0)key('keydown');if(i===1)key('keyup');last=t+=1000*d;T+=d;
    window.frameRand(100+Math.round(T*60));updatePlayer(d);window.frameRand(400+Math.round(T*60));updateTimers(d);window.frameRand(800+Math.round(T*60));updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);
    if(KG170.err||r!==P.rig)throw Error('rig failed');
    if(second<0&&P.actSk===SKILLS.s_kalkan&&P.act)second=i;
    if(second>=0&&third<0&&!P.act)third=i;
    function measure(){
     if(i<-2)return;
     const W=r.weapon,S=r.shield;
     // The renderer updates all scene children after u170; sample the same final shield matrix.
     S?.updateWorldMatrix(true,true);
     const hold=['L','R'].map(s=>{const g=K.grip[s];return pos(g[2]).distanceTo(pos(g[4]).lerp(pos(g[5]),.55).lerp(pos(g[6]),1/7).lerp(pos(g[7]),1/8))});
     const sk=P.dashS,now=sk?1-sk.t/.24:null;
     const pix=el=>{const v=pos(el).project(camera);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]};
     const elapsed=second<0?-1:i-second;
     rows.push({i,f:elapsed,m:[P.x,P.z,P.hp,P.mp,P.face,P.act,P.actT,P.actDur,P.actContact07,P.busy,P.combo,P.comboT,P.roll,P.ifr,P.actStamp,P.cds.s_kalkan,P.pend?.t,enemy.hp,enemy.x,enemy.z,enemy.dead,enemy.ail.stunB,INP.lockE===enemy,...r.root.matrixWorld.toArray(),...camera.matrixWorld.toArray(),!!P.dead,P.ail?.frozen,r.yaw.rotation.y,sk?.t,sk?.dx,sk?.dz,sk?.hit?.size,sk?.hit?.has(enemy),P.actSk?.key,r.wm10,W.visible,W.parent===r.handR,S?.visible,S?.parent===r.elbowL,P.actContactStamp07],
      active:sk?.s?.sk===SKILLS.s_kalkan,t:now,stamp:P.actStamp,hit:sk?.hit?.has(enemy)||false,dmg:beforeHealth-enemy.hp,
      q:bones.map(n=>q(B(n))),feet:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).toArray()),
      grip:pos(r.handR).distanceTo(pos(W)),hold,shown:S?.visible,kids:S?.children.length,
      shield:S?[...S.position.toArray(),...q(S),...S.scale.toArray()]:null,elbow:pos(r.elbowL).distanceTo(pos(B('lowerarm_r'))),
      projected:[...bones.map(n=>pix(B(n))),S?pix(S):null,pix(W)],rel:S?pos(S).sub(pos(B('head'))).length():null,wp:pos(W).toArray(),lp:S?pos(S).toArray():null,h:[r.weapon?.visible,!!r.weaponL10?.visible,!!K.s?.visible,r.eqSig,P.eq.weapon.base,P.actSk?.key,!!r.roll10,!!r.gm,r.wm10,!!r.vA,!!r.kg170.hucum422]});
    }
    if(window.proof422&&second>=0&&samples.includes(i-second)){
     // Observe the actual renderer's one native rig pass; do not solve a second time on the same stamp.
     const native=u170;let captured=false;
     u170=function(actor){const value=native.apply(this,arguments);if(actor===r&&!captured){measure();captured=true;}return value;};
     try{renderProof(i-second);}finally{u170=native;}
     if(!captured)throw Error('No player pass on proof frame');
    }else{u170(r);TRACE271.frame(r,last);measure();}
    if(KG170.err||r!==P.rig)throw Error('rig failed');
    if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
    if(third>=0&&i>=third+14)break;
   }
   Date.now=originalNow;return {rows,second,third,plate:window.proof422?plate.toDataURL():'',start,end:[P.x,P.z],low:LOW,reduce:KOR182.reduce.matches,base:P.eq.weapon.base}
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
      const choices=[3,6,8,9],names=['Kapanış · 3','Yük · 6','Devir · 9','Çıkış · 11'];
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
     (qa/'kalkan.jpg').write_bytes(base64.b64decode(proof.split(',')[-1]))
   (qa/(name+'.json')).write_text(json.dumps(out))
  print('third',out['third'],'rows',len(out['rows']),flush=True)
  b.close()
  if not patched: control=out['rows']
  else:
   summarize(control,out['rows'],profile)
