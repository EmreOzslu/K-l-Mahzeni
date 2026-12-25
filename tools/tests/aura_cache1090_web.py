import sys,os,functools,threading,http.server,json,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'tools/tests'))
import p45_reconcile_paired96_web as m
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=ROOT)) as srv:
 threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}/'
 with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
  ctx=b.new_context(viewport={'width':640,'height':360},service_workers='block')
  ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket('**/*',lambda _:None)
  pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.add_init_script(m.START)
  pg.goto(origin+'index.html',wait_until='domcontentloaded',timeout=180000);pg.wait_for_function("()=>typeof __ev==='function'",timeout=90000)
  ev=lambda s:pg.evaluate('s=>__ev(s)',s)
  ev(m.SETUP);pg.wait_for_function("()=>__ev(\"MODE==='play'&&Z===TOWN&&!!P?.rig\")",timeout=90000);pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)\")",timeout=90000)


  result=ev("""(()=>{const it=TOWN.inter.find(i=>i.kind==='selvi'),q=ESNAF1090.liste().find(x=>x.n==='sigrun'),e=ESNAF1090.E[q.n],o={n:q.n,job:q.job,kind:e?e.cocuk?'kid':'work':'guard',g:e&&e.g||'m',trait:'',k:q.n.length+q.n.charCodeAt(q.n.length-1),rig:q.rig,m:'act',a:'idle',ph:q.x*1.7%6,tp:0,vis:true,sabit:1,dev:q.dev||null,x:q.x,z:q.z,is:e&&e.a||''};
   const H=glObj76(it,TOWN);glSet76(H,true);const before=H.filter(h=>h.userData?.h76).length,old=H.slice();
   HALK1090.giy(o);const m=q.rig.y760,after=glObj76(it,TOWN),initial=m.material.k79.value.w;glSet76(after,true);const on=m.material.k79.value.w;glSet76(after,false);let stale=0;it.g.traverse(x=>{if(x.userData.h76)stale++;});
   return {before,skin:!!m,cacheSame:H===after,oldDetached:old.every(h=>!h.parent),stale,initial,on,off:m.material.k79.value.w,err:HALK1090.S.err};})()""")
  print(result,flush=True)
  assert result['before']>0 and result['skin'] and not result['cacheSame'] and result['oldDetached'] and result['stale']==0 and result['initial']==6 and result['on']==6 and result['off']==2 and not result['err'] and not errs,result
  # Fixed camera and real game mesh: verify the corrected uniform produces
  # visible pixels, while scene geometry and draw calls remain unchanged.
  r=ev("""(()=>{const it=TOWN.inter.find(i=>i.kind==='selvi'),H=glObj76(it,TOWN),gl=renderer.getContext();renderer.compile=qa49Compile;render=qa49Render;camera.position.set(it.x+2.5,2.5,it.z+3.5);camera.lookAt(it.x,1.2,it.z);camera.updateMatrixWorld(true);
  let a=null,delta=[],draw=[],error=[];for(const v of [false,false,true,true,false]){glSet76(H,v);scene.updateMatrixWorld(true);renderer.render(scene,camera);gl.finish();const b=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,b);if(!a)a=b;let n=0;for(let i=0;i<b.length;i++)if(a[i]!==b[i])n++;delta.push(n);draw.push([renderer.info.render.calls,renderer.info.render.triangles]);error.push(gl.getError());}return{delta,draw,error,bytes:a.length};})()""")
  print('fixed-camera aura',r,flush=True)
  assert r['delta'][0]==r['delta'][1]==r['delta'][4]==0 and r['delta'][2]>0 and r['delta'][2]==r['delta'][3] and all(x==r['draw'][0] for x in r['draw']) and not any(r['error']) and not errs,r
