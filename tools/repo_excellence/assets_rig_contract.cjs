#!/usr/bin/env node
'use strict';
// Read-only numeric GLB skin contracts and actual runtime 689 geo merge on repo-owned assets.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),cp=require('node:child_process'),vm=require('node:vm');
const SHAPES={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
const TYPES={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
const NAMES={POSITION:'position',NORMAL:'normal',TEXCOORD_0:'uv',COLOR_0:'color',JOINTS_0:'skinIndex',WEIGHTS_0:'skinWeight'};
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function parse(data){
 if(data.toString('ascii',0,4)!=='glTF'||data.readUInt32LE(4)!==2||data.readUInt32LE(8)!==data.length)throw Error('GLB header');
 const n=data.readUInt32LE(12);if(data.toString('ascii',16,20)!=='JSON'||data.toString('ascii',24+n,28+n)!=='BIN\0')throw Error('GLB chunks');
 return {j:JSON.parse(data.subarray(20,20+n)),bin:data.subarray(28+n)};
}
function materialize(data,decoder){
 const {j,bin}=parse(data);
 const views=j.bufferViews.map(v=>{
  const ext=v.extensions?.EXT_meshopt_compression;
  if(ext){if(ext.buffer!==0)throw Error('external codec buffer');const a=new Uint8Array(ext.count*ext.byteStride);decoder.decodeGltfBuffer(a,ext.count,ext.byteStride,new Uint8Array(bin.buffer,bin.byteOffset+(ext.byteOffset||0),ext.byteLength),ext.mode,ext.filter||'NONE');if(a.length!==v.byteLength)throw Error('decoded view length');return Buffer.from(a)}
  if(v.buffer!==0||v.extensions||((v.byteOffset||0)+v.byteLength)>bin.length)throw Error('unsupported buffer view');
  return bin.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength);
 });
 function accessor(i){
  const a=j.accessors[i],v=j.bufferViews[a.bufferView],Type=TYPES[a.componentType],k=SHAPES[a.type],b=views[a.bufferView];
  if(!Type||!k||!b||a.sparse||a.extensions)throw Error('unsupported accessor');
  const bytes=Type.BYTES_PER_ELEMENT,step=v.byteStride||bytes*k,off=a.byteOffset||0;
  if(step<bytes*k||off+step*(a.count-1)+bytes*k>b.length)throw Error('accessor bounds');
  const arr=new Type(a.count*k),p=new DataView(b.buffer,b.byteOffset,b.length);
  const read={5120:'getInt8',5121:'getUint8',5122:'getInt16',5123:'getUint16',5125:'getUint32',5126:'getFloat32'}[a.componentType];
  for(let n=0;n<a.count;n++)for(let q=0;q<k;q++)arr[n*k+q]=p[read](off+n*step+q*bytes,true);
  return {arr,k,count:a.count,normalized:!!a.normalized,componentType:a.componentType};
 }
 return {j,accessor};
}
function normalizeWeight(x,a){
 if(!a.normalized)return x;
 if(a.componentType===5121)return x/255;
 if(a.componentType===5123)return x/65535;
 throw Error('unsupported normalized WEIGHTS');
}
function skinSignature(M,si){
 const s=M.j.skins[si];if(!s||!Array.isArray(s.joints))throw Error('skin missing');
 const names=s.joints.map(i=>M.j.nodes[i].name),m=M.accessor(s.inverseBindMatrices);
 if(m.k!==16||m.count!==names.length||m.componentType!==5126||new Set(names).size!==names.length||m.arr.some(x=>!Number.isFinite(x)))throw Error('bad inverse/name');
 const parents=new Map();M.j.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>parents.set(c,i)));const jointSet=new Set(s.joints);
 const hierarchy=s.joints.map(i=>{let p=parents.get(i);while(p!==undefined&&!jointSet.has(p))p=parents.get(p);return p===undefined?null:M.j.nodes[p].name;});
 const local=s.joints.map(i=>{const n=M.j.nodes[i];return n.matrix||[n.translation||[0,0,0],n.rotation||[0,0,0,1],n.scale||[1,1,1]];});
 return {names,hierarchy,local,inverseSha:sha(Buffer.from(m.arr.buffer,m.arr.byteOffset,m.arr.byteLength)),matrices:m.arr};
}
function weightCheck(M,p,sig){
 const pos=M.accessor(p.attributes.POSITION),j=M.accessor(p.attributes.JOINTS_0),w=M.accessor(p.attributes.WEIGHTS_0);
 if(pos.k!==3||j.k!==4||w.k!==4||j.count!==pos.count||w.count!==pos.count||j.normalized||![5121,5123].includes(j.componentType)||![5121,5123,5126].includes(w.componentType))throw Error('skin accessor layout');
 if(p.indices===undefined||p.mode!==undefined&&p.mode!==4)throw Error('nonindexed/triangle primitive out of scope');
 const ix=M.accessor(p.indices);if(ix.k!==1||ix.normalized||![5121,5123,5125].includes(ix.componentType)||ix.count%3||ix.arr.some(x=>x>=pos.count))throw Error('triangle index invalid');
 let maxWeightError=0,badJoints=0,badWeights=0,nonfinitePositions=0,used=new Set();
 for(let i=0;i<pos.count;i++){
  let sum=0;
  for(let a=0;a<3;a++)if(!Number.isFinite(pos.arr[i*3+a]))nonfinitePositions++;
  for(let a=0;a<4;a++){
   const q=j.arr[i*4+a],v=normalizeWeight(w.arr[i*4+a],w);
   if(q>=sig.names.length)badJoints++;if(!Number.isFinite(v)||v<0||v>1)badWeights++;
   if(v>0)used.add(q);sum+=v;
  }
  maxWeightError=Math.max(maxWeightError,Math.abs(sum-1));
 }
 return {vertices:pos.count,indices:ix.count,badJoints,badWeights,nonfinitePositions,maxWeightError,usedBones:used.size};
}
function toGeometry(T,M,p){
 const g=new T.BufferGeometry();
 for(const [k,n] of Object.entries(NAMES)){if(p.attributes[k]===undefined)throw Error('689 merge attribute missing '+k);const a=M.accessor(p.attributes[k]);g.setAttribute(n,new T.BufferAttribute(a.arr,a.k,a.normalized));}
 const a=M.accessor(p.indices);g.setIndex(new T.BufferAttribute(a.arr,1));return g;
}
function mergeAudit(T,M,cls,geoCode){
 const C={[cls]:{p:{}}},geoC=new Map();
 for(const node of M.j.nodes){if(node.mesh===undefined)continue;const q=node.name.split('_');if(q.length<3)throw Error('689 mesh naming');
  const ps=M.j.meshes[node.mesh].primitives;if(ps.length!==1)throw Error('689 primitive shape');
  (C[cls].p[q[0]]||(C[cls].p[q[0]]=[])).push({a:+q[1],b:+q[2],v:q[3]==null?-1:+q[3],g:toGeometry(T,M,ps[0])});
 }
 const c={T,C,geoC};vm.createContext(c);vm.runInContext(geoCode+'\nthis.run=geo;',c);let rows=[];
 for(const slot of ['armor','helm','gloves','boots','belt'])for(let rar=0;rar<=6;rar++)for(let v=0;v<2;v++){
  const L=(C[cls].p[slot]||[]).filter(q=>rar>=q.a&&rar<=q.b&&(q.v<0||q.v===v));
  const g=c.run(cls,slot,rar,v);let expectedVertices=0,expectedIndices=0,errors=[];
  if(!L.length){if(g!==null)errors.push('unexpected nonempty');rows.push({slot,rar,v,parts:0,errors});continue;}
  if(!g){rows.push({slot,rar,v,parts:L.length,errors:['missing merge']});continue}
  for(const n of Object.values(NAMES)){
   let off=0,first=L[0].g.attributes[n],actual=g.attributes[n];
   if(actual.array.constructor!==first.array.constructor||actual.itemSize!==first.itemSize||actual.normalized!==first.normalized)errors.push(n+' output shape');
   for(const part of L){const a=part.g.attributes[n];if(a.array.constructor!==first.array.constructor||a.itemSize!==first.itemSize||a.normalized!==first.normalized)errors.push(n+' input shape');
    for(let i=0;i<a.array.length;i++)if(!Object.is(actual.array[off+i],a.array[i])){errors.push(n+' changed data');break}
    off+=a.array.length;
   }
   if(actual.array.length!==off)errors.push(n+' output length');
  }
  let offset=0,vo=0;
  for(const part of L){const a=part.g.index.array;for(let i=0;i<a.length;i++)if(g.index.array[offset+i]!==a[i]+vo){errors.push('rebased index');break}
   offset+=a.length;vo+=part.g.attributes.position.count;
  }
  expectedVertices=vo;expectedIndices=offset;
  if(g.index.count!==offset||g.attributes.position.count!==vo||g.index.array.some(x=>x>=vo))errors.push('merged count/index');
  if(!Number.isFinite(g.boundingSphere.radius)||g.boundingSphere.radius<=0)errors.push('bounds');
  if(c.run(cls,slot,rar,v)!==g)errors.push('geometry cache identity');
  rows.push({slot,rar,v,parts:L.length,vertices:expectedVertices,indices:expectedIndices,errors});
 }
 return rows;
}
async function main(){
 const root=fs.realpathSync(process.argv[2]);const out=path.resolve(process.argv[3]);
 if(out.startsWith(root+path.sep))throw Error('output outside repo');
 const git=(...args)=>cp.execFileSync('git',['-C',root,...args],{maxBuffer:64<<20});
 const release=git('rev-parse','HEAD').toString().trim();
 const get=p=>{const b=git('show',release+':'+p);if(!b.equals(fs.readFileSync(path.join(root,p))))throw Error('source changed '+p);return b};
 const T=require(path.join(root,'vendor/three-r147/build/three.min.js')),D=require(path.join(root,'vendor/three-r147/examples/js/libs/meshopt_decoder.js'));await D.ready;
 const src=get('src/js/x/183_kiyamet.js').toString(),gsrc=get('src/js/x/689_zirh_ihtisam.js').toString();
 // Execute real pack registry calls with a capture-only registration callback.
 const registry=[];const regSource=src.split('\n').filter(x=>x.trim().startsWith('pair183(')).join('\n');
 vm.runInNewContext(regSource,{pair183:(prefix,url,armor,helm,min,max,cls='sovalye',strict=false)=>registry.push({prefix,url,armor,helm,min,max,cls,strict})});
 const geoCode=gsrc.slice(gsrc.indexOf(' function geo('),gsrc.indexOf(' const VS='));
 if(!geoCode.includes('computeBoundingSphere'))throw Error('runtime merge function not found');
 const rows=[],merge={},base={};
 for(const cls of ['sovalye','cadi']){
  const files=[{path:'assets/hero/'+cls+'.glb',role:'base'},{path:'assets/hero/'+cls+'_yeni.glb',role:'686-body'},{path:'assets/hero/'+cls+'_zirh.glb',role:'689-armor'},...registry.filter(x=>x.cls===cls).map(x=>({path:x.url.split('?')[0],role:'183-gear',registry:x}))];
  for(const f of files){
   const b=get(f.path),M=materialize(b,D);if(M.j.skins.length!==1)throw Error('single skin expected '+f.path);
   const sig=skinSignature(M,0);if(f.role==='base')base[cls]=sig;
   const nameEqual=JSON.stringify(sig.names)===JSON.stringify(base[cls].names),hierarchyEqual=JSON.stringify(sig.hierarchy)===JSON.stringify(base[cls].hierarchy),localEqual=JSON.stringify(sig.local)===JSON.stringify(base[cls].local),inverseEqual=sig.inverseSha===base[cls].inverseSha;
   let parts=[];
   for(const node of M.j.nodes){if(node.mesh===undefined)continue;if(node.skin!==0)throw Error('unexpected mesh skin '+f.path);for(const p of M.j.meshes[node.mesh].primitives)parts.push({mesh:node.name,...weightCheck(M,p,sig)})}
   rows.push({cls,...f,sha256:sha(b),boneCount:sig.names.length,nameEqual,hierarchyEqual,localEqual,inverseEqual,inverseSha:sig.inverseSha,parts});
   if(f.role==='689-armor')merge[cls]=mergeAudit(T,M,cls,geoCode);
  }
 }
 const summary={schema:1,release,registry_count:registry.length,source_sha256:{gear:sha(Buffer.from(src)),merge:sha(Buffer.from(gsrc)),vendor:sha(get('vendor/three-r147/build/three.min.js')),decoder:sha(get('vendor/three-r147/examples/js/libs/meshopt_decoder.js'))},files:rows,merge,adoptions:0};
 fs.writeFileSync(out,JSON.stringify(summary,null,2)+'\n',{flag:'wx'});
}
if(require.main===module)main().catch(e=>{console.error(e.stack);process.exitCode=1});
module.exports={parse,materialize,skinSignature,weightCheck,mergeAudit,normalizeWeight};
