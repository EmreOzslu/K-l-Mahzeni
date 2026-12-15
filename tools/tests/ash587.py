#!/usr/bin/env python3
"""A/B from game_sovalye_diz534, using the real character and dungeon."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import math,os,threading,json,base64
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
assets=Path(os.getenv('KM_MOCAP_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text()
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{server.server_port}/'
 args=['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 opts={'args':args}
 if os.environ.get('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']

 def trace(b,original,profile,mode):
  j=original.rfind('})();')
  html=original[:j]+'window.__trace534=s=>eval(s);'+original[j:]
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith("blob:"+origin) or r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or r.request.url.endswith(('kite_shield.glb','antique_katana_01.glb','wooden_handle_saber.glb','machete.glb')) or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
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
  ev=lambda s:p.evaluate('s=>__trace534(s)',s)
  def ready(stage):
   # Playwright's default RAF polling can stall behind a software renderer.
   # Read the state directly and fall back to wall-clock polling only if needed.
   flag="P?.cls==='sovalye'&&!!P.rig?.kg170&&MODE==='play'"
   if ev(flag):return
   try:p.wait_for_function('s=>__trace534(s)',arg=flag,polling=100,timeout=75000)
   except Exception as exc:
    state=ev("[MODE,P?.cls,!!P?.rig?.kg170,Z?.kind,KG170.err,KG170.C?.sovalye?.st]")
    raise AssertionError((stage,state,errs)) from exc
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click(timeout=15000)
  p.locator('#cName').fill('Taro')
  card=p.locator('#clsCards [data-cls="sovalye"]')
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="sovalye"]')?.onclick==='function'""")
  for _ in range(5):
   if ev("SELCLS==='sovalye'"):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='sovalye'")
  ev('SET.momentum587='+json.dumps(mode)+';true')
  p.locator('#cGo').click()
  try:p.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()',timeout=18000)
  except Exception:assert ev("MODE==='play'&&!SHIP176.active")
  ready('town')
  assert ev("bank173('sovalye').p.then(d=>!!d)")

  ev('window.proof587='+json.dumps(bool(os.getenv('KM_PROOF'))) )

  ev('fixtureRandom();enterFloor(1,55);true');p.wait_for_function('s=>__trace534(s)',arg="Z.kind==='dungeon'",polling=120,timeout=55000)
  setup=ev("""(()=>{
   fixtureRandom();for(const e of Z.enemies)e.rig.root.visible=false;
   Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;Z.brk.length=0;
   refreshSkillBtns();calcStats();
   return [Z.kind,P.load.slice(),P.eq.weapon.base,P.rig.wm10];
  })()""")
  assert setup[0]=='dungeon' and setup[1][0]=='s_yarma' and setup[3]=='sword'
  ready('dungeon')

  ev("window.yaw534="+str(float(os.getenv('KM_534_YAW','.85'))))
  out=ev("""(()=>{
   fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   const originalNow=Date.now;Date.now=()=>1797000000000+t;
   // Three allocates material UUIDs from the same generator as native damage.
   // Replay the same random sequence per hit irrespective of asset arrival;
   // do not replace damage, crit, collision or contact timing.
   const nativeHit=dealHit;let hit=0;
   dealHit=function(){window.frameRand(309+hit++);return nativeHit.apply(this,arguments)};
   const all={},assets=JSON.stringify(P.eq);
   for(const test of ['s_yarma','s_ezici','s_deprem','miss']){
   const id=test==='miss'?'s_yarma':test;
   hit=0;P.eq=JSON.parse(assets);calcStats();Z.enemies.length=0;PROJ.length=0;PANEL=null;TIMERS.length=0;clearTransient();
   fixtureRandom();INP.mv.x=INP.mv.z=0;INP.hold.fill(false);INP.joy=null;P.cds[id]=0;P.comboT=0;P.combo=0;
   Object.assign(CH17,{i:0,t:0,fx:0,cast:null,stamp:-1,contact:0,hit:false});HS=SLOW=0;
   P.load[id==='s_yarma'?0:1]=id;
   buildPlayerRig();fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;P.busy=P.roll=P.rollCd=P.hurt=P.moving=0;P.whirl=P.dashS=P.leap=P.act=P.pend=null;
   P.face=P.rig.yaw.rotation.y=window.yaw534;P.rig.g15=null;P.mp=ST.maxMp;P.hp=80;P.lastHit=0;
   const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];
   P.x=room.cx+.5-Math.sin(window.yaw534)*1.3;P.z=room.cy+.5-Math.cos(window.yaw534)*1.3;
   if(blocked(P.x,P.z,.3)||blocked(P.x+Math.sin(window.yaw534)*2.2,P.z+Math.cos(window.yaw534)*2.2,.3))throw Error('blocked lane');
   const enemy=spawnEnemy(Z,'zombie',P.x+Math.sin(window.yaw534)*2.2,P.z+Math.cos(window.yaw534)*2.2,0,{hpMul:1000});
   if(test==='miss'){enemy.rig.root.visible=false;Z.enemies.length=0;}
   INP.lockE=null;INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
   updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
   const r=P.rig,K=r.kg170,V=()=>new THREE.Vector3(),B=n=>K.bones.find(o=>o.n===n).b;
   const key=type=>window.dispatchEvent(new KeyboardEvent(type,{code:'Space',bubbles:true,cancelable:true}));
   const rows=[];
   const pos=o=>V().setFromMatrixPosition(o.matrixWorld);
   const d=1/60;
   const v=V();
   // Match the renderer: refresh bindMatrixInverse before querying skinned
   // vertex positions; updateWorldMatrix alone does not do that in Three r128.
   function boot(){
    const min=[Infinity,Infinity];
    for(const id of ['kg_shoes','kg_start_boots']){
     const m=K.parts[id];if(!m?.visible||!m.isSkinnedMesh)continue;
     m.updateMatrixWorld(true);
     const at=m.geometry.attributes.position;
     for(let i=0;i<at.count;i++){
      v.fromBufferAttribute(at,i);m.boneTransform(i,v);v.applyMatrix4(m.matrixWorld);
      const k=at.getX(i)>0?0:1;
      min[k]=Math.min(min[k],v.y);
     }
    }
    return min;
   }
   let third=-1;
   const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d');
   sheet.width=1200;sheet.height=286;
   function capture(i){
    if(!window.proof587||test!=='s_yarma')return;
    const j=[9,54,100,110,119].indexOf(i);if(j<0)return;
    const zoom=camera.zoom;
    camera.zoom=zoom*2.3;camera.updateProjectionMatrix();
    renderer.render(scene,camera);
    const canvas=renderer.domElement,focus=pos(r.root);focus.y+=1.12;focus.project(camera);
    const x=(1+focus.x)*canvas.width/2,y=(1-focus.y)*canvas.height/2,w=canvas.height*.85;
    ctx.fillStyle='#12171d';ctx.fillRect(240*j,0,240,286);
    ctx.drawImage(canvas,x-w/2,y-w/2,w,w,j*240,0,240,240);
    ctx.font='bold 15px sans-serif';ctx.fillStyle=SET.momentum587?'#f6c77b':'#c9cbd0';
    ctx.fillText((SET.momentum587?'Yeni':'Önce')+'  /  '+['Hazırlık','Ters kesik','Sıçrama','Temas','İniş'][j],240*j+12,267);
    camera.zoom=zoom;camera.updateProjectionMatrix();
    if(j===4)window.img587=sheet.toDataURL('image/jpeg',.92);
   }
   for(let i=-34;i<360;i++){
    if(i===0){if(id==='s_yarma') key('keydown');else if(!useSkill(1))throw Error('no cast '+id)};if(third>=0&&i===third+1)key('keyup');last=t+=1000*d;T+=d;
    window.frameRand(100+Math.round(T*60));updatePlayer(d);window.frameRand(400+Math.round(T*60));updateTimers(d);window.frameRand(800+Math.round(T*60));updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(r);TRACE271.frame(r,last);
    if(KG170.err||r!==P.rig)throw Error('rig failed');
    if(third<0&&(P.act||P.dashS)&&(P.combo===2||id!=='s_yarma'))third=i;
    if(i>=-2){
     const inv=r.yaw.matrixWorld.clone().invert(),rel=o=>pos(o).applyMatrix4(inv).toArray();
     const soles=['l','r'].map(t=>{const f=K.sole.find(v=>v.f===B('foot_'+t));return f.fl.clone().applyMatrix4(f.f.matrixWorld)});
     rows.push({hand:rel(B('hand_l')),chest:rel(B('spine_03')),aim:K.ash587?.angle,kick:K.ash587?.kick,i,act:P.act,phase:P.act?P.actT/P.actDur:0,roll:P.roll>0,dash:!!P.dashS,leap:!!P.leap,stamp:P.actStamp,stage:P.combo,
      gameplay:[P.x,P.z,P.hp,P.mp,P.face,P.act,P.actT,P.actDur,P.actContact07,P.busy,P.combo,P.comboT,P.roll,P.ifr,P.actStamp,P.cds[id],
       P.pend?.t,enemy.hp,enemy.x,enemy.z,enemy.dead,INP.lockE===enemy,r.root.matrixWorld.toArray(),camera.matrixWorld.toArray(),
       !!currentCast271?.confirmed,hit],visualYaw:r.yaw.rotation.y,
      feet:soles.map(o=>o.toArray()),boots:boot()});
    }
    capture(i);
    if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
    if(third>=0&&i>third+78&&!P.act)break;
   }
   all[test]={rows,third,low:LOW,reduce:KOR182.reduce.matches};} dealHit=nativeHit;Date.now=originalNow;return all
  })()""")

  assert not errs,errs
  if os.getenv('KM_PROOF'):
   Path(os.environ['KM_PROOF']+str(mode)+'.jpg').write_bytes(base64.b64decode(p.evaluate('window.img587').split(',')[1]))
  c.close()
  return out


 with w.chromium.launch(**opts) as browser:
  before=trace(browser,fixed,'mid',False)
  after=trace(browser,fixed,'mid',True)
  for key,case in after.items():
   a,b=before[key]['rows'],case['rows']
   assert len(a)==len(b) and case['third']>=0
   for x,y in zip(a,b):
    assert x['gameplay']==y['gameplay'], (key,y['i'],[i for i,(u,v) in enumerate(zip(x['gameplay'],y['gameplay'])) if u!=v])
    assert abs(x['visualYaw']-y['visualYaw'])<.06
    assert min(y['boots'])>=min(x['boots'])-.012,(key,y['i'],x['boots'],y['boots'])
   def change(part):return max(math.dist(x[part],y[part]) for x,y in zip(a,b))
   def foot(x,y):return max(math.dist(f,g) for f,g in zip(x['feet'],y['feet']))
   planted=max(foot(x,y) for x,y in zip(a,b) if min(f[1] for f in x['feet'])<.055)
   reactions={r['stage'] for r in b if r.get('kick',0)>.05}
   print(key,len(b),round(change('hand'),3),round(change('chest'),3),round(planted,3),reactions)
   assert change('hand')>.12 and change('chest')>.05
   assert planted<.045
   if key=='s_yarma':assert reactions=={0,1,2}
   if key=='s_ezici':assert reactions=={0}
   if key=='miss':assert not reactions and not b[-1]['gameplay'][-1]
