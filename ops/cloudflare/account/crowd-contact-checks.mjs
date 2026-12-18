import fs from 'node:fs';
import assert from 'node:assert/strict';
import {crowdBefore,crowdAfter,patchCrowdContact} from './crowd-contact.mjs';
const file=process.argv[2]||new URL('../../../index.html',import.meta.url);
const html=fs.readFileSync(file,'utf8');
assert.equal(patchCrowdContact(html).replace(crowdAfter,()=>crowdBefore),html);
assert.throws(()=>patchCrowdContact(crowdBefore+crowdBefore),/Expected one/);
let roll=281615;
function rng(){roll=(Math.imul(1664525,roll)+1013904223)>>>0;return roll/4294967296;}
function loop(code){return Function('e','d','L','SG6','sgNear6','moveEnt','Math',code);}
const a=loop(crowdBefore),b=loop(crowdAfter);
function steps(fn,list,spatial,frames){
 const L=list.map(x=>({...x})),logs=[];
 let calls=0;
 const f=Object.create(Math);f.hypot=(x,y)=>{calls++;return Math.hypot(x,y);};
 const mover=(e,dx,dz,r)=>{
  logs.push([e.i,dx,dz,r]);
  if(Math.abs(e.x+dx)<18&&Math.floor((e.x+dx)*2)!==11)e.x+=dx;
  if(Math.abs(e.z+dz)<18&&Math.floor((e.z+dz)*2)!==9)e.z+=dz;
 };
 const sgNear6=e=>L.filter(v=>Math.abs(v.x-e.x)<=2.5&&Math.abs(v.z-e.z)<=2.5);
 for(let k=0;k<frames;k++)for(const e of L){
  if(e.dead)continue;
  fn(e,Math.abs(e.x),L,{on:spatial},sgNear6,mover,f);
 }
 return {L,logs,calls};
}
const units=Array.from({length:96},(_,i)=>({i,x:rng()*24-12,z:rng()*22-11,r:.18+rng()*.28,dead:i%17===0}));
units.push({i:97,x:.25,z:.5,r:.3},{i:98,x:.25,z:.5,r:.3},{i:99,x:1.25,z:.5,r:.65},{i:100,x:1.251,z:.5,r:.65});
let orig=0,now=0,identical=0;
for(const spatial of [false,true])for(let p=0;p<12;p++){
 const sample=units.map(v=>({...v,x:v.x+(p-6)*.041,z:v.z+(p-6)*.08}));
 const pre=steps(a,sample,spatial,48),post=steps(b,sample,spatial,48);
 assert.deepEqual(post.L,pre.L);assert.deepEqual(post.logs,pre.logs);
 orig+=pre.calls;now+=post.calls;identical+=pre.logs.length;
}
const M=Object.create(Math),probe=(fn,x,z,m)=>{let log=[];fn({x,z,r:m,i:0},0,[{x:0,z:0,r:0}],{on:false},()=>[],(_,dx,dz)=>log.push([dx,dz]),M);return log;};
for(const m of [0,.2,.25,1,1e100,Infinity,NaN])for(const d of [.001-1e-17,.001,.001+1e-17,m+.05-1e-15,m+.05,m+.05+1e-15,1.5,1.5+2*Number.EPSILON])for(const sign of [-1,1]){
 assert.deepEqual(probe(a,d*sign,0,m),probe(b,d*sign,0,m));
 assert.deepEqual(probe(a,d*sign,d/8,m),probe(b,d*sign,d/8,m));
}
assert.ok(now<orig*.8);
console.log(JSON.stringify({actors:units.length,matchedPushes:identical,hypotCalls:[orig,now],frames:1152,scope:'synthetic crowd displacement, not mobile FPS'}));
