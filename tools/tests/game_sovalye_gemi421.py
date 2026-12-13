#!/usr/bin/env python3
"""Real new-character opening, original 176 clock/entry/exit, and actual 175/177 WebGL draw."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from io import BytesIO
from math import acos, dist, degrees
import base64, os
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[2]
RAW=(ROOT/'src/js/x/421_sovalye_gemi_bakis.js').read_text().strip()
page=(ROOT/'index.html').read_text()
assert page.count(RAW)==1,'rebuild actual index with 421 first'
i=page.rfind('})();')
assert i>=0
page=page[:i]+'window.__cin421=s=>eval(s);'+page[i:]

class Server(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (ConnectionError,BrokenPipeError):pass

SAMPLES=r"""(()=>{
 const a=SHIP176.active; if(!a?.stage||a.loading||a.castFailed)throw Error('opening unavailable');
 let v=15000;Object.defineProperty(performance,'now',{value:()=>v,configurable:true});
 const native=renderer.render.bind(renderer),xyz=o=>o.getWorldPosition(new THREE.Vector3()).toArray();
 const take=(r,ns)=>ns.map(n=>r.getObjectByName(n)?.quaternion.toArray());
 let cap=null,paint=false;
 renderer.render=function(sc,cam){
  const H=sc.getObjectByName('Ship Hero'),W=sc.getObjectByName('Thyra · Harbour Guide');
  if(!H||!W)return native(sc,cam);
  sc.updateMatrixWorld(true);cam.updateMatrixWorld(true);
  const head=H.getObjectByName('head');
  if(!head?.isBone)throw Error('opening is not using actual hero GLB');
  const body=head.getWorldPosition(new THREE.Vector3()),tip=head.localToWorld(new THREE.Vector3(0,.055,.10));
  const p=body.clone().project(cam),look=tip.project(cam);
  cap={hero:xyz(H),thyra:xyz(W),yaw:H.rotation.y,camera:[...cam.position.toArray(),...cam.quaternion.toArray(),cam.fov],
   heroRig:take(H,['pelvis','spine_03','thigh_l','calf_l','foot_l','thigh_r','calf_r','foot_r','upperarm_l','upperarm_r']),
   thyraRig:take(W,['spine_03','neck_01','head','upperarm_l','hand_l']),
   head:head.quaternion.toArray(),neck:H.getObjectByName('neck_01').quaternion.toArray(),headOnScreen:p.toArray(),look:look.toArray()};
  if(paint){native(sc,cam);cap.canvas=renderer.domElement.toDataURL('image/png');}
 };
 const starts=[0];for(const l of SHIP_LINES176)starts.push(starts.at(-1)+l.duration);
 const times=[[5,2.39],[6,0],[6,1.12],[6,1.49],[6,1.85],[6,2.13],[6,2.44],[6,2.72],[6,3.09],[6,3.48],[6,9.98],[7,.03],[11,2.44]];
 const traces=[];
 for(const [cut,t] of times){
  paint=cut===6&&t===2.44;cap=null;
  a.t=8+starts[cut]+t;a.prev=v;shipRender176(a);
  if(!cap||a.i!==cut||!a.stage||a.castFailed)throw Error('wrong beat '+cut);
  traces.push([cut,t,a.t,a.start,a.caption.querySelector('p').textContent,cap]);
 }
 renderer.render=native;
 return {traces,starts,view:[innerWidth,innerHeight],loaded:!a.loading&&!a.castFailed};
})()"""

def qangle(a,b):
 return degrees(2*acos(min(1,abs(sum(x*y for x,y in zip(a,b))))))

def run():
 with ThreadingHTTPServer(('127.0.0.1',0),partial(Server,directory=ROOT)) as srv,sync_playwright() as w:
  Thread(target=srv.serve_forever,daemon=True).start()
  origin=f'http://127.0.0.1:{srv.server_port}/'
  args=['--no-sandbox','--disable-crash-reporter','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
  def runone(flag,cls='sovalye',reduced=False,automatic=False):
   b=w.chromium.launch(executable_path=os.environ.get('KM_CHROME') or os.environ.get('KM_CHROMIUM'),args=args)
   c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if reduced else 'no-preference',service_workers='block')
   c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and
           ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or '/assets/hareket/' in r.request.url or '/assets/intro/' in r.request.url or r.request.url.endswith(('medieval_wood_diff.webp','old_planks_02_diff.webp'))) else r.abort())
   c.route_web_socket('**/*',lambda ws:None)
   pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
   pg.route(origin+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8',headers={'Content-Security-Policy':"connect-src 'self' blob: data:"}))
   pg.add_init_script("""const rr421=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:rr421(cb);
    let seed=97123;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));
    localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
    Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
   pg.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=75000)
   ev=lambda s:pg.evaluate('s=>__cin421(s)',s)
   ev(f"renderer.compile=()=>{{}};SET.k21cin=false;SET.cin421={'true' if flag else 'false'}")
   pg.locator('#bNew').click();pg.locator('#cName').fill('Sahne Deneyi')
   card=pg.locator(f'#clsCards [data-cls="{cls}"]')
   pg.wait_for_function(f"""()=>typeof document.querySelector('#clsCards [data-cls="{cls}"]')?.onclick==='function'""")
   for _ in range(7):
    if ev(f"SELCLS==='{cls}'"):break
    card.evaluate('el=>el.click()');pg.wait_for_timeout(120)
   assert ev(f"SELCLS==='{cls}'")
   pg.locator('#cGo').click()
   pg.wait_for_function("""()=>__cin421("SHIP176.active?.stage&&!SHIP176.active.loading&&!SHIP176.active.castFailed")""",timeout=36000)
   pg.wait_for_timeout(500)
   result=ev(SAMPLES)
   assert result['loaded'] and any('Ağabeyim' in row[4] for row in result['traces'])
   # Escape/real skip and automatic ending use original 176 input/resume, not a test copy.
   if automatic:ev("SHIP176.active.t=121;SHIP176.active.prev=performance.now();shipRender176(SHIP176.active);true")
   else:pg.locator('#shipIntro176 .shipSkip176').click()
   pg.wait_for_function(f"""()=>__cin421("MODE==='play'&&P.cls==='{cls}'&&!SHIP176.active&&!SHIP176.pass&&P.intro27===1")""",timeout=24000)
   assert not errs and pg.locator('#shipIntro176').count()==0,errs
   c.close();b.close()
   print('421 start/render/finish',cls,flag,reduced,flush=True)
   return result
  x,y=runone(False),runone(True,automatic=True)
  xr,yr=runone(False,reduced=True),runone(True,reduced=True)
 def strip(s):
  return [[*row[:-1],{k:v for k,v in row[-1].items()if k!='canvas'}]for row in s['traces']]
 assert strip(xr)==strip(yr),'reduced motion motion slot must be exact no-op'
 peaks=[];hits=[];pics=[]
 for a,b in zip(x['traces'],y['traces']):
  assert a[:-1]==b[:-1],'caption/shot/elapsed changed'
  u,v=a[-1],b[-1]
  for k in ('hero','thyra','yaw','camera','heroRig','thyraRig'):
   assert u[k]==v[k],(a[0],a[1],k)
  if a[0]!=6 or not 1.22<a[1]<3.45333:
   assert all(u[k]==v[k] for k in ('head','neck','headOnScreen','look')),(a[0],a[1])
  else:
   assert max(abs(z) for z in v['headOnScreen'][:2])<1 and abs(v['headOnScreen'][2])<1, v['headOnScreen']
   peaks.append(qangle(u['head'],v['head']))
   hits.append(dist(u['look'][:2],v['look'][:2]))
  if 'canvas' in u:
   pics=[base64.b64decode(row['canvas'].split(',',1)[1]) for row in (u,v)]
   if os.environ.get('KM_IMAGE421'):
    for i,data in enumerate(pics):Path(f"{os.environ['KM_IMAGE421']}-{i}.png").write_bytes(data)
 assert max(peaks)>19 and max(peaks)<31 and max(hits)>.003,(peaks,hits)
 assert len(pics)==2 and all(q.startswith(b'\x89PNG\r\n\x1a\n') for q in pics) and pics[0]!=pics[1]
 print(f'421 real opening A/B: max head delta {max(peaks):.2f}°, max on-screen marker delta {max(hits):.4f} NDC; root, legs, guide, camera, captions, reduced motion, skip and auto enter unchanged.')
if __name__=='__main__':run()
