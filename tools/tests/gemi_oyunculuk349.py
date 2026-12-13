#!/usr/bin/env python3
"""Chromium integration on the generated game: KM_CHROME=… python tools/tests/gemi_oyunculuk349.py."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import math
import os
import re
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[2]

class Server(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
 def copyfile(self,src,sink):
  try: super().copyfile(src,sink)
  except (BrokenPipeError,ConnectionResetError): pass

RUN="""(()=>{
 const a=SHIP176.active;
 const old=renderer.render.bind(renderer),pick=(r,k)=>r.getObjectByName(k),rot=(r,...nn)=>nn.map(n=>pick(r,n).quaternion.toArray());
 const xyz=o=>o.getWorldPosition(new THREE.Vector3()).toArray();
 let cap=null;
 renderer.render=function(sc,cam){
  const H=pick(sc,'Ship Hero'),W=pick(sc,'Thyra · Harbour Guide');
  if(!H||!W)return old(sc,cam);
  sc.updateMatrixWorld(true);
  let face=null;W.traverse(o=>{if(o.isSkinnedMesh&&o.morphTargetInfluences?.length===7)face=o.morphTargetInfluences.slice()});
  cap={hero:xyz(H),thyra:xyz(W),hYaw:H.rotation.y,wYaw:W.rotation.y,camera:cam.position.toArray(),
  heroLeg:rot(H,'thigh_l','calf_l','foot_l','thigh_r','calf_r','foot_r'),
  thyraLeg:rot(W,'thigh_l','calf_l','foot_l','thigh_r','calf_r','foot_r'),
  heroAct:rot(H,'spine_03','neck_01','head'),thyraAct:rot(W,'spine_03','neck_01','head','lowerarm_l','hand_l'),
  hand:xyz(pick(W,'hand_l')),shoulder:xyz(pick(W,'upperarm_l')),foot:xyz(pick(W,'foot_l')),face};
  if (window.paint349) old(sc,cam);
 };
 const starts=[0];for(const line of SHIP_LINES176)starts.push(starts[starts.length-1]+line.duration);
 const go=(t,i)=>{
  const l=SHIP_LINES176[i],at=t-starts[i];a.stage.render({time:t,beat:l.beat,shot:l.shot,index:i,elapsed:at,phase:at/l.duration,mouth:.21,speaking:true,voiced:false});return cap;
 };
 const intro=[0,1.17,1.55,1.98,2.30,2.55,2.85,3.24,3.54,3.9,4.42,4.82,5.3,7.6,9.99];
 const edges=[4.99,5.01,11.99,12.01,14.13,14.16,17.99,18.01,19.13,19.15,66.99,67.01,76.99,77.01];
 const scene=Object.fromEntries(edges.map(t=>[t,go(t,Math.max(0,starts.findIndex(x=>t<x)-1))]));
 const samples=intro.map(t=>go(starts[8]+t,8));
 a.t=8+starts[8]+2.30;a.prev=performance.now();window.paint349=true;shipRender176(a);window.paint349=false;
 return {scene,samples,intro,starts,caption:a.caption.querySelector('p').textContent,loaded:!a.loading&&!a.castFailed};
})()"""

def close(a,b,tol=1e-8):
 return len(a)==len(b) and all(abs(x-y)<tol for x,y in zip(a,b))

def delta(x,y):
 return max(abs(a-b) for a,b in zip(x,y))

def anim_delta(x,y):
 return max(delta(a,b) for a,b in zip(x,y))

def main():
 html=(ROOT/'index.html').read_text()
 # Neutralize only this addition; image, other actor takes and build remain exactly alike.
 base,n=re.subn(r'const introducing=i===8&&!reducedMotion;', 'const introducing=false;', html)
 assert n==1
 with ThreadingHTTPServer(('127.0.0.1',0),partial(Server,directory=ROOT)) as srv, sync_playwright() as w:
  Thread(target=srv.serve_forever,daemon=True).start()
  origin=f'http://127.0.0.1:{srv.server_port}/'
  def load(content, reduced, automatic):
   b=w.chromium.launch(executable_path=os.environ.get('KM_CHROME'),args=['--no-sandbox','--disable-crash-reporter','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
   c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if reduced else 'no-preference',service_workers='block')
   c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
   c.route_web_socket('**/*',lambda s:s.close())
   pg=c.new_page();errors=[];pg.on('pageerror',lambda err:errors.append(str(err)))
   q=content.rfind('})();')
   test=content[:q]+'window.__qm349=s=>eval(s);'+content[q:]
   pg.route(origin+'?lang=tr',lambda r:r.fulfill(body=test,content_type='text/html; charset=utf-8'))
   pg.add_init_script("""const rr349=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:rr349(cb);
   let u349=97123;Math.random=()=>((u349=Math.imul(1664525,u349)+1013904223>>>0)/4294967296);
   localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));
   localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
   Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
   pg.goto(origin+'?lang=tr',wait_until='domcontentloaded')
   ev=lambda s: pg.evaluate('s=>__qm349(s)',s)
   ev("renderer.compile=()=>{};SET.k21cin=false")
   pg.locator('#bNew').click();pg.locator('#cName').fill('Sahne Deneyi')
   card=pg.locator('#clsCards [data-cls="avci"]')
   pg.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="avci"]')?.onclick==='function'""")
   for _ in range(7):
    if ev("SELCLS==='avci'"):break
    card.evaluate('el=>el.click()');pg.wait_for_timeout(130)
   assert ev("SELCLS==='avci'")
   pg.locator('#cGo').click()
   pg.wait_for_function("""()=>__qm349("SHIP176.active?.stage&&!SHIP176.active.loading&&!SHIP176.active.castFailed")""",timeout=32000)
   report=ev(RUN)
   assert 'adım Thyra' in report['caption'] and report['loaded']
   if automatic:
    ev("SHIP176.active.t=121;SHIP176.active.prev=performance.now();shipRender176(SHIP176.active);true")
   else:
    pg.locator('#shipIntro176 .shipSkip176').click()
   pg.wait_for_function("""()=>__qm349("MODE==='play'&&P.cls==='avci'&&!SHIP176.active&&!SHIP176.pass&&P.intro27===1")""",timeout=25000)
   assert pg.locator('#shipIntro176').count()==0 and not errors,errors
   c.close();b.close()
   return report
  normal=load(base,False,False)
  act=load(html,False,True)
  reduce=load(html,True,False)
  quiet=load(base,True,False)
 # Camera cuts, actor positions, and leg paths unchanged.
 assert normal['scene']==act['scene'], 'existing cut continuity changed'
 for i,(a,c) in enumerate(zip(normal['samples'],act['samples'])):
  for name in ['hero','thyra','hYaw','wYaw','camera','heroLeg','thyraLeg','foot']:
   assert a[name]==c[name],(i,name)
  for k in range(7):
   if k!=5: assert abs(a['face'][k]-c['face'][k])<1e-8,(i,k)
 assert quiet==reduce, 'reduced motion must be exact'
 assert normal['samples'][0]==act['samples'][0] and normal['samples'][-1]==act['samples'][-1]
 # Eye movement leads, left palm reaches on the name, hero answers after the guide.
 x=normal['samples']; y=act['samples']
 eye=next(t for t,a,c in zip(act['intro'],x,y) if abs(a['face'][5]-c['face'][5])>.05)
 chest=next(t for t,a,c in zip(act['intro'],x,y) if delta(a['thyraAct'][0],c['thyraAct'][0])>.025)
 palm=math.dist(x[4]['hand'],y[4]['hand'])
 hand_to_body=math.dist(y[4]['hand'],y[4]['shoulder'])
 nod=next(t for t,a,c in zip(act['intro'],x,y) if anim_delta(a['heroAct'],c['heroAct'])>.02)
 assert eye<chest<nod and palm>.10 and hand_to_body>.14,(eye,chest,palm,hand_to_body,nod)
 print(f'Four mobile new-game starts; 14 boundary snapshots and 15 speech samples / start. Eye {eye:.2f}s → torso {chest:.2f}s → hero {nod:.2f}s, palm displacement {palm:.3f}. Reduced motion, legs, camera and root unchanged. Skip and automatic end enter play.')
if __name__=='__main__': main()
