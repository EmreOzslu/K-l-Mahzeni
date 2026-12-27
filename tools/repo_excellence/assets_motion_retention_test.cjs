#!/usr/bin/env node
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),path=require('node:path');
const {encodeFrame,contactMetrics,selectKeys}=require('./assets_motion_retention_stage.cjs'),{diff}=require('./assets_motion_retention_verify.cjs');
const root=path.resolve(process.argv[2]||process.env.KM_MOTION_ROOT||path.join(__dirname,'../..'));
const T=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const v=(x=0)=>new T.Vector3(x,0,0),q=()=>new T.Quaternion(),frame=i=>({i,q:Array.from({length:22},q),p:v(i*.001),a:[v(),q()],b:[v(),q()]});
test('original signed int16 frame layout incl dual weapon',()=>{let b=encodeFrame(frame(10),1);assert.equal(b.length,212);assert.equal(b.readInt16LE(0),10);assert.equal(b.readInt16LE(89*2),80);assert.equal(b.readInt16LE(106*2-2),0);assert.equal(encodeFrame(frame(0),0).length,198)});
test('incremental drift distinct from absolute offset',()=>{const e=[{pre:[v(),v(),v(),v()]},{pre:[v(),v(),v(),v()]}];const a=[{pre:[v(),v(.003),v(),v()]},{pre:[v(),v(.008),v(),v()]}];let w=contactMetrics([{side:'left',startTick:0,endTick:1}],e,a)[0];assert(Math.abs(w.abs-.008)<1e-12);assert(Math.abs(w.drift-.005)<1e-12);assert.equal(w.worst,1)});
test('monotonic extra key meets target and preserves original keys',()=>{let fs=Array.from({length:3},(_,i)=>frame(i)),r=['x',.02,.01,2,0,0,1];const metric=b=>[{targeted:true,abs:b.r[3]===2?.006:.001,worst:1,side:'left',startTick:0,endTick:2}];const z=selectKeys([0,2],fs,r,[],metric,1);assert(z.met);assert.deepEqual(z.keys,[0,1,2]);assert.deepEqual(z.added,[1])});
test('budget prevents insertion; retained error fails closed',()=>{let fs=Array.from({length:3},(_,i)=>frame(i)),r=['x',.02,.01,2,0,0,1];const metric=()=>[{targeted:true,abs:.006,worst:1,side:'left'}];assert.equal(selectKeys([0,2],fs,r,[],metric,0).reason,'budget');assert.equal(selectKeys([0,2],fs,r,[],()=>[{targeted:true,abs:.006,worst:0,side:'left'}],1).reason,'worst retained key')});
test('whole bank comparison rejects NaN and arity',()=>{assert.deepEqual(diff([1,2],[1,2]),{n:0,max:0});assert.throws(()=>diff([1],[1,2]));assert.throws(()=>diff([NaN],[1]))});
