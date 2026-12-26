"""Public demo: actual packaged code, native GPU buffer lifetime, gating and pixel parity."""
import os, sys, threading
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

package=Path(sys.argv[1]).resolve()
expected_owner=int(os.environ.get('KM_DEMO_BOLT_OWNER','0'))
html=(package/'index.html').read_text()
assert "Content-Security-Policy" in html and "const KM2D=" in html and "d2v1:" in html
end=html.rfind('})();',0,html.rfind('</script>',0,html.rfind('<script defer src="/km-version.js"')))
assert end>0
# Inline diagnostic in the original game closure; original CSP and storage namespace retained.
html=html[:end]+r"""
window.dotDemoGate=()=>[KM2D.permit(1),KM2D.permit(2),KM2D.permit(3),KM2D.open];
window.dotDemoBolt=()=>{
 const gl=renderer.getContext(),bind=gl.bindBuffer,upload=gl.bufferData,del=gl.deleteBuffer,oldFx=fxl.slice(),oldFX=FX13.on;
 const iso=new THREE.Scene();iso.background=new THREE.Color(0);
 const cam=new THREE.PerspectiveCamera(45,gl.drawingBufferWidth/gl.drawingBufferHeight,.1,80);cam.position.set(6,5,6);cam.lookAt(2,1.2,1);cam.updateMatrixWorld(true);
 const cmp=(a,b)=>{let n=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])n++;return n;};
 const px=()=>{renderer.render(iso,cam);gl.finish();const a=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,a);let rgb=0;for(let i=0;i<a.length;i+=4)if(a[i]||a[i+1]||a[i+2])rgb++;return {a,rgb,calls:renderer.info.render.calls,err:gl.getError()};};
 const run=owner=>{
   fxl.length=0;let seed=13030,rng=0;const random=Math.random;
   try{Math.random=()=>{rng++;return (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;};boltFx([[.4,1.1,0],[3.4,1.5,1.2],[4.1,1.2,2.2]],0x5588ff,.13,true);}
   finally{Math.random=random;}
   const L=fxl.filter(f=>f.mesh?.isLineSegments);if(L.length!==2||L[0].mesh.geometry!==L[1].mesh.geometry)throw Error('native shared geometry fixture');
   const main=L[0],core=L[1],g=main.mesh.geometry,arr=g.attributes.position.array,coords=Array.from(arr),original=core.mesh.userData.own;
   if(main.life<=core.life)throw Error('lifetime');if(owner!==null)core.mesh.userData.own=owner;
   const a=main.mesh.clone(),b=core.mesh.clone();iso.add(a,b);let disposed=0,uploads=0,deletes=0,bound=null;const buffers=new Set();g.addEventListener('dispose',()=>disposed++);
   gl.bindBuffer=function(t,v){if(t===gl.ARRAY_BUFFER)bound=v;return bind.apply(this,arguments);};gl.bufferData=function(t,v){if(t===gl.ARRAY_BUFFER&&v&&v.buffer===arr.buffer&&v.byteOffset===arr.byteOffset&&v.byteLength===arr.byteLength){uploads++;buffers.add(bound);}return upload.apply(this,arguments);};gl.deleteBuffer=function(v){if(buffers.has(v))deletes++;return del.apply(this,arguments);};
   if(gl.bufferData===upload||gl.deleteBuffer===del)throw Error('native instrumentation');
   const stat=()=>[disposed,uploads,deletes],state=()=>fxl.filter(f=>f.mesh?.isLineSegments).map(f=>[f.life,f.max,f.mesh.material.opacity,f.mesh.visible]);
   try{const p0=px(),s0=stat(),f0=state();updateFx(.11);if(fxl.includes(core)||!fxl.includes(main))throw Error('expiry');iso.remove(b);const p1=px(),s1=stat(),f1=state();updateFx(.08);if(fxl.includes(main))throw Error('primary expiry');iso.remove(a);const p2=px(),s2=stat(),f2=state();return {original,coords,rng,p:[p0,p1,p2],stats:[s0,s1,s2],state:[f0,f1,f2]};}
   finally{gl.bindBuffer=bind;gl.bufferData=upload;gl.deleteBuffer=del;iso.remove(a,b);for(const f of fxl)scene.remove(f.mesh);fxl.length=0;}
 };
 try{FX13.on=false;while(gl.getError()!==gl.NO_ERROR){};px();const a=run(1),b=run(null),c=run(0);return {owner:b.original,old:a.stats,native:b.stats,next:c.stats,exactState:JSON.stringify(a.state)===JSON.stringify(b.state)&&JSON.stringify(b.state)===JSON.stringify(c.state),exactCoords:JSON.stringify(a.coords)===JSON.stringify(b.coords)&&JSON.stringify(b.coords)===JSON.stringify(c.coords),rng:[a.rng,b.rng,c.rng],pixels:[a.p.map((v,i)=>cmp(v.a,b.p[i].a)),b.p.map((v,i)=>cmp(v.a,c.p[i].a))],bytes:a.p[0].a.length,rgb:[a.p.map(v=>v.rgb),b.p.map(v=>v.rgb),c.p.map(v=>v.rgb)],calls:[a.p.map(v=>v.calls),b.p.map(v=>v.calls),c.p.map(v=>v.calls)],errors:[a.p.map(v=>v.err),b.p.map(v=>v.err),c.p.map(v=>v.err)]};}
 finally{gl.bindBuffer=bind;gl.bufferData=upload;gl.deleteBuffer=del;FX13.on=oldFX;for(const f of fxl)scene.remove(f.mesh);fxl.length=0;fxl.push(...oldFx);}
};
"""+html[end:]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=package)) as s,sync_playwright() as pw:
 threading.Thread(target=s.serve_forever,daemon=True).start()
 origin=f'http://127.0.0.1:{s.server_port}/'
 with pw.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
  c=b.new_context(viewport={'width':640,'height':360},service_workers='block')
  c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
  c.route_web_socket('**/*',lambda _:None)
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,content_type='text/html;charset=utf-8'))
  p.add_init_script("""const k=x=>'d2v1:'+Array.from(new TextEncoder().encode(x),v=>v.toString(16).padStart(2,'0')).join('');localStorage.setItem(k('km2set'),JSON.stringify({q:'mid',sound:false,kare:1}));localStorage.setItem(k('km_s1_seen'),'1');localStorage.setItem(k('km_exp77'),'3');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
  p.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=90000)
  p.wait_for_function("typeof dotDemoBolt==='function'",timeout=45000)
  gate=p.evaluate('dotDemoGate()');assert gate[:3]==[True,True,False],gate
  q=p.evaluate('dotDemoBolt()')
  assert q['owner']==expected_owner,q
  assert q['old']==[[0,1,0],[1,2,1],[2,2,2]],q
  assert q['next']==[[0,1,0],[0,1,0],[1,1,1]],q
  assert q['native']==q['old' if expected_owner else 'next'],q
  assert q['exactCoords'] and q['exactState'] and len(set(q['rng']))==1,q
  assert q['pixels']==[[0,0,0],[0,0,0]] and min(q['rgb'][0][:2])>0 and q['bytes']>1000,q
  assert q['calls'][0]==q['calls'][1]==q['calls'][2] and q['errors']==[[0,0,0]]*3,q
  assert not errs,errs
  print('public demo gate',gate,'native GPU proof',q,flush=True)
