import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {glbBoundsBefore,glbBoundsAfter,glbBoundsHelper,patchGlbBounds} from './glb-bounds.mjs';
const require=createRequire(import.meta.url);
const THREE=require(process.argv[2]?resolve(process.argv[2]):fileURLToPath(new URL('../../../vendor/three-r147/build/three.min.js',import.meta.url)));
assert.equal(THREE.REVISION,'147');
const fast=Function('THREE',glbBoundsHelper+'\nreturn ashGltfSceneBounds;')(THREE);
const legacy=s=>{s.updateMatrixWorld(true);return new THREE.Box3().setFromObject(s);};
const prefix='function loadGLB(name){',marker=prefix+glbBoundsBefore+';}';
assert.equal(patchGlbBounds(marker),glbBoundsHelper+'\n'+prefix+glbBoundsAfter+';}');
assert.throws(()=>patchGlbBounds(marker+marker),/exactly|Expected/);
assert.throws(()=>patchGlbBounds(prefix),/Expected/);
let seed=0x199337;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
function transform(o){
 o.position.set(rnd()*6-3,rnd()*3,rnd()*6-3);o.rotation.set(rnd()*5,rnd()*4,rnd()*3);
 o.scale.set(rnd()*3-1.5,rnd()*2+.1,rnd()*2+.08);
 if(rnd()<.4){o.updateMatrix();o.matrixAutoUpdate=false;}if(rnd()<.15)o.matrixWorldAutoUpdate=false;
 if(rnd()<.2)o.visible=false;
}
function build(n){
 const root=new THREE.Group(),g2=new THREE.BufferGeometry(),geos=[new THREE.BoxGeometry(1,1,1),new THREE.SphereGeometry(.6),g2];
 transform(root);
 const mat=new THREE.MeshStandardMaterial(),groups=[root];
 for(let i=0;i<n;i++){
  const o=i%6===0?new THREE.Group():new THREE.Mesh(geos[i%3],mat);
  transform(o);groups[i===0?0:Math.floor(rnd()*groups.length)].add(o);if(o.isGroup)groups.push(o);
 }
 return root;
}
function summarize(box,root){
 const transforms=[];
 root.traverse(o=>transforms.push([Array.from(o.matrixWorld.elements),o.matrixWorldNeedsUpdate]));
 const center=new THREE.Vector3(),size=new THREE.Vector3();
 box.getCenter(center);box.getSize(size);
 const den=Math.max(.001,size.y),k=1.55/den;
 return {min:Array.from(box.min.toArray()),max:Array.from(box.max.toArray()),transforms,position:[-center.x*k,-box.min.y*k,-center.z*k,k]};
}
for(let i=0;i<180;i++){
 seed=1000+i;
 const a=build(i%42);seed=1000+i;
 const b=build(i%42);
 assert.deepEqual(summarize(fast(b),b),summarize(legacy(a),a));
}
let customCalls=0;
function custom(){
 seed=301;const g=build(20),child=g.children[0];const original=child.updateWorldMatrix;
 child.updateWorldMatrix=function(...args){customCalls++;this.position.x+=.3;return original.apply(this,args);};
 return g;
}
const a=custom(),b=custom();
assert.deepEqual(summarize(fast(b),b),summarize(legacy(a),a));
assert.equal(customCalls,2);
const root=build(2400),orig=THREE.Matrix4.prototype.multiplyMatrices;
let count=0;
THREE.Matrix4.prototype.multiplyMatrices=function(...args){count++;return orig.apply(this,args);};
let before,after;
try{count=0;legacy(root);before=count;count=0;fast(root);after=count;}finally{THREE.Matrix4.prototype.multiplyMatrices=orig;}
assert.deepEqual([before,after],[4800,2400]);
const timing={old:[],candidate:[]};
const spin=(k,f)=>{const t=performance.now();for(let j=0;j<5;j++)f(root);timing[k].push((performance.now()-t)/5);};
for(let i=0;i<4;i++){spin('old',legacy);spin('candidate',fast);}
timing.old.length=0;timing.candidate.length=0;
for(let i=0;i<10;i++){if(i%2){spin('candidate',fast);spin('old',legacy);}else{spin('old',legacy);spin('candidate',fast);}}
const median=x=>x.sort((a,b)=>a-b)[Math.floor(x.length/2)];
console.log(JSON.stringify({three:THREE.REVISION,matchingHierarchies:180,customFallback:true,objects:2401,matrixMultiplications:[before,after],boundsMedianMs:[median(timing.old),median(timing.candidate)],scope:'isolated GLB bounds CPU; not total loading time or FPS'}));

