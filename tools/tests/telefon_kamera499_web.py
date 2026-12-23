"""Compare actual first normal camera frame on phone and iPad in Chromium."""
import json,math,os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
html=(root/'index.html').read_text(); end=html.rfind('})();')
page=html[:end]+'window.qa499=s=>eval(s);'+html[end:]
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
android='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
ipad='Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'
with sync_playwright() as pw,pw.chromium.launch(**opts) as b:
 for ua,size,phone in [(android,(851,393),True),(android+' KulMahzeniAndroid/1',(851,393),True),(ipad,(1024,768),False)]:
  c=b.new_context(viewport=dict(zip(('width','height'),size)),has_touch=True,is_mobile=True,user_agent=ua,service_workers='block')
  c.route('**/*',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8') if r.request.is_navigation_request() else r.abort())
  c.route_web_socket('**/*',lambda _:None)
  p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.add_init_script("const rf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:rf(cb);")
  p.goto('http://frame-test.invalid/?lang=tr',wait_until='domcontentloaded',timeout=45000)
  p.wait_for_function("()=>typeof qa499==='function'")
  data=p.evaluate("""()=>qa499(`(()=>{
   MODE='play';P=newPlayer('sovalye','Prova',0);P.x=8;P.z=11;Z=TOWN||{kind:'town'};
   mobLayout();resize();cam.zoom=1;cam.shake=0;cam.px=cam.pz=0;CLA.x=CLA.z=0;
   updateCamera(0,true);const a=camera.position.clone(),d=camera.getWorldDirection(new THREE.Vector3());
   const old=lensForPlay499;lensForPlay499=(v)=>v;updateCamera(0,true);lensForPlay499=old;
   const o=camera.position,od=camera.getWorldDirection(new THREE.Vector3());
   return [Math.hypot(a.y,a.z-P.z)/Math.hypot(o.y,o.z-P.z),Math.asin(-d.y)/Math.asin(-od.y),a.x-o.x,Math.atan2(d.x,-d.z)-Math.atan2(od.x,-od.z)];
  })()`)""")
  assert math.isclose(data[0],.85*1.14 if phone else 1,abs_tol=1e-9),data
  assert math.isclose(data[1],.90 if phone else 1,abs_tol=1e-9),data
  assert max(abs(data[2]),abs(data[3]))<1e-9,data
  assert not errors,errors
  print(('phone' if phone else 'iPad'),data,flush=True)
  c.close()
