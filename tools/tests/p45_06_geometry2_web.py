#!/usr/bin/env python3
"""Native KAT499 pure plan/door/repair browser proof. Local, no live account.
KM_CHROMIUM=/path/chrome python tools/tests/p45_06_geometry2_web.py BASE CANDIDATE
"""
import os,sys,json,threading,http.server,functools
from pathlib import Path
from playwright.sync_api import sync_playwright
if len(sys.argv)!=3: raise SystemExit('Usage: p45_06_geometry2_web.py BASE CANDIDATE')
sys.path.insert(0,str(Path(sys.argv[2]).resolve()/'tools/tests'))
import p45_reconcile_paired96_web as m
JS=r"""(()=>{
const specs=Array.from({length:24},(_,i)=>({floor:1+(i*19)%249,ff:(i*19)%50+1,seed:9801+i*321,boss:i%12===0}));
const runSeed=(seed,fn)=>{let calls=0,out;seeded(seed,()=>{const prev=Math.random;Math.random=()=>{calls++;return prev();};try{out=fn();}finally{Math.random=prev;}});return{calls,out};};
const b64=a=>{let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s);};
const snap=z=>JSON.stringify(z,(_k,v)=>ArrayBuffer.isView(v)?{type:v.constructor.name,bytes:b64(new Uint8Array(v.buffer,v.byteOffset,v.byteLength))}:v instanceof Set?Array.from(v):v);
const fixtures=specs.map((spec,i)=>{const z={kind:'dungeon',...spec,id:spec.seed,act:0,pil:new Set(),k499:{on:true,kar:i%2===0,sis:true}},info=region9(z);z.reg9=info;runSeed(spec.seed,()=>{if(spec.boss)bossGen9(z,info);else if(info.last)bigGen9(z,info);else if(info.T.lg){LGEN[info.T.lg](z);z.layout=info.T.lg;}else singleGen9(z,info);});z.safe268=z.rooms[2]?{r:z.rooms[2]}:null;z.donum268=z.rooms[3]?{r:z.rooms[3]}:null;return z;});
const proof=[];let openings=0,fixes=0,calls=0;
for(const z of fixtures){const clone=structuredClone(z),repair=KAT499.fixReach(clone);fixes+=repair;const p=runSeed(z.seed,()=>KAT499.plan(z));calls+=p.calls;const perim=z.rooms.map(r=>KAT499.openings(z,r));openings+=perim.length;proof.push({grid:snap(z),repair,repairGrid:snap(clone),plan:snap(p.out),calls:p.calls,openings:perim});}
const edge=[];for(let i=0;i<40;i++){const z=fixtures[i%fixtures.length],r={x:(i%4===0?-2:3+i%9)+(i%3===0?.25:0),y:(i%5===0?-1:5+i%7)+(i%2===0?.5:0),w:i%6-1.5,h:i%5+1.5};edge.push(KAT499.openings(z,r));}
function bench(){const t=performance.now();let sum=0;const out=[];for(let j=0;j<4;j++)for(const z of fixtures){const p=runSeed(z.seed,()=>KAT499.plan(z));sum+=p.calls+p.out.L.length+p.out.chain.length;out.push(p);}const ms=performance.now()-t;
 const text=snap(out);let h1=2166136261,h2=0x9e3779b9;for(let i=0;i<text.length;i++){const v=text.charCodeAt(i);h1=Math.imul(h1^v,16777619);h2=Math.imul(h2+v,31);}return{ms,sum,state:[h1>>>0,h2>>>0,text.length]};}
for(let i=0;i<16;i++)bench();const times=Array.from({length:7},bench);
return{proof,edge,openings,fixes,calls,times};
})()"""
def run(b,root):
 with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=root)) as srv:
  threading.Thread(target=srv.serve_forever,daemon=True).start()
  origin=f'http://127.0.0.1:{srv.server_port}/'
  ctx=b.new_context(viewport={'width':640,'height':360},device_scale_factor=1,service_workers='block')
  ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket('**/*',lambda _:None)
  page=ctx.new_page();page.set_default_timeout(120000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.add_init_script(m.START)
  page.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000);page.wait_for_function("()=>typeof __ev==='function'",timeout=120000)
  res=page.evaluate('s=>__ev(s)',JS);ctx.close();assert not errors,errors
  print(json.dumps({'plans':len(res['proof']),'doorRooms':res['openings'],'edgeCases':len(res['edge']),'repairs':res['fixes'],'rng':res['calls'],'times':res['times'],'errors':errors}),flush=True);return res
with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 a=run(b,Path(sys.argv[1]).resolve());c=run(b,Path(sys.argv[2]).resolve())
 for k in ('proof','edge','openings','fixes','calls'): assert a[k]==c[k],k
 assert [(x['sum'],x['state']) for x in a['times']]==[(x['sum'],x['state']) for x in c['times']]
 from statistics import median
 print('PASS native KAT499 exact plans/door/repair typed state; warmed plan median',median(x['ms'] for x in a['times']),'->',median(x['ms'] for x in c['times']),flush=True)
