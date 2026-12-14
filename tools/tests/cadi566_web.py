#!/usr/bin/env python3
"""Playwright / Chromium, local-only 566 capture. Run tools/build.py first.
Set KM_CHROMIUM for an existing browser, KM_MOCAP_ASSET_ROOT for matching local assets.
Optional first argument: unbundled base index.html (inject the exact candidate at end).
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,os,sys,threading

root=Path(__file__).resolve().parents[2]
assets=Path(os.environ.get('KM_MOCAP_ASSET_ROOT',root))
html=(Path(sys.argv[1]) if len(sys.argv)>1 else root/'index.html').read_text()
source=(root/'src/js/x/566_cadi_bakis.js').read_text().strip()
i=html.rfind('})();')
assert i>=0
if source not in html:
 assert len(sys.argv)>1 and '/* begin 566 */' not in html
 html=html[:i]+'\n'+source+'\n'+html[i:]
i=html.rfind('})();')
html=html[:i]+'\nwindow.__view566=s=>eval(s);\n'+html[i:]
# Observe the very same rig immediately after its native stance, before 566.
needle='const result=before.apply(this,arguments);'
assert html.count(source)==1 and source.count(needle)==1
html=html.replace(source,source.replace(needle,needle+'window.pre566?.(K);'))

class Local(SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionError):pass

with ThreadingHTTPServer(('127.0.0.1',0),partial(Local,directory=assets)) as http,sync_playwright() as pw:
 threading.Thread(target=http.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{http.server_port}/'
 opts={'args':['--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--renderer-process-limit=1']}
 if os.environ.get('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 b=pw.chromium.launch(**opts)
 for profile in ("mid","low","reduce"):
  c=b.new_context(reduced_motion="reduce" if profile=="reduce" else "no-preference",viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith('blob:'+origin) or r.request.url.startswith(origin) and ('/assets/' not in r.request.url or any(k in r.request.url for k in ['/assets/hero/','/assets/fonts/','/assets/ic12/','/assets/anim/','/assets/hareket/'])) else r.abort())
  c.route_web_socket('**/*',lambda ws:None)
  page=c.new_page();errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('console',lambda m:errors.append(m.text[:300]) if (m.type=='error' and any(t in m.text for t in ['WebGL','Shader','TypeError'])) or 'sovalye170' in m.text else None)
  page.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8',headers={'Content-Security-Policy':"connect-src 'self' blob: data:"}))
  page.add_init_script("""const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%('low' if profile=='low' else 'mid'))
  page.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=65000)
  ev=lambda s:page.evaluate("s=>__view566(s)",s)
  ev("renderer.compile=()=>{};SET.k21cin=false;SET.startLoad473=false;true")
  page.locator('#bNew').click();page.locator('#cName').fill('Mira')
  choice=page.locator('#clsCards [data-cls="cadi"]')
  page.wait_for_timeout(510)
  for _ in range(4):
   choice.click(timeout=5000)
   if ev("SELCLS==='cadi'"):break
   page.wait_for_timeout(450)
  assert ev("SELCLS==='cadi'"),errors
  page.locator('#cGo').click()
  page.wait_for_function("""()=>!!document.querySelector('#shipIntro176 .shipSkip176')||__view566("MODE==='play'&&!SHIP176.active")""",polling=120,timeout=55000)
  if page.locator('#shipIntro176 .shipSkip176').count():page.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()')
  page.wait_for_function("""()=>__view566("P?.cls==='cadi'&&!!P.rig?.kg170&&MODE==='play'&&!SHIP176.active")""",polling=120,timeout=45000)
  print('entry',ev("[P.cls,MODE,Z.kind,SET.q,P.rig.kg170.bones.length]"),errors,flush=True)
  assert ev("bank173('cadi').p.then(d=>!!d)")
  page.wait_for_function("""()=>__view566("klip125.ok && !!P.rig.kg170")""",polling=100,timeout=30000)
  probe=ev("""(()=>{
   const p=P;
   if(Z.kind!=='town'||!p.rig.kg170.s.visible)throw Error('entry');
   let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;
   PANEL=null;p.lastHit=9;p.face=p.rig.yaw.rotation.y=0;
   // First update may replace the starter rig after equipping class gear.
   for(let j=0;j<40;j++){
    T+=1/60;last=t+=1000/60;updatePlayer(1/60);updatePlayerVisual(1/60);
    if(p.rig.kg170)u170(p.rig);
   }
   const r=p.rig,K=r.kg170;
   if(!K?.s.parent||K.bones.length!==53)throw Error('rig not ready');
   renderer.setSize(260,128,false);
   const bones=n=>K.bones.find(o=>o.n===n).b;
   const pos=n=>bones(n).getWorldPosition(new THREE.Vector3()),quat=n=>bones(n).getWorldQuaternion(new THREE.Quaternion());
   const state=()=>JSON.stringify([p.x,p.z,p.face,p.hp,p.mp,p.act,p.busy,p.roll,p.inv.length,p.cd]);
   const row=()=>[pos('foot_l'),pos('foot_r'),pos('pelvis'),quat('head'),quat('spine_03'),state(),pos('head')];
   let ref,head=0,chest=0,feet=0,drop=0,looks=0,bends=0,previous=null,maxStep=0;
   window.pre566=k=>{if(k===K)ref=row()};
   const step=(real=false)=>{
    const dt=1/60;T+=dt;last=t+=1000*dt;
    updatePlayer(dt);updatePlayerVisual(dt);ref=null;
    if(real)renderer.render(scene,camera);else{
     u170(r);if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
    }
    if(!ref||KG170.err||ref[5]!==state())throw Error('state or rig fault '+JSON.stringify([T,real,!!ref,KG170.err,ref?.[5],state(),p.rig===r,r.kg170===K,!!K.s.parent,!window.pre566]));
    const a=row(),s=K.bakis566;
    for(let j=0;j<3;j++)feet=Math.max(feet,ref[j].distanceTo(a[j]));
    const d=180/Math.PI;
    if(previous)maxStep=Math.max(maxStep,Math.abs(previous-ref[3].angleTo(a[3])*d));
    previous=ref[3].angleTo(a[3])*d;
    head=Math.max(head,previous);chest=Math.max(chest,ref[4].angleTo(a[4])*d);
    drop=Math.max(drop,ref[6].y-a[6].y);
    if(s?.active===1)looks++;if(s?.active===2)bends++;
   };
   updateCamera(.2,true);camera.updateMatrixWorld(true);
   for(let i=0;i<690;i++)step(i===292||i===492);
   const idle={looks,head,chest,feet,maxStep,weight:K.idle427?.weight};
   const make=()=>{const it=makeGear(4,1),x=p.x,z=p.z+.6,g=new THREE.Group();g.position.set(x,0,z);Z.group.add(g);const o={kind:'item',it,g,x,z,t:0,vy:null,y:0};groundLabel(o,labelText(it),rarCls(it));Z.ground.push(o);return o;};
   const first=make(),n=p.inv.length;
   first.el.id='first566';first.el.addEventListener('pointerdown',e=>window.pointer566=[e.isTrusted,e.pointerType]);
   updateCamera(.2,true);camera.updateMatrixWorld(true);updateLabels();
   window.after566=()=>{
    if(Z.ground.includes(first)||!p.inv.includes(first.it)||p.inv.length!==n+1)throw Error('acquisition');
    head=chest=maxStep=drop=0;previous=null;
    for(let i=0;i<85;i++)step(i===22||i===57);
    const pick={bends,head,chest,feet,drop,maxStep,rest:K.bakis566?.active||0};
    if(LOW||KOR182.reduce.matches)return {pick,feet};
    const began=()=>K.bakis566?.bend>=0;
    const test=(key,manual=true)=>{
     const o=make();pickup(o,manual);
     if(!p.inv.includes(o.it)||began())throw Error(key);
    };
    const blocked=make(),size=p.inv.length;
    for(let i=invCnt();i<INV_MAX;i++)p.inv.push(makeGear(2,0));
    pickup(blocked,true);
    if(began()||!Z.ground.includes(blocked)||p.inv.includes(blocked.it))throw Error('full inventory');
    p.inv.length=size;pickup(blocked,false);
    test('auto',false);
    const all=make();pickAll();if(!p.inv.includes(all.it)||began())throw Error('bulk');
    Z.enemies.push({x:p.x,z:p.z+2,dead:false});test('enemy');Z.enemies.pop();
    p.act='hold';test('action');p.act=null;
    SET.nf12=true;test('reduced');SET.nf12=false;
    SET.bakis566=false;test('disabled');SET.bakis566=true;
    const again=make();pickup(again,true);if(!began())throw Error('2nd pickup');
    for(let i=0;i<18;i++)step();
    INP.keys.KeyW=true;for(let i=0;i<12;i++)step();INP.keys.KeyW=false;
    if(began()||K.bakis566?.active)throw Error('exit');
    return {pick,gate:['full','auto','bulk','enemy','action','reduced','disabled','move'],feet};
   };
   return {idle,low:!!LOW,reduce:KOR182.reduce.matches};
  })()""")
  print('idle',probe,flush=True)
  label=page.locator('#first566');label.wait_for(state='visible',timeout=6000)
  pt=label.bounding_box();assert pt
  page.touchscreen.tap(pt['x']+pt['width']/2,pt['y']+pt['height']/2)
  assert page.evaluate('window.pointer566')==[True,'touch']
  out=ev('window.after566()');print(json.dumps(out),errors,flush=True)
  assert not errors,errors
  idle=probe['idle']
  assert probe['low']==(profile=='low') and probe['reduce']==(profile=='reduce'),probe
  if profile!='mid':
   assert not idle['looks'] and not out['pick']['bends'] and out['pick']['chest']<.001 and idle['head']<.001,out
   c.close();continue
  assert idle['looks']>=439 and 22<idle['head']<52 and 4<idle['chest']<22 and idle['maxStep']<6
  assert out['feet']<1e-6
  pick=out['pick']
  assert pick['bends']>=65 and 12<pick['chest']<31 and pick['drop']>.01 and not pick['rest'] and pick['maxStep']<6
  c.close()
 b.close()
