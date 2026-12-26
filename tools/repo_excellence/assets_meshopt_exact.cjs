#!/usr/bin/env node
// Independent, byte-exact meshoptimizer bufferView encoding with original r147 decoder proof.
// Uses NO glTF Transform graph roundtrip, quantization, reorder, weld, or simplification.
const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto'),zlib=require('node:zlib'),{createRequire}=require('node:module');
const EXT='EXT_meshopt_compression',hash=b=>crypto.createHash('sha256').update(b).digest('hex');
function parse(b){
 if(b.length<28||b.toString('ascii',0,4)!=='glTF'||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length)throw Error('bad GLB');
 const chunks=[];let i=12;
 while(i<b.length){if(i+8>b.length)throw Error('truncated chunk');const n=b.readUInt32LE(i),tag=b.toString('ascii',i+4,i+8);i+=8;if(n%4||i+n>b.length)throw Error('bad chunk');chunks.push([tag,b.subarray(i,i+n)]);i+=n;}
 if(chunks.length!==2||chunks[0][0]!=='JSON'||chunks[1][0]!=='BIN\0')throw Error('require ordinary JSON+BIN GLB');
 return {doc:JSON.parse(chunks[0][1]),bin:chunks[1][1]};
}
function padded(b,c=0){return Buffer.concat([b,Buffer.alloc((-b.length)&3,c)])}
function pack(doc,bin){const j=padded(Buffer.from(JSON.stringify(doc)),32),v=padded(bin),h=Buffer.alloc(12);h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(12+8+j.length+8+v.length,8);
 const c=(tag,b)=>{const h=Buffer.alloc(8);h.writeUInt32LE(b.length);h.write(tag,4);return Buffer.concat([h,b])};return Buffer.concat([h,c('JSON',j),c('BIN\0',v)])}
function originalViews(doc,bin){return doc.bufferViews.map(v=>{if(v.buffer!==0||!Number.isInteger(v.byteLength)||v.byteLength<=0|| (v.byteOffset||0)+v.byteLength>bin.length)throw Error('unsafe bufferView');return bin.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength)})}
function canonical(doc){const d=JSON.parse(JSON.stringify(doc));delete d.buffers;d.bufferViews.forEach(v=>{delete v.buffer;delete v.byteOffset;if(v.extensions){delete v.extensions[EXT];if(!Object.keys(v.extensions).length)delete v.extensions}});
 for(const k of ['extensionsUsed','extensionsRequired'])if(d[k]){d[k]=d[k].filter(x=>x!==EXT);if(!d[k].length)delete d[k]}
 return JSON.stringify(d)}
