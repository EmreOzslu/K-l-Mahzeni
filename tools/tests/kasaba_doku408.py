#!/usr/bin/env python3
"""Run exact built town shader and cam checks. Optional KM_408_PROOF directory."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading,json,base64,time,sys,traceback
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
out=Path(os.environ['KM_408_PROOF']) if os.getenv('KM_408_PROOF') else None
if out:out.mkdir(parents=True,exist_ok=True)
chrome=os.getenv('KM_CHROMIUM')
label='built'
q=sys.argv[1] if len(sys.argv)>1 else 'mid'
mode=sys.argv[2] if len(sys.argv)>2 else 'full'
page=(root/'index.html').read_text()
i=page.rfind('})();')
page=page[:i]+'window.__trace=s=>eval(s);'+page[i:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=root)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{server.server_port}/'
 args=['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']
 b=w.chromium.launch(args=args,**({'executable_path':chrome} if chrome else {}))
 c=b.new_context(viewport={'width':980,'height':460},has_touch=True,is_mobile=True,reduced_motion='no-preference',service_workers='block')
 c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and not r.request.url.lower().endswith(('.mp3','.mp4','.webm','.wav','.ogg')) else r.abort())
 c.route_web_socket('**/*',lambda ws:None)
 p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 p.on('console',lambda e:errs.append(e.text[:800]) if 'shader error' in e.text.lower() or 'kasaba148 zemin' in e.text.lower() else None)
 p.route(origin+'?lang=tr',lambda r:r.fulfill(body=page,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
 p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
 let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
 window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%q)
 p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=40000)
 ev=lambda s:p.evaluate('s=>__trace(s)',s)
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
 p.wait_for_function("""()=>__trace("P.cls==='sovalye'&&!!P.rig.kg170&&MODE==='play'")""",polling=150,timeout=65000)
 assert ev("bank173('sovalye').p.then(d=>!!d)")
 assert ev("loadGLB('kite_shield').then(x=>!!x)")
 p.wait_for_function("""()=>__trace("klip125.ok && !!P.rig.kg170")""",polling=150,timeout=65000)
 print(label,q,'ready:',ev("[Z.kind,P.x,P.z,QL,HIGH,LOW,NF148,Z.W,Z.H,K21.cx,K21.cz]"),flush=True)
 p.wait_for_load_state('networkidle',timeout=15000)
 ev("""(()=>{
  if(Z.kind!=='town')throw Error('not town');fixtureRandom();let t=2000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=1;Date.now=()=>1797000000000+t;
  TIMERS.length=0;PANEL=null;klip125.u=0;klip125.tI=0;
  fixtureRandom();P.rig.T10=1;P.rig.ph=0;P.rig.st12=null;P.rig.g15=null;
  INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
  const r=P.rig,K=r.kg170,d=1/60;
  window.pickView=(x,z,f=2.74)=>{
   P.x=x;P.z=z;P.face=P.rig.yaw.rotation.y=f;updateCamera(.2,true);camera.updateMatrixWorld(true);fixtureRandom();updatePlayerVisual(1/60);
   for(let i=0;i<7;++i){
    last=t+=1000*d;T+=d;window.frameRand(100+Math.round(T*60));updatePlayer(d);window.frameRand(400+Math.round(T*60));updateTimers(d);window.frameRand(800+Math.round(T*60));updateZoneAnim(d);updateFx(d);PA.update(d);PN.update(d);updateLights(d,T);updateCamera(d,true);updatePlayerVisual(d);camera.updateMatrixWorld(true);u170(r);
   }
   return [P.x,P.z,camera.position.toArray(),T]
  };
  window.F=Z.group.children.find(o=>o.userData?.fl148).material;
  window.im=Z.group.children.find(o=>o.userData?.fl148);
  window.__state408=()=>{
   const gl=renderer.getContext(),attr=renderer.properties.get(window.F);
   const us=attr.uniforms;
   const tables=Object.entries(us).filter(x=>x[1]?.value?.isTexture).map(([k,un])=>[k,un.value.image?.currentSrc?.split('/').at(-1)||'mask',un.value.image?.width,un.value.image?.height]);
   const glSL=attr.currentProgram,prg=glSL?.program;
   const cells=us.uW.value.image.data;const ix=4*(Math.floor(P.z)*Z.W+Math.floor(P.x));
   return {p:[P.x,P.z,P.face],time:T,cam:camera.matrixWorld.toArray(),mode:MODE,kind:Z.kind,grid:hash(Z.grid),im:[window.imList.length,window.imList.reduce((t,im)=>t+im.count,0),window.imList.reduce((t,im)=>Math.imul(t,37)+hash(new Uint8Array(im.instanceMatrix.array.buffer))|0,0)],
    count:renderer.info.render.calls,tri:renderer.info.render.triangles,mem:renderer.info.memory.textures,geo:renderer.info.memory.geometries,
    tables,draw:window.floorDraws,ctx:!gl.isContextLost(),ok:prg?gl.getProgramParameter(prg,gl.LINK_STATUS):false,err:gl.getError(),sample:Array.from(cells.slice(ix,ix+4))};
  };
  const hash=v=>{let h=0;for(let i=0;i<v.length;i++)h=Math.imul(31,h)+v[i]|0;return h};
  window.imList=Z.group.children.filter(o=>o.material===window.F);for(const sub of window.imList){const cb=sub.onBeforeRender;
  sub.onBeforeRender=function(){window.floorDraws++;return cb.apply(this,arguments)};}
  window.snap408=()=>{
   if(K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);
   window.floorDraws=0;renderer.info.autoReset=false;renderer.info.reset();render();
   const image=renderer.domElement.toDataURL('image/jpeg',.945),meta=window.__state408();renderer.info.autoReset=true;
   return {image,meta}
  };
  return true;
 })()""")
 rows=[]
 assert ev("Z.kind==='town' && !!window.im")
 if q=='mid' and label=='base':print('free',ev('Array.from({length:Z.H},(_,i)=>Array.from(Z.grid.slice(i*Z.W,(i+1)*Z.W)).map(x=>x?"#":".").join("")).slice(0,60).join("\\n")'),flush=True)
 presets=[('kuyu',26.75,31.7,0.63),('sokak',36.5,41.5,1.83),('ceper',55.5,30.5,2.46)]
 if mode=='fast':presets=presets[:1]
 for ix,(n,x,z,face) in enumerate(presets):
  ev(f'pickView({x},{z},{face})')
  if ix==0:
   ev('render();true')
   p.wait_for_timeout(500)
  ret=ev('snap408()');m=ret['meta'];rows.append(m)
  img=base64.b64decode(ret['image'].split(',')[1]);size=len(img)
  if out:(out/f'{label}-{q}-{n}.jpg').write_bytes(img)
  print(label,q,n,size,{k:m[k] for k in ('p','im','count','tri','mem','geo','draw','ctx','ok','err','sample')},m['tables'] if ix==0 else '',errs,flush=True)
  assert m['im'][0]==30 and m['im'][1]==7700 and len([t for t in m['tables'] if t[0]!='envMap'])==(4 if q=='low' else 5),(q,n,m)
  assert not errs and m['ctx'] and m['ok'] and m['draw']>0 and not m['err'] and size>10000
 if out:(out/f'{label}-{q}.json').write_text(json.dumps(rows,indent=2))
 c.close();b.close()
