'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.env.KM_CAPE_ROOT||path.resolve(__dirname,'../..'),src=process.env.KM_CAPE_SRC||path.join(root,'src/js/x');
const read=n=>fs.readFileSync(path.join(src,n),'utf8');
const a=read('213_pelerin_akisi.js'),b=read('407_sovalye_pelerin.js');
const ctx=vm.createContext({clamp:(n,l,h)=>Math.min(h,Math.max(l,n))});
const seat=vm.runInContext(a.slice(a.indexOf(' function seat532('),a.indexOf(' // Köşe sayısı:'))+';seat532;',ctx);
const cut=vm.runInContext(b.slice(b.indexOf(' function smooth407('),b.indexOf(' function elbow407('))+';cut407;',ctx);
function geom(cls,part){
 const raw=fs.readFileSync(path.join(process.env.KM_CAPE_HERO||path.join(root,'assets/hero'),cls+'.glb'));
 const end=20+raw.readUInt32LE(12),glb=JSON.parse(raw.toString('utf8',20,end)),bin=raw.subarray(end+8);
 const node=glb.nodes.find(n=>n.name===part),p=glb.meshes[node.mesh].primitives[0];
 const a=glb.accessors[p.attributes.POSITION],ia=glb.accessors[p.indices];
 assert.equal(a.componentType,5126);
 const v=glb.bufferViews[a.bufferView],iv=glb.bufferViews[ia.bufferView];
 const b=new Float32Array(a.count*3);for(let i=0;i<a.count;i++)for(let k=0;k<3;k++)b[i*3+k]=bin.readFloatLE((v.byteOffset||0)+(a.byteOffset||0)+i*(v.byteStride||12)+k*4);
 const idx=new Uint32Array(ia.count),sz=ia.componentType===5123?2:4,at=(iv.byteOffset||0)+(ia.byteOffset||0);
 for(let i=0;i<ia.count;i++)idx[i]=sz===2?bin.readUInt16LE(at+i*sz):bin.readUInt32LE(at+i*sz);
 return {b,g:{attributes:{position:{count:a.count}},index:{array:idx}}};
}
for(const [cls,part,lo,hi,top] of [['sovalye','kg_armor',13634,14097,1.478],['cadi','kg_armor',4783,5763,1.449]]){
 const {b,g}=geom(cls,part),f={b,lo,hi,top,pos:{array:b.slice(),count:b.length/3},length:1,w:new Float32Array((hi-lo)*4),geom:g};
 seat(f,g,cls);assert(f.seat532);
 let n=0,before=0,after=0,rise=0,shift=0;
 const c=cls==='sovalye'?cut(f):null;
 for(let i=lo;i<hi;i++){
  const k=(i-lo)*2,y=b[i*3+1],z=b[i*3+2],x=b[i*3];
  if(f.seat532[k+1]>.85&&Math.abs(x)<.18){
   if(c){rise+=f.rise532[i-lo];shift+=Math.abs(c[(i-lo)*6+1]-z);}
   else{before+=Math.max(0,f.seat532[k]-z);after+=Math.max(0,f.seat532[k]-f.pos.array[i*3+2]);}
   n++;
  }
  if(top-y>.15){if(c)assert.equal(f.rise532[i-lo],0);else assert.equal(f.pos.array[i*3+2],z);}
 }
 assert(n>15);
 if(c)assert(rise/n>.020);else assert(after/n<before/n*.42);
 console.log({cls,n,meanZGapBefore:before/n,meanZGapAfter:after/n,meanKnightRise:rise/n,totalKnightShift:shift});
}
