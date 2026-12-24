#!/usr/bin/env python3
"""Chromium native pure region/terrain proof; local synthetic fixtures only.
KM_CHROMIUM=/path/chrome python tools/tests/p45_06_geometry_web.py BASE CANDIDATE
"""
import os,sys,json,threading,http.server,functools
from pathlib import Path
from playwright.sync_api import sync_playwright
if len(sys.argv)!=3: raise SystemExit('Usage: p45_06_geometry_web.py BASE CANDIDATE')
sys.path.insert(0,str(Path(sys.argv[2]).resolve()/'tools/tests'))
import p45_reconcile_paired96_web as m
JS=r"""(()=>{
const b64=a=>{let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s);};
const snap=z=>JSON.stringify(z,(_k,v)=>ArrayBuffer.isView(v)?{type:v.constructor.name,bytes:b64(new Uint8Array(v.buffer,v.byteOffset,v.byteLength))}:v instanceof Set?Array.from(v):v);
const runSeed=(seed,fn)=>{let calls=0;seeded(seed,()=>{const prev=Math.random;Math.random=()=>{calls++;return prev();};try{fn();}finally{Math.random=prev;}});return calls;};
const floors=[1,6,11,16,21,26,31,36,41,46,51,56,5,10,25,35];
const specs=floors.map((floor,i)=>({floor,seed:6001+i*1597,boss:i===14||i===15}));
function region(spec){const z={kind:'dungeon',...spec,id:spec.seed,pil:new Set(),act:0};const info=region9(z);z.reg9=info;const calls=runSeed(spec.seed,()=>{if(spec.boss)bossGen9(z,info);else if(info.last)bigGen9(z,info);else if(info.T.lg){LGEN[info.T.lg](z);z.layout=info.T.lg;}else singleGen9(z,info);});return{z,calls};}
const rs=specs.map(region),p=rs.map(q=>({state:snap(q.z),calls:q.calls,cells:q.z.grid.length}));
const types=[['erode'],['chasm'],['erode','chasm'],['alcove','pit','island','dais']];
const temp=rs.map(q=>q.z);
for(let i=0;i<6;i++){const W=88+i*4,H=82+i*3,grid=new Uint8Array(W*H).fill(1),rng=mulberry(883+i*45),rooms=[];for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++)grid[y*W+x]=rng()<.2?1:0;
for(let j=0;j<12;j++){const x=5+(j%4)*Math.floor((W-10)/4)+(j===5&&i%2===0?.25:0),y=5+Math.floor(j/4)*Math.floor((H-10)/3),w=18+i%4,h=17+i%3;rooms.push({x,y,w,h,cx:x+w/2,cy:y+h/2,pool:j===7&&i%2===0});}temp.push({W,H,grid,rooms,pil:new Set([W*5+8]),exitRoom:rooms.at(-1),id:770+i,seed:880+i});}
function terrain(z0,ter){const z=structuredClone(z0),calls=runSeed(z.seed||1,()=>terrain5(z,{ter}));return{z,calls};}
const tr=[];for(const z0 of temp)for(const t of types){const q=terrain(z0,t);tr.push({state:snap(q.z),calls:q.calls,cells:q.z.grid.length});}
function bench(){const start=performance.now();let sum=0;for(let i=0;i<4;i++)for(const z0 of temp){const q=terrain(z0,['erode','chasm']);sum+=q.z.void5.size+q.calls;}return {ms:performance.now()-start,sum};}
bench();bench();return{regions:p,terrains:tr,times:Array.from({length:7},bench)};
})()"""
def run(b,root):
 with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=root)) as srv:
  threading.Thread(target=srv.serve_forever,daemon=True).start()
  origin=f'http://127.0.0.1:{srv.server_port}/'
  ctx=b.new_context(viewport={'width':640,'height':360},device_scale_factor=1,service_workers='block')
  ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket('**/*',lambda _:None)
  page=ctx.new_page();page.set_default_timeout(120000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script(m.START)
  page.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000);page.wait_for_function("()=>typeof __ev==='function'",timeout=120000)
  result=page.evaluate('s=>__ev(s)',JS);ctx.close();assert not errors,errors
  print(json.dumps({'regions':len(result['regions']),'regionCells':sum(q['cells'] for q in result['regions']),'regionRng':sum(q['calls'] for q in result['regions']),'terrains':len(result['terrains']),'terrainCells':sum(q['cells'] for q in result['terrains']),'terrainRng':sum(q['calls'] for q in result['terrains']),'times':result['times'],'errors':errors}),flush=True)
  return result
with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 a=run(b,Path(sys.argv[1]).resolve());c=run(b,Path(sys.argv[2]).resolve());assert a['regions']==c['regions'] and a['terrains']==c['terrains']
 assert [x['sum'] for x in a['times']]==[x['sum'] for x in c['times']]
 from statistics import median
 print('PASS native region/terrain exact state+typed bytes; warmed terrain median',median(x['ms'] for x in a['times']),'->',median(x['ms'] for x in c['times']),flush=True)
