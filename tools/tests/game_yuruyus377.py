#!/usr/bin/env python3
"""Offline real town entry: same-frame GLB A/B against the unmodified body layer.
Run tools/build.py --check first. KM_CHROMIUM optionally selects the executable."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import base64,json
import os,sys,threading
import numpy as np
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(root/'tools'))
from mocap_yuruyus377 import extract,build

page=(root/'index.html').read_text()
i=page.rfind('})();')
source=(root/'src/js/x/377_sovalye_yuruyus_klip.js').read_text().strip()
assert i>=0 and source and page.count(source)==1, 'Rebuild first: python3 tools/build.py --check'
page=page[:i]+'window.__town370=s=>eval(s);'+page[i:]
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

 # Use two real game loads; only the experimental module is absent in the control.
 profile=os.environ.get('KM_PROFILE377','mid')
 for patched in (False,True):
  html=page if patched else page.replace(source,'')
  b=w.chromium.launch(**opts)
  print('Knight walk',profile,patched,flush=True)
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and (os.environ.get('KM_IMAGE377') or '/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or '/assets/hareket/' in r.request.url or '/assets/anim/q_' in r.request.url) else r.abort())
  # Never connect or forward WS. Synchronously calling socket.close() from
  # the Playwright route races browser.close() while the lobby is retrying.
  c.route_web_socket('**/*',lambda ws:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,headers={'Content-Security-Policy':"connect-src 'self' blob: data:"},content_type='text/html; charset=utf-8'))
  p.add_init_script("""const realRAF=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:realRAF(cb);
  let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  window.addEventListener('click',e=>{if(e.target.closest?.('#cGo'))seed=7;},true);
  window.frameRand=v=>seed=v;window.fixtureRandom=()=>seed=83;localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');"""%(profile if profile!="reduce" else "mid"))
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=40000)
  if os.environ.get('KM_IMAGE377'): p.evaluate('window.want377=true')
  ev=lambda s:p.evaluate('s=>__town370(s)',s)
  ev("renderer.compile=()=>{};SET.k21cin=false;true")
  p.locator('#bNew').click();p.locator('#cName').fill('Taro')
  cls='sovalye'
  card=p.locator('#clsCards [data-cls="%s"]'%cls)
  p.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="%s"]')?.onclick==='function'"""%cls)
  for _ in range(5):
   if ev("SELCLS==='%s'"%cls):break
   card.evaluate('el=>el.click()');p.wait_for_timeout(120)
  assert ev("SELCLS==='%s'"%cls)
  p.locator('#cGo').click()
  ready="MODE==='play'&&!SHIP176.active"
  for _ in range(45):
   if ev(ready):break
   actor=p.locator('#shipIntro176 .shipSkip176')
   if actor.is_visible():actor.evaluate('el=>el.click()')
   elif p.locator('#cGo').is_visible():p.locator('#cGo').evaluate('el=>el.click()')
   p.wait_for_timeout(200)
  assert ev(ready),ev("[MODE,SHIP176.active]")
  p.wait_for_function("""()=>__town370("P.cls==='%s'&&!!P.rig.kg170&&MODE==='play'")"""%cls,timeout=40000)
  assert ev("bank173('%s').p.then(d=>!!d)"%cls)
  p.wait_for_function("""()=>__town370("klip125.ok && !!P.rig.kg170")""",timeout=40000)

  metrics=ev("""(()=>{
   if(Z.kind!=='town')throw Error('expected town');
   fixtureRandom();TIMERS.length=0;
   P.x=window.want377?28.5:4.5;P.z=window.want377?33.5:14.5;for(let z=6;z<=16;z++)for(let x=3;x<=5;x++)Z.grid[z*Z.W+x]=0;
   let clock=2000;Object.defineProperty(performance,'now',{value:()=>clock,configurable:true});
   T=1;last=clock;
   const tick=()=>{
    const dt=1/60;T+=dt;last=clock+=1000*dt;window.frameRand(Math.round(T*60));
    updatePlayer(dt);updateTimers(dt);updatePlayerVisual(dt);
    const r=P.rig;u170(r);
    if(r.kg170.gp0)for(const g of r.kg170.gp0)g[0].position.copy(g[1]);
   };
   for(let i=0;i<20;i++)tick();
   const r=P.rig,K=r.kg170,names=['pelvis','spine_03','head','upperarm_r','lowerarm_r','upperarm_l','thigh_l','calf_l','foot_l','thigh_r','calf_r','foot_r'];
   const bones=names.map(n=>K.bones.find(e=>e.n===n).b);
   const temp=new THREE.Vector3(), rows=[],shots=[];let use;
   if(window.want377)renderer.setSize(851,393,false);
   for(const [phase,n]of [['idle',105],['walk',120],['stop',110]]){
    if(phase==='walk')INP.joy={id:377,vx:0,vy:-.43};
    if(phase==='stop')INP.joy=null;
    for(let f=0;f<n;f++){
     tick();K.s.updateMatrixWorld(true);use=typeof FULLWALK377!=='undefined'?FULLWALK377.mix:0;
     const sole=K.sole.map(o=>temp.copy(o.fl).applyMatrix4(o.f.matrixWorld).toArray());
     const ground=K.sole.map(o=>temp.copy(o.kl).applyMatrix4(o.k.matrixWorld).toArray());
     if(window.want377&&phase==='walk'&&[38,52,66,83].includes(f)){
      updateCamera(.016,true);renderer.render(scene,camera);shots.push([f,renderer.domElement.toDataURL('image/png')]);
     }
     rows.push({phase,f,use,idleWeight:K.idle375?.weight||0,state:[P.x,P.z,P.moving,P.face,klip125.u],skin:bones.map(o=>o.quaternion.toArray()),sole,ground,
      grip:r.weapon.parent===r.chest,shield:r.shield?.visible??false});
    }
   }
   return {rows,shots,low:LOW,reduce:KOR182.reduce.matches,allocated:typeof FULLWALK377!=='undefined'&&!!FULLWALK377.table};
  })()""")
  out=Path(os.environ.get('KM_RESULT377','/tmp/knight-377'));out.mkdir(exist_ok=True)
  for frame,data in metrics.pop('shots'):
   (out/f'actual-{profile}-{int(patched)}-{frame}.png').write_bytes(base64.b64decode(data.split(',',1)[1]))
  if profile in ('low','reduce'):assert not metrics['allocated'] and not any(x['use'] for x in metrics['rows'])
  (out/f'{profile}-{int(patched)}.json').write_text(json.dumps(metrics))
  print(len(metrics['rows']),sum(x['use']>.99 for x in metrics['rows']),errs,flush=True)
  assert not errs,errs
  c.close(); b.close()

 if not os.environ.get('KM_IMAGE377'):
  baseline,new=([*json.loads((out/f'{profile}-{i}.json').read_text())['rows']] for i in (0,1))
  assert all(a['state'][:-1]==b['state'][:-1] and a['grip']==b['grip'] and a['shield']==b['shield']
             for a,b in zip(baseline,new)),profile
  if profile not in ('low','reduce'):
   wave=build(extract()); calibrated=[i for i,x in enumerate(new) if x['phase']=='walk' and x['use']>.99]
   assert len(calibrated)>88
   assert max((min(x['idleWeight'],x['use']) for x in new),default=0)<.075
   def measure(rows):
    u=np.array([rows[i]['state'][-1]for i in calibrated])
    c=np.array(wave['contact'])[np.floor(((u+wave['phase'])%1)*40).astype(int)]>925
    v=np.array([rows[i]['sole']for i in calibrated]); g=np.array([rows[i]['ground']for i in calibrated])
    d=np.linalg.norm(np.diff(v,axis=0)[:,:,[0,2]],axis=-1)
    support=d[c[:-1]&c[1:]]
    s=np.argmin(v[:,:,1],axis=1);mask=s[1:]==s[:-1];low=d[np.arange(len(d))[mask],s[:-1][mask]]
    return np.array([np.quantile(support,.95),np.quantile(low,.95),np.max(low),np.abs((v-g)[:,:,1]).mean()])
   a,b=measure(baseline),measure(new)
   print('support p95, lowest foot p95/max, floor alignment:',a.round(4),'→',b.round(4),flush=True)
   assert b[0]<.012 and b[0]<a[0]*.7 and b[1]<a[1] and b[2]<.115 and b[3]<=a[3]+.004, (a,b)
