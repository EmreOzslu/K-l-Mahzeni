#!/usr/bin/env python3
"""Native vendor r147 and Canvas same-format candidate parity; loopback only, no game writes."""
import argparse, hashlib, json, threading
from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
from assets_lossless_stage import sha
VENDOR="vendor/three-r147/build/three.min.js"
JS=r"""async ({rows,profile})=>{
const out=[];const c=document.createElement('canvas');const gl=c.getContext(profile,{antialias:false,alpha:true,preserveDrawingBuffer:true,premultipliedAlpha:false});
if(!gl)return {profile,status:'unavailable',rows:[]};
const renderer=new THREE.WebGLRenderer({canvas:c,context:gl,antialias:false,alpha:true,premultipliedAlpha:false});
renderer.outputEncoding=THREE.sRGBEncoding;renderer.setPixelRatio(1);renderer.setClearColor(0x000000,0);
const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,10);camera.position.z=2;
const geometry=new THREE.PlaneGeometry(2,2),mesh=new THREE.Mesh(geometry);scene.add(mesh);
const loader=new THREE.TextureLoader();const errors=()=>{let a=[],n;while((n=gl.getError())!==0&&a.length<32)a.push(n);return a;};
const compare=(a,b)=>{if(a.length!==b.length)throw Error('unequal lengths');let diff=0,max=0;for(let i=0;i<a.length;i++){const d=Math.abs(a[i]-b[i]);if(d){diff++;max=Math.max(d,max)}}return {channels:a.length,different:diff,max};};
function canvasPixels(image,w,h,bg){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}x.drawImage(image,0,0,w,h);return x.getImageData(0,0,w,h).data;}
function pixels(tex,w,h,srgb,repeat,filter,blend){
 tex=tex.clone();renderer.setSize(w,h,false);renderer.setClearColor(blend?0x483426:0x000000,blend?1:0);
 tex.encoding=srgb?THREE.sRGBEncoding:THREE.LinearEncoding;tex.wrapS=tex.wrapT=repeat>1?THREE.RepeatWrapping:THREE.ClampToEdgeWrapping;
 tex.repeat.set(repeat,repeat);tex.minFilter=filter?THREE.LinearMipmapLinearFilter:THREE.NearestFilter;tex.magFilter=filter?THREE.LinearFilter:THREE.NearestFilter;
 tex.generateMipmaps=filter;tex.needsUpdate=true;
 const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,blending:blend?THREE.NormalBlending:THREE.NoBlending,toneMapped:false});
 mesh.material=mat;renderer.render(scene,camera);const p=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,p);mat.dispose();tex.dispose();return {p,gl:errors()};
}
for(const row of rows){let a,b;
 try{
 a=await loader.loadAsync('/original/'+row.path);b=await loader.loadAsync('/candidate/'+row.path);
 const i=a.image,j=b.image,w=i.width,h=i.height,views=[];
 if(!(a instanceof THREE.Texture&&b instanceof THREE.Texture)||w!==j.width||h!==j.height||w!==row.width||h!==row.height)throw Error('class/dimension mismatch');
 for(const [div,bg] of [[1,null],[1,'#483426'],[4,null],[4,'#d0b39b']]){
 const ww=Math.max(1,Math.floor(w/div)),hh=Math.max(1,Math.floor(h/div));
 views.push({view:'canvas',div,bg,...compare(canvasPixels(i,ww,hh,bg),canvasPixels(j,ww,hh,bg))});
 }
 for(const [div,srgb,repeat,filter,blend] of [[1,true,1,false,false],[1,false,1,false,false],[1,true,1,true,true],[4,true,1,true,true],[16,false,1,true,false],[4,true,4,true,true]]){
 const ww=Math.max(1,Math.floor(w/div)),hh=Math.max(1,Math.floor(h/div));
 const aa=pixels(a,ww,hh,srgb,repeat,filter,blend),bb=pixels(b,ww,hh,srgb,repeat,filter,blend);
 views.push({view:'r147',div,srgb,repeat,filter,blend,...compare(aa.p,bb.p),source_gl:aa.gl,candidate_gl:bb.gl});
 }
 out.push({path:row.path,status:'measured',views});
 }catch(e){out.push({path:row.path,status:'failed',error:String(e)})}finally{if(a)a.dispose();if(b)b.dispose()}
}
geometry.dispose();renderer.dispose();return {profile,status:'measured',revision:THREE.REVISION,renderer:gl.getParameter(gl.RENDERER),rows:out};
}"""
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--root",type=Path,required=True);p.add_argument("--stage",type=Path,required=True);p.add_argument("--chrome",type=Path,required=True);p.add_argument("--json",type=Path,required=True);p.add_argument("--profile",choices=("webgl","webgl2"),action="append");a=p.parse_args()
    root=a.root.resolve();stage=a.stage.resolve();out=a.json.resolve()
    if out.is_relative_to(root):raise ValueError("output must not enter repository")
    m=json.loads((stage/"manifest.json").read_text());rows=[x for x in m["rows"] if x["status"]=="candidate"];files={}
    vendor=(root/VENDOR).read_bytes();files["/vendor.js"]=(vendor,"application/javascript")
    files["/"]=(b'<html><script src="/vendor.js"></script></html>',"text/html")
    for x in rows:
        for kind,base,expected in (("original",root,x["source_sha256"]),("candidate",stage,x["candidate"]["sha256"])):
            b=(base/x["path"]).read_bytes()
            if sha(b)!=expected:raise ValueError("render file digest mismatch: "+x["path"])
            files["/"+kind+"/"+x["path"]]=(b,"image/png" if x["path"].endswith(".png") else "image/webp")
    class H(BaseHTTPRequestHandler):
        def do_GET(self):
            if self.path not in files:self.send_error(404);return
            b,mime=files[self.path];self.send_response(200);self.send_header("Content-Type",mime);self.send_header("Content-Length",str(len(b)));self.end_headers();self.wfile.write(b)
        def log_message(self,*args):pass
    server=ThreadingHTTPServer(("127.0.0.1",0),H);t=threading.Thread(target=server.serve_forever,daemon=True);t.start()
    profiles=[]
    try:
        with sync_playwright() as pw:
            br=pw.chromium.launch(executable_path=str(a.chrome),headless=True,args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
            try:
                for profile in (a.profile or ("webgl2","webgl")):
                    page=br.new_page();err=[]
                    page.on("pageerror",lambda e:err.append(str(e)));page.on("console",lambda m:err.append(m.text) if m.type=="error" else None)
                    page.goto("http://127.0.0.1:"+str(server.server_port)+"/");d=page.evaluate(JS,{"rows":rows,"profile":profile});d["console_errors"]=err;profiles.append(d);page.close()
            finally:br.close()
    finally:server.shutdown();server.server_close()
    result={"schema":1,"release":m["release"],"vendor_sha256":sha(vendor),"profiles":profiles,"candidate_count":len(rows)}
    out.write_text(json.dumps(result,indent=2)+"\n")
if __name__=="__main__":main()
