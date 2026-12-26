#!/usr/bin/env python3
"""Official r147 KTX2Loader/transcoder + exact repository three.min.js and GLTFLoader.
Controlled local WebGL2/1 + forced RGBA32 paths; no game integration or physical-device claim.
"""
import argparse,base64,hashlib,json,math,os,re,struct,subprocess
from pathlib import Path
ORIGIN="http://ash-ktx-proof.invalid/"
HARNESS=r"""
async (cfg)=>{
 if(THREE.REVISION!=='147'||!window.KTX2Loader||!(KTX2Loader.prototype instanceof THREE.Loader))throw Error('wrong runtime bridge');
 const canvas=document.createElement('canvas'),opts={alpha:true,antialias:false,preserveDrawingBuffer:true};
 const context=canvas.getContext(cfg.webgl===1?'webgl':'webgl2',opts);
 if(!context)return {profile:cfg.profile,status:'unavailable',reason:'requested WebGL context not available'};
 const renderer=new THREE.WebGLRenderer({canvas,context,...opts});
 renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.NoToneMapping;renderer.setClearColor(0,0);
 const gl=renderer.getContext(),glVersion=gl.getParameter(gl.VERSION),supported=(gl.getSupportedExtensions()||[]).filter(x=>/compressed_texture/i.test(x));
 const loader=new KTX2Loader().setTranscoderPath('/basis/').setWorkerLimit(2).detectSupport(renderer);
 const detected={...loader.workerConfig};if(cfg.forceRGBA)for(const k of Object.keys(loader.workerConfig))loader.workerConfig[k]=false;
 const applied={...loader.workerConfig};
 const tl=new THREE.TextureLoader(),sc=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,5);
 cam.position.z=2;const geo=new THREE.PlaneGeometry(2,2),mat=new THREE.MeshBasicMaterial({toneMapped:false,transparent:false,depthWrite:false});
 const mesh=new THREE.Mesh(geo,mat);sc.add(mesh);
 const fmt=Object.fromEntries(['RGBAFormat','RGB_ETC1_Format','RGB_ETC2_Format','RGBA_ETC2_EAC_Format','RGB_S3TC_DXT1_Format','RGBA_S3TC_DXT5_Format','RGBA_BPTC_Format','RGBA_ASTC_4x4_Format','RGB_PVRTC_4BPPV1_Format','RGBA_PVRTC_4BPPV1_Format'].map(k=>[THREE[k],k]));
 const encoding=s=>s==='srgb'?THREE.sRGBEncoding:THREE.LinearEncoding;
 const prepare=(t,o,reps)=>{
  if(!t.userData.ashKTXPrepared){
   t.wrapS=t.wrapT=o.wrap==='repeat'?THREE.RepeatWrapping:THREE.ClampToEdgeWrapping;
   t.magFilter=THREE.LinearFilter;
   if(!t.isCompressedTexture){t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.encoding=encoding(o.space);}
   t.anisotropy=1;t.needsUpdate=true;t.userData.ashKTXPrepared=true;
  }
  t.repeat.set(reps,reps);
 };
 function clearErrors(){const e=[];for(let i=0;i<16;i++){const n=gl.getError();if(!n)break;e.push(n)}return e;}
 function render(t,o,div,reps=1){
  prepare(t,o,reps);const w=Math.max(1,Math.floor(o.width/div)),h=Math.max(1,Math.floor(o.height/div));
  renderer.setSize(w,h,false);
  const rt=new THREE.WebGLRenderTarget(w,h,{format:THREE.RGBAFormat,depthBuffer:false,stencilBuffer:false});
  rt.texture.encoding=encoding(o.space);
  const pixels=new Uint8Array(w*h*4);mat.map=t;mat.transparent=!!o.alpha;mat.blending=THREE.NoBlending;mat.needsUpdate=true;
  const prior=clearErrors();renderer.setRenderTarget(rt);renderer.clear();renderer.render(sc,cam);renderer.readRenderTargetPixels(rt,0,0,w,h,pixels);
  const errors=clearErrors();renderer.setRenderTarget(null);rt.dispose();
  return {pixels,w,h,errors:[...prior,...errors]};
 }
 function compare(a,b,role){
  if(a.w!==b.w||a.h!==b.h)throw Error('sample dimensions differ');
  const p=a.pixels,q=b.pixels;let rgb2=0,alpha2=0,flip2=0,cnt=0,channels=0,max=0,nonzero=0,nn=0,amin=255,amax=0;
  const hist=new Uint32Array(256),ah=new Uint32Array(1801);
  for(let y=0;y<a.h;y++)for(let x=0;x<a.w;x++){
   const i=(y*a.w+x)*4,j=((a.h-1-y)*a.w+x)*4;const ad=q[i+3]-p[i+3];alpha2+=ad*ad;amin=Math.min(amin,p[i+3]);amax=Math.max(amax,p[i+3]);
   if(p[i+3]>=16){
    cnt++;
    for(let k=0;k<3;k++){const d=q[i+k]-p[i+k],f=q[j+k]-p[i+k],ab=Math.abs(d);rgb2+=d*d;flip2+=f*f;channels++;hist[ab]++;max=Math.max(max,ab);if(d)nonzero++;}
    if(role==='normal'){
     const ax=p[i]/127.5-1,ay=p[i+1]/127.5-1,az=p[i+2]/127.5-1,bx=q[i]/127.5-1,by=q[i+1]/127.5-1,bz=q[i+2]/127.5-1;
     const den=Math.hypot(ax,ay,az)*Math.hypot(bx,by,bz);
     if(den>1e-7){const d=Math.acos(Math.max(-1,Math.min(1,(ax*bx+ay*by+az*bz)/den)))*180/Math.PI;ah[Math.min(1800,Math.round(d*10))]++;nn++}
    }
   }
  }
  function pct(h,n){if(!n)return null;let s=0;for(let i=0;i<h.length;i++){s+=h[i];if(s>=Math.ceil(n*.95))return i}return null}
  return {width:a.w,height:a.h,visible_pixels:cnt,rgb_rms:channels?Math.sqrt(rgb2/channels):null,
    rgb_flip_rms:channels?Math.sqrt(flip2/channels):null,rgb_p95_abs:pct(hist,channels),rgb_max_abs:max,
    alpha_rms:Math.sqrt(alpha2/(p.length/4)),source_alpha_min:amin,source_alpha_max:amax,different_rgb_channels:nonzero,
    normal_p95_degrees:nn?pct(ah,nn)/10:null,source_gl_errors:a.errors,candidate_gl_errors:b.errors,gl_errors:[...a.errors,...b.errors]};
 }
 const rows=[];const origCache=new Map();
 for(const c of cfg.candidates){
  const o=cfg.originals[c.source_key];
  try{
   let source=origCache.get(c.source_key);
   if(!source){
    const t=await tl.loadAsync('/orig/'+c.source_key+'.webp');source={tex:t,views:new Map()};origCache.set(c.source_key,source);
   }
   const k=await loader.loadAsync('/candidate/'+c.file);
   const mips=k.mipmaps.map(v=>({width:v.width,height:v.height,bytes:v.data.byteLength}));
   const views=[];
   for(const [div,reps] of [[1,1],[4,1],[16,1],...(o.wrap==='repeat'?[[4,4]]:[])]){
    const key=div+':'+reps;if(!source.views.has(key))source.views.set(key,render(source.tex,o,div,reps));
    const a=source.views.get(key),b=render(k,o,div,reps);
    views.push({div,repetition:reps,...compare(a,b,o.role)});
   }
   const expected=o.space==='srgb'?THREE.sRGBEncoding:THREE.LinearEncoding;
   rows.push({label:c.label,status:'measured',format:fmt[k.format]||k.format,encoding:k.encoding,expected_encoding:expected,encoding_ok:k.encoding===expected,
      flipY:k.flipY,premultiplyAlpha:k.premultiplyAlpha,levels:mips.length,mip_dimensions:mips.map(m=>[m.width,m.height]),
      decoded_mip_transfer_bytes:mips.reduce((s,m)=>s+m.bytes,0),
      original_rgba_mip_estimate:(()=>{let w=o.width,h=o.height,n=0;while(true){n+=w*h*4;if(w===1&&h===1)break;w=Math.max(1,w>>1);h=Math.max(1,h>>1)}return n;})(),
      mip_count_ok:mips.length===c.ktx_header.levels,
      mip_dimensions_ok:JSON.stringify(mips.map(m=>[m.width,m.height]))===JSON.stringify(c.ktx_header.level_index.map(m=>[m.width,m.height])),
      views,gl_error_count:views.reduce((n,v)=>n+v.gl_errors.length,0),is_vendor_texture:k instanceof THREE.Texture});
   k.dispose();
  }catch(e){rows.push({label:c.label,status:'failed',error:String(e).slice(0,240)});}
 }
 // Real PBR material with original stone color/normal/roughness, two minification settings.
 const pbr=[];
 if(cfg.webgl===2){
  try{
   const original=['floor','normal','rough'].map(name=>origCache.get(name).tex);
   function shade(textures,div){
    const scene=new THREE.Scene();scene.background=new THREE.Color(0x171412);
    const light=new THREE.DirectionalLight(0xffffff,1.8);light.position.set(2,4,3);scene.add(light);scene.add(new THREE.HemisphereLight(0xaaaaff,0x776655,.85));
    ['floor','normal','rough'].forEach((name,i)=>prepare(textures[i],cfg.originals[name],3));
    const pm=new THREE.MeshStandardMaterial({map:textures[0],normalMap:textures[1],roughnessMap:textures[2],roughness:1,metalness:0,toneMapped:false});
    pm.normalScale.set(1.1,1.1);const plane=new THREE.Mesh(geo,pm);scene.add(plane);
    const cp=new THREE.OrthographicCamera(-1.4,1.4,1.4,-1.4,.1,8);cp.position.set(.6,.4,2.8);cp.lookAt(0,0,0);
    const size=512/div;renderer.setSize(size,size,false);
    const rt=new THREE.WebGLRenderTarget(size,size,{format:THREE.RGBAFormat});rt.texture.encoding=THREE.sRGBEncoding;
    const pixels=new Uint8Array(size*size*4),prior=clearErrors();renderer.setRenderTarget(rt);renderer.clear();renderer.render(scene,cp);renderer.readRenderTargetPixels(rt,0,0,size,size,pixels);
    const errors=clearErrors();renderer.setRenderTarget(null);rt.dispose();pm.dispose();return {pixels,w:size,h:size,errors:[...prior,...errors]};
   }
   const baseline=[1,4].map(div=>shade(original,div));
   for(const codec of ['etc1s','uastc']){
    const maps=await Promise.all(['floor','normal','rough'].map(n=>loader.loadAsync('/candidate/'+n+'-'+codec+'-mips-lower.ktx2')));
    const views=[1,4].map((div,i)=>({div,...compare(baseline[i],shade(maps,div),'color')}));
    pbr.push({codec,status:'measured',views});maps.forEach(t=>t.dispose());
   }
  }catch(e){pbr.push({status:'failed',error:String(e).slice(0,220)})}
 }
 // Exercise actual vendor GLTFLoader optional extension fallback and required extension rejection.
 let fallback={status:'not-requested'};
 if(cfg.gltf){
  try{
   const optional=await new THREE.GLTFLoader().loadAsync('/optional.gltf');
   const withKTX=await new THREE.GLTFLoader().setKTX2Loader(loader).loadAsync('/optional.gltf');
   function map(g){let t=null;g.scene.traverse(x=>{if(x.isMesh&&!t)t=x.material.map});if(!t)throw Error('fixture map absent');return t;}
   const a=map(optional),b=map(withKTX),o=cfg.originals.floor;
   // GLTF UV convention uses flipY=false, unlike standalone WebP TextureLoader.
   const pixA=render(a,o,1,1),pixB=render(b,o,1,1),comparison=compare(pixA,pixB,'color');
   let requiredReject=false,requiredError='';
   try{await new THREE.GLTFLoader().loadAsync('/required.gltf')}catch(e){requiredReject=true;requiredError=String(e).slice(0,150)}
   fallback={status:'measured',fallbackIsWebP:!a.isCompressedTexture,withLoaderCompressed:b.isCompressedTexture,
    sourceFlipY:a.flipY,ktxFlipY:b.flipY,requiredWithoutLoaderRejected:requiredReject,requiredError,comparison};
   a.dispose();b.dispose();
  }catch(e){fallback={status:'failed',error:String(e).slice(0,240)};}
 }
 for(const x of origCache.values())x.tex.dispose();
 geo.dispose();mat.dispose();loader.dispose();renderer.dispose();renderer.forceContextLoss();
 return {profile:cfg.profile,status:'measured',webgl2:renderer.capabilities.isWebGL2,glVersion,detected,applied,supported,
    revision:THREE.REVISION,rows,fallback,pbr};
}
"""

