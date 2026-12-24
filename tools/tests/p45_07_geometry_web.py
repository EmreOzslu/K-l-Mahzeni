#!/usr/bin/env python3
"""Native loaded pure 46/65 generators. Local only, no account or network.
KM_CHROMIUM=/path/chromium python tools/tests/p45_07_geometry_web.py BASE CANDIDATE
"""
import os,sys,json,threading,http.server,functools
from pathlib import Path
from playwright.sync_api import sync_playwright
if len(sys.argv)!=3: raise SystemExit('Usage: p45_07_geometry_web.py BASE CANDIDATE')
sys.path.insert(0,str(Path(sys.argv[2]).resolve()/'tools/tests'))
import p45_reconcile_paired96_web as m
JS=r"""(()=>{
const b64=a=>{let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s);};
const snap=z=>JSON.stringify(z,(_k,v)=>ArrayBuffer.isView(v)?{type:v.constructor.name,bytes:b64(new Uint8Array(v.buffer,v.byteOffset,v.byteLength))}:v instanceof Set?Array.from(v):v);
const runSeed=(seed,fn)=>{let calls=0;seeded(seed,()=>{const p=Math.random;Math.random=()=>{calls++;return p();};try{fn()}finally{Math.random=p;}});return calls;};
const maps=[],regions=[],floors=[1,6,11,16,21,26,31,36,41,46,51,56,5,10,25,35];
for(let i=0;i<floors.length;i++){const floor=floors[i],seed=8101+i*1377,z={kind:'dungeon',floor,seed,id:seed,act:Math.floor((floor-1)/50),pil:new Set(),boss:i===14||i===15},info=region9(z);z.reg9=info;const calls=runSeed(seed,()=>{if(z.boss)bossGen9(z,info);else if(info.last)bigGen9(z,info);else if(info.T.lg){LGEN[info.T.lg](z);z.layout=info.T.lg;}else singleGen9(z,info);});z.exitIt={x:z.exitRoom.cx+.5,z:z.exitRoom.cy+.5};maps.push(z);regions.push({calls,map:snap(z)});}
for(let i=0;i<6;i++){const W=70+i*7,H=64+i*9,g=new Uint8Array(W*H),r=mulberry(889+i*77),rooms=[],pil=new Set(),tr9=new Uint8Array(W*H),hs9=new Set();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x;g[k]=x<2||y<2||x>=W-2||y>=H-2||r()<(i%3===0?.04:i%3===1?.4:.7)?1:0;if(g[k]&&r()<.05)pil.add(k);if(g[k]&&r()<.03)hs9.add(k);if(g[k]&&r()<.4)tr9[k]=1;}for(let j=0;j<8;j++){const x=4+j%4*Math.floor((W-8)/4)+(j===5&&i%2===0?.25:0),y=4+Math.floor(j/4)*Math.floor((H-8)/2),w=12+i%5,h=14+i%3;rooms.push({x,y,w,h,cx:x+w/2,cy:y+h/2,circ:j===3,pool:j===6});}maps.push({W,H,grid:g,rooms,pil,tr9,hs9,seed:880+i,floor:i+1,act:0,layout:'rooms',start:{x:8.5,z:8.5},exitIt:{x:W-8.5,z:H-8.5}});}
for(const [W,H] of [[1,8],[8,1],[4,4],[5,5]]){const g=new Uint8Array(W*H);g[1]=1;maps.push({W,H,grid:g,rooms:[],pil:new Set(),seed:4,floor:1,act:0});}
const widths=[],terrain=[],maze=[];
for(const z0 of maps){const z=structuredClone(z0),ratio=wide46(z),n=widen46(z);widths.push({ratio,n,state:snap(z),after:wide46(z)});}
for(let i=0;i<12;i++){const z={pil:new Set()},calls=runSeed(123+i*777,()=>mazeW46(z));maze.push({calls,state:snap(z)});}
for(const z0 of maps){const z=structuredClone(z0);smGen65(z);terrain.push({h:b64(new Uint8Array(z.h10.buffer)),v:b64(new Uint8Array(z.v65.buffer)),st:{...AR65.st}});}
const benchMaps=maps.filter(z=>z.W>5&&z.H>5);
function bench(){let st=0;const t=performance.now();const out=[];for(let j=0;j<2;j++)for(const z of benchMaps){smGen65(z);out.push([z.h10,z.v65,{...AR65.st}]);st+=AR65.st.max;}
 const ms=performance.now()-t;let h=2166136261;for(const q of out)for(let k=0;k<2;k++)for(const v of new Uint8Array(q[k].buffer))h=Math.imul(h^v,16777619);return{ms,st,hash:h>>>0};}
bench();bench();bench();const times=Array.from({length:7},bench);
return{regions,widths,terrain,maze,times};
})()"""
def run(b,root):
 with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=root)) as srv:
  threading.Thread(target=srv.serve_forever,daemon=True).start()
  origin=f'http://127.0.0.1:{srv.server_port}/'
  ctx=b.new_context(viewport={'width':640,'height':360},device_scale_factor=1,service_workers='block')
  ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket('**/*',lambda _:None)
  page=ctx.new_page();page.set_default_timeout(120000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script(m.START)
  page.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000);page.wait_for_function("()=>typeof __ev==='function'",timeout=120000)
  r=page.evaluate('s=>__ev(s)',JS);ctx.close();assert not errors,errors
  import base64
  print(json.dumps({'regions':len(r['regions']),'regionRng':sum(q['calls'] for q in r['regions']),'widths':len(r['widths']),'widened':sum(q['n'] for q in r['widths']),'maze':len(r['maze']),'mazeRng':sum(q['calls'] for q in r['maze']),'heightFields':len(r['terrain']),'heightBytes':sum(len(base64.b64decode(q['h']))+len(base64.b64decode(q['v'])) for q in r['terrain']),'times':r['times'],'pageerrors':errors}),flush=True)
  return r
with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 a=run(b,Path(sys.argv[1]).resolve());c=run(b,Path(sys.argv[2]).resolve())
 for k in ('regions','widths','terrain','maze'): assert a[k]==c[k],k
 assert [(q['st'],q['hash']) for q in a['times']]==[(q['st'],q['hash']) for q in c['times']]
 from statistics import median
 print('PASS actual loaded 46/65 state/RNG/height bytes; native warm terrain median',median(q['ms'] for q in a['times']),'->',median(q['ms'] for q in c['times']),flush=True)
