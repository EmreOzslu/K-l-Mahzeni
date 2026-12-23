#!/usr/bin/env python3
"""Real starter Knight, private caster motion. Run tools/build.py --check first.
KM_CHROMIUM can select Chromium. Offline fixture only."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading,json,base64
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/675_motionstudy.js').read_text().strip()
assert page.count(source)==1
assert i>=0, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__trace675=s=>eval(s);'+page[i:]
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

 for profile in ["mid"]:
  b=w.chromium.launch(**opts)
  html=page
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.on('console',lambda m:errs.append(m.text) if 'Shader Error' in m.text else None)
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%(profile if profile in ('high','low') else 'mid'))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=80000)
  ev=lambda s:p.evaluate('s=>__trace675(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace675(s)',arg=flag,polling=100,timeout=75000)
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
  p.wait_for_function('s=>__trace675(s)',arg="['ship176','play'].includes(MODE)",polling=120,timeout=30000)
  ev('SHIP176.active?shipFinish176():true')
  ready('town')
  assert ev("bank173('sovalye').p.then(d=>!!d)")

  ev('fixtureRandom();enterFloor(1,55);true')
  p.wait_for_function('s=>__trace675(s)',arg="Z.kind==='dungeon'",polling=120,timeout=55000)
  setup=ev("""(()=>{
   fixtureRandom();for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;Z.brk.length=0;P.lvl=3;P.load[1]='s_nara';
   refreshSkillBtns();calcStats();
   return [Z.kind,P.load.slice(),P.eq.weapon.base,P.rig.wm10];

  })()""")
  print(setup,errs,flush=True)
  assert setup[0]=='dungeon' and setup[1][1]=='s_nara' and setup[3]=='sword'
  ready('dungeon')
  # Private in-memory fixture only. Never enable a locked card or write a save.
  ev("save=()=>{};MOCAP588.load();new Promise(ok=>load170('cadi',()=>ok(true)))")
  assert ev("bank173('cadi').p.then(d=>!!d)")
  p.wait_for_function("()=>__trace675('MOCAP588.st===2')",polling=100,timeout=15000)
  out=ev("""(()=>{
   const clock=performance.now.bind(performance);
   let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0],result={};
   INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   const pose=MOTION675.pose;
   const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d');
   sheet.width=1120;sheet.height=1460;
   ctx.fillStyle='#101722';ctx.fillRect(0,0,1120,1460);
   const stage=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1.62,1.62,1.62,-1.62,.1,40);
   const keyLight=new THREE.DirectionalLight(0xfff0d6,2.1);
   keyLight.position.set(3,5,4);
   const rim=new THREE.DirectionalLight(0x85caff,2);rim.position.set(-4,2,-3);
   stage.add(new THREE.HemisphereLight(0xfff7ea,0xa6b0ce,1.45),keyLight,rim);
   stage.background=new THREE.Color(0x172330);
   stage.updateMatrixWorld(true);stage.autoUpdate=false;stage.matrixWorldAutoUpdate=false;
   let row=0;
   ctx.font='bold 18px sans-serif';
   ['Hazırlık  /  önce','Hazırlık  /  sonra','Salım  /  önce','Salım  /  sonra'].forEach((s,i)=>{
    ctx.fillStyle=i%2?'#69e0cd':'#ffbe99';ctx.fillText(s,i*280+55,33);
   });
   for(const id of ['s_yarma','s_ezici','s_deprem','c_kivilcim','c_atestopu']){
    if(id==='c_kivilcim'){P.cls='cadi';P.eq={};}
    P.lvl=40;
    clearTransient();Z.enemies.length=PROJ.length=TIMERS.length=0;
    P.act=P.pend=null;P.hurt=P.busy=P.roll=P.moving=0;P.cds={};P.load[1]=id;calcStats();
    P.mp=ST.maxMp;P.hp=ST.maxHp;P.x=room.cx+.5;P.z=room.cy+.5;
    buildPlayerRig();P.face=P.rig.yaw.rotation.y=.85;
    const enemy=spawnEnemy(Z,'zombie',P.x+Math.sin(.85)*1.9,P.z+Math.cos(.85)*1.9,0,{hpMul:1000});
    INP.lockE=enemy;
    const r=P.rig,K=r.kg170,d=1/60;
    const names=['pelvis','spine_03','head','upperarm_l','lowerarm_l','hand_l','upperarm_r','lowerarm_r','hand_r','thigh_l','calf_l','foot_l','thigh_r','calf_r','foot_r'];
    const bones=names.map(n=>K.bones.find(x=>x.n===n).b);
    const points=()=>bones.map(b=>b.getWorldPosition(new THREE.Vector3()).sub(r.root.position));
    const state=()=>JSON.stringify([P.x,P.z,P.face,P.mp,P.actT,enemy.hp,enemy.x,enemy.z]);
    const frames={},nodes=[];
    K.s.traverse(o=>nodes.push(o));
    const snap=()=>nodes.map(o=>o.matrixWorld.clone());
    const restore=m=>nodes.forEach((o,i)=>o.matrixWorld.copy(m[i]));
    const rec=result[id]={ankle:0,poses:{},cost:[],matches:[]};
    MOTION675.pose=(...args)=>{
     const before=points(),old=state(),base=snap();
     SET.motion675=false;if(pose(...args))throw Error('off');SET.motion675=true;
     const a=clock(),changed=pose(...args),elapsed=clock()-a;
     if(id==='s_ezici'&&P.act)(rec.trace??=[]).push([P.actT,P.actDur,P.actContact07,TEMAS272.phase(P),!!P.jump,!!P.leap,!!P.dashS,!!changed]);
     if(!changed)return;
     rec.cost.push(elapsed);
     const after=points();
     if(old!==state()||after.some(v=>!Number.isFinite(v.length())))throw Error('drift');
     for(const j of [11,14])rec.ankle=Math.max(rec.ankle,before[j].distanceTo(after[j]));
     const u=P.act?TEMAS272.phase(P)/P.actDur:1;
     const at=P.actContactStamp07===P.actStamp&&P.actContact07>0?P.actContact07/P.actDur:.46;
     if(!P.act&&T<K.flow675.tail.start)throw Error('early recoil');
     const key=P.act&&u<at?'load':'release',delta=before[8].distanceTo(after[8]);
     if(delta>(rec.poses[key]?.delta||0)){rec.poses[key]={delta,u,before,after};frames[key]=[base,snap()];}
    };
    for(let i=-10;i<100;i++){
     if(!i&&!(CHG10.fire=true,[useSkill(1),CHG10.fire=false])[0])throw Error('cast '+id);
     last=t+=1000*d;T+=d;
     updatePlayer(d);updateTimers(d);updateProj(d);updateTele(d);updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateCamera(d);updatePlayerVisual(d);
     u170(r);
    }
    const savedPose=snap(),was=K.s.visible;
    stage.children.push(K.s);K.s.visible=true;
    const focus=r.root.getWorldPosition(new THREE.Vector3());focus.y+=1.1;
    cam.position.copy(focus).add(new THREE.Vector3(-4,2,7));cam.lookAt(focus);cam.updateMatrixWorld();
    const size=renderer.getSize(new THREE.Vector2());renderer.setSize(260,260,false);
    let col=0;
    for(const pair of [frames.load,frames.release])for(const frame of pair){
     restore(frame);renderer.render(stage,cam);
     ctx.drawImage(renderer.domElement,col++*280+10,54+row*280,260,244);
    }
    renderer.setSize(size.x,size.y,false);restore(savedPose);K.s.visible=was;stage.children.pop();
    ctx.fillStyle='#f2e5ce';ctx.fillText(['Yarma','Ezici Darbe','Deprem','Kıvılcım','Ateş Topu'][row],14,321+row*280);row++;
    const B=MOCAP455.bones(K),c=P.cls;
    for(const [y,rows] of Object.entries(MOCAP588.by[c])){
     if(rows.length<2)continue;
     const costs=rows.map(r=>MOTION675.score(B,r)),bag=MOCAP588.bag;
     bag[c+y]=rows.map((_,i)=>i);
     const original=bag[c+y].at(-1);
     const seq=rows.map(()=>MOCAP588.pick(y));
     const selected=seq.map(d=>rows.findIndex(row=>row.d===d));
     if(new Set(selected).size!==rows.length||costs[selected[0]]>Math.min(...costs)+1e-6)throw Error('match '+y);
     if(y==='h:hafif'){
      const saved=B.map(b=>b.quaternion.clone());
      const preview=index=>{
       const f=MOCAP588.clip(rows[index]).f;
       B.forEach((b,i)=>b.quaternion.fromArray(f,i*4));
       const pts=points();
       B.forEach((b,i)=>b.quaternion.copy(saved[i]));
       return pts;
      };
      rec.match={start:points(),before:preview(original),after:preview(selected[0])};
     }
     rec.matches.push([y,costs[original],costs[selected[0]]]);
    }
   }
   window.sheet675=sheet.toDataURL();
   return [result,MOCAP588.st,KG170.err,ON.err];
  })()""")
  Path(os.getenv('KM_IMAGE','/tmp/rig675.png')).write_bytes(base64.b64decode(p.evaluate('window.sheet675').split(',')[1]))
  print(out[1:],errs)
  Path(os.getenv('KM_OUT','/tmp/motion675.json')).write_text(json.dumps(out[0]))
  for k,v in out[0].items():print(k,v['ankle'],len(v['cost']),len(v['matches']),[x['delta'] for x in v['poses'].values()])
  assert not errs and not out[2] and not out[3]
  for k,v in out[0].items():
   assert len(v['poses'])==2 and v['matches'] and v['ankle']<.03,k
  c.close();b.close()