def hashfile(p):
    with Path(p).open("rb") as f:return hashlib.file_digest(f,"sha256").hexdigest()
def fixture(required):
    # Original supplied image endpoints, only a new elementary triangle fixture.
    pos=struct.pack("<9f",-1,-1,0,1,-1,0,0,1,0)
    uv=struct.pack("<6f",0,1,1,1,.5,0)
    idx=struct.pack("<3H",0,1,2)+b"\0\0";buf=pos+uv+idx
    x={"asset":{"version":"2.0"},"extensionsUsed":["KHR_texture_basisu"],
       "buffers":[{"uri":"data:application/octet-stream;base64,"+base64.b64encode(buf).decode(),"byteLength":len(buf)}],
       "bufferViews":[{"buffer":0,"byteOffset":0,"byteLength":36,"target":34962},{"buffer":0,"byteOffset":36,"byteLength":24,"target":34962},{"buffer":0,"byteOffset":60,"byteLength":6,"target":34963}],
       "accessors":[{"bufferView":0,"componentType":5126,"count":3,"type":"VEC3","min":[-1,-1,0],"max":[1,1,0]},
                    {"bufferView":1,"componentType":5126,"count":3,"type":"VEC2"},{"bufferView":2,"componentType":5123,"count":3,"type":"SCALAR"}],
       "images":[{"uri":"orig/floor.webp"},{"uri":"candidate/floor-etc1s-mips-upper.ktx2","mimeType":"image/ktx2"}],
       "textures":[{"source":0,"extensions":{"KHR_texture_basisu":{"source":1}}}],
       "materials":[{"pbrMetallicRoughness":{"baseColorTexture":{"index":0},"metallicFactor":0,"roughnessFactor":1}}],
       "meshes":[{"primitives":[{"attributes":{"POSITION":0,"TEXCOORD_0":1},"indices":2,"material":0}]}],
       "nodes":[{"mesh":0}],"scenes":[{"nodes":[0]}],"scene":0}
    if required:x["extensionsRequired"]=["KHR_texture_basisu"]
    return json.dumps(x)
