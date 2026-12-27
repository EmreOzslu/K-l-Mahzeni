#!/usr/bin/env node
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {stats,contactWindows,makeSampler}=require('./assets_motion_contact_probe.cjs');
const root=path.resolve(process.argv[2]||process.env.KM_RIG_ROOT||path.join(__dirname,'../..'));
const T=require(path.join(root,'vendor/three-r147/build/three.min.js'));const src=fs.readFileSync(path.join(root,'src/js/x/997_sovalye_vurus.js'),'utf8');
const points=(n,fn)=>Array.from({length:n},(_,i)=>({targets:[fn(i),{x:0,y:0,z:0}]}));
test('stationary near-floor target window',()=>{assert.deepEqual(contactWindows(points(13,()=>({x:0,y:0,z:0})),0),[[0,12]])});
test('too-short, elevated and moving windows excluded',()=>{assert.deepEqual(contactWindows(points(12,()=>({x:0,y:0,z:0})),0),[]);assert.deepEqual(contactWindows(points(32,()=>({x:0,y:.01,z:0})),0),[]);assert.deepEqual(contactWindows(points(32,i=>({x:i*.001,y:0,z:0})),0),[])});
test('contact interval splits on lift',()=>{const p=points(35,i=>({x:0,y:i===17?.03:0,z:0}));assert.deepEqual(contactWindows(p,0),[[0,16],[18,34]])});
test('metric empty and known rms',()=>{assert.equal(stats([]).max,null);assert.equal(stats([0,3,4]).max,4);assert(Math.abs(stats([0,3,4]).rms-Math.sqrt(25/3))<1e-12)});
test('actual runtime sampler interpolates and clamps original format',()=>{const step=99,raw=new Int16Array(step*2);
 for(let a=0;a<2;a++){const o=a*step;raw[o]=a*120;for(let k=0;k<22;k++)raw[o+1+k*4+3]=32767;raw[o+92+3]=32767;raw[o+89]=a*800;}
 const rt=makeSampler(T,src,raw),r=['fixture',1,.5,2,0,0,1];
 assert(Math.abs(rt.sample(r,.5).p.x-.05)<1e-12);assert.equal(rt.sample(r,-10).p.x,0);assert(Math.abs(rt.sample(r,3).p.x-.1)<1e-12);assert.equal(rt.sample(r,.5).q[0].w,1);
});
test('actual runtime floor clamp raises too-low ball joint',()=>{const rt=makeSampler(T,src,new Int16Array(198));const group=new T.Group(),parent=new T.Group();parent.add(group);
 const B=Array.from({length:22},()=>new T.Bone());B.forEach(b=>group.add(b));B[17].position.y=-.02;B[21].position.y=.06;group.updateMatrixWorld(true);
 rt.floor(null,{s:group},B,1);assert(Math.abs(B[17].getWorldPosition(new T.Vector3()).y-.03)<1e-10);
});
