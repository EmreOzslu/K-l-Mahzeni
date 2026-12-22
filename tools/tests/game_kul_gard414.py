#!/usr/bin/env python3
"""Real starter Knight, Kül Hamlesi guard return and camera. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. KM_414_PROOF optionally names a local proof directory."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading,json,base64
qa=Path(os.environ['KM_414_PROOF']) if os.environ.get('KM_414_PROOF') else None
if qa:qa.mkdir(exist_ok=True,parents=True)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/414_kul_hamlesi_gard.js').read_text().strip()
assert page.count(source)==1
shots=os.environ.get('KM_414_SHOTS')=='1'
if shots:assert qa
assert i>=0, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace414=s=>eval(s);'+page[i:]
# Expose the native geometric sampler read-only to independently compare
# the last outer rail vertex to the currently displayed tip.
page=page.replace(' function samplingBox(w,type){',' window.rail414=samplingBox; function samplingBox(w,type){',1)


def angle(a,b):
 return 2*math.degrees(math.acos(min(1,abs(sum(x*y for x,y in zip(a,b))))))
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
 for profile,patched in [(name,change) for name in os.getenv('KM_414_PROFILES','mid,high,low,reduce,miss,roll,guard-roll').split(',') for change in (False,True)]:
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
  ev=lambda s:p.evaluate('s=>__trace414(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace414(s)',arg=flag,polling=100,timeout=75000)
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
  ev('window.profile414='+json.dumps(profile)+';window.proof414='+json.dumps(shots and profile=='mid'))

  setup=ev("""(()=>{
   fixtureRandom();enterFloor(1,55);for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;Z.brk.length=0;P.lvl=3;P.load[1]='s_hamle';
   refreshSkillBtns();calcStats();
   return [Z.kind,P.load.slice(),P.eq.weapon.base,P.rig.wm10];

  })()""")
  assert setup[0]=='dungeon' and setup[1][1]=='s_hamle' and setup[3]=='sword'
  ready('dungeon')
  out=ev("""(()=>{
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const originalNow=Date.now;Date.now=()=>1797000000000+t;buildPlayerRig();fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;P.busy=P.roll=P.hurt=P.moving=0;P.whirl=P.dashS=P.leap=P.act=P.pend=null;
   P.face=P.rig.yaw.rotation.y=.85;P.rig.g15=null;P.mp=ST.maxMp;P.hp=80;P.lastHit=0;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
   P.x=room.cx+.5-Math.sin(.85)*1.3;P.z=room.cy+.5-Math.cos(.85)*1.3;
   if(blocked(P.x,P.z,.3)||blocked(P.x+Math.sin(.85)*2.2,P.z+Math.cos(.85)*2.2,.3))throw Error('blocked lane');
   const enemy=spawnEnemy(Z,'zombie',P.x+Math.sin(.85)*2.2,P.z+Math.cos(.85)*2.2,0,{hpMul:1000});
   if(window.profile414==='miss'){enemy.rig.root.visible=false;Z.enemies.length=0;}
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
   const samples=[23,27,28,33,34,36,37,38,40,41,44,48];if(window.proof414)renderer.setSize(851,393,false);
   function renderProof(frame){
    const i=samples.indexOf(frame);if(i<0)return;
    render();
    const canvas=renderer.domElement,focus=pos(r.root);focus.y+=1.2;focus.project(camera);
    const cx=(focus.x+1)*.5*canvas.width,cy=(1-focus.y)*.5*canvas.height;
    const sz=128*canvas.width/innerWidth,xx=(i%6)*240,yy=Math.floor(i/6)*280;
    draw.fillStyle='#212a35';draw.fillRect(xx,yy,240,280);
    draw.drawImage(canvas,cx-sz/2,cy-sz/2,sz,sz,xx,yy,240,240);
    draw.fillStyle='#d9e2e9';draw.font='14px sans-serif';
    draw.fillText('#'+frame+'   '+(frame<28?'Hareket':frame===28?'Temas':P.act?'Toparlanma':'Gard'),xx+18,yy+263);
   }
   let second=-1,third=-1;
   for(let i=-34;i<90;i++){
    if(second>=0&&((window.profile414==='roll'&&i===second+22)||(window.profile414==='guard-roll'&&i===second+39))){key('keyup');doRoll();}
    if(i===0)key('keydown');if(i===1)key('keyup');last=t+=1000*d;T+=d;
    window.frameRand(100+Math.round(T*60));updatePlayer(d);window.frameRand(400+Math.round(T*60));updateTimers(d);window.frameRand(800+Math.round(T*60));updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(r);TRACE271.frame(r,last);
    if(KG170.err||r!==P.rig)throw Error('rig failed');
    if(second<0&&P.actSk===SKILLS.s_hamle&&P.act)second=i;
    if(second>=0&&third<0&&!P.act)third=i;
    if(i>=-2){
     const W=r.weapon,inv=r.yaw.matrixWorld.clone().invert(),rel=o=>pos(o).applyMatrix4(inv).toArray();
     const bindZ=EPIC266.hand(r)??-.12;
     const grip=[pos(r.handR).distanceTo(pos(W)),pos(r.handL).distanceTo(V().set(0,0,bindZ).applyMatrix4(W.matrixWorld))];
     const tip=window.rail414(W,0).tip.clone().applyMatrix4(W.matrixWorld);
     const trail=scene.getObjectByName('weaponSweep271:0'),idx=trail?.geometry?.drawRange?.count||0;
     const err=trail?.visible&&idx>=6?V().fromBufferAttribute(trail.geometry.attributes.position,idx-2).distanceTo(tip):null;
     const hold=['L','R'].map(s=>{const g=K.grip[s];return pos(g[2]).distanceTo(pos(g[4]).lerp(pos(g[5]),.55).lerp(pos(g[6]),1/7).lerp(pos(g[7]),1/8))});
     rows.push({i,f:second<0?-1:i-second,m:[P.x,P.z,P.hp,P.mp,P.face,P.act,P.actT,P.actDur,P.actContact07,P.busy,P.combo,P.comboT,P.roll,P.ifr,P.actStamp,P.cds.s_hamle,P.pend?.t,enemy.hp,enemy.x,enemy.z,enemy.dead,INP.lockE===enemy,...(r.root.matrixWorld.toArray()),...camera.matrixWorld.toArray(),ground,!!P.dead,P.ail?.frozen],
      skill:P.actSk===SKILLS.s_hamle,act:P.act,phase:P.act?TEMAS272.phase(P):0,leap:P.leap?[P.leap.t,P.leap.dur]:null,stamp:P.actStamp,owned:!!DUEL279.owns(),miss:!!r.whiff324?.on,stage:P.combo,
      view:r.m215?.view?.act,stamp215:r.m215?.stamp,arm:[r.weapon?.visible,r.weapon?.parent===r.handR,r.shield?.visible,!!r.weaponL10,r.wm10,W.name,W.children.length,!!W.kor182],
      b:bones.map(n=>rel(B(n))),q:bones.map(n=>q(B(n))),feet:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).toArray()),
      tip:tip.toArray(),projection:bones.map(n=>{const v=pos(B(n)).project(camera);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]}),
      wq:wq(W),grip,hold,err,draw:!!trail?.visible,count:idx,anchor:bindZ,confirmed:!!currentCast271?.confirmed,
      pose:r.m215?.view?.act,ownHP:P.hp,bodyClock:r.m215?.view?.actT,qr:[r.chest,r.armR,r.elbowR,r.handR,r.weapon,r.yaw,r.body,r.root].map(el=>[q(el),wq(el),el.position.toArray(),pos(el).toArray()]),tag:r.m215?.showStamp,glbp:r.kg170.s.position.toArray(),hilt:pos(r.weapon).toArray(),toeLocal:K.sole.map(z=>z.fl.clone().applyMatrix4(z.f.matrixWorld).applyMatrix4(inv).toArray()),tipLocal:tip.clone().applyMatrix4(inv).toArray(),av:r.vA?.n,actor:P.moving,frozen:!!P.ail?.frozen,beat:cue262?.phase?true:false,gate:!!gate180(P,r),s:!!K.s?.visible,yaw:r.yaw.rotation.y});
     if(window.proof414&&second>=0)renderProof(i-second);
    }
    if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
    if(third>=0&&i>=third+14)break;
   }
   Date.now=originalNow;return {rows,second,third,plate:window.proof414?plate.toDataURL():'',start,end:[P.x,P.z],low:LOW,reduce:KOR182.reduce.matches,base:P.eq.weapon.base}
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
      const choices=[5,6,8,10],names=['Son vuruş · 36','İlk gard · 37','Geçiş · 40','Gard · 44'];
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
     (qa/'gard.jpg').write_bytes(base64.b64decode(proof.split(',')[-1]))
   (qa/(name+'.json')).write_text(json.dumps(out))
  print('third',out['third'],'rows',len(out['rows']),flush=True)
  b.close()
  if not patched: control=out['rows']
  else:
   assert len(control)==len(out['rows'])
   for a,b in zip(control,out['rows']):assert a['m']==b['m'],(profile,a['f'],b['f'],[v for v in zip(a['m'],b['m']) if v[0]!=v[1]])
   contact=next((i for i,r in enumerate(control) if r['m'][-3]),None)
   if contact is not None:
    a,b=control[contact],out['rows'][contact]
    print('CONTACT',a['f'],a['tip'],b['tip'],[v[1] for v in b['feet']],flush=True)
   assert contact is not None or profile=='roll', profile
   if profile in ('low','reduce'):
    assert [(r['tip'],r['feet'],r['q'],r['wq']) for r in out['rows']]==[(r['tip'],r['feet'],r['q'],r['wq']) for r in control],profile
   if profile in ('mid','high','miss'):
    end=next(i for i,r in enumerate(control) if r['f']>30 and not r['act'])
    assert all(a['tip']==b['tip'] and a['feet']==b['feet'] for a,b in zip(control[:end],out['rows'][:end]))
    assert all(a['feet']==b['feet'] for a,b in zip(control,out['rows']))
    def peak(rows):return max(math.dist(rows[j-1]['tip'],rows[j]['tip']) for j in range(end,end+8))
    a=peak(control);b=peak(out['rows'])
    print('GUARD_PEAK',a,b,flush=True)
    assert b<a*.65,(profile,a,b)
    assert max(max(row['hold']+row['grip']) for row in out['rows'][end:end+8])<1e-4
    assert math.dist(control[-1]['tip'],out['rows'][-1]['tip'])<.02
   if profile in ('roll','guard-roll'):
    t=22 if profile=='roll' else 39
    for a,b in zip(control,out['rows']):
     if a['f']>=t:
      assert (a['tip'],a['feet'],a['q'],a['wq'])==(b['tip'],b['feet'],b['q'],b['wq']),(profile,a['f'])
   print('GAMEPLAY_MATCH',profile,len(control),flush=True)