import {readFileSync} from 'node:fs';
const vendor=process.argv[3] ? resolve(process.argv[3]) : fileURLToPath(new URL('../../../vendor/three-r147/examples/js/loaders/GLTFLoader.min.js',import.meta.url));
Function('THREE',readFileSync(vendor,'utf8'))(THREE);
const triangle=[-1,0,0,2,0,0,0,1,0];
const bin=Buffer.alloc(36);triangle.forEach((x,i)=>bin.writeFloatLE(x,i*4));
function glbFixture(camera){
 const gltf={asset:{version:"2.0"},scene:0,scenes:[{nodes:[0]}],
 nodes:[{translation:[3,4,-5],children:[1,2],scale:[-2,.5,3]},{mesh:0,translation:[2,0,0],rotation:[0,0,Math.SQRT1_2,Math.SQRT1_2]},{children:[3],scale:[1,3,-2]},{mesh:0,translation:[0,2,-2]}],
 meshes:[{primitives:[{attributes:{POSITION:0}}]}],accessors:[{bufferView:0,componentType:5126,count:3,type:"VEC3",min:[-1,0,0],max:[2,1,0]}],
 bufferViews:[{buffer:0,byteLength:bin.length,target:34962}],buffers:[{byteLength:bin.length}]};
 if(camera){
  gltf.nodes[0].children.push(4);gltf.nodes.push({camera:0,translation:[0,2,1]});
  gltf.cameras=[{type:'perspective',perspective:{yfov:1,znear:.1,zfar:40}}];
 }
 let raw=Buffer.from(JSON.stringify(gltf));const json=Buffer.concat([raw,Buffer.alloc((4-raw.length%4)%4,0x20)]);
 const b=Buffer.alloc(12+8+json.length+8+bin.length);
 b.writeUInt32LE(0x46546c67,0);b.writeUInt32LE(2,4);b.writeUInt32LE(b.length,8);
 b.writeUInt32LE(json.length,12);b.writeUInt32LE(0x4e4f534a,16);json.copy(b,20);
 const at=20+json.length;b.writeUInt32LE(bin.length,at);b.writeUInt32LE(0x004e4942,at+4);bin.copy(b,at+8);
 return b.buffer.slice(b.byteOffset,b.byteOffset+b.length);
}
const src=readFileSync(process.argv[4]||new URL('../../../src/js/dunya/22_assets.js',import.meta.url),'utf8');
const pre=src.indexOf('/* bir GLB');
assert.ok(pre>0);
for(const hasCamera of [false,true]){
 const bytes=glbFixture(hasCamera);
 const patched=patchGlbBounds(src);
 const read=(code)=>Function('THREE','load','const LOW=false,HIGH=true,scene={environment:null},GORSEL744={isler:new Map(),yol:u=>u,iste:(k,run,done)=>run(done,e=>{throw e;})};'+code.slice(0,code.indexOf('/* bir GLB'))+
  'GLTFL={load};return {loadGLB,GLBW};')(THREE,(url,ok,progress,fail)=>{
   assert.equal(url,'assets/fixture.glb');new THREE.GLTFLoader().parse(bytes.slice(0),'',ok,fail);
  });
 const a=read(src),b=read(patched);
 const p=b.loadGLB('fixture');assert.equal(b.loadGLB('fixture'),p);
 const [old,newAsset]=await Promise.all([a.loadGLB('fixture'),p]);
 assert.equal(b.GLBW.fixture,newAsset);
 assert.deepEqual(summarize(old.box,old.scene),summarize(newAsset.box,newAsset.scene));
}
console.log('Actual GLTFLoader GLB decode, regular and embedded-camera fallback; bounds and cached objects equal.');
