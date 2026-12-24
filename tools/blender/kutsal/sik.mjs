#!/usr/bin/env node
// Kutsal kuşam GLB'lerini yerinde sıkıştırır (EXT_meshopt_compression, nicemleme yok: kemik bağları bozulmaz) ve
// her ağın yanına aynı köşeleri paylaşan hafif bir dizin ekler (<ad>_d: zayıf cihaz ve uzaktaki oyuncu).
//   MESHOPT=<node_modules/meshoptimizer yolu> node sik.mjs a.glb [b.glb…]
import fs from 'fs';import path from 'path';import {pathToFileURL} from 'url';
const kok=process.env.MESHOPT||'meshoptimizer',{MeshoptEncoder:E,MeshoptSimplifier:S}=await import(process.env.MESHOPT?pathToFileURL(path.join(kok,'index.js')):kok);
await E.ready;await S.ready;S.useExperimentalFeatures=true;
const TIP={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16},DIZ={5120:Int8Array,5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},HAFIF=.42;
for(const f of process.argv.slice(2)){
 const b=fs.readFileSync(f),jl=b.readUInt32LE(12),j=JSON.parse(b.subarray(20,20+jl)),bin=b.subarray(28+jl);
 if(j.extensionsUsed?.includes('EXT_meshopt_compression')){console.log(path.basename(f),'zaten sıkışık');continue;}
 const oku=i=>{const a=j.accessors[i],v=j.bufferViews[a.bufferView],s=bin.subarray(v.byteOffset,v.byteOffset+v.byteLength);return new Uint8Array(s);};
 const parca=[],V=[],A=[];let of=0,ham=0;
 const ekle=u=>{while(of%4){parca.push(Buffer.alloc(1));of++;}const o=of;parca.push(Buffer.from(u));of+=u.length;return o;};
 const gor=(u,n,st,mod,filtre,hedef)=>{const c=mod?E.encodeGltfBuffer(u,n,st,mod):u;while(ham%4)ham++;const v={buffer:mod?1:0,byteOffset:mod?ham:0,byteLength:n*st};if(mod){if(hedef===34962)v.byteStride=st;v.extensions={EXT_meshopt_compression:{buffer:0,byteOffset:ekle(c),byteLength:c.length,byteStride:st,count:n,mode:mod,...(filtre?{filter:filtre}:{})}};ham+=n*st;}else{v.byteOffset=ekle(c);v.byteLength=c.length;}if(hedef)v.target=hedef;V.push(v);return V.length-1;};
 const acc=(d,bv)=>{const {bufferView,byteOffset,...r}=d;A.push({...r,bufferView:bv});return A.length-1;};
 const ib=j.skins[0].inverseBindMatrices;j.skins[0].inverseBindMatrices=acc(j.accessors[ib],gor(oku(ib),0,0,null));
 const yeni=[],rap=[];
 for(const m of j.meshes){
  const p=m.primitives[0],at=p.attributes,n=j.accessors[at.POSITION].count,ia=j.accessors[p.indices],ib_=oku(p.indices);
  const ix=Uint32Array.from(new DIZ[ia.componentType](ib_.buffer,ib_.byteOffset,ia.count)),[re,un]=E.reorderMesh(ix,true,true);
  const H={};for(const k in at){const d=j.accessors[at[k]],bv=j.bufferViews[d.bufferView],st=bv.byteStride||bv.byteLength/n,u=oku(at[k]),o=new Uint8Array(un*st);for(let i=0;i<n;i++)if(re[i]!==0xffffffff)o.set(u.subarray(i*st,i*st+st),re[i]*st);H[k]={d,st,o};}
  const P=new Float32Array(H.POSITION.o.buffer),N=new Int8Array(H.NORMAL.o.buffer),C=H.COLOR_0.o,oz=new Float32Array(un*4);for(let i=0;i<un;i++){for(let q=0;q<3;q++)oz[i*4+q]=N[i*4+q]/127;oz[i*4+3]=Math.round(C[i*4]/32);}
  const T=Math.floor(ix.length*HAFIF/3)*3,[lx,hata]=S.simplifyWithAttributes(ix,P,3,oz,4,[.35,.35,.35,4],null,T,.03,['Prune']);
  const na={};for(const k in H){const {d,st,o}=H[k];let u=o,fi=null;
   if(k==='POSITION'){u=E.encodeFilterExp(P,un,12,15);fi='EXPONENTIAL';}else if(k==='TEXCOORD_0'){u=E.encodeFilterExp(new Float32Array(o.buffer),un,8,12);fi='EXPONENTIAL';}
   const c={...d,count:un};na[k]=acc(c,gor(u,un,st,'ATTRIBUTES',fi,34962));}
  const diz=x=>{const kisa=un<65536,u=kisa?Uint16Array.from(x):x;return acc({componentType:kisa?5123:5125,count:x.length,type:'SCALAR'},gor(new Uint8Array(u.buffer,u.byteOffset,u.byteLength),x.length,kisa?2:4,'TRIANGLES',null,34963));};
  m.primitives=[{attributes:na,indices:diz(ix)}];const az=new Uint32Array(lx);yeni.push({name:m.name+'_d',primitives:[{attributes:na,indices:diz(az)}]});rap.push(m.name+' '+ix.length/3+'→'+az.length/3+' (hata '+hata.toFixed(4)+')');
 }
 for(const m of yeni){j.meshes.push(m);j.nodes.push({name:m.name,mesh:j.meshes.length-1,skin:0});j.scenes[0].nodes.push(j.nodes.length-1);}
 while(of%4){parca.push(Buffer.alloc(1));of++;}
 const g=Buffer.concat(parca);j.accessors=A;j.bufferViews=V;j.buffers=[{byteLength:g.length},{byteLength:ham,extensions:{EXT_meshopt_compression:{fallback:true}}}];j.extensionsUsed=j.extensionsRequired=['EXT_meshopt_compression'];
 let t=Buffer.from(JSON.stringify(j));t=Buffer.concat([t,Buffer.alloc((4-t.length%4)%4,32)]);const h=Buffer.alloc(20),k=Buffer.alloc(8);h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(28+t.length+g.length,8);h.writeUInt32LE(t.length,12);h.write('JSON',16);k.writeUInt32LE(g.length,0);k.write('BIN\0',4);
 const o=Buffer.concat([h,t,k,g]);fs.writeFileSync(f,o);console.log(path.basename(f),(b.length/1024|0)+'→'+(o.length/1024|0)+' KB',rap.join(' · '));
}
