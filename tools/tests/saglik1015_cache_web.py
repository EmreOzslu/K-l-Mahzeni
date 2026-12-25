#!/usr/bin/env python3
"""Native 1015 old/new repair parity, actual emitted game, exact RGBA. Synthetic saves only."""
import argparse,functools,http.server,threading,os,json,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
import p45_reconcile_paired96_web as m
ROOT=Path(__file__).resolve().parents[2]

with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=ROOT)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}/'
    with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
        ctx=b.new_context(viewport={'width':640,'height':360},service_workers='block')
        ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket('**/*',lambda _:None)
        pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.add_init_script(m.START)
        pg.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000);pg.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
        ev=lambda s:pg.evaluate('s=>__ev(s)',s)
        ev(m.SETUP);pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")",timeout=90000)
        pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)\")",timeout=90000)
        ev(m.FLOOR);pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===1\")",timeout=90000)
        pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=90000);ev(m.FIGHT)
        pg.wait_for_function("()=>__ev('AKICI754.bekleyen()===0')",timeout=90000)
        print('native floor ready',flush=True)
        # Execute the actual source's repair blocks, separate closures on the same native rigs.
        src=(ROOT/'src/js/x/1015_saglik.js').read_text()
        old=src.replace('k,o.parent,4*(Math.abs(s.x)+Math.abs(s.y)+Math.abs(s.z))+.5);','k,o.parent,0);').replace('<=L[i+9]','<=4*(Math.abs(L[i+4])+Math.abs(L[i+5])+Math.abs(L[i+6]))+.5')
        assert src!=old
        def expr(s):
            block=s[s.index(' const DUG='):s.index(' /* --- kopan kafa --- */')]
            yaz=s[s.index(' function yaz('):s.index(' /* --- kasaba halkı')]
            return "(()=>{const S={onarim:0,son:[]},KOP=['armL','armR','head'];"+block+yaz+";return {yokla,dinlen,S};})()"
        ev('window.qa1015A='+expr(old)+';window.qa1015B='+expr(src)+';1')
        r=ev(r"""(()=>{
 const A=qa1015A,B=qa1015B,gl=renderer.getContext(),E=Z.enemies.filter(e=>e.rig?.root),D=['hips','body','chest','head','yaw','armL','armR','legL','legR','kneeL','kneeR','handL','handR'];
 renderer.compile=window.qa49Compile;render=window.qa49Render;
 const flags=[AKICI754.S.on,AKICI754.S.ben];AKICI754.S.on=AKICI754.S.ben=1;try{warm17();}finally{[AKICI754.S.on,AKICI754.S.ben]=flags;}
 for(let i=0;i<4;i++){renderer.render(scene,camera);gl.finish();}
 const lists=[E.map(e=>A.dinlen(e.rig)),E.map(e=>B.dinlen(e.rig))];
 const O=[...new Set(E.flatMap(e=>[e.rig.root,...D.map(k=>e.rig[k]).filter(o=>o?.isObject3D)]))];
 const orig=O.map(o=>[o.position.toArray(),o.quaternion.toArray(),o.scale.toArray(),o.visible]);
 const install=j=>{E.forEach((e,i)=>e.rig.b1015=lists[j][i]);};
 const restore=()=>{O.forEach((o,i)=>{const [p,q,s,v]=orig[i];o.position.fromArray(p);o.quaternion.fromArray(q);o.scale.fromArray(s);o.visible=v;});};
 const run=j=>{const R=j?B:A;for(const e of E)R.yokla(e);};
 const snap=()=>JSON.stringify(O.map(o=>[o.position.toArray(),o.quaternion.toArray(),o.scale.toArray(),o.visible,o.matrix.elements,o.matrixWorld.elements]),(k,v)=>typeof v==='number'&&!Number.isFinite(v)?String(v):v);
 const resetS=()=>{A.S.onarim=B.S.onarim=0;A.S.son.length=B.S.son.length=0;};
 install(0);run(0);install(1);run(1);restore();scene.updateMatrixWorld(true);
 const exact=[],counts=[],pixels=[],draw=[],errors=[];
 function corrupt(k){
  for(let i=0;i<E.length;i++){const L=lists[1][i];if(!L.length)continue;const j=10*((i+k)%Math.floor(L.length/10)),o=L[j],s=L[j+9];
   switch(k){case 0:o.scale.set(s,0,0);break;case 1:o.scale.set(s+Number.EPSILON*s,0,0);break;
   case 2:o.scale.set(Infinity,1,1);break;case 3:o.scale.set(NaN,1,1);break;case 4:o.position.x=L[j+1]+3;break;
   case 5:o.position.y=NaN;break;case 6:o.rotation.x=Infinity;break;case 7:E[i].rig.root.position.x=Infinity;break;
   case 8:E[i].rig.root.scale.y=NaN;break;}
  }
 }
 for(let k=0;k<9;k++){let st=[],cs=[];
  for(let j of [0,1]){restore();resetS();install(j);corrupt(k);run(j);scene.updateMatrixWorld(true);st.push(snap());cs.push((j?B:A).S.onarim);}
  exact.push(st[0]===st[1]);counts.push(cs);
 }
 // Actual RGBA parity after deliberately corrupted scales have been repaired.
 for(const j of [0,0,1,1,0]){
  restore();resetS();install(j);corrupt(2);run(j);scene.updateMatrixWorld(true);renderer.render(scene,camera);gl.finish();
  const a=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,a);
  pixels.push(a);draw.push([renderer.info.render.calls,renderer.info.render.triangles]);const er=gl.getError();if(er)errors.push(er);
 }
 const diffs=pixels.map(p=>{let n=0;for(let i=0;i<p.length;i++)if(p[i]!==pixels[0][i])n++;return n;});
 restore();resetS();install(0);run(0);install(1);run(1);
 // Separate actual closures; run both orders and check that healthy rigs cause no repair.
 const T=[[],[]],stable=[];
 for(let x=0;x<8;x++)for(const j of x%2?[1,0]:[0,1]){restore();install(j);run(j);resetS();const t=performance.now();for(let n=0;n<500;n++)run(j);T[j].push(performance.now()-t);stable.push((j?B:A).S.onarim);}
 // The emitted candidate's actual render hook repairs again, not merely test closures.
 restore();install(1);run(1);const n0=SAGLIK1015.onarim;corrupt(2);render();gl.finish();const n1=SAGLIK1015.onarim;
 const actual=E.every((e,i)=>{const L=lists[1][i],j=10*((i+2)%Math.floor(L.length/10));return !L.length||[L[j].scale.x,L[j].scale.y,L[j].scale.z].every(Number.isFinite);});
 const err=gl.getError();if(err)errors.push(err);
 return {enemies:E.length,bones:lists[1].reduce((n,L)=>n+L.length/10,0),exact,counts,diffs,pixelBytes:pixels[0].length,draw,errors,T,stable,actual,actualRepairs:n1-n0,guardError:SAGLIK1015.err};
})()""")
        print(json.dumps(r),flush=True)
        assert all(r['exact']) and all(x[0]==x[1] for x in r['counts']) and not errs,r
        assert not any(r['diffs']) and all(x==r['draw'][0] for x in r['draw']) and not r['errors'],r
        assert not any(r['stable']) and r['actual'] and r['actualRepairs']>=r['enemies'] and not r['guardError'],r
        print('medians',*[statistics.median(x) for x in r['T']],flush=True)
