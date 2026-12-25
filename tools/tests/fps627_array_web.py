#!/usr/bin/env python3
"""Native 67-enemy scene. Isolated cache timing, exact local/world matrices and RGBA.
Run with KM_CHROMIUM set to a Chrome executable. Local synthetic state only."""
import argparse,functools,http.server,threading,os,json,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
import p45_reconcile_paired96_web as m
ROOT=Path(__file__).resolve().parents[2]
ap=argparse.ArgumentParser();ap.add_argument('--timing-only',action='store_true');ap.add_argument('--baseline-html',type=Path);args=ap.parse_args()
if args.baseline_html and not args.timing_only: ap.error('--baseline-html requires --timing-only')
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=ROOT)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}/'
    with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
        ctx=b.new_context(viewport={'width':640,'height':360},service_workers='block')
        ctx.route('**/*',lambda r:r.fulfill(path=args.baseline_html,content_type='text/html') if args.baseline_html and r.request.url==origin+'index.html' else r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket('**/*',lambda _:None)
        pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.add_init_script(m.START)
        pg.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000);pg.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
        ev=lambda s:pg.evaluate('s=>__ev(s)',s)
        ev(m.SETUP);pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")",timeout=90000)
        pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)\")",timeout=90000)
        ev(m.FLOOR);pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===1\")",timeout=90000)
        pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000);ev(m.FIGHT)
        pg.wait_for_function("()=>__ev('AKICI754.bekleyen()===0')",timeout=90000)
        print('native floor ready',flush=True)
        if args.timing_only:
            r=ev(r"""(()=>{scene.updateMatrixWorld(true);const O=[];scene.traverse(o=>{if(o.matrixAutoUpdate&&o._t627)O.push(o)});const p=O.map(o=>o.position.x),fn=THREE.Object3D.prototype.updateMatrix,isArray=O.every(o=>Array.isArray(o._t627));
     function run(n,mixed){let n0=DEG627.n,t=performance.now();for(let i=0;i<n;i++){if(mixed)for(let k=0;k<O.length;k+=8)O[k].position.x=p[k]+(i&1)*.03125;for(const o of O)fn.call(o);}return [performance.now()-t,DEG627.n-n0];}
     run(150,false);run(150,true);run(150,false);let s=[],m=[];for(let i=0;i<12;i++){s.push(run(200,false));m.push(run(200,true));}return {isArray,objects:O.length,enemies:Z.enemies.length,s,m};})()""")
            assert not errs
            assert r['isArray'] == (args.baseline_html is None)
            assert all(x[1]==0 for x in r['s'])
            assert all(x[1]==200*((r['objects']+7)//8) for x in r['m'])
            print(json.dumps(r),flush=True)
            print('medians',statistics.median(x[0] for x in r['s']),statistics.median(x[0] for x in r['m']),flush=True)
            raise SystemExit(0)
        r=ev(r"""(()=>{scene.updateMatrixWorld(true);const O=[];scene.traverse(o=>{if(o.matrixAutoUpdate&&o._t627)O.push(o)});
 const arr=O.map(o=>o._t627);if(!arr.every(Array.isArray))throw Error('emitted candidate not loaded');
 const typ=arr.map(c=>new Float64Array(c)),fn=THREE.Object3D.prototype.updateMatrix;
 const p0=O.map(o=>o.position.x),snap=()=>O.map(o=>[...o.matrix.elements,...o.matrixWorld.elements].join(',')).join(';'),s0=snap();
 const install=x=>{for(let i=0;i<O.length;i++)O[i]._t627=x[i]};
 function run(n){for(let i=0;i<n;i++)for(const o of O)fn.call(o);}
 install(typ);run(50);install(arr);run(50);const A=[],B=[],changed=[];
 for(let i=0;i<12;i++)for(const j of (i%2?[1,0]:[0,1])){install(j?arr:typ);const n=DEG627.n,t=performance.now();run(120);(j?B:A).push(performance.now()-t);changed.push(DEG627.n-n);}
 const stable=s0===snap(),mixed=[[],[]],counts=[[],[]],states=[];
 for(let i=0;i<8;i++)for(const j of (i%2?[1,0]:[0,1])){
  install(j?arr:typ);for(let k=0;k<O.length;k++)O[k].position.x=p0[k];scene.updateMatrixWorld(true);
  const n=DEG627.n,t=performance.now();
  for(let x=0;x<40;x++){for(let k=0;k<O.length;k+=8)O[k].position.x=p0[k]+(x&1)*.03125;scene.updateMatrixWorld(true);}
  mixed[j].push(performance.now()-t);counts[j].push(DEG627.n-n);states.push([j,snap()]);
 }
 const mixedExact=states.every(x=>x[1]===states[0][1]);
 for(let k=0;k<O.length;k++)O[k].position.x=p0[k];install(arr);scene.updateMatrixWorld(true);
 const restored=s0===snap(),gl=renderer.getContext(),pixels=[],draw=[],errors=[];
 renderer.compile=window.qa49Compile;render=window.qa49Render;
 // Warm native pipeline, then draw an identical scene with each cache representation.
 const flags=[AKICI754.S.on,AKICI754.S.ben];AKICI754.S.on=AKICI754.S.ben=1;try{warm17();}finally{[AKICI754.S.on,AKICI754.S.ben]=flags;}
 for(let w=0;w<4;w++){renderer.render(scene,camera);gl.finish();}
 for(const j of [0,0,1,1,0]){
  install(j?arr:typ);scene.updateMatrixWorld(true);renderer.render(scene,camera);gl.finish();
  const rgba=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
  pixels.push(rgba);draw.push([renderer.info.render.calls,renderer.info.render.triangles]);let er=gl.getError();if(er)errors.push(er);
 }
 install(arr);const diffs=pixels.map(p=>{let n=0;for(let i=0;i<p.length;i++)if(p[i]!==pixels[0][i])n++;return n;});
 return{objects:O.length,enemies:Z.enemies.length,stable,restored,changed,typed:A,arrays:B,mixed,counts,mixedExact,pixelBytes:pixels[0].length,diffs,draw,errors};})()""")
        print(json.dumps(r),flush=True)
        assert r['stable'] and r['restored'] and all(x==0 for x in r['changed']) and r['mixedExact'] and r['counts'][0]==r['counts'][1] and not errs,(r,errs)
        assert not r['errors'] and not any(r['diffs']) and all(x==r['draw'][0] for x in r['draw']),r
        print('stable medians',statistics.median(r['typed']),statistics.median(r['arrays']),flush=True)
        print('mixed medians',*[statistics.median(x) for x in r['mixed']],flush=True)
