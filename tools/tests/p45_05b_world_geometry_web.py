#!/usr/bin/env python3
"""Locally built Chromium native generator proof; no live accounts/network.
KM_CHROMIUM=/path/chromium python tools/tests/p45_05b_world_geometry_web.py BASE CANDIDATE
"""
import os,sys,json,threading,http.server,functools,base64
from pathlib import Path
from playwright.sync_api import sync_playwright
if len(sys.argv)!=3: raise SystemExit('Usage: p45_05b_world_geometry_web.py BASE CANDIDATE')
sys.path.insert(0,str(Path(sys.argv[2]).resolve()/'tools/tests'))
import p45_reconcile_paired96_web as m
JS=r"""(()=>{
const f=(z,seed)=>{let calls=0;seeded(seed,()=>{const old=Math.random;Math.random=()=>{calls++;return old();};try{genWorld(z)}finally{Math.random=old;}});return calls;};
const b64=a=>{let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s);};
const samples=new Float64Array(190*190*2);let n=0;const ff=typeof worldFbm25==='function'?worldFbm25(190,24,3,77):((x,y)=>fbm(x/24,y/24,3,77)),dd=typeof worldFbm25==='function'?worldFbm25(190,7,2,13):((x,y)=>fbm(x/7,y/7,2,13));for(let y=0;y<190;y++)for(let x=0;x<190;x++){samples[n++]=ff(x,y);samples[n++]=dd(x,y);}
const proof=[];for(const seed of [9091,1,7,19,101,333,983,2026,2048,99991]){const z={pil:new Set()},calls=f(z,seed);proof.push({seed,grid:b64(z.grid),road:b64(z.road),seen:b64(z.seen),rooms:z.rooms,start:z.start,exit:z.exitRoom,pil:Array.from(z.pil),calls});}
function bench(){let cnt=0;const start=performance.now();for(let j=0;j<8;j++){const z={pil:new Set()};cnt+=f(z,9091+j)+z.pil.size;}return {ms:performance.now()-start,cnt};}
for(let i=0;i<3;i++)bench();const times=Array.from({length:7},bench);
return {proof,noise:b64(new Uint8Array(samples.buffer)),times,candidate:typeof worldFbm25==='function'};
})()"""
def run(browser,root):
 with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=root)) as srv:
  threading.Thread(target=srv.serve_forever,daemon=True).start()
  origin=f'http://127.0.0.1:{srv.server_port}/'
  ctx=browser.new_context(viewport={'width':640,'height':360},device_scale_factor=1,service_workers='block')
  ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket('**/*',lambda _:None)
  p=ctx.new_page();p.set_default_timeout(120000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.add_init_script(m.START)
  p.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000);p.wait_for_function("()=>typeof __ev==='function'",timeout=120000)
  result=p.evaluate('s=>__ev(s)',JS);ctx.close();assert not errors,errors
  print(json.dumps({'candidate':result['candidate'],'times':result['times'],'grid':len(base64.b64decode(result['proof'][0]['grid'])),'road':len(base64.b64decode(result['proof'][0]['road'])),'noiseBytes':len(base64.b64decode(result['noise'])),'rng':sum(x['calls'] for x in result['proof']),'pageerrors':errors}),flush=True)
  return result
with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 a=run(b,Path(sys.argv[1]).resolve());c=run(b,Path(sys.argv[2]).resolve());assert a['candidate'] is False and c['candidate'] is True
 assert a['proof']==c['proof'] and a['noise']==c['noise']
 assert [x['cnt'] for x in a['times']]==[x['cnt'] for x in c['times']]
 from statistics import median
 print('PASS native loaded genWorld: 10 world proofs, 72,200 Float64 samples exact, warmed x8 median',median(x['ms'] for x in a['times']),'->',median(x['ms'] for x in c['times']),flush=True)
