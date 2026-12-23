#!/usr/bin/env python3
"""True browser fixture: generated dungeon, native secret/landmarks; no online save.
The fixture disables only loader shader prewarm and pauses simulation for fixed-camera
A/B/A captures. Gameplay code is the actual generated index, not a replacement scene."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,sys,json,threading,base64
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
OUT=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/world956957')
OUT.mkdir(parents=True,exist_ok=True)
class H(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=str(ROOT)))
server.handle_error=lambda *a:None
threading.Thread(target=server.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{server.server_port}/'
CHROME=os.environ.get('KM_CHROME') or '/usr/bin/chromium'
CASES=[('desktop','sovalye',1000,640,False,1,'tr'),('mobile','cadi',851,393,True,2,'en')]

SETUP=r"""(()=>{
 document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor,#soft64,#hi64').forEach(x=>x.remove());
 try{modalClose()}catch(e){} MODE='play';PANEL=null;BOON_OPEN=false;P.dead=false;
 SET.q='mid';SET.nf12=false;SET.shake=false;FGOV.grace=Infinity;FGOV.lv=0;fgApply();loop=()=>{};
 if(CEHRE678.on()){const s=CEHRE678.S;if(s.z!==Z||!s.pr){s.z=Z;CEHRE678.gir(Z);}s.scan=0;s.ent=0;}
 if(HATIRA811.S.t>=0)HATIRA811.bitir();
 window.state956=()=>JSON.stringify({p:Object.fromEntries(PERSIST.map(k=>[k,P[k]])),raw:localStorage.getItem(SAVEK),
  grid:Array.from(Z.grid),seen:Array.from(Z.seen),en:Z.enemies.map(e=>[e.t,e.hp,e.max,e.x,e.z,e.dead,e.hidden]),
  inter:Z.inter.map(i=>[i.kind,i.x,i.z,i.label,i.used,i.hidden]),loot:Z.ground.map(o=>[o.kind,o.x,o.z,o.it?.id]),lights:Z.lights.length,rooms:Z.rooms?.length});
 window.sample956=(f)=>{const old=Math.random;let n=0;Math.random=()=>{n++;return old()};let r;try{r=f();}finally{Math.random=old;}return {n,r};};
 window.place956=(it)=>{
  const offsets=[[0,1.35],[1.35,0],[-1.35,0],[0,-1.35],[.9,.9],[-.9,.9],[.9,-.9],[-.9,-.9],[.45,.45]];
  const spot=offsets.map(q=>[it.x+q[0],it.z+q[1]]).find(q=>!blocked(q[0],q[1],.3)&&losClear(q[0],q[1],it.x,it.z));
  if(!spot)throw Error('native landmark approach missing');
  P.x=spot[0];P.z=spot[1];P.face=0;P.moving=0;P.act=P.pend=null;P.busy=P.roll=P.hurt=0;INP.joy=null;
  const x=Math.floor(P.x),y=Math.floor(P.z);for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++){const i=x+a,j=y+b;if(i>=0&&j>=0&&i<Z.W&&j<Z.H&&a*a+b*b<64)Z.seen[j*Z.W+i]=1;}
  const y0=gY10(P.x,P.z,Z)||0;if(P.rig?.root)P.rig.root.position.set(P.x,y0,P.z);
  cam.x=P.x;cam.z=P.z;cam.zoom=cam.zoomT=1;cam.shake=cam.px=cam.pz=0;CLA.x=CLA.z=0;CAM7.zone=null;
  updateCamera(0,true);camera.updateMatrixWorld(true);updatePlayerVisual(.016);return spot;
 };
 window.cap956=(asset)=>{
  renderer.setRenderTarget(null);const gl=renderer.getContext();gl.getError();
  const t=performance.now();renderer.render(scene,camera);gl.finish();const ms=performance.now()-t;
  const out=document.createElement('canvas');out.width=renderer.domElement.width;out.height=renderer.domElement.height;
  out.getContext('2d').drawImage(renderer.domElement,0,0);
  const arr=asset.map(o=>{const p=renderer.properties.get(o.material).currentProgram;return p?gl.getProgramParameter(p.program,gl.LINK_STATUS):null;});
  return {calls:renderer.info.render.calls,tri:renderer.info.render.triangles,ms,gl:gl.getError(),programs:arr,png:out.toDataURL('image/png')};
 };
 return [Z.floor,Z.W,Z.H,Z.rooms.length,!!P.rig?.kg170];
})()"""
def native(case):
 tag,cls,w,h,mob,floor,lang=case
 with sync_playwright() as p,p.chromium.launch(executable_path=CHROME,args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as browser:
  with browser.new_context(viewport={'width':w,'height':h},device_scale_factor=1,is_mobile=mob,has_touch=mob,service_workers='block',
   **({'user_agent':'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'} if mob else {})) as c:
   c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(URL) else r.abort());c.route_web_socket('**/*',lambda _:None)
   pg=c.new_page();errors=[];shader=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.on('console',lambda m:shader.append(m.text) if 'Shader Error' in m.text or 'WebGLProgram: Shader Error' in m.text else None)
   pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false,k21cin:false,startLoad473:false,lang:"+json.dumps(lang)+"}));Element.prototype.requestFullscreen=()=>Promise.reject('fixture');")
   pg.goto(URL+'index.html?lang='+lang+'&c754=0',wait_until='domcontentloaded',timeout=150000)
   pg.wait_for_function("()=>!!window.__ev&&typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
   ev=lambda x:pg.evaluate('s=>window.__ev(s)',x)
   ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};warm17=()=>{};warmRig17=()=>{};isit674=()=>{};renderer.compile=()=>{};window.__worldRender956=render;render=()=>{};FGOV.grace=Infinity;SET.k21cin=false;SET.startLoad473=false;1")
   ev(f"startGame(newPlayer('{cls}','QA world',0),false);1")
   pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P.rig\")",timeout=120000);print(tag,'town',flush=True)
   ev(f"FGOV.grace=Infinity;P.lvl=12;calcStats();SET.k21cin=false;K21.go=1;HAZIR297.kur(null);enterFloor({floor},95601);1")
   pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={floor}\")",timeout=120000)
   pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=120000)
   pg.wait_for_timeout(1800)
   state=ev(SETUP);print(tag,'floor',state,flush=True)
   result={'floor':state,'viewport':[w,h],'lang':lang}
   def cap(name,assets):
    value=ev(f"cap956({assets})");png=value.pop('png')
    if name:(OUT/f'{tag}-{name}.png').write_bytes(base64.b64decode(png.split(',',1)[1]))
    return value
   # Existing native event creates the actual crack, not a mock replacing inter().
   crack=ev("""(()=>{ISARET956.clear();KALINTI957.leave();
    for(let i=0;i<4&&!(OLAY916.S.giz?.z===Z);i++)OLAY916.gizli(Z);
    const o=OLAY916.S.giz;if(!o||o.z!==Z)throw Error('native event has no crack');
    window.it956=o.it;window.act956=o.it.act;place956(o.it);o.it.g.userData.c.visible=true;
    return {kind:o.it.kind,x:o.it.x,z:o.it.z,known:ISARET956.seen(Z,o.it.x,o.it.z),los:losClear(P.x,P.z,o.it.x,o.it.z),player:[P.x,P.z],lang:LANG12};})()""")
   print(tag,'crack',crack,flush=True);assert crack['known'] and crack['los'],crack
   native=ev("""(()=>{ISARET956.clear();const before=state956(),v=sample956(()=>ISARET956.tick(.2)),after=state956();
    return {same:before===after,rng:v.n,shown:ISARET956.S.shown,parent:ISARET956.S.mesh?.parent===it956.g.userData.c,
     action:it956.act===act956,ground:ISARET956.S.ground,tri:ISARET956.S.mesh?.geometry.attributes.position.count/3};})()""")
   assert native['same'] and native['rng']==0 and native['shown'] and native['parent'] and native['action'],native
   # Warm both variants, compare actual render with identical current state/camera.
   ev('ISARET956.S.mesh.visible=false;1');cap(None,'[]');ev('ISARET956.S.mesh.visible=true;1');cap(None,'[ISARET956.S.mesh]')
   ev('ISARET956.S.mesh.visible=false;1');a=cap('clue-before','[]');ev('ISARET956.S.mesh.visible=true;1');b=cap('clue-after','[ISARET956.S.mesh]')
   ev('ISARET956.S.mesh.visible=false;1');a2=cap('clue-control','[]');ev('ISARET956.S.mesh.visible=true;1')
   assert b['programs']==[True] and b['gl']==0 and a['gl']==0 and a2['gl']==0,(a,b,a2)
   assert b['calls']-max(a['calls'],a2['calls'])<=1,(a,b,a2)
   result['clue']={'event':crack,'state':native,'A':a,'B':b,'A2':a2}
   gates=ev("""(()=>{const i=Math.floor(it956.z)*Z.W+Math.floor(it956.x),v=Z.seen[i],s={};Z.seen[i]=0;ISARET956.tick(.2);s.fog=!ISARET956.S.shown;
    Z.seen[i]=v;ISARET956.tick(.2);s.restored=ISARET956.S.shown;const u=it956.used;it956.used=true;ISARET956.tick(.001);s.used=!ISARET956.S.shown;
    if(u===undefined)delete it956.used;else it956.used=u;ISARET956.tick(.2);FGOV.lv=3;ISARET956.tick(.001);s.low=!ISARET956.S.shown;FGOV.lv=0;
    return s;})()""")
   assert all(gates.values()),gates;result['clue']['gates']=gates
   # Native secret opening stays on original callback and real reward formula.
   opening=ev("""(()=>{const g=P.gold,expected=Math.round(30*Math.pow(1.07,Z.alvl||1));it956.act.call(it956);ISARET956.tick(.001);
    return {delta:P.gold-g,expected,used:it956.used,hidden:!ISARET956.S.shown,original:it956.act===act956};})()""")
   assert opening['delta']==opening['expected'] and opening['used'] and opening['hidden'] and opening['original'],opening
   result['clue']['originalActivation']=opening
   # Actual existing shrine/camp/rest/gate object. No fabricated lore interactable.
   landmark=ev("""(()=>{ISARET956.clear();KALINTI957.leave();
    const types=['hearth80','shrine','kamp912','rest457','portal','wp'];let chosen=null;
    for(const k of types){chosen=Z.inter.find(i=>i.kind===k&&KALINTI957.key(i)&&!i.used&&!i.hidden&&i.g?.visible!==false);if(chosen)break;}
    if(!chosen)throw Error('native landmark missing');place956(chosen);
    window.q957=Z.enemies.filter(e=>!e.dead&&!e.hidden&&Math.hypot(e.x-P.x,e.z-P.z)<10).map(e=>[e,e.hidden,e.rig?.root?.visible]);
    for(const [e] of q957){e.hidden=true;if(e.rig?.root)e.rig.root.visible=false;}
    P.moving=0;P.act=P.pend=null;P.roll=0;KALINTI957.leave();
    return {kind:chosen.kind,x:chosen.x,z:chosen.z,known:ISARET956.seen(Z,chosen.x,chosen.z),lang:LANG12};})()""")
   print(tag,'landmark',landmark,flush=True)
   lore=ev("""(()=>{const before=state956(),v=sample956(()=>{KALINTI957.tick(.15);KALINTI957.tick(.15);KALINTI957.tick(.15);}),after=state956();
    return {same:before===after,rng:v.n,key:KALINTI957.S.key,mark:KALINTI957.S.mark?.visible,card:KALINTI957.S.card?.visible,
      variant:KALINTI957.S.variant,text:KALINTI957.textFor(KALINTI957.S.key,LANG12,KALINTI957.S.variant),anchor:KALINTI957.S.a};})()""")
   assert lore['same'] and lore['rng']==0 and lore['mark'] and lore['card'] and lore['text'],lore
   ev('KALINTI957.S.mark.visible=KALINTI957.S.card.visible=false;1');cap(None,'[]');ev('KALINTI957.S.mark.visible=KALINTI957.S.card.visible=true;1');cap(None,'[KALINTI957.S.mark,KALINTI957.S.card]')
   ev('KALINTI957.S.mark.visible=KALINTI957.S.card.visible=false;1');a=cap('relic-before','[]');ev('KALINTI957.S.mark.visible=KALINTI957.S.card.visible=true;1');b=cap('relic-after','[KALINTI957.S.mark,KALINTI957.S.card]')
   ev('KALINTI957.S.mark.visible=KALINTI957.S.card.visible=false;1');a2=cap('relic-control','[]')
   assert b['programs']==[True,True] and b['gl']==0 and a['gl']==0 and a2['gl']==0,(a,b,a2)
   assert b['calls']-max(a['calls'],a2['calls'])<=2,(a,b,a2)
   gates=ev("""(()=>{const s={};P.moving=1;KALINTI957.tick(.2);s.move=!KALINTI957.S.card.visible&&KALINTI957.S.mark.visible;
    P.moving=0;P.act='slash';KALINTI957.tick(.2);s.attack=!KALINTI957.S.card.visible;P.act=null;
    KALINTI957.tick(.2);KALINTI957.tick(.2);s.restored=KALINTI957.S.card.visible;
    FGOV.lv=3;KALINTI957.tick(.001);s.low=!KALINTI957.S.card.visible&&!KALINTI957.S.mark.visible;FGOV.lv=0;
    for(const [e,h,v] of q957){e.hidden=h;if(e.rig?.root)e.rig.root.visible=v;}KALINTI957.leave();s.cleanup=KALINTI957.S.mark.parent===null&&KALINTI957.S.card.parent===null;
    return s;})()""")
   assert all(gates.values()),gates
   result['lore']={'landmark':landmark,'state':lore,'A':a,'B':b,'A2':a2,'gates':gates}
   result['errors']=errors;result['shader']=shader
   (OUT/f'{tag}.json').write_text(json.dumps(result,indent=2,ensure_ascii=False))
   assert not errors and not shader,(errors,shader)
   print(tag,'PASS',json.dumps({'clue':result['clue'],'lore':result['lore']},ensure_ascii=False),flush=True)
for case in CASES:
 if len(sys.argv)>2 and case[0] not in sys.argv[2:]:continue
 native(case)
server.shutdown()