def preflight(root,stage,official):
    root=root.resolve();stage=stage.resolve();official=official.resolve()
    if stage.is_relative_to(root) or official.is_relative_to(root):raise ValueError("independent staging/tool installation required")
    m=json.loads((stage/"manifest.json").read_text());head=subprocess.check_output(["git","-C",str(root),"rev-parse","HEAD"],text=True).strip()
    if m.get("release")!=head:raise ValueError("stage release differs")
    if json.loads((official/"package.json").read_text())["version"]!="0.147.0":raise ValueError("official r147 expected")
    for key,o in m["originals"].items():
        p=root/o["path"]
        if p.is_symlink() or not p.resolve().is_relative_to(root) or hashfile(p)!=o["sha256"]:raise ValueError("source SHA mismatch")
    for c in m["candidates"]:
        f=stage/c["file"]
        if f.is_symlink() or not f.resolve().is_relative_to(stage) or hashfile(f)!=c["sha256"]:raise ValueError("candidate SHA mismatch")
    loader=official/"examples/jsm/loaders/KTX2Loader.js"
    s=loader.read_text("utf-8");match=re.search(r"import\s*\{([\s\S]*?)\}\s*from ['\"]three['\"]",s)
    if not match:raise ValueError("official loader import block absent")
    names=[k.strip() for k in match[1].split(",") if k.strip()]
    if any(not re.fullmatch(r"[A-Za-z0-9_]+",k) for k in names):raise ValueError("unsupported official import bridge")
    bridge="export const {"+",".join(names)+"}=globalThis.THREE;"
    return m,bridge
