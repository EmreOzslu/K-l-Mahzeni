'use strict';
const assert=require('node:assert/strict'),{fenceProbe,fenceOrLegacy}=require('./perf_fence_probe.js');
(async()=>{
 function fixture(seq,{lose=false,unsupported=false}={}){
  let t=0,deleted=0,active=true,lost=false;const calls=[];
  const g={SYNC_GPU_COMMANDS_COMPLETE:1,ALREADY_SIGNALED:2,CONDITION_SATISFIED:3,TIMEOUT_EXPIRED:4,WAIT_FAILED:5,
   isContextLost:()=>lost,fenceSync:(type,flags)=>{calls.push(['fence',type,flags]);return {};},
   flush:()=>calls.push(['flush']),clientWaitSync:(f,a,b)=>{calls.push(['wait',a,b]);return seq.shift();},deleteSync:()=>deleted++};
  if(unsupported)delete g.fenceSync;
  return {g,calls,deleted:()=>deleted,opts:{now:()=>t,canContinue:()=>active,yieldTask:async()=>{t+=4;if(lose)lost=true;},timeoutMs:12},abort:()=>{active=false}};
 }
 let f=fixture([4,4,3]),r=await fenceProbe(f.g,f.opts);assert.deepEqual(r,{status:'ready',polls:3,lowerMs:4,upperMs:8,maxPollGapMs:4});assert.equal(f.deleted(),1);assert.deepEqual(f.calls,[['fence',1,0],['flush'],['wait',0,0],['wait',0,0],['wait',0,0]]);
 f=fixture([4,4,4,4]);r=await fenceProbe(f.g,f.opts);assert.equal(r.status,'timeout');assert.equal(f.deleted(),1);
 f=fixture([5]);r=await fenceProbe(f.g,f.opts);assert.equal(r.status,'failed');assert.equal(f.deleted(),1);
 f=fixture([4],{lose:true});r=await fenceProbe(f.g,f.opts);assert.equal(r.status,'abort');assert.equal(f.deleted(),0);
 f=fixture([],{unsupported:true});r=await fenceProbe(f.g,f.opts);assert.equal(r.status,'unsupported');
 f=fixture([]);f.abort();r=await fenceProbe(f.g,f.opts);assert.equal(r.status,'abort');assert.equal(f.calls.length,0);
 let reads=0;const read=()=>++reads;
 f=fixture([],{unsupported:true});r=await fenceOrLegacy(f.g,read,f.opts);assert.equal(r.usedFallback,true);assert.equal(r.read,1);
 f=fixture([4,4,4,4]);r=await fenceOrLegacy(f.g,read,f.opts);assert.equal(r.usedFallback,true);assert.equal(r.read,2);
 f=fixture([4],{lose:true});r=await fenceOrLegacy(f.g,read,f.opts);assert.equal(r.status,'abort');assert.equal(r.read,null);assert.equal(reads,2);
 f=fixture([3]);r=await fenceOrLegacy(f.g,read,f.opts);assert.equal(r.usedFallback,false);assert.equal(r.read,3);
 console.log('10/10 fence lifecycle/timeout/unsupported/abort/zero-timeout tests PASS');
})().catch(e=>{console.error(e);process.exitCode=1});
