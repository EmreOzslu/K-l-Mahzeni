#!/usr/bin/env python3
"""Original r147 GLTFLoader, fixed cameras and deterministic same-bone poses (local only)."""
import argparse,json,mimetypes,os
from pathlib import Path
from playwright.sync_api import sync_playwright

ORIGIN='http://asset-parity.invalid/'
HARNESS=r"""
async (pair)=>{
 const loader=new THREE.GLTFLoader();
 await MeshoptDecoder.ready;loader.setMeshoptDecoder(MeshoptDecoder);
 const [a,b]=await Promise.all([loader.loadAsync('/original.glb'),loader.loadAsync('/candidate.glb')]);
 const renderer=new THREE.WebGLRenderer({antialias:false,alpha:false,preserveDrawingBuffer:true});
 renderer.setSize(320,320,false);renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.NoToneMapping;
 renderer.setClearColor(0x17212b,1);
 const target=new THREE.WebGLRenderTarget(320,320,{format:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false});
 const gl=renderer.getContext(),world=new THREE.Scene();world.background=new THREE.Color(0x17212b);
 world.add(new THREE.HemisphereLight(0xbbccd9,0x8e8274,1.2));
 const light=new THREE.DirectionalLight(0xffffff,1.8);light.position.set(3,5,4);world.add(light);
 const fill=new THREE.DirectionalLight(0xffcc9a,.8);fill.position.set(-4,2,-3);world.add(fill);
 function setup(g){
  g.scene.updateMatrixWorld(true);
  const bones=[],skins=[],meshes=[];
  g.scene.traverse(o=>{if(o.isBone)bones.push({o,name:o.name,q:o.quaternion.clone()});
   if(o.isSkinnedMesh)skins.push(o);
   if(o.isMesh)meshes.push(o);
   // Do not let stale skinned bounding boxes eliminate a posed mesh from comparison.
   if(o.isSkinnedMesh)o.frustumCulled=false;
  });
  return {g,bones,skins,meshes};
 }
 const original=setup(a),candidate=setup(b),box=new THREE.Box3().setFromObject(a.scene),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());
 const radius=Math.max(size.x,size.y,size.z);if(!Number.isFinite(radius)||radius<=0)throw Error('invalid model bounds');
 const camera=new THREE.PerspectiveCamera(35,1,Math.max(radius*.001,.0001),radius*20);
 const pixelsA=new Uint8Array(320*320*4),pixelsB=new Uint8Array(320*320*4),results=[];
 function draw(model,pose,angle,pixels){
  // Original and candidate use identical absolute per-bone relative rotations; no game clips invented.
  model.bones.forEach((v,i)=>{
   v.o.quaternion.copy(v.q);
   if(pose&&i%7===2){const axis=new THREE.Vector3(0,0,1),q=new THREE.Quaternion().setFromAxisAngle(axis,pose*(i%2?-.12:.12));v.o.quaternion.multiply(q);}
  });
  world.add(model.g.scene);world.updateMatrixWorld(true);
  model.skins.forEach(s=>s.skeleton.update());
  camera.position.copy(center).add(new THREE.Vector3(Math.sin(angle)*radius*2.7,radius*.64,Math.cos(angle)*radius*2.7));camera.lookAt(center);
  renderer.setRenderTarget(target);renderer.clear();renderer.render(world,camera);renderer.readRenderTargetPixels(target,0,0,320,320,pixels);
  const info={calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,matrices:model.skins.map(s=>Array.from(s.skeleton.boneMatrices)),error:gl.getError()};
  world.remove(model.g.scene);renderer.setRenderTarget(null);
  return info;
 }
 for(const pose of [0,1])for(const angle of [.35,2.2]){
  const ra=draw(original,pose,angle,pixelsA),rb=draw(candidate,pose,angle,pixelsB);
  let different=0,maxDelta=0,nonBackground=0;
  const r0=pixelsA[0],g0=pixelsA[1],b0=pixelsA[2];
  for(let i=0;i<pixelsA.length;i++){
   const d=Math.abs(pixelsA[i]-pixelsB[i]);if(d)different++;maxDelta=Math.max(maxDelta,d);
   if(i%4===0&&(pixelsA[i]!==r0||pixelsA[i+1]!==g0||pixelsA[i+2]!==b0))nonBackground++;
  }
  results.push({pose,angle,differentChannels:different,maxDelta,nonBackground,draws:[ra.calls,rb.calls],triangles:[ra.triangles,rb.triangles],matrixExact:JSON.stringify(ra.matrices)===JSON.stringify(rb.matrices),gl:[ra.error,rb.error]});
 }
 const bonesEqual=JSON.stringify(original.bones.map(v=>v.name))===JSON.stringify(candidate.bones.map(v=>v.name));
 const result={label:pair,bones:[original.bones.length,candidate.bones.length],skins:[original.skins.length,candidate.skins.length],
  meshes:[original.meshes.length,candidate.meshes.length],bonesEqual,results,
  pass:bonesEqual&&results.every(r=>!r.differentChannels&&r.nonBackground>20&&r.matrixExact&&r.draws[0]===r.draws[1]&&r.triangles[0]===r.triangles[1]&&r.gl.every(x=>!x))};
 target.dispose();renderer.dispose();renderer.forceContextLoss();return result;
}
"""
def run(root,pairs,chrome):
    root=root.resolve();results=[]
    with sync_playwright() as p,p.chromium.launch(executable_path=chrome,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as browser:
        for label,orig,candidate in pairs:
            errors=[]
            with browser.new_context(viewport={'width':320,'height':320},service_workers='block') as context:
                static={'/three.js':root/'vendor/three-r147/build/three.min.js',
                        '/loader.js':root/'vendor/three-r147/examples/js/loaders/GLTFLoader.min.js',
                        '/decoder.js':root/'vendor/three-r147/examples/js/libs/meshopt_decoder.js',
                        '/original.glb':orig,'/candidate.glb':candidate}
                def route(r):
                    url=r.request.url
                    if url==ORIGIN:r.fulfill(body='<script src="/three.js"></script><script src="/decoder.js"></script><script src="/loader.js"></script>',content_type='text/html')
                    elif url.startswith(ORIGIN) and '/'+url.removeprefix(ORIGIN) in static:
                        f=static['/'+url.removeprefix(ORIGIN)];r.fulfill(path=str(f),content_type='application/octet-stream' if f.suffix=='.glb' else 'application/javascript')
                    else:r.abort()
                context.route('**/*',route)
                page=context.new_page();page.on('pageerror',lambda e:errors.append(str(e)[:160]))
                try:
                    page.goto(ORIGIN,wait_until='load',timeout=60000)
                    result=page.evaluate(HARNESS,label)
                    result['pageErrors']=errors
                    result['pass']=result['pass'] and not errors
                except Exception as e:result={'label':label,'pass':False,'error':str(e)[:300],'pageErrors':errors}
                print(json.dumps(result,ensure_ascii=False),flush=True);results.append(result)
    return results
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--root',type=Path,required=True);p.add_argument('--chrome',required=True)
    p.add_argument('--pair',nargs=3,action='append',metavar=('LABEL','ORIGINAL','CANDIDATE'),required=True);p.add_argument('--json',type=Path,required=True)
    a=p.parse_args();pairs=[(k,Path(x).resolve(),Path(y).resolve()) for k,x,y in a.pair]
    d=run(a.root,pairs,a.chrome);a.json.write_text(json.dumps({'schema':1,'rows':d,'passed':sum(x['pass'] for x in d),'models':len(d)},indent=2))
    return int(not all(x['pass'] for x in d))
if __name__=='__main__':raise SystemExit(main())
