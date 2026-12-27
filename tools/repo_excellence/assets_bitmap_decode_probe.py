#!/usr/bin/env python3
"""Real vendored r147 ImageBitmap main/worker decode parity and timing; read-only local assets."""
import argparse, hashlib, json, subprocess, threading
from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
VENDOR="vendor/three-r147/build/three.min.js"
ASSETS=(
 ("assets/tex/em_caverock_diff.webp","color"),("assets/tex/em_caverock_nor.webp","normal"),
 ("assets/tex/em_caverock_rough.webp","rough"),("assets/tex/fx_bolt_0_diff.webp","npot-fx"),
 ("assets/tex/nc_skin_e0_diff.webp","npot-skin"),("assets/hero/kutsal/oyma.webp","large-color"),
 ("assets/hero/kutsal/simge.webp","npot-alpha"),("assets/kulsoy1135/b7.webp","large-alpha"),
 ("assets/kulsoy1135/c02.webp","alpha"))
WORKER=r"""self.onmessage=async ({data:d})=>{try{if(!self.createImageBitmap)throw Error('worker bitmap unsupported');const b=await createImageBitmap(d.blob,d.options);self.postMessage({id:d.id,ok:true,bitmap:b},[b]);}catch(e){self.postMessage({id:d.id,ok:false,error:String(e)})}}"""
JS=r"""async ({rows,profile,timing,reverse})=>{
 const output={profile,revision:THREE.REVISION,rows:[],worker_supported:typeof Worker==='function',main_supported:typeof createImageBitmap==='function'};
 const data=await Promise.all(rows.map(async row=>{const r=await fetch('/source/'+row.path);if(!r.ok)throw Error('source fetch');return {...row,bytes:await r.arrayBuffer(),type:r.headers.get('content-type')}}));
 let worker=null,counter=0;const pending=new Map();
 function workerOpen(){const w=new Worker('/worker.js');w.onmessage=e=>{const d=e.data,p=pending.get(d.id);if(!p)return;pending.delete(d.id);if(d.ok)p.resolve(d.bitmap);else p.reject(Error(d.error));};w.onerror=e=>{for(const p of pending.values())p.reject(Error(e.message||'worker failure'));pending.clear();};return w;}
 try{worker=workerOpen();}catch(e){output.worker_error=String(e)}
 function blob(row){return new Blob([row.bytes],{type:row.type})}
 async function html(row){const u=URL.createObjectURL(blob(row)),im=new Image();try{im.src=u;await im.decode();return im;}finally{URL.revokeObjectURL(u)}}
 function options(flip,premul,color){return {imageOrientation:flip?'flipY':'from-image',premultiplyAlpha:premul?'premultiply':'none',colorSpaceConversion:color};}
 function main(row,o){if(!globalThis.createImageBitmap)throw Error('bitmap unavailable');return createImageBitmap(blob(row),o)}
 function wk(row,o){if(!worker)throw Error('worker unavailable');return new Promise((resolve,reject)=>{const id=++counter;pending.set(id,{resolve,reject});worker.postMessage({id,blob:blob(row),options:o});});}
 async function fallback(row,o,backend,capability){if(!capability)return {image:await html(row),used:'html',reason:'unsupported'};try{return {image:await backend(row,o),used:'bitmap'}}catch(e){return {image:await html(row),used:'html',reason:'decode-rejected'}}}
 const f1=await fallback(data[0],options(true,false,'none'),()=>{throw Error('must not call')},false);
 const f2=await fallback(data[0],options(true,false,'none'),()=>Promise.reject(Error('injected')),true);
 output.fallback={unsupported:f1.used==='html'&&f1.image instanceof HTMLImageElement,rejected:f2.used==='html'&&f2.image instanceof HTMLImageElement,dimensions:[f1.image.width,f1.image.height]};
 const c=document.createElement('canvas'),gl=c.getContext(profile,{antialias:false,alpha:true,preserveDrawingBuffer:true,premultipliedAlpha:false});
 if(!gl){output.status='unavailable';if(worker)worker.terminate();return output}
 const renderer=new THREE.WebGLRenderer({canvas:c,context:gl,antialias:false,alpha:true,premultipliedAlpha:false});
 renderer.outputEncoding=THREE.sRGBEncoding;renderer.setPixelRatio(1);
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,10);camera.position.z=2;const geometry=new THREE.PlaneGeometry(2,2),mesh=new THREE.Mesh(geometry);scene.add(mesh);
 function errors(){let a=[],n;while((n=gl.getError())!==0&&a.length<32)a.push(n);return a;}
 function pix(im,bitmap,v,w,h){
 const t=new THREE.Texture(im);t.flipY=bitmap?false:v.flip;t.premultiplyAlpha=bitmap?false:v.premul;t.encoding=v.srgb?THREE.sRGBEncoding:THREE.LinearEncoding;
 t.wrapS=t.wrapT=v.repeat>1?THREE.RepeatWrapping:THREE.ClampToEdgeWrapping;t.repeat.set(v.repeat,v.repeat);t.minFilter=v.mips?THREE.LinearMipmapLinearFilter:THREE.NearestFilter;t.magFilter=v.mips?THREE.LinearFilter:THREE.NearestFilter;t.generateMipmaps=v.mips;t.needsUpdate=true;
 renderer.setSize(w,h,false);renderer.setClearColor(v.blend?0x483426:0,v.blend?1:0);
 const mat=new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,blending:v.blend?THREE.NormalBlending:THREE.NoBlending,toneMapped:false,premultipliedAlpha:v.premul});
 mesh.material=mat;renderer.render(scene,camera);const data=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,data);const e=errors();mat.dispose();t.dispose();return {data,gl:e};
 }
 function cmp(a,b){let different=0,max=0,alphaDifferent=0,sum=0;for(let i=0;i<a.length;i++){const d=Math.abs(a[i]-b[i]);if(d){different++;max=Math.max(max,d);if(i%4===3)alphaDifferent++;sum+=d*d}}return {channels:a.length,different,max,alphaDifferent,rms:Math.sqrt(sum/a.length)}}
 const cases=[
 {name:'flip-standalone-full',flip:true,premul:false,srgb:true,mips:false,repeat:1,blend:false,div:1},
 {name:'gltf-unflipped',flip:false,premul:false,srgb:true,mips:false,repeat:1,blend:false,div:1},
 {name:'linear-mips',flip:true,premul:false,srgb:false,mips:true,repeat:1,blend:false,div:4},
 {name:'repeat-mips',flip:true,premul:false,srgb:true,mips:true,repeat:4,blend:true,div:4},
 {name:'premultiplied',flip:false,premul:true,srgb:true,mips:true,repeat:1,blend:true,div:4},
 {name:'alpha-small-mips',flip:true,premul:false,srgb:true,mips:true,repeat:1,blend:true,div:16}];
 for(const row of data){const result={path:row.path,kind:row.kind,views:[]};try{
 const im=await html(row);result.width=im.width;result.height=im.height;
 for(const v of cases){
  const w=Math.max(1,Math.floor(im.width/v.div)),h=Math.max(1,Math.floor(im.height/v.div)),o=options(v.flip,v.premul,'none');
  const aa=pix(im,false,v,w,h),ab=pix(im,false,v,w,h);const record={case:v.name,sourceGL:aa.gl,repeatGL:ab.gl,repeat:cmp(aa.data,ab.data)};
  for(const [key,backend,opt] of [['main-none',main,o],['worker-none',wk,o],['main-default-color',main,options(v.flip,v.premul,'default')]]){
   let bm;try{bm=await backend(row,opt);const pp=pix(bm,true,v,w,h);record[key]={...cmp(aa.data,pp.data),gl:pp.gl,dimensions:bm.width===im.width&&bm.height===im.height};}catch(e){record[key]={error:String(e)}}finally{if(bm)bm.close();}
  }
  if(v.name==='flip-standalone-full'){let bm;try{bm=await createImageBitmap(blob(row));const n=pix(bm,true,v,w,h);record.naive={...cmp(aa.data,n.data),gl:n.gl};}catch(e){record.naive={error:String(e)}}finally{if(bm)bm.close()}}
  result.views.push(record);
 }
 result.status='measured';}catch(e){result.status='failed';result.error=String(e)}output.rows.push(result)}
 geometry.dispose();renderer.dispose();output.status='measured';
 if(timing){
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));let longTasks=[];let observer=null;
 try{observer=new PerformanceObserver(l=>{for(const e of l.getEntries())longTasks.push(e.duration)});observer.observe({entryTypes:['longtask']})}catch{}
 let last=performance.now(),gaps=[],timer=setInterval(()=>{let n=performance.now();gaps.push(n-last);last=n},5);let frames=[],id=0,alive=true,lf=performance.now();function raf(n){frames.push(n-lf);lf=n;if(alive)id=requestAnimationFrame(raf)}id=requestAnimationFrame(raf);
 const methods={html:row=>html(row),main:row=>main(row,options(true,false,'none')),worker:row=>wk(row,options(true,false,'none'))};
 async function once(mode,round,discard=false){await sleep(30);gaps=[];frames=[];longTasks=[];last=lf=performance.now();let t=performance.now(),sync=0,decode=[],images=[];
 try{for(let start=0;start<data.length;start+=3){const batch=data.slice(start,start+3);const ps=batch.map(row=>{const a=performance.now();const p=methods[mode](row);sync+=performance.now()-a;return p.then(im=>{decode.push(performance.now()-a);return im})});images.push(...await Promise.all(ps));}
 const elapsed=performance.now()-t;await sleep(30);return {mode,round,elapsed_ms:elapsed,sync_submit_ms:sync,individual_ms:decode,timer_gap_max_ms:Math.max(0,...gaps),raf_gap_max_ms:Math.max(0,...frames),longtasks_ms:longTasks,images:images.length};}catch(e){return {mode,round,error:String(e)}}finally{for(const i of images)if(i.close)i.close();}}
 // Warm each path vs shared byte buffers, then balanced rotating order, no network in timings.
 output.timing_warm=[];for(const mode of ['html','main','worker'])output.timing_warm.push(await once(mode,-1,true));
 output.timing=[];const order=reverse?['worker','main','html']:['html','main','worker'];for(let i=0;i<6;i++)for(let j=0;j<3;j++)output.timing.push(await once(order[(i+j)%3],i));
 clearInterval(timer);alive=false;cancelAnimationFrame(id);if(observer)observer.disconnect();
 }
 if(worker)worker.terminate();return output;
}"""
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument("--root",type=Path,required=True);p.add_argument("--chrome",type=Path,required=True);p.add_argument("--json",type=Path,required=True);p.add_argument("--profile",choices=("webgl","webgl2"),action="append");p.add_argument("--reverse",action="store_true");a=p.parse_args()
 root=a.root.resolve();out=a.json.resolve()
 if out.is_relative_to(root):raise ValueError("report outside repo required")
 def git(*args):return subprocess.check_output(["git","-C",str(root),*args])
 release=git("rev-parse","HEAD").decode().strip()
 def sha(x):return hashlib.sha256(x).hexdigest()
 def get(path):
  b=git("show",release+":"+path)
  if b!=(root/path).read_bytes():raise ValueError("source differs from fixed commit: "+path)
  return b
 vendor=get(VENDOR);credits=get("assets/CREDITS.md")
 for s in (b"tex/em_*.webp",b"tex/fx_*.webp",b"tex/nc_skin_e",b"hero/kutsal/*.webp",b"kulsoy1135/*.webp"):
  if s not in credits:raise ValueError("origin record missing")
 files={"/":(b'<html><script src="/vendor.js"></script></html>',"text/html"),"/vendor.js":(vendor,"application/javascript"),"/worker.js":(WORKER.encode(),"application/javascript")};rows=[]
 for path,kind in ASSETS:
  b=get(path);files["/source/"+path]=(b,"image/webp");rows.append({"path":path,"kind":kind,"sha256":sha(b),"bytes":len(b)})
 class H(BaseHTTPRequestHandler):
  def do_GET(self):
   if self.path not in files:self.send_error(404);return
   b,mime=files[self.path];self.send_response(200);self.send_header("Content-Type",mime);self.send_header("Content-Length",str(len(b)));self.end_headers();self.wfile.write(b)
  def log_message(self,*args):pass
 server=ThreadingHTTPServer(("127.0.0.1",0),H);threading.Thread(target=server.serve_forever,daemon=True).start();profiles=[]
 try:
  with sync_playwright() as pw:
   br=pw.chromium.launch(executable_path=str(a.chrome),headless=True,args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
   try:
    for profile in a.profile or ("webgl2","webgl"):
     page=br.new_page();err=[];page.on("pageerror",lambda e:err.append(str(e)));page.on("console",lambda m:err.append(m.text) if m.type=="error" else None)
     page.goto(f"http://127.0.0.1:{server.server_port}/");d=page.evaluate(JS,{"rows":rows,"profile":profile,"timing":profile=="webgl2","reverse":a.reverse});d["console_errors"]=err;profiles.append(d);page.close()
   finally:br.close()
 finally:server.shutdown();server.server_close()
 result={"schema":1,"release":release,"vendor_sha256":sha(vendor),"credits_sha256":sha(credits),"assets":rows,"profiles":profiles,"runtime_adoptions":0}
 out.write_text(json.dumps(result,indent=2)+"\n")
if __name__=="__main__":main()
