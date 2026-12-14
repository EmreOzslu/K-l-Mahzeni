#!/usr/bin/env python3
"""Real new-character opening, original 176 clock/entry/exit, and actual 175/177 WebGL draw."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import math
import base64, os
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[2]
RAW=(ROOT/'src/js/x/526_thyra_prolog.js').read_text().strip()
page=(ROOT/'index.html').read_text()
assert page.count(RAW)==1,'rebuild actual index with 526 first'
i=page.rfind('})();')
assert i>=0
page=page[:i]+'window.__cin526=s=>eval(s);'+page[i:]

class Server(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass

def run():
 with ThreadingHTTPServer(('127.0.0.1',0),partial(Server,directory=ROOT)) as srv,sync_playwright() as w:
  Thread(target=srv.serve_forever,daemon=True).start()
  origin=f'http://127.0.0.1:{srv.server_port}/'
  args=['--no-sandbox','--disable-crash-reporter','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
  def runone(cls='sovalye',reduced=False,automatic=False):
   b=w.chromium.launch(executable_path=os.environ.get('KM_CHROME') or os.environ.get('KM_CHROMIUM'),args=args)
   c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if reduced else 'no-preference',service_workers='block')
   c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
   c.route_web_socket('**/*',lambda ws:None)
   pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
   pg.route(origin+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8',headers={'Content-Security-Policy':"connect-src 'self' blob: data:"}))
   pg.add_init_script("""const rr526=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:rr526(cb);
    let seed=97123;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));
    localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
    Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
   pg.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=75000)
   ev=lambda s:pg.evaluate('s=>__cin526(s)',s)
   ev(f"renderer.compile=()=>{{}};SET.k21cin=false;")
   pg.locator('#bNew').click();pg.locator('#cName').fill('Sahne Deneyi')
   card=pg.locator(f'#clsCards [data-cls="{cls}"]')
   pg.wait_for_function(f"""()=>typeof document.querySelector('#clsCards [data-cls="{cls}"]')?.onclick==='function'""")
   for _ in range(7):
    if ev(f"SELCLS==='{cls}'"):break
    card.evaluate('el=>el.click()');pg.wait_for_timeout(120)
   assert ev(f"SELCLS==='{cls}'")
   pg.locator('#cGo').click()
   pg.wait_for_function("""()=>__cin526("SHIP176.active?.stage&&!SHIP176.active.loading&&!SHIP176.active.castFailed")""",timeout=36000)
   pg.wait_for_timeout(500)
   pg.on('console',lambda m:errs.append(m.text[:350]) if m.type=='error' and 'WebGL' in m.text else None)
   ev("""(()=>{
    const draw=renderer.render.bind(renderer);
    renderer.render=function(sc,cam){
     if(!sc.getObjectByName('Ship Hero'))return draw(sc,cam);
     draw(sc,cam);
     const crew=sc.getObjectByName('Yolcular'),hatch=sc.getObjectByName('Güverte kapısı');
     window.cast526=crew.children.map(o=>o.userData.costume);
     window.set526=[crew.children.length,crew.userData.takes||0,hatch.rotation.y,sc.getObjectByName('Kül kalyonu').scale.z];

     window.frame526=renderer.domElement.toDataURL();
     window.metrics526=[renderer.info.render.calls,renderer.info.render.triangles,sc.getObjectByName('Ship Hero').getObjectByName('head').getWorldPosition(new THREE.Vector3()).project(cam).toArray()];
    };
   })()""")
   if not reduced:pg.wait_for_function("()=>performance.getEntriesByType('resource').some(e=>e.name.endsWith('p12.json'))")
   # Walk the entire transition. Isolated stills cannot detect pose accumulation.
   trace=ev("""(()=>{
    const draw=renderer.render,a=SHIP176.active,up=new THREE.Vector3(),hip=new THREE.Vector3();
    let min=2,drift=0,first,repeat;
    renderer.render=(sc,cam)=>{
     const w=sc.getObjectByName('Thyra · Harbour Guide');
     w.getObjectByName('head').getWorldPosition(up);
     w.getObjectByName('pelvis').getWorldPosition(hip);
     min=Math.min(min,up.sub(hip).normalize().y);
     repeat=w.getObjectByName('spine_02').quaternion.clone();
    };
    try{
     const step=t=>a.stage.render({time:t,beat:'deck',shot:'crossing',index:3,elapsed:t-18,phase:(t-18)/9});
     step(24.4);first=repeat;
     for(let f=0;f<=360;f++)step(18.5+f/60);
     step(24.4);drift=first.angleTo(repeat);
     return {min,drift};
    }finally{renderer.render=draw}
   })()""")
   print('Thyra',trace,flush=True)
   assert trace['min']>.88 and trace['drift']<1e-5,trace
   # Derive each eye axis from the unposed rig, independently of the production solver.
   gaze=ev("""(()=>{
    const draw=renderer.render,stage=SHIP176.active.stage,V=THREE.Vector3,Q=THREE.Quaternion;
    const results=[];
    renderer.render=sc=>{
     const h=sc.getObjectByName('Ship Hero').getObjectByName('head');
     const w=sc.getObjectByName('Thyra · Harbour Guide').getObjectByName('head');
     for(const [a,b] of [[h,w],[w,h]]){
      const root=a===h?KG170.C.sovalye.g.scene:KG170.C.cadi.g.scene;
      const bind=root.getObjectByName('head').getWorldQuaternion(new Q());
      const facing=new V(0,0,1).applyQuaternion(bind.invert()).applyQuaternion(a.getWorldQuaternion(new Q()));
      const line=b.getWorldPosition(new V()).sub(a.getWorldPosition(new V())).normalize();
      results.push(+facing.dot(line).toFixed(3));
     }
    };
    try{
     for(const [t,i] of [[41,5],[51,6],[70,8]]){
      const l=SHIP_LINES176[i],elapsed=t-SHIP_LINES176.slice(0,i).reduce((n,l)=>n+l.duration,0);
      stage.render({time:t,beat:l.beat,shot:l.shot,index:i,elapsed,phase:elapsed/l.duration});
     }
     return results;
    }finally{renderer.render=draw}
   })()""")
   print('Gaze',gaze,flush=True)
   assert min(gaze)>.90,gaze
   assert ev("SHIP_LINES176[10].tr.includes('basit bir silah') && SHIP_LINES176[10].tr.includes('sarı oku') && SHIP_LINES176[4].tr.includes('beş')")
   for t in map(float,os.getenv('TIMES','1 4 6 10 13 15 17 22 31 41 51 62 71 81 91 99 108').split()):
    data,metrics,stage=ev(f"SHIP176.active.t={t+8};SHIP176.active.prev=performance.now();shipRender176(SHIP176.active);[frame526,metrics526,set526]")
    crew,takes,door,scale=stage
    assert crew==4 and takes==(0 if reduced else 12) and scale==3,stage
    assert (t>3.76 or door==0) and (t<5.4 or door<-1.5),stage
    assert metrics[0]<250 and all(math.isfinite(x) for x in metrics[2]),metrics
    assert not errs,errs
    print(t,metrics,flush=True)
    if os.getenv('KM_SHOTS'):Path(os.environ['KM_SHOTS'],f"shot{int(t):03}.png").write_bytes(base64.b64decode(data.split(',')[1]))
   roles=ev("cast526")
   print(roles,flush=True)
   assert len(set(roles))==4,roles
   if automatic:ev("SHIP176.active.t=121;shipRender176(SHIP176.active);true")
   else:pg.locator('#shipIntro176 .shipSkip176').click()
   pg.wait_for_function("""()=>__cin526("MODE==='play'&&!SHIP176.active")""",timeout=25000)
   assert not errs,errs
   c.close();b.close()
  runone(reduced=bool(os.getenv('KM_REDUCE')),automatic=bool(os.getenv('KM_AUTO')))
if __name__=='__main__':run()
