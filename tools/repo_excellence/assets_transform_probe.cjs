#!/usr/bin/env node
// Candidate-only glTF Transform compression. Never overwrites runtime assets.
const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto'),zlib=require('node:zlib'),{createRequire}=require('node:module');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
function array(a){if(!a)return null;const v=a.getArray();return {type:a.getType(),component:a.getComponentType(),normalized:a.getNormalized(),count:a.getCount(),sha:v?hash(Buffer.from(v.buffer,v.byteOffset,v.byteLength)):null};}
function index(list,v){return v==null?null:list.indexOf(v)}
function signature(doc){
 const r=doc.getRoot(),nodes=r.listNodes(),meshes=r.listMeshes(),skins=r.listSkins(),mats=r.listMaterials(),textures=r.listTextures();
 const tex=t=>t?{mime:t.getMimeType(),sha:t.getImage()?hash(t.getImage()):null}:null;
 const texInfo=(m,k)=>{const t=m['get'+k+'Texture']?.(),i=m['get'+k+'TextureInfo']?.();return t?{image:tex(t),coord:i?.getTexCoord(),min:i?.getMinFilter(),mag:i?.getMagFilter(),wrapS:i?.getWrapS(),wrapT:i?.getWrapT()}:null;};
 return {
  scenes:r.listScenes().map(x=>({name:x.getName(),children:x.listChildren().map(n=>index(nodes,n))})),
  defaultScene:index(r.listScenes(),r.getDefaultScene()),
  nodes:nodes.map(n=>({name:n.getName(),translation:n.getTranslation(),rotation:n.getRotation(),scale:n.getScale(),weights:n.getWeights(),
   children:n.listChildren().map(x=>index(nodes,x)),mesh:index(meshes,n.getMesh()),skin:index(skins,n.getSkin())})),
  mesh:meshes.map(m=>({name:m.getName(),weights:m.getWeights(),primitives:m.listPrimitives().map(p=>({
   mode:p.getMode(),material:index(mats,p.getMaterial()),indices:array(p.getIndices()),
   attrs:Object.fromEntries(p.listSemantics().sort().map(s=>[s,array(p.getAttribute(s))])),
   morph:p.listTargets().map(t=>Object.fromEntries(t.listSemantics().sort().map(s=>[s,array(t.getAttribute(s))])))
  }))})),
  skin:skins.map(s=>({name:s.getName(),joints:s.listJoints().map(x=>index(nodes,x)),skeleton:index(nodes,s.getSkeleton()),ibm:array(s.getInverseBindMatrices())})),
  animations:r.listAnimations().map(a=>({name:a.getName(),channels:a.listChannels().map(c=>({node:index(nodes,c.getTargetNode()),path:c.getTargetPath(),
    input:array(c.getSampler()?.getInput()),output:array(c.getSampler()?.getOutput()),interpolation:c.getSampler()?.getInterpolation()}))})),
  materials:mats.map(m=>({name:m.getName(),base:m.getBaseColorFactor(),metal:m.getMetallicFactor(),rough:m.getRoughnessFactor(),
    emissive:m.getEmissiveFactor(),alphaMode:m.getAlphaMode(),alphaCutoff:m.getAlphaCutoff(),doubleSided:m.getDoubleSided(),
    normalScale:m.getNormalScale(),aoStrength:m.getOcclusionStrength(),
    textures:Object.fromEntries(['BaseColor','MetallicRoughness','Normal','Occlusion','Emissive'].map(k=>[k,texInfo(m,k)]))})),
  textures:textures.map(tex)
 };
}
function structuralDiff(a,b){return Object.fromEntries(Object.keys(a).map(k=>[k,JSON.stringify(a[k])===JSON.stringify(b[k])]))}
function arg(args,k){const i=args.indexOf(k);if(i<0||!args[i+1])throw Error(k+' required');const v=args[i+1];args.splice(i,2);return v}
async function main(){
 const args=process.argv.slice(2),root=await fs.realpath(arg(args,'--root')),kit=await fs.realpath(arg(args,'--kit')),out=await fs.realpath(arg(args,'--out'));
 if(out===root||!path.isAbsolute(out)||!path.relative(root,out).startsWith('..'))throw Error('out must be outside source checkout');
 const lossy=args.includes('--lossy-control');if(lossy)args.splice(args.indexOf('--lossy-control'),1);
 const req=createRequire(path.join(kit,'package.json')), {NodeIO,Logger}=req('@gltf-transform/core'),{ALL_EXTENSIONS,EXTMeshoptCompression}=req('@gltf-transform/extensions'),{meshopt}=req('@gltf-transform/functions'),{MeshoptEncoder,MeshoptDecoder}=req('meshoptimizer');
 await Promise.all([MeshoptEncoder.ready,MeshoptDecoder.ready]);
 const io=new NodeIO().setLogger(new Logger(Logger.Verbosity.ERROR)).registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
 const results=[];
 for(const name of args){
  const input=await fs.realpath(path.resolve(root,name)),rel=path.relative(root,input);
  if(rel==='..'||rel.startsWith('..'+path.sep)||path.isAbsolute(rel)||path.extname(input)!=='.glb')throw Error('bad input');
  const original=await io.read(input),a=signature(original);
  const variant=lossy?'lossy-control':'extension-only';
  const target=path.join(out,path.basename(input,'.glb')+'-'+variant+'.glb');
  try{await fs.stat(target);throw Error('candidate already exists');}catch(e){if(e.code!=='ENOENT')throw e}
  original.setLogger(new Logger(Logger.Verbosity.ERROR));
  if(lossy)await original.transform(meshopt({encoder:MeshoptEncoder,level:'medium'}));
  else original.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.QUANTIZE});
  const b0=await fs.readFile(input);
  // IO writes only into the independent candidate folder.
  await io.write(target,original);
  const b1=await fs.readFile(target),b=signature(await io.read(target));
  const diff=structuralDiff(a,b);
  results.push({source:rel,candidate:target,variant,originalBytes:b0.length,candidateBytes:b1.length,
   originalGzip:zlib.gzipSync(b0,{level:9}).length,candidateGzip:zlib.gzipSync(b1,{level:9}).length,
   equal:diff,allEqual:Object.values(diff).every(Boolean),counts:{nodes:a.nodes.length,meshes:a.mesh.length,skins:a.skin.length,clips:a.animations.length,materials:a.materials.length},
   sourceHash:hash(b0),candidateHash:hash(b1),policy:'Semantic buffer bytes, object graphs, basic material/texture properties. Pixel and original r147 loader gates are independent.'});
 }
 console.log(JSON.stringify({schema:1,results},null,2));
}
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=2});
module.exports={array,structuralDiff,signature};
