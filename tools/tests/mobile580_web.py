"""Real Ashbelow entry and WebGL buffers, synthetic interval values only (not performance evidence)."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(os.getenv('ASH_ROOT',Path(__file__).resolve().parents[2]));html=(root/'index.html').read_text()
d=os.getenv('ASH_MOBILE_CANDIDATE')
js=''
if d:
 p=Path(d)
 js=(p/'580_mobil_olcum.js').read_text()
 html=html.replace('</head>','<style>'+(p/'580_mobil_olcum.css').read_text()+'</style></head>',1)
ix=html.rfind('})();')
html=html[:ix]+js+"\nwindow.mobileQA580=s=>eval(s);"+html[ix:]
u='http://127.0.0.1:37580/'
ops={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):ops['executable_path']=os.environ['KM_CHROMIUM']
profiles=[
 ('android',851,393,3,'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/133.0 Mobile Safari/537.36'),
 ('tablet-touch',1194,834,2,'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1')]
with sync_playwright() as w,w.chromium.launch(**ops) as b:
 for label,W,H,S,ua in profiles:
  c=b.new_context(viewport={'width':W,'height':H},screen={'width':W,'height':H},is_mobile=True,has_touch=True,device_scale_factor=S,user_agent=ua,service_workers='block')
  c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==u else r.abort())
  c.route_web_socket('**/*',lambda _:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
  p.goto(u,wait_until='domcontentloaded',timeout=55000);p.wait_for_function("typeof mobileQA580==='function'")
  ev=lambda s:p.evaluate('s=>mobileQA580(s)',s)
  r=ev("""(()=>{P=newPlayer('sovalye','QA');MODE='play';fgApply();
   const ok=prfStart25(10);ROTA260.buf.set([8,16,16,20,22,33,41,50]);ROTA260.n=8;
   const result=prfStop25();const gl=renderer.getContext();return [ok,result.device580,[gl.drawingBufferWidth,gl.drawingBufferHeight],prfText25(result)];})()""")
  assert r[0] and r[1],r
  d=r[1]
  assert d['end']['device']==label and d['end']['nativeDpr']==S,d
  assert d['end']['buffer']==r[2] and all(n>0 for n in r[2]),r
  assert d['cadence']['n']==8 and (d['cadence']['p50'],d['cadence']['p95'],d['cadence']['p99'])==(20,50,50),d
  z=p.locator('#rcO .prf25 pre')
  assert z.count()==1 and 'WebGL' in z.inner_text() and 'p50/p95/p99' in z.inner_text(),r
  assert z.evaluate('e=>getComputedStyle(e).whiteSpace')=='pre-wrap'
  assert not errs,errs
  print(label,d,flush=True)
  c.close()
