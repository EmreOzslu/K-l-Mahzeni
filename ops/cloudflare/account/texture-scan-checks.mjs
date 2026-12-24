import fs from 'node:fs';
import {runInNewContext} from 'node:vm';
import {performance} from 'node:perf_hooks';
import assert from 'node:assert/strict';
import {textureScanBefore,textureScanAfter,textureScanNative,patchTextureScan} from './texture-scan.mjs';

const ctx={exports:{}};ctx.module={exports:ctx.exports};
runInNewContext(fs.readFileSync(process.argv[2] || new URL('../../../vendor/three-r147/build/three.min.js',import.meta.url),'utf8'),ctx);
const THREE=ctx.module.exports;assert.equal(THREE.REVISION,'147');
const before=runInNewContext('('+textureScanBefore+')');
const after=runInNewContext('('+textureScanAfter+')');
const native=runInNewContext('('+textureScanNative+')');
assert.equal(patchTextureScan('a\n'+textureScanNative+'\nb'),'a\n'+textureScanNative+'\nb');
assert.throws(()=>patchTextureScan(textureScanNative+'\n'+textureScanBefore),/exactly one/);
assert.throws(()=>patchTextureScan(textureScanNative+'\n'+textureScanNative),/exactly one/);
assert.equal(patchTextureScan('a\n'+textureScanBefore+'\nb'),'a\n'+textureScanAfter+'\nb');
assert.throws(()=>patchTextureScan('no match'),/exactly one/);
assert.throws(()=>patchTextureScan(textureScanBefore+'\n'+textureScanBefore),/exactly one/);

let propertyReads=0;
const texture=()=>new THREE.Texture({width:16,height:16});
const pending=new THREE.Texture(null);
const materials=Array.from({length:24},(_,i)=>{
 const mat=new THREE.MeshStandardMaterial({map:texture(),roughnessMap:i%2?texture():null});
 Object.defineProperty(mat,'detailMask',{enumerable:true,get(){propertyReads++;return i%3?pending:null;}});
 return mat;
});
const branches=new THREE.Group();
const scene=new THREE.Scene(),geometry=new THREE.BoxGeometry(.7,.8,.9);
scene.add(branches);
for(let i=0;i<2700;i++){
 const a=materials[i%24],b=materials[(i+7)%24];
 const mesh=new THREE.Mesh(geometry,i%4===0?[a,b,a]:a);
 mesh.visible=i%5!==0; branches.add(mesh);
}
const unique = new THREE.MeshStandardMaterial({map:texture()});
const hidden = new THREE.Group();hidden.visible=false;
hidden.add(new THREE.Mesh(geometry,[null,unique,unique]));scene.add(hidden);
const rig=new THREE.Group();rig.add(new THREE.Mesh(geometry,[materials[0],materials[1],materials[0]]));
function result(fn,node,initial=[]){propertyReads=0;const set=new Set(initial);fn(node,set);return {textures:[...set],reads:propertyReads};}
function compare(node,initial=[]){const a=result(before,node,initial),b=result(after,node,initial);assert.deepEqual(b.textures,a.textures);return [a,b];}
const [a,b]=compare(scene);
assert.ok(a.textures.includes(unique.map));assert.ok(!a.textures.includes(pending));
assert.deepEqual([a.reads,b.reads],[4050,24]);
compare(rig,[unique]);
assert.deepEqual(result(native,scene).textures,b.textures);
const sharedSeen=new Set(),sharedTextures=new Set();propertyReads=0;native(scene,sharedTextures,sharedSeen);native(rig,sharedTextures,sharedSeen);native(null,sharedTextures,sharedSeen);assert.equal(propertyReads,24);assert.deepEqual([...sharedTextures],b.textures);
pending.image={width:16,height:16};assert.ok(compare(scene)[1].textures.includes(pending));
const old = materials[0].map, newItemMap = texture();materials[0].map=newItemMap;
const swapped=compare(scene)[1].textures;assert.ok(swapped.includes(newItemMap));assert.ok(!swapped.includes(old));
compare(new THREE.Scene());
// Alternate samples so warm caches or a one-off pause cannot decide the result.
const ms={before:[],after:[]};const run=(key,fn)=>{
 const start=performance.now();
 for(let i=0;i<20;i++)result(fn,scene);
 ms[key].push((performance.now()-start)/20);
};
for(let i=0;i<4;i++){run('before',before);run('after',after);}
ms.before.length=0;ms.after.length=0;
for(let i=0;i<12;i++){if(i%2){run('after',after);run('before',before);}else{run('before',before);run('after',after);}}
const median=x=>x.sort((a,b)=>a-b)[Math.floor(x.length/2)];
console.log(JSON.stringify({three:THREE.REVISION,objects:2701,textureCount:a.textures.length,sharedMaterialPropertyReads:[a.reads,b.reads],scanMedianMs:[median(ms.before),median(ms.after)],scope:'isolated CPU warm scan; no device FPS claim'}));