function proof(original,candidate,decoder){
 const a=parse(original),b=parse(candidate),views=originalViews(a.doc,a.bin);
 const checks=b.doc.bufferViews.map((v,i)=>{
  const ex=v.extensions?.[EXT];let data;
  if(ex){data=new Uint8Array(ex.count*ex.byteStride);decoder.decodeGltfBuffer(data,ex.count,ex.byteStride,
    new Uint8Array(b.bin.buffer,b.bin.byteOffset+(ex.byteOffset||0),ex.byteLength),ex.mode,ex.filter||'NONE');}
  else{if(v.buffer!==0)throw Error('unexpected fallback buffer');data=b.bin.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength)}
  return Buffer.from(data).equals(views[i]);
 });
 return {graphEqual:canonical(a.doc)===canonical(b.doc),allViewsEqual:checks.length===views.length&&checks.every(Boolean),viewCount:checks.length,
  viewBytes:views.reduce((n,b)=>n+b.length,0),badViews:checks.map((ok,i)=>ok?null:i).filter(x=>x!==null)};
}
function encode(original,encoder,decoder){
 const {doc,bin}=parse(original);
 if(doc.buffers?.length!==1||doc.buffers[0].uri||doc.extensionsUsed?.includes(EXT)||doc.extensionsRequired?.includes(EXT))throw Error('original must be uncompressed single embedded buffer');
 const views=originalViews(doc,bin),images=new Set((doc.images||[]).map(i=>i.bufferView)),indices=new Map(),accViews=new Set((doc.accessors||[]).map(a=>a.bufferView));
 for(const m of doc.meshes||[])for(const p of m.primitives||[])if(p.indices!==undefined){
  const a=doc.accessors[p.indices],v=a.bufferView;const s=a.componentType===5123?2:a.componentType===5125?4:0;
  if(indices.has(v)&&indices.get(v)!==s)indices.set(v,0);else indices.set(v,s)
 }
 const clone=JSON.parse(JSON.stringify(doc)),parts=[];let pos=0,count=0,raw=0;
 function push(b){const n=(-pos)&3;if(n){parts.push(Buffer.alloc(n));pos+=n;}const off=pos;parts.push(b);pos+=b.length;return off;}
 for(let i=0;i<views.length;i++){
  const old=doc.bufferViews[i],v=clone.bufferViews[i],data=views[i];
  let stride=old.byteStride||4,mode='ATTRIBUTES';
  if(indices.has(i)||old.target===34963){stride=indices.get(i)||0;mode='INDICES';}
  const eligible=accViews.has(i)&&!images.has(i)&&(!old.extensions||!Object.keys(old.extensions).length)&&stride>0&&stride<=256&&data.length%stride===0;
  let compressed=null;
  if(eligible){
   try{const bytes=encoder.encodeGltfBuffer(new Uint8Array(data),data.length/stride,stride,mode);
    if(bytes.length+32<data.length){const check=new Uint8Array(data.length);decoder.decodeGltfBuffer(check,data.length/stride,stride,bytes,mode,'NONE');
      if(!Buffer.from(check).equals(data))throw Error('encoder did not roundtrip exactly');
      compressed=Buffer.from(bytes);}
   }catch(e){if(e.message==='encoder did not roundtrip exactly')throw e;else compressed=null}
  }
  if(compressed){
   const off=push(compressed);v.buffer=1;v.byteOffset=old.byteOffset||0;v.extensions={...v.extensions,[EXT]:{buffer:0,byteOffset:off,byteLength:compressed.length,byteStride:stride,count:data.length/stride,mode,filter:'NONE'}};count++;
  }else{v.buffer=0;v.byteOffset=push(data);raw++;}
 }
 if(!count)throw Error('no smaller lossless bufferViews found');
 const newBin=Buffer.concat(parts);clone.buffers=[{...clone.buffers[0],byteLength:newBin.length},{byteLength:doc.buffers[0].byteLength,extensions:{[EXT]:{fallback:true}}}];
 clone.extensionsUsed=[...(clone.extensionsUsed||[]),EXT];clone.extensionsRequired=[...(clone.extensionsRequired||[]),EXT];
 const candidate=pack(clone,newBin),e=proof(original,candidate,decoder);
 if(!e.graphEqual||!e.allViewsEqual)throw Error('decoded data or scene graph changed');
 return {candidate,proof:{...e,compressedViews:count,rawViews:raw}};
}
function arg(a,k){const i=a.indexOf(k);if(i<0||!a[i+1])throw Error(k+' required');const v=a[i+1];a.splice(i,2);return v;}
async function main(){
 const args=process.argv.slice(2),root=await fs.realpath(arg(args,'--root')),kit=await fs.realpath(arg(args,'--kit')),out=await fs.realpath(arg(args,'--out'));
 if(!path.relative(root,out).startsWith('..'))throw Error('candidate output must be separate');
 const req=createRequire(path.join(kit,'package.json')),{MeshoptEncoder}=req('meshoptimizer'),
 decoder=require(path.join(root,'vendor/three-r147/examples/js/libs/meshopt_decoder.js'));
 await Promise.all([MeshoptEncoder.ready,decoder.ready]);const rows=[];
 for(const rel of args){
  const p=await fs.realpath(path.resolve(root,rel));if(!path.relative(root,p).startsWith('assets'+path.sep)||path.extname(p)!=='.glb')throw Error('require local asset GLB');
  const a=await fs.readFile(p),{candidate,proof:e}=encode(a,MeshoptEncoder,decoder);
  const target=path.join(out,path.basename(p,'.glb')+'-exact.glb');await fs.writeFile(target,candidate,{flag:'wx'});
  rows.push({source:rel,candidate:target,originalBytes:a.length,candidateBytes:candidate.length,originalGzip:zlib.gzipSync(a,{level:9}).length,candidateGzip:zlib.gzipSync(candidate,{level:9}).length,sourceHash:hash(a),candidateHash:hash(candidate),...e});
 }
 console.log(JSON.stringify({schema:1,rows,scope:'Original r147 decoded every bufferView byte-exact; same graph excluding codec metadata. Actual browser/pixel and official validation separate gates.'},null,2));
}
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=2});
module.exports={parse,pack,canonical,proof,encode};