def run(root,stage,official,chrome,profile):
    from playwright.sync_api import sync_playwright
    manifest,bridge=preflight(root,stage,official);rows=[]
    all_profiles=[("native-webgl2",2,False,True),("forced-rgba-webgl2",2,True,True),("native-webgl1",1,False,True)]
    with sync_playwright() as p,p.chromium.launch(executable_path=chrome,args=["--no-sandbox","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as b:
        for label,webgl,forced,gltf in all_profiles:
            if profile and label not in profile:continue
            errors=[];warnings=[]
            with b.new_context(viewport={"width":512,"height":512},service_workers="block") as c:
                static={"/vendor.js":root/"vendor/three-r147/build/three.min.js","/gltfloader.js":root/"vendor/three-r147/examples/js/loaders/GLTFLoader.min.js"}
                for f in ["loaders/KTX2Loader.js","utils/WorkerPool.js","libs/ktx-parse.module.js","libs/zstddec.module.js"]:
                    static["/official/"+f]=official/"examples/jsm"/f
                for f in ["basis_transcoder.js","basis_transcoder.wasm"]:
                    static["/basis/"+f]=official/"examples/js/libs/basis"/f
                for key,o in manifest["originals"].items():static["/orig/"+key+".webp"]=root/o["path"]
                for item in manifest["candidates"]:static["/candidate/"+item["file"]]=stage/item["file"]
                html='<script src="/vendor.js"></script><script src="/gltfloader.js"></script><script type="importmap">{"imports":{"three":"/bridge.js"}}</script><script type="module">import {KTX2Loader} from "/official/loaders/KTX2Loader.js";window.KTX2Loader=KTX2Loader</script>'
                def route(r):
                    url=r.request.url;key="/"+url.removeprefix(ORIGIN)
                    if url==ORIGIN:r.fulfill(body=html,content_type="text/html")
                    elif url.startswith(ORIGIN) and key=="/bridge.js":r.fulfill(body=bridge,content_type="application/javascript")
                    elif url.startswith(ORIGIN) and key in {"/optional.gltf","/required.gltf"}:r.fulfill(body=fixture(key=="/required.gltf"),content_type="application/json")
                    elif url.startswith(ORIGIN) and key in static:
                        f=static[key];ctype={".js":"application/javascript",".wasm":"application/wasm",".webp":"image/webp",".ktx2":"application/octet-stream"}.get(f.suffix,"application/octet-stream")
                        r.fulfill(path=str(f),content_type=ctype)
                    else:r.abort()
                c.route("**/*",route)
                page=c.new_page();page.on("pageerror",lambda e:errors.append(str(e)[:240]))
                page.on("console",lambda q:errors.append(q.text[:200]) if q.type=="error" else warnings.append(q.text[:200]) if q.type=="warning" else None)
                try:
                    page.goto(ORIGIN,wait_until="load",timeout=60000);page.wait_for_function("typeof KTX2Loader === 'function'",timeout=30000)
                    selected=manifest["candidates"] if webgl==2 else [x for x in manifest["candidates"] if x["mips"] and x["orientation"]=="lower"]
                    result=page.evaluate(HARNESS,{"profile":label,"webgl":webgl,"forceRGBA":forced,"originals":manifest["originals"],"candidates":selected,"gltf":gltf})
                except Exception as e:result={"profile":label,"status":"failed","error":str(e)[:500]}
                result["console_errors"]=errors;result["console_warnings"]=list(dict.fromkeys(warnings))[:30]
                print(json.dumps({"profile":label,"status":result["status"],"rows":len(result.get("rows",[])),"measured":sum(r.get("status")=="measured" for r in result.get("rows",[])),"errors":len(errors),"fallback":result.get("fallback",{}).get("status")}),flush=True)
                rows.append(result)
    metadata={"scope":"Exact repo core+vendor GLTFLoader, official npm r147 KTX2Loader/basis modules through ES bridge, SwiftShader only, forced RGBA = synthetic profile.",
      "release":manifest["release"],"vendor_core_sha256":hashfile(root/"vendor/three-r147/build/three.min.js"),
      "official_core_sha256":hashfile(official/"build/three.min.js"),"vendor_gltfloader_sha256":hashfile(root/"vendor/three-r147/examples/js/loaders/GLTFLoader.min.js"),
      "official_loader_sha256":hashfile(official/"examples/jsm/loaders/KTX2Loader.js"),
      "official_basis_js_sha256":hashfile(official/"examples/js/libs/basis/basis_transcoder.js"),
      "official_basis_wasm_sha256":hashfile(official/"examples/js/libs/basis/basis_transcoder.wasm")}
    return {"schema":1,**metadata,"profiles":rows}
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--root",type=Path,required=True);p.add_argument("--stage",type=Path,required=True);p.add_argument("--official-three",type=Path,required=True);p.add_argument("--chrome",required=True)
    p.add_argument("--profile",action="append",choices=["native-webgl2","forced-rgba-webgl2","native-webgl1"]);p.add_argument("--json",type=Path,required=True);a=p.parse_args()
    r=run(a.root.resolve(),a.stage.resolve(),a.official_three.resolve(),a.chrome,a.profile)
    a.json.write_text(json.dumps(r,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    return int(any(p["status"]=="failed" or any(x["status"]=="failed" for x in p.get("rows",[])) for p in r["profiles"]))
if __name__=="__main__":raise SystemExit(main())
