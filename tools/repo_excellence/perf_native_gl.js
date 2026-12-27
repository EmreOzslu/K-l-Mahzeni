/* Diagnostic only. Preserve this, args, return values and exceptions. No
   extra GL queries during measured phases. Each native prototype is wrapped
   once; WebGL2 inherited methods are not wrapped twice. */
(()=>{
'use strict';
const R={phase:'navigation',rows:Object.create(null),contexts:[],lifecycle:[],installed:[],errors:[],shaderFailures:[]};
const ctx=new WeakMap(),extensions=new WeakSet();let prep=null,seq=0;
function stage(){
 if(!prep && typeof window.__ev==='function')try{prep=window.__ev("typeof AKICI754!=='undefined'?AKICI754.S:null")}catch(_){}
 if(!prep||!prep.on)return R.phase;
 const a=prep.asama||[],last=a.length?a[a.length-1][0]:'';
 // x754 records each phase when completed. 'halk' is a nested doku milestone.
 return 'load:'+({'':'dosya',dosya:'beden',beden:'efekt',efekt:'doku',halk:'doku',doku:'sahne',sahne:'deneme',deneme:'panel',panel:'ayar',ayar:'final'}[last]||'unknown');
}
function context(o,kind){
 if(!ctx.has(o)){
  const id=++seq;ctx.set(o,id);R.contexts.push({id,kind,phase:stage()});
  const c=o.canvas;if(c?.addEventListener)for(const name of ['webglcontextlost','webglcontextrestored'])c.addEventListener(name,e=>R.lifecycle.push({id,name,phase:stage(),t:performance.now(),trusted:e.isTrusted}),true);
 }
 return ctx.get(o);
}
function record(name,group,ms,result,throws){
 const row=R.rows[group]||(R.rows[group]=Object.create(null)),v=row[name]||(row[name]={n:0,ms:0,max:0,throws:0});
 v.n++;v.ms+=ms;v.max=Math.max(v.max,ms);if(throws)v.throws++;
}
function wrap(owner,name,kind){
 const d=Object.getOwnPropertyDescriptor(owner,name);if(!d||typeof d.value!=='function'||!d.writable)return;
 const original=d.value;
 Object.defineProperty(owner,name,{...d,value:function(...args){
  const group=stage(),t=performance.now();let result,thrown=false;
  try{result=Reflect.apply(original,this,args);return result;}
  catch(e){thrown=true;throw e;}
  finally{
   const ms=performance.now()-t;
   if(kind==='canvas'){
    if(result&&/^(webgl2?|experimental-webgl)$/i.test(String(args[0]))){context(result,String(args[0]));record('getContext:'+args[0],group,ms,result,thrown)}
   }else{
    record(name,group,ms,result,thrown);
    if(kind==='gl'){
     const id=context(this,this instanceof WebGL2RenderingContext?'webgl2':'webgl');
     if(name==='getError'&&result!==0&&result!==undefined)R.errors.push({id,phase:group,code:result});
     if((name==='getShaderParameter'&&args[1]===this.COMPILE_STATUS||name==='getProgramParameter'&&args[1]===this.LINK_STATUS)&&result===false)R.shaderFailures.push({id,phase:group,name,status:args[1]});
     if(name==='getExtension'&&String(args[0]).toLowerCase()==='webgl_lose_context'&&result&&!extensions.has(result)){
      extensions.add(result);for(const method of ['loseContext','restoreContext']){const fn=result[method];if(typeof fn==='function')try{Object.defineProperty(result,method,{configurable:true,writable:true,value:function(...a){const g=stage(),s=performance.now();let err=false;try{return Reflect.apply(fn,this,a)}catch(e){err=true;throw e}finally{record(method,g,performance.now()-s,undefined,err);R.lifecycle.push({id,name:method,phase:g,t:performance.now()})}}})}catch(_){R.installed.push('extension-wrap-failed:'+method)}}
     }
    }
   }
  }
 }});
 R.installed.push(kind+':'+name);
}
for(const C of [globalThis.HTMLCanvasElement,globalThis.OffscreenCanvas])if(C)wrap(C.prototype,'getContext','canvas');
for(const C of [globalThis.WebGLRenderingContext,globalThis.WebGL2RenderingContext])if(C)for(const name of ['getProgramInfoLog','getShaderInfoLog','getProgramParameter','getShaderParameter','compileShader','linkProgram','readPixels','getActiveUniform','getActiveAttrib','getExtension','getError','texSubImage2D','texImage2D','clientWaitSync','fenceSync','deleteSync'])wrap(C.prototype,name,'gl');
window.__nativeGL=R;
})()
