/* Experiment only: no game integration. Fence completion time is bounded,
   not an exact GPU execution duration. Fallback is explicit and only valid
   when the original context/scene still owns the operation. */
(function(root){
'use strict';
async function fenceProbe(gl,{canContinue=()=>true,now=()=>performance.now(),yieldTask=()=>new Promise(r=>setTimeout(r,0)),timeoutMs=10000}={}){
 const valid=()=>canContinue()&&!gl.isContextLost();
 if(!valid())return {status:'abort',polls:0};
 if(!gl.fenceSync||!gl.clientWaitSync||!gl.deleteSync||!gl.flush)return {status:'unsupported',polls:0};
 const start=now();let f=null,polls=0,lower=start;
 try{
  f=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  if(!f)return {status:'unsupported',polls};
  gl.flush();
  while(valid()){
   const before=now();
   if(before-start>=timeoutMs)return {status:'timeout',polls,lowerMs:lower-start,upperMs:before-start};
   const result=gl.clientWaitSync(f,0,0);polls++;
   const after=now();
   if(!valid())return {status:'abort',polls};
   if(result===gl.ALREADY_SIGNALED||result===gl.CONDITION_SATISFIED)return {status:'ready',polls,lowerMs:lower-start,upperMs:after-start,maxPollGapMs:after-lower};
   if(result!==gl.TIMEOUT_EXPIRED)return {status:'failed',polls};
   lower=before;
   await yieldTask();
  }
  return {status:'abort',polls};
 }catch(e){return {status:valid()?'failed':'abort',polls,errorType:e?.name||'Error'};}
 finally{if(f&&!gl.isContextLost())try{gl.deleteSync(f);}catch(_){}}
}
// Caller may run the original synchronous readback only while it still
// owns the scene/context. Keep its result; never hide a failed wait or read
// from the caller. No fallback after visibility/ownership abort or loss.
async function fenceOrLegacy(gl,read,options={}){
 const canContinue=options.canContinue||(()=>true),result=await fenceProbe(gl,options);
 if(result.status==='abort'||!canContinue()||gl.isContextLost())return {...result,status:'abort',read:null};
 const value=read();
 return {...result,usedFallback:result.status!=='ready',read:value};
}
if(typeof module!=='undefined')module.exports={fenceProbe,fenceOrLegacy};
else {root.fenceProbe=fenceProbe;root.fenceOrLegacy=fenceOrLegacy;}
})(globalThis);
