#!/usr/bin/env node
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {weightCheck,mergeAudit}=require('./assets_rig_contract.cjs');
const root=path.resolve(process.argv[2]||process.env.KM_RIG_ROOT||path.join(__dirname,'../..'));
const T=require(path.join(root,'vendor/three-r147/build/three.min.js'));
function fixture(joint=0,weight=255,idx=2){
 const a=(arr,k,componentType,normalized=false)=>({arr,k,componentType,normalized,count:arr.length/k});
 const objs=[a(new Float32Array([0,0,0,1,0,0,0,1,0]),3,5126),a(new Uint8Array([joint,0,0,0,0,0,0,0,0,0,0,0]),4,5121),a(new Uint8Array([weight,0,0,0,255,0,0,0,255,0,0,0]),4,5121,true),a(new Uint16Array([0,1,idx]),1,5123)];
 return {M:{accessor:i=>objs[i]},p:{attributes:{POSITION:0,JOINTS_0:1,WEIGHTS_0:2},indices:3},sig:{names:['bone']},objs};
}
test('all normalized weights and joint/index checks exact',()=>{let {M,p,sig}=fixture();let q=weightCheck(M,p,sig);assert.equal(q.vertices,3);assert.equal(q.badJoints,0);assert.equal(q.maxWeightError,0)});
test('out of bone range detected even when weight zero',()=>{let {M,p,sig}=fixture(7,0);let q=weightCheck(M,p,sig);assert.equal(q.badJoints,1);assert.equal(q.maxWeightError,1)});
test('unbalanced normalized weights measured',()=>{let {M,p,sig}=fixture(0,127);assert(weightCheck(M,p,sig).maxWeightError>.49)});
test('invalid index rejected',()=>{let {M,p,sig}=fixture(0,255,3);assert.throws(()=>weightCheck(M,p,sig),/index invalid/)});
test('actual runtime 689 concatenates and rebases two geometry fragments',()=>{
 const a=(arr,k,componentType,normalized=false)=>({arr,k,componentType,normalized,count:arr.length/k});
 const objs=[
 a(new Float32Array([0,0,0,1,0,0,0,1,0]),3,5126),
 a(new Float32Array([0,0,1,0,0,1,0,0,1]),3,5126),
 a(new Float32Array([0,0,1,0,0,1]),2,5126),
 a(new Uint8Array([1,2,3,4,5,6,7,8,9,10,11,12]),4,5121,true),
 a(new Uint8Array(12),4,5121),
 a(new Uint8Array([255,0,0,0,255,0,0,0,255,0,0,0]),4,5121,true),
 a(new Uint16Array([0,1,2]),1,5123)];
 const p={attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2,COLOR_0:3,JOINTS_0:4,WEIGHTS_0:5},indices:6};
 const M={j:{nodes:[{mesh:0,name:'armor_0_6'},{mesh:1,name:'armor_0_6_1'}],meshes:[{primitives:[p]},{primitives:[p]}]},accessor:i=>objs[i]};
 const s=fs.readFileSync(path.join(root,'src/js/x/689_zirh_ihtisam.js'),'utf8');const code=s.slice(s.indexOf(' function geo('),s.indexOf(' const VS='));
 const rows=mergeAudit(T,M,'cadi',code);let r=rows.find(x=>x.slot==='armor'&&x.rar===0&&x.v===1);assert.equal(r.parts,2);assert.equal(r.vertices,6);assert.equal(r.indices,6);assert.deepEqual(r.errors,[]);
});
