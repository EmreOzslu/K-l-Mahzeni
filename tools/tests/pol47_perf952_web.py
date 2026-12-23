"""Measure real town interaction eligibility work, same native target/action/path checks."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
root=Path(__file__).resolve().parents[2]
html=(root/'index.html').read_text();i=html.rfind('})();');assert i>0
html=html[:i]+'window.qa952=s=>eval(s);'+html[i:]
url='http://127.0.0.1:37952/?lang=tr'
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as pw,pw.chromium.launch(**opts) as b,b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block') as c:
 c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
 c.route_web_socket('**/*',lambda _:None)
 p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)))
 p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
 p.goto(url,wait_until='domcontentloaded',timeout=90000);p.wait_for_function("typeof qa952==='function'")
 report=p.evaluate("""()=>qa952(`(()=>{
  const safe=SEC952.safe;
  function oldChoose(native,z,p,clear){
   if(!native||!safe(native)||!z?.inter||!p||p.dead||!z.inter.includes(native))return native;
   const x=native.x-p.x,y=native.z-p.z,dd=Math.hypot(x,y);if(dd<.12||dd>=native.r)return native;
   const fx=Math.sin(p.face||0),fz=Math.cos(p.face||0),f0=(x*fx+y*fz)/dd;let best=null,score=-Infinity;
   for(const it of z.inter){if(it===native||!safe(it)||!Number.isFinite(it.r)||it.r<=0)continue;
    const dx=it.x-p.x,dz=it.z-p.z,lim=Math.min(it.r,dd+.48);if(Math.abs(dx)>=lim||Math.abs(dz)>=lim)continue;
    const q=dx*dx+dz*dz;if(q>=lim*lim||q<.0144)continue;const d=Math.sqrt(q),f=(dx*fx+dz*fz)/d;
    if(f<.80||f-f0<.52)continue;const k=f-d*.24;if(k>score){score=k;best=it;}}
   if(!best||!clear(p.x,p.z,best.x,best.z))return native;return best;
  }
  const saved={mode:MODE,z:Z,x:P.x,y:P.z,face:P.face,dead:P.dead,on:SET.akilli952};
  MODE='play';Z=TOWN;P.dead=false;const z=Z,cases=[],original=[];
  for(const it of Z.inter.filter(safe))for(const ang of [0,Math.PI/2,Math.PI,Math.PI*1.5])for(const face of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
   P.x=it.x-Math.sin(ang)*Math.min(.8,it.r*.6);P.z=it.z-Math.cos(ang)*Math.min(.8,it.r*.6);P.face=face;SET.akilli952=false;
   const native=nearestInter();if(native&&safe(native)&&Z.inter.includes(native))cases.push({native,x:P.x,z:P.z,face});
  }
  let n=0,old=0,now=0,rays0=0,rays1=0,alt=0,errors=0;
  for(const it of z.inter){const d=Object.getOwnPropertyDescriptor(it,'used');if(d&&!d.configurable)continue;
   const val=it.used;original.push([it,d]);Object.defineProperty(it,'used',{configurable:true,enumerable:d?.enumerable??true,get(){n++;return val}});}
  try{for(const q of cases){const a={x:q.x,z:q.z,face:q.face,dead:false};
    n=0;const r0=oldChoose(q.native,z,a,(...v)=>{rays0++;return walkLine(...v)});old+=n;
    n=0;const r1=SEC952.choose(q.native,z,a,(...v)=>{rays1++;return walkLine(...v)});now+=n;
    if(r0!==r1||r0?.act!==r1?.act)errors++;if(r1!==q.native)alt++;
   }
  }finally{for(const [it,d] of original)if(d)Object.defineProperty(it,'used',d);else delete it.used;
   MODE=saved.mode;Z=saved.z;P.x=saved.x;P.z=saved.y;P.face=saved.face;P.dead=saved.dead;SET.akilli952=saved.on;}
  return {inter:z.inter.length,cases:cases.length,old,now,rays0,rays1,alt,errors};
 })()`)""")
 assert report['inter']>10 and report['cases']>=80,report
 assert report['errors']==0 and report['rays0']==report['rays1'] and report['now']<report['old']*.5,report
 assert not err,err
 print(json.dumps(report),flush=True)
