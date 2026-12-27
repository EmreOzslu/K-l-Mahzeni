#!/usr/bin/env python3
"""Actual emitted r147 + Kıyamet equipment hook, fixed-pose parity and balanced parse timing."""
import argparse,hashlib,json,re,subprocess,threading
from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
ARMOR="assets/hero/kiyamet.glb"
HERO="assets/hero/sovalye.glb"
GEAR="src/js/x/183_kiyamet.js"
LOADER="src/js/dunya/22_assets.js"
# Transport fixture only; actual source loader, gear registration, selection, skin check and equip unchanged.
PRE=r"""let GLTFL=null,MODE='play',P=null,eq170=()=>true;
const transport=new Map();const GORSEL744={iste(k,start,done){if(transport.has(k)){const q=transport.get(k);if(q.st===3)done(q.asset);else q.callbacks.push(done);return q;}const q={st:1,callbacks:[done]};transport.set(k,q);start(a=>{q.st=3;q.asset=a;for(const f of q.callbacks)f(a);q.callbacks=[]},e=>{q.st=4;q.error=String(e)});return q;}};"""
EQUIP=r"""return async (renderer,target)=> {
 const loader=glbLoader();await MeshoptDecoder.ready;const hero=await loader.loadAsync('/hero.glb');const root=hero.scene;
 const body=root.getObjectByName('kg_armor'),head=root.getObjectByName('kg_helm');
 const before={body:body.geometry,head:head.geometry,bm:body.material,hm:head.material,skeleton:body.skeleton,headSkeleton:head.skeleton};
 const rig={kgc:'sovalye'},K={parts:{kg_armor:body,kg_helm:head,kg_start_armor:root.getObjectByName('kg_start_armor')},kafes:[]};
 root.traverse(o=>{if(o.name.startsWith('kafes_'))K.kafes.push(o);if(o.isSkinnedMesh)o.frustumCulled=false});
 P={rig,cls:'sovalye',eq:{armor:{base:'Kıyamet Plakası',rar:4},helm:{base:'Kıyamet Miğferi',rar:4}}};const eq=JSON.stringify(P.eq);
 let a;for(let i=0;i<100;i++){a=giysi183('sovalye',P.eq,body,head);if(a.armor&&a.helm)break;await new Promise(r=>setTimeout(r,25));}
 if(!a?.armor||!a?.helm)throw Error('actual 183 selection/skin check failed');
 eq170(rig,K);const matches=body.geometry===a.armor.armor&&head.geometry===a.helm.helm&&body.skeleton===before.skeleton&&head.skeleton===before.headSkeleton&&JSON.stringify(P.eq)===eq;
 const hex=async v=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',v))).map(x=>x.toString(16).padStart(2,'0')).join('');
 async function attr(o){const g=o.geometry,a={};for(const [n,x]of Object.entries(g.attributes)){const b=x.array||x.data?.array;if(!b)throw Error('unsupported attribute');a[n]={count:x.count,itemSize:x.itemSize,normalized:x.normalized,sha:await hex(new Uint8Array(b.buffer,b.byteOffset,b.byteLength))}}const i=g.index.array;return {attributes:a,index:await hex(new Uint8Array(i.buffer,i.byteOffset,i.byteLength)),indexCount:g.index.count,groups:g.groups};}
 const signature=[await attr(body),await attr(head)];
 const gl=renderer.getContext(),world=new THREE.Scene();world.background=new THREE.Color(0x17212b);
 world.add(new THREE.HemisphereLight(0xbbccd9,0x8e8274,1.2));const light=new THREE.DirectionalLight(0xffffff,1.8);light.position.set(3,5,4);world.add(light);const fill=new THREE.DirectionalLight(0xffcc9a,.8);fill.position.set(-4,2,-3);world.add(fill,root);
 root.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(root),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3()),radius=Math.max(size.x,size.y,size.z),camera=new THREE.PerspectiveCamera(35,1,radius*.001,radius*20);
 const bones=body.skeleton.bones.map(o=>({o,q:o.quaternion.clone()})),views=[];const pixels=new Uint8Array(320*320*4);
 for(const pose of [0,1,-1])for(const angle of [.35,2.2,4.1]){
  bones.forEach((v,i)=>{v.o.quaternion.copy(v.q);if(pose&&i%7===2){const q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),pose*(i%2?-.12:.12));v.o.quaternion.multiply(q)}});
  root.updateMatrixWorld(true);root.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.update()});
  camera.position.copy(center).add(new THREE.Vector3(Math.sin(angle)*radius*2.7,radius*.64,Math.cos(angle)*radius*2.7));camera.lookAt(center);
  renderer.setRenderTarget(target);renderer.clear();renderer.render(world,camera);renderer.readRenderTargetPixels(target,0,0,320,320,pixels);
  const mat=body.skeleton.boneMatrices;let nonBackground=0;for(let i=0;i<pixels.length;i+=4)if(pixels[i]!==pixels[0]||pixels[i+1]!==pixels[1]||pixels[i+2]!==pixels[2])nonBackground++;
  views.push({pose,angle,channels:pixels.length,sha:await hex(pixels),boneMatrixSha:await hex(new Uint8Array(mat.buffer,mat.byteOffset,mat.byteLength)),nonBackground,calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,gl:gl.getError()});
 }
 P.eq={armor:null,helm:null};eq170(rig,K);const restore=body.geometry===before.body&&head.geometry===before.head&&body.material===before.bm&&head.material===before.hm;
 renderer.setRenderTarget(null);
 return {matches,restore,signature,views,bones:bones.length,usedActualLoader:loader.meshoptDecoder===MeshoptDecoder,transportKeys:Array.from(transport.keys()),errors:Array.from(transport.values()).map(q=>q.error).filter(Boolean)};
};"""
TIMING=r"""async ({reverse})=>{
 await MeshoptDecoder.ready;const loader=makeTimingLoader(),original=await(await fetch('/original.glb')).arrayBuffer(),candidate=await(await fetch('/candidate.glb')).arrayBuffer();
 const parse=(l,b)=>new Promise((ok,no)=>l.parse(b,'',ok,no));
 let missed=false;try{await parse(new THREE.GLTFLoader(),candidate.slice(0))}catch(e){missed=String(e).includes('setMeshoptDecoder')}
 const origNoDecoder=await parse(new THREE.GLTFLoader(),original.slice(0));
 // Actual loader uses vendor decodeGltfBufferAsync (no worker configured); instrumentation separate from timing pass.
 let calls=[],old=MeshoptDecoder.decodeGltfBufferAsync;
 MeshoptDecoder.decodeGltfBufferAsync=function(count,stride,data,mode,filter){calls.push({count,stride,encoded:data.byteLength,mode,filter});return old.call(this,count,stride,data,mode,filter)};
 const probe=await parse(loader,candidate.slice(0));MeshoptDecoder.decodeGltfBufferAsync=old;
 function shape(g){let n={meshes:0,bones:0,animations:g.animations.length,indices:0};g.scene.traverse(o=>{if(o.isBone)n.bones++;if(o.isMesh){n.meshes++;n.indices+=o.geometry.index?.count||0}});return n}
 const model=shape(probe);
 const data={A1:original,A2:original,B:candidate};const order=reverse?['B','A2','A1']:['A1','A2','B'];let warm=[],samples=[];
 async function one(key,round){const b=data[key].slice(0);const t=performance.now();const g=await parse(loader,b);return {key,round,parseMs:performance.now()-t,shape:shape(g)}}
 for(const k of order)warm.push(await one(k,-1));
 for(let r=0;r<12;r++)for(let j=0;j<3;j++)samples.push(await one(order[(r+j)%3],r));
 return {usedActualLoader:loader.meshoptDecoder===MeshoptDecoder,noDecoderRequiredRejected:missed,originalNoDecoder:shape(origNoDecoder),decodedCalls:calls,model,warm,samples};
}"""
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument("--root",type=Path,required=True);p.add_argument("--candidate",type=Path,required=True);p.add_argument("--chrome",type=Path,required=True);p.add_argument("--json",type=Path,required=True);a=p.parse_args()
 root=a.root.resolve();out=a.json.resolve()
 if out.is_relative_to(root):raise ValueError("output outside repo")
 def git(*args):return subprocess.check_output(["git","-C",str(root),*args])
 release=git("rev-parse","HEAD").decode().strip()
 def sha(b):return hashlib.sha256(b).hexdigest()
 def get(path):
  b=git("show",release+":"+path)
  if b!=(root/path).read_bytes():raise ValueError("source differs from fixed release: "+path)
  return b
 original=get(ARMOR);candidate=a.candidate.read_bytes();hero=get(HERO)
 built=get("index.html");text=built.decode();scripts=re.findall(r"<script(?:\s[^>]*)?>(.*?)</script>",text,re.S)
 def find(marker,cap=None):
  found=[s for s in scripts if marker in s and (cap is None or len(s)<cap)]
  if len(found)!=1:raise ValueError("not a unique emitted script: "+marker)
  return found[0]
 core=find("self.KM1013=self.KM1013",1000000);loader=find("class GLTFLoader extends THREE.Loader",200000);decoder=find("MeshoptDecoder = (function()",100000)
 glb=re.search(r"^function glbLoader\(\)\{.*\}$",get(LOADER).decode(),re.M).group()
 gear=get(GEAR).decode().strip()
 if glb not in text or gear not in text:raise ValueError("runtime hook not found verbatim in emitted index")
 harness="window.make183=()=>{\n"+PRE+"\n"+glb+"\n"+gear+"\n"+EQUIP+"\n};\nwindow.makeTimingLoader=()=>{let GLTFL=null;"+glb+";return glbLoader();};"
 files={"/":(b'<html><script src="/core.js"></script><script src="/loader.js"></script><script src="/decoder.js"></script><script src="/harness.js"></script></html>',"text/html"),
        "/core.js":(core.encode(),"application/javascript"),"/loader.js":(loader.encode(),"application/javascript"),"/decoder.js":(decoder.encode(),"application/javascript"),"/harness.js":(harness.encode(),"application/javascript"),
        "/hero.glb":(hero,"model/gltf-binary"),"/original.glb":(original,"model/gltf-binary"),"/candidate.glb":(candidate,"model/gltf-binary")}
 # Each browser page carries only a local switch cookie to serve the same actual 183 route.
 class H(BaseHTTPRequestHandler):
  def do_GET(self):
   path=urlsplit(self.path).path
   if path=="/"+ARMOR:
    key="/candidate.glb" if "proof=B" in self.headers.get("Cookie","") else "/original.glb"
   else:key=path
   if key not in files:self.send_error(404);return
   d,m=files[key];self.send_response(200);self.send_header("Content-Type",m);self.send_header("Cache-Control","no-store");self.send_header("Content-Length",str(len(d)));self.end_headers();self.wfile.write(d)
  def log_message(self,*args):pass
 server=ThreadingHTTPServer(("127.0.0.1",0),H);threading.Thread(target=server.serve_forever,daemon=True).start();url=f"http://127.0.0.1:{server.server_port}";equips={};timings={}
 try:
  with sync_playwright() as pw:
   br=pw.chromium.launch(executable_path=str(a.chrome),headless=True,args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
   try:
    context=br.new_context();page=context.new_page();err=[];page.on("pageerror",lambda e:err.append(str(e)));page.on("console",lambda m:err.append(m.text) if m.type=="error" else None)
    page.goto(url+"/")
    equips=page.evaluate("""async ()=>{
     const renderer=new THREE.WebGLRenderer({antialias:false,alpha:false,preserveDrawingBuffer:true});renderer.setSize(320,320,false);renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.NoToneMapping;
     const target=new THREE.WebGLRenderTarget(320,320,{format:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false}),out={};
     try{for(const mode of ['A1','A2','B']){document.cookie='proof='+mode+'; path=/';THREE.Cache.clear();out[mode]=await make183()(renderer,target);}return out;}
     finally{target.dispose();renderer.dispose();renderer.forceContextLoss();}
    }""")
    for d in equips.values():d["console_errors"]=err
    context.close()
    for name,reverse in (("forward",False),("reverse",True)):
     page=br.new_page();err=[];page.on("pageerror",lambda e:err.append(str(e)));page.on("console",lambda m:err.append(m.text) if m.type=="error" else None)
     page.goto(url+"/");d=page.evaluate(TIMING,{"reverse":reverse});d["console_errors"]=err;timings[name]=d;page.close()
   finally:br.close()
 finally:server.shutdown();server.server_close()
 result={"schema":1,"release":release,"source_sha256":sha(original),"candidate_sha256":sha(candidate),"hero_sha256":sha(hero),"emitted_index_sha256":sha(built),"emitted_scripts_sha256":{"core":sha(core.encode()),"loader":sha(loader.encode()),"decoder":sha(decoder.encode())},"glb_loader_sha256":sha(glb.encode()),"gear_sha256":sha(gear.encode()),"equips":equips,"timings":timings,"runtime_adoptions":0}
 out.write_text(json.dumps(result,indent=2)+"\n")
if __name__=="__main__":main()
