#!/usr/bin/env python3
"""Native emitted r147 + exact runtime clip load/body pose, real class body, A/A/B visual gate."""
import argparse,hashlib,json,re,subprocess,threading
from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
JS=r"""async ({cls,meta0,meta1,idx0,idx1,tests})=>{
 const loader=glbLoader();await MeshoptDecoder.ready;
 const body=await loader.loadAsync('/body.glb'),root=body.scene,parent=new THREE.Group();parent.add(root);
 root.traverse(o=>{if(o.isSkinnedMesh)o.frustumCulled=false;});
 const by={};root.traverse(o=>{if(o.isBone)by[o.name]=o});const bones=Object.values(by),original=bones.map(x=>({q:x.quaternion.clone(),p:x.position.clone()})),rootQ=root.quaternion.clone(),rootP=root.position.clone(),rootScale=root.scale.clone();
 const renderer=new THREE.WebGLRenderer({antialias:false,alpha:false,preserveDrawingBuffer:true});renderer.setSize(320,320,false);renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.NoToneMapping;
 const world=new THREE.Scene();world.background=new THREE.Color(0x17212b);world.add(new THREE.HemisphereLight(0xbbccd9,0x8e8274,1.2),parent);
 const light=new THREE.DirectionalLight(0xffffff,1.8);light.position.set(3,5,4);world.add(light);const fill=new THREE.DirectionalLight(0xffcc9a,.8);fill.position.set(-4,2,-3);world.add(fill);
 world.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(root),center=box.getCenter(new THREE.Vector3()),radius=Math.max(...box.getSize(new THREE.Vector3()).toArray());
 const camera=new THREE.PerspectiveCamera(35,1,radius*.001,radius*20),target=new THREE.WebGLRenderTarget(320,320,{format:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false}),gl=renderer.getContext();
 camera.position.copy(center).add(new THREE.Vector3(.45*radius,radius*.64,2.7*radius));camera.lookAt(center);
 const baseline=new Map(),rows=[],s0=makeRuntime(cls,meta0,idx0),s1=makeRuntime(cls,meta1,idx1);
 const loaded=[await s0.load(),await s1.load()];
 const yaw=new THREE.Group();yaw.updateMatrixWorld(true);
 function reset(){root.position.copy(rootP);root.quaternion.copy(rootQ);root.scale.copy(rootScale);bones.forEach((b,i)=>{b.quaternion.copy(original[i].q);b.position.copy(original[i].p)});root.updateMatrixWorld(true);}
 function draw(mode,s,t){
   reset();s.pose(t.name,t.tick/120,root,yaw);root.updateMatrixWorld(true);
   const matrices=[];let invalid=0;root.traverse(o=>{if(o.isBone)for(const x of o.matrixWorld.elements){if(!Number.isFinite(x))invalid++}if(o.isSkinnedMesh){o.skeleton.update();for(const x of o.skeleton.boneMatrices.subarray(0,o.skeleton.bones.length*16)){matrices.push(x);if(!Number.isFinite(x))invalid++}}});
   renderer.setRenderTarget(target);renderer.clear();renderer.render(world,camera);renderer.clear();renderer.render(world,camera);
   const pixels=new Uint8Array(320*320*4);renderer.readRenderTargetPixels(target,0,0,320,320,pixels);
   let count=0;for(let i=0;i<pixels.length;i+=4)if(pixels[i]!==pixels[0]||pixels[i+1]!==pixels[1]||pixels[i+2]!==pixels[2])count++;
   let diff=0,max=0,matrixDiff=0,matrixMax=0;const key=t.name+':'+t.tick,b=baseline.get(key);
   if(!b)baseline.set(key,{pixels,matrices});else{if(matrices.length!==b.matrices.length)throw Error("meaningful skeleton matrix length mismatch");for(let i=0;i<pixels.length;i++){const x=Math.abs(pixels[i]-b.pixels[i]);if(x)diff++;max=Math.max(max,x)}for(let i=0;i<matrices.length;i++){const x=Math.abs(matrices[i]-b.matrices[i]);if(x)matrixDiff++;matrixMax=Math.max(matrixMax,x)}}
   const v={mode,name:t.name,tick:t.tick,kind:t.kind,channels:pixels.length,different:diff,max,matrixCount:matrices.length,matrixDiff,matrixMax,invalid,visible:count,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,gl:gl.getError()};
   s.restore();return v;
 }
 for(const [mode,s]of [['A1',s0],['A2',s0],['B',s1]])for(const t of tests)rows.push(draw(mode,s,t));
 target.dispose();renderer.dispose();renderer.forceContextLoss();
 return {cls,loaded,rows,bones:bones.length,actualLoader:loader.meshoptDecoder===MeshoptDecoder};
}"""
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument("--root",type=Path,required=True);p.add_argument("--stage",type=Path,required=True);p.add_argument("--chrome",type=Path,required=True);p.add_argument("--json",type=Path,required=True);p.add_argument("--release");a=p.parse_args()
 root=a.root.resolve();stage=a.stage.resolve();out=a.json.resolve()
 if out.is_relative_to(root):raise ValueError("proof output outside repository")
 def git(*args):return subprocess.check_output(["git","-C",str(root),*args])
 release=git("rev-parse",a.release or "HEAD").decode().strip();manifest=json.loads((stage/"manifest.json").read_text())
 def sha(b):return hashlib.sha256(b).hexdigest()
 def get(path):
  b=git("show",release+":"+path)
  if not a.release and b!=(root/path).read_bytes():raise ValueError("current source differs from fixed commit "+path)
  if path in manifest["hashes"] and sha(b)!=manifest["hashes"][path]:raise ValueError("stage source changed "+path)
  return b
 built=get("index.html");text=built.decode();scripts=re.findall(r"<script(?:\s[^>]*)?>(.*?)</script>",text,re.S)
 def find(marker,cap):
  found=[s for s in scripts if marker in s and len(s)<cap]
  if len(found)!=1:raise ValueError("emitted script not unique "+marker)
  return found[0]
 core=find("self.KM1013=self.KM1013",1000000);loader=find("class GLTFLoader extends THREE.Loader",200000);decoder=find("MeshoptDecoder = (function()",100000)
 src=get("src/js/x/997_sovalye_vurus.js").decode();glb=re.search(r"^function glbLoader\(\)\{.*\}$",get("src/js/dunya/22_assets.js").decode(),re.M).group()
 if src.strip() not in text or glb not in text:raise ValueError("motion/loader source unavailable verbatim in build")
 kem=re.search(r"const KEM=(\[[^;]+\]);",src).group(1)
 def cut(start,end):return src[src.index(start):src.index(end)]
 yukle=cut(" function yukle("," function sec(");oku=cut(" function oku("," function kemik(");pose=cut(" function kemik("," const sirt=")
 # Real yukle/oku/kemik/geri/govde/zemin; full pose weight, fixture yaw/shield, 1150 absent (not full combat).
 harness="let GLTFL=null;"+glb+";window.makeRuntime=(cls,BIN,IDX)=>{const THREE=window.THREE,P={cls,whirl:false,face:0},SINIF={[cls]:{BIN,st:0,raw:null}},KEM="+kem+""",NB=22,HZ=120,Q=THREE.Quaternion,V=THREE.Vector3,M4=THREE.Matrix4;
  const q1=new Q(),q2=new Q(),q3=new Q(),v1=new V(),v2=new V(),v3=new V(),m1=new M4(),m2=new M4(),m3=new M4(),YU=new V(0,1,0);
  const poz={q:Array.from({length:NB},()=>new Q()),p:new V(),aq:new Q(),ap:new V(),bq:new Q(),bp:new V(),cift:0,iki:1},X={cur:null,w:1,wl:1,kar:1};
  """+yukle+oku+pose+"""
  let K=null;return {load:async()=>{yukle();for(let i=0;i<300&&SINIF[cls].st===1;i++)await new Promise(r=>setTimeout(r,10));if(SINIF[cls].st!==2)throw Error('actual bank loader failed');return {url:BIN.url+'?v='+BIN.v,bytes:SINIF[cls].raw.byteLength,st:SINIF[cls].st};},
  pose:(name,t,root,yaw)=>{K={s:root};X.cur={r:IDX.find(x=>x[0]===name),t,raw:SINIF[cls].raw};govde({yaw,shield:null},K);},restore:()=>{if(K)geri(K)}};
 };"""
 files={"/":(b'<html><script src="/core.js"></script><script src="/loader.js"></script><script src="/decoder.js"></script><script src="/harness.js"></script></html>',"text/html"),
        "/core.js":(core.encode(),"application/javascript"),"/loader.js":(loader.encode(),"application/javascript"),"/decoder.js":(decoder.encode(),"application/javascript"),"/harness.js":(harness.encode(),"application/javascript")}
 requests=[];results={};body_active=[None]
 for c in manifest["classes"]:
  for kind,info in (("original",c["originalMeta"]),("candidate",c["candidateMeta"])):
   data=get(info["url"]) if kind=="original" else (stage/info["url"]).read_bytes()
   expected=c["originalBankSha"] if kind=="original" else c["candidateBankSha"]
   if sha(data)!=expected or len(data)!=info["bytes"]:raise ValueError("motion URL asset identity mismatch")
   files["/"+info["url"]+"?v="+info["v"]]=(data,"application/octet-stream")
 class H(BaseHTTPRequestHandler):
  def do_GET(self):
   key=self.path
   if key=="/body.glb":b,m=body_active[0],"model/gltf-binary"
   elif key in files:b,m=files[key]
   else:self.send_error(404);return
   if "?v=" in key:requests.append({"url":key,"bytes":len(b),"sha256":sha(b)})
   self.send_response(200);self.send_header("Content-Type",m);self.send_header("Cache-Control","no-store");self.send_header("Content-Length",str(len(b)));self.end_headers();self.wfile.write(b)
  def log_message(self,*args):pass
 server=ThreadingHTTPServer(("127.0.0.1",0),H);threading.Thread(target=server.serve_forever,daemon=True).start()
 try:
  with sync_playwright() as pw:
   br=pw.chromium.launch(executable_path=str(a.chrome),headless=True,args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
   try:
    for c in manifest["classes"]:
     cls=c["cls"];bodypath="assets/hero/"+cls+"_yeni.glb";body_active[0]=get(bodypath)
     num="997" if cls=="sovalye" else "1148";code=get("src/js/x/"+("997_sovalye_vurus.js" if cls=="sovalye" else "1148_cadi_buyu.js")).decode()
     old=json.loads(code.split("const VURUS"+num+"_IDX=",1)[1].split(";",1)[0]);tests=[];used=set()
     def add(name,tick,kind):
      key=(name,tick)
      if key not in used:used.add(key);tests.append({"name":name,"tick":tick,"kind":kind})
     for row in c["rows"]:
      if not row["addedTicks"]:continue
      for t in (0,round(row["seconds"]*120)):add(row["name"],t,"retained-endpoint")
      for t in row["addedTicks"]:add(row["name"],t,"new-retention-key")
      for window,metric in zip(row["windows"],row["original"]["contact"]):
       if window["targeted"]:
        for t in (window["startTick"],metric["worst"],window["endTick"]):add(row["name"],t,"affected-window")
     control=next(r for r in c["rows"] if r["unchanged"])
     for t in (0,round(control["contact"]*120),round(control["seconds"]*120)):add(control["name"],t,"unchanged-control")
     context=br.new_context();page=context.new_page();errors=[]
     page.on("pageerror",lambda e:errors.append(str(e)));page.on("console",lambda m:errors.append(m.text) if m.type=="error" else None)
     page.goto(f"http://127.0.0.1:{server.server_port}/");r=page.evaluate(JS,{"cls":cls,"meta0":c["originalMeta"],"meta1":c["candidateMeta"],"idx0":old,"idx1":c["candidateIndex"],"tests":tests});r["bodySha256"]=sha(body_active[0]);r["consoleErrors"]=errors;results[cls]=r;context.close()
   finally:br.close()
 finally:server.shutdown();server.server_close()
 out.write_text(json.dumps({"schema":1,"stageRelease":manifest["release"],"visualRelease":release,"emittedIndexSha256":sha(built),"emittedCoreSha256":sha(core.encode()),"emittedLoaderSha256":sha(loader.encode()),"emittedDecoderSha256":sha(decoder.encode()),"motionSourceSha256":sha(src.encode()),"requests":requests,"results":results,"adoptions":0},indent=2)+"\n")
if __name__=="__main__":main()
