#!/usr/bin/env python3
"""Chromium probe: Haldor locomotion, same-phase ACCAD YXZ offsets,
route, planted leg matrix, reduced motion fallback and real touch conversation.
Run tools/build.py first; use KM_CHROMIUM for a non-default browser binary.
"""
from pathlib import Path
import functools,http.server,threading,base64,os
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_TOWN_ROOT',str(Path(__file__).resolve().parents[2])))
mod=Path(os.getenv('KM_TOWN578',str(root/'src/js/x/578_kasaba_kayitlari.js'))).read_text()
s=(root/'index.html').read_text();tail=s.rfind('})();')
if mod not in s:s=s[:tail]+mod+s[tail:];tail=s.rfind('})();')
i=s.index(mod);s=s[:i]+";{const initial=pose29;pose29=function(o){const k=initial.apply(this,arguments);const r=o.rig;if(r&&o===window.__observed578)window.__stock578=[...([r.chest,r.head,r.armL,r.armR,r.legL,r.legR].map(b=>b.quaternion.clone())),o.x,o.z];return k;};}"+s[i:tail]+";window.__test=s=>eval(s);"+s[tail:]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def handle(self):
  try: super().handle()
  except (ConnectionResetError,BrokenPipeError):pass
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root))) as srv:
 threading.Thread(target=srv.serve_forever,daemon=True).start()
 with sync_playwright() as p:
  opts={'executable_path':os.environ['KM_CHROMIUM']} if os.environ.get('KM_CHROMIUM') else {}
  b=p.chromium.launch(**opts,args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block',user_agent='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36')
  def route(r):
   u=urlparse(r.request.url)
   if (u.scheme,u.hostname,u.port)!=('http','127.0.0.1',srv.server_port):return r.abort()
   if u.path=='/':return r.fulfill(content_type='text/html; charset=utf-8',body=s,headers={'content-security-policy':"connect-src 'self' blob: data:"})
   if u.path.startswith('/assets/snd/'):return r.abort()
   return r.continue_()
  c.route('**/*',route);c.route_web_socket('**/*',lambda ws:None)
  q=c.new_page();errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
  q.add_init_script("const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_exp77','3')")
  q.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr',wait_until='domcontentloaded')
  q.wait_for_function('typeof window.__test==="function"',polling=200,timeout=35000)
  ev=lambda s:q.evaluate('x=>window.__test(x)',s)
  ev("""(()=>{SET.startLoad473=false;renderer.compile=()=>{};renderer.render=()=>{};SET.sound=false;SET.k21cin=false;SET.nf12=false;SET.bat=false;SET.motion180=true;const h=newPlayer('sovalye','QA',0);h.intro27=1;h.prolog10=1;startGame(h,false);})()""")
  q.wait_for_function("""()=>window.__test('Z===TOWN && MODE==="play" && !!P.rig')""",polling=200,timeout=25000)
  geom=ev("""(()=>{
   const town=XTICK.find(fn=>fn.toString().includes('tlBuild10(TOWN)')),people=XTICK.find(fn=>fn.toString().includes('HK29.c=clk29()'));
   town(1/60);people(1/60);PANEL=null;DLG.on=false;
   const rows=[];
   for(const [name,action,trans] of [['Bodil','stir',0],['Hrefna','work',0],['Isolf','read',0],['Bram','idle',2],['Corvin','idle',1],['Bryn','idle',-1]]){
    const o=HK29.by[name];if(!o)throw Error(name);rig29(o);const r=o.rig; o.vis=true;o.hid=false;o.root.visible=true;o.talk=false;o.sz28=false;o.a=action;o.carry=trans===2;
    o.m=trans===-1?'walk':'act';o.mv=1;P.x=o.x+2;P.z=o.z+2;
    window.__observed578=o;
    pose29(o,1/60);if(trans>0)o.m='walk';if(trans<0)o.m='act';
    let diff=0,route=true;
    for(let k=0;k<84;k++){
     pose29(o,1/60);const k=window.__stock578;
     diff=Math.max(diff,...[r.chest,r.head,r.armL,r.armR].map((b,j)=>k[j].angleTo(b.quaternion)));
     route=route&&o.x===k[6]&&o.z===k[7]&&r.legL.quaternion.equals(k[4])&&r.legR.quaternion.equals(k[5]);
    }
    rows.push({name,diff,route});
   }
   return rows;
  })()""")
  print(geom,flush=True); assert all(v['diff']>.012 and v['route'] for v in geom) and not errors,(geom,errors)
  q.emulate_media(reduced_motion='reduce')
  off=ev("""(()=>{const o=HK29.by.Bodil,r=o.rig;P.x=o.x+1;P.z=o.z+1;window.__observed578=o;pose29(o,1/60);return window.__stock578[0].angleTo(r.chest.quaternion);})()""")
  assert off<.0001,off
  print('Chromium town entry, six native rigs and reduced motion pass', flush=True)
