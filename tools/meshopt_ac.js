#!/usr/bin/env node
// EXT_meshopt_compression ile sıkıştırılmış GLB'yi düz GLB'ye açar (yalnız araç; oyunda kullanılmaz).
//   node tools/meshopt_ac.js giris.glb cikis.glb
// Çözücü: vendor/three-r147/examples/js/libs/meshopt_decoder.js (meshoptimizer, MIT).
const fs=require('fs'),path=require('path');
const D=require(path.join(__dirname,'../vendor/three-r147/examples/js/libs/meshopt_decoder.js'));
(async()=>{
 await D.ready;
 const [inp,out]=process.argv.slice(2),b=fs.readFileSync(inp);
 const jl=b.readUInt32LE(12),doc=JSON.parse(b.slice(20,20+jl).toString('utf8'));
 const bl=b.readUInt32LE(20+jl),bin=b.slice(28+jl,28+jl+bl);
 const parts=[];let off=0;
 for(const v of doc.bufferViews){
  const e=v.extensions&&v.extensions.EXT_meshopt_compression;let data;
  if(e){
   const src=new Uint8Array(bin.buffer,bin.byteOffset+(e.byteOffset||0),e.byteLength),dst=new Uint8Array(e.count*e.byteStride);
   D.decodeGltfBuffer(dst,e.count,e.byteStride,src,e.mode,e.filter);data=Buffer.from(dst);
   delete v.extensions.EXT_meshopt_compression;if(!Object.keys(v.extensions).length)delete v.extensions;
   if(e.byteStride&&doc.accessors.some(a=>doc.bufferViews[a.bufferView]===v)&&v.target===34962)v.byteStride=e.byteStride;
  }else data=bin.slice(v.byteOffset||0,(v.byteOffset||0)+v.byteLength);
  const pad=(4-off%4)%4;if(pad){parts.push(Buffer.alloc(pad));off+=pad;}
  v.buffer=0;v.byteOffset=off;v.byteLength=data.length;parts.push(data);off+=data.length;
 }
 const all=Buffer.concat(parts),bp=Buffer.concat([all,Buffer.alloc((4-all.length%4)%4)]);
 doc.buffers=[{byteLength:all.length}];
 for(const k of['extensionsUsed','extensionsRequired'])if(doc[k]){doc[k]=doc[k].filter(x=>x!=='EXT_meshopt_compression');if(!doc[k].length)delete doc[k];}
 let js=Buffer.from(JSON.stringify(doc));js=Buffer.concat([js,Buffer.alloc((4-js.length%4)%4,0x20)]);
 const h=Buffer.alloc(12);h.writeUInt32LE(0x46546C67,0);h.writeUInt32LE(2,4);h.writeUInt32LE(12+8+js.length+8+bp.length,8);
 const c=(n,t)=>{const x=Buffer.alloc(8);x.writeUInt32LE(n,0);x.writeUInt32LE(t,4);return x;};
 fs.writeFileSync(out,Buffer.concat([h,c(js.length,0x4E4F534A),js,c(bp.length,0x004E4942),bp]));
})().catch(e=>{console.error(e);process.exit(1);});
