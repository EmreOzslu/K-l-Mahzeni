const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const s=fs.readFileSync(path.join(root,'src/js/cekirdek/03_engine.js'),'utf8');
const bolt=s.slice(s.indexOf('function boltFx('),s.indexOf('/* ---------- decals ---------- */'));
const update=s.slice(s.indexOf('function updateFx('),s.indexOf('/* Ground overlays only;'));
assert(bolt.includes('l2.userData.own=0;'));const prior=bolt.replace('l2.userData.own=0;/* .1s core borrows the .18s primary line buffer */','');assert.notEqual(prior,bolt);
const points=[[.4,1.2,0],[2.7,1.5,1.4],[3.2,.8,3.1]];
function run(code,steps,fork,conceal,cap){let seed=382,rng=0;const R=(a,b)=>{rng++;seed=(Math.imul(seed,1664525)+1013904223)>>>0;return a+(b-a)*seed/4294967296;};
 const scene=new THREE.Scene(),fxl=[],all=[];const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const addFx=(mesh,life,upd)=>{all.push(mesh);if(fxl.length>=cap)return mesh;scene.add(mesh);fxl.push({mesh,life,max:life,upd});return mesh;};
 const f=new Function('THREE','R','lerp','clamp','scene','fxl','addFx',code+'\n'+update+'\nreturn {boltFx,updateFx};')(THREE,R,lerp,clamp,scene,fxl,addFx);
 f.boltFx(points.map(a=>a.slice()),0x5588ff,.13,fork,conceal);assert.equal(all.length,2);assert.equal(all[0].geometry,all[1].geometry);assert.notEqual(all[0].material,all[1].material);
 const geo=all[0].geometry;let disposes=0;geo.addEventListener('dispose',()=>disposes++);
 const bytes=Buffer.from(geo.attributes.position.array.buffer).toString('hex');const frames=[],counts=[];const snap=()=>frames.push({count:scene.children.length,fx:fxl.map(({mesh,life,max})=>({life,max,opacity:mesh.material.opacity,visible:mesh.visible,bytes:Buffer.from(mesh.geometry.attributes.position.array.buffer).toString('hex')}))});snap();
 for(const dt of steps){f.updateFx(dt);counts.push(disposes);snap();}
 return {frames,counts,rng,bytes};}
let cases=0;for(const fork of [false,true])for(const conceal of [false,true])for(const steps of [[.11,.08],[.05,.06,.08],[.19]])for(const cap of [1,2]){
 const a=run(prior,steps,fork,conceal,cap),b=run(bolt,steps,fork,conceal,cap);assert.deepStrictEqual([a.frames,a.rng,a.bytes],[b.frames,b.rng,b.bytes]);assert.equal(a.counts.at(-1),cap);assert.equal(b.counts.at(-1),1);
 if(cap===2&&steps.length===2){assert.deepStrictEqual(a.counts,[1,2]);assert.deepStrictEqual(b.counts,[0,1]);}cases++;}
console.log('Native Three shared lightning line lifetime, fork/conceal/cap/bytes/RNG:',cases,'cases; early dispose 1→0, total 2→1');
