// Local-only static mesh raycast pilot; not gameplay FPS or a proposal to swap raycasters.
// Run npm ci --ignore-scripts and node bvh_test.mjs /path/to/one/repo-owned.glb /path/to/repo/vendor/three-r147/examples/js/libs/meshopt_decoder.js.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import {createRequire} from 'node:module';
import path from 'node:path';
import * as THREE from 'three';
import { MeshBVH, acceleratedRaycast, SAH } from 'three-mesh-bvh';

const sizes = new Map([[5120,1],[5121,1],[5122,2],[5123,2],[5125,4],[5126,4]]);
function meshFromGlb(buffer,decoder){
  assert(buffer.length>=28 && buffer.readUInt32LE(0)===0x46546c67 &&
    buffer.readUInt32LE(4)===2 && buffer.readUInt32LE(8)===buffer.length, 'GLB v2 required');
  let doc=null,bin=null;
  for(let i=12;i<buffer.length;){
    assert(i+8<=buffer.length,'chunk header');
    const n=buffer.readUInt32LE(i),t=buffer.readUInt32LE(i+4);
    assert(i+8+n<=buffer.length,'chunk length');
    const c=buffer.subarray(i+8,i+8+n);
    if(t===0x4e4f534a)doc=JSON.parse(c.toString('utf8'));
    if(t===0x004e4942)bin=c;
    i+=8+n;
  }
  assert(doc&&bin,'GLB JSON/BIN required');
  const decoded=new Map();
  function view(i){
    if(decoded.has(i))return decoded.get(i);
    const v=doc.bufferViews[i],ext=v.extensions?.EXT_meshopt_compression;
    let bytes;
    if(ext){
      assert(decoder&&ext.buffer===0&&Number.isInteger(ext.count)&&Number.isInteger(ext.byteStride)&&ext.count*ext.byteStride===v.byteLength&&v.byteLength<=32*1024*1024,'unsupported compressed view');
      const offset=ext.byteOffset||0;
      assert(offset>=0&&offset+ext.byteLength<=bin.length,'invalid compressed view');
      bytes=Buffer.alloc(v.byteLength);
      decoder.decodeGltfBuffer(bytes,ext.count,ext.byteStride,bin.subarray(offset,offset+ext.byteLength),ext.mode,ext.filter||'NONE');
    }else{
      const offset=v.byteOffset||0;
      assert(v.buffer===0&&offset>=0&&offset+v.byteLength<=bin.length,'unsupported view');
      bytes=bin.subarray(offset,offset+v.byteLength);
    }
    decoded.set(i,bytes);return bytes;
  }
  const read=(id,type,allowed)=>{
    const a=doc.accessors?.[id],v=doc.bufferViews?.[a?.bufferView];
    assert(a&&v&&a.type===type&&allowed.includes(a.componentType)&&!a.sparse&&
      (type==='VEC3'||!a.normalized),'unsupported accessor');
    const bytes=view(a.bufferView);
    const k=type==='VEC3'?3:1,b=sizes.get(a.componentType),stride=v.byteStride??k*b;
    const base=a.byteOffset||0;
    assert(Number.isInteger(a.count)&&a.count>0&&a.count<=1e6&&Number.isInteger(stride)&&stride>=k*b&&base>=0&&
      base+(a.count-1)*stride+k*b<=bytes.length,'invalid accessor bounds');
    const out=type==='VEC3'?new Float32Array(a.count*k):new Uint32Array(a.count*k);
    const fn={5120:'readInt8',5121:'readUInt8',5122:'readInt16LE',5123:'readUInt16LE',5125:'readUInt32LE',5126:'readFloatLE'}[a.componentType];
    for(let i=0;i<a.count;i++)for(let j=0;j<k;j++){
      const x=bytes[fn](base+i*stride+j*b);
      out[i*k+j]=a.normalized?Math.max(-1,x/({5120:127,5121:255,5122:32767,5123:65535}[a.componentType])):x;
    }
    assert(out.every(Number.isFinite),'nonfinite accessor');
    return out;
  };
  const skinned=new Set((doc.nodes||[]).filter(n=>n.skin!=null).map(n=>n.mesh));
  let best=null;
  for(const [mi,m] of (doc.meshes||[]).entries()){
    if(skinned.has(mi))continue;
    for(const [pi,p] of (m.primitives||[]).entries()){
      if((p.mode??4)!==4||p.targets?.length||p.extensions?.KHR_draco_mesh_compression)continue;
      try {
        const pos=read(p.attributes?.POSITION,'VEC3',[5120,5121,5122,5123,5126]),index=p.indices==null?null:read(p.indices,'SCALAR',[5121,5123,5125]);
        const n=(index?.length??pos.length/3);
        assert(n%3===0&&(!index||index.every(i=>i<pos.length/3)),'invalid index');
        if(!best||n>best.count)best={pos,index,count:n,mesh:mi,primitive:pi};
      } catch { /* skip unsupported compressed/sparse primitives, not a loader */ }
    }
  }
  assert(best,'No supported static triangle primitive in local GLB');
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(best.pos,3));
  if(best.index)g.setIndex(new THREE.BufferAttribute(best.index,1));
  g.computeBoundingBox();g.computeBoundingSphere();
  return {g,mesh:best.mesh,primitive:best.primitive,triangles:best.count/3};
}

const arg=process.argv[2];
assert(arg,'Supply a local, repo-owned uncompressed static GLB file');
const file=fs.readFileSync(arg);
const decoder=process.argv[3]?createRequire(import.meta.url)(path.resolve(process.argv[3])):null;
if(decoder)await decoder.ready;
const {g,mesh,primitive,triangles}=meshFromGlb(file,decoder),g2=g.clone();
const mat=new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),a=new THREE.Mesh(g,mat),b=new THREE.Mesh(g2,mat);
const t0=performance.now();g2.boundsTree=new MeshBVH(g2,{strategy:SAH});const buildMs=performance.now()-t0;
b.raycast=acceleratedRaycast;a.updateMatrixWorld(true);b.updateMatrixWorld(true);
const box=g.boundingBox,size=box.getSize(new THREE.Vector3()),extent=Math.max(size.x,size.y,size.z);
assert(extent>0,'empty geometry');
let rng=470018;
const rnd=()=>((rng=Math.imul(rng,1664525)+1013904223|0)>>>0)/4294967296;
const rays=[];
for(let i=0;i<1200;i++){
  const axis=i%3,s=i%2?1:-1,p=box.min.clone().add(new THREE.Vector3(rnd()*size.x,rnd()*size.y,rnd()*size.z));
  p.setComponent(axis,s>0?box.max.getComponent(axis)+extent:box.min.getComponent(axis)-extent);
  const d=new THREE.Vector3().setComponent(axis,-s);
  rays.push(new THREE.Raycaster(p,d,0,3*extent));
}
function run(obj){const hits=[];const t=performance.now();
  for(const r of rays)hits.push(r.intersectObject(obj,false));
  return {hits,ms:performance.now()-t};
}
function parity(x,y){
 let n=0,delta=0;
 for(let i=0;i<x.length;i++){
   assert.equal(x[i].length,y[i].length,'intersection count differs');
   for(let j=0;j<x[i].length;j++){
     const diff=Math.max(Math.abs(x[i][j].distance-y[i][j].distance),x[i][j].point.distanceTo(y[i][j].point));
     assert(diff<=Math.max(1e-6,extent*1e-6),'intersection distance/point differs');
     delta=Math.max(diff,delta);n++;
   }
 }
 return {intersections:n,maxDistanceOrPointError:delta};
}
const warmA=run(a),warmB=run(b),p=parity(warmA.hits,warmB.hits);
assert(p.intersections>0,'fixture missed every triangle');
const pairs=[];
for(let i=0;i<6;i++){
  let x,y;
  if(i%2){ y=run(b);x=run(a); }else{ x=run(a);y=run(b); }
  parity(x.hits,y.hits);pairs.push([x.ms,y.ms]);
}
const median=v=>{v=[...v].sort((a,b)=>a-b);return (v[2]+v[3])/2};
const baseMs=median(pairs.map(p=>p[0])),candidateMs=median(pairs.map(p=>p[1]));
console.log(JSON.stringify({kind:'static-glb-local-cpu-pilot',threeRevision:THREE.REVISION,mesh,primitive,triangles,rays:rays.length,seed:470018,parity:p,pairs,buildMs,baseMs,candidateMs,
 breakEvenRays:baseMs>candidateMs?Math.ceil(buildMs/(baseMs-candidateMs)*rays.length):null,
 caveat:'Local primitive only; material filters, faceIndex/UV, scene raycast ordering, dynamic/skinned meshes and full gameplay require independent tests; no runtime adoption or FPS claim.'},null,2));
g.dispose();g2.dispose();mat.dispose();
