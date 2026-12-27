/* Diagnostic only. Observe actual r147 program creation/cache keys; never
   call customProgramCacheKey/onBeforeCompile again or mutate a material. */
(()=>{
'use strict';
const R={queries:Object.create(null),programs:[],installed:false},ids=new WeakMap(),shaderHashes=new WeakMap(),seen=new WeakSet(),lists=new WeakSet();let seq=0,prep=null,active=null;
const uid=p=>{if(!p||typeof p!=='object')return 0;if(!ids.has(p))ids.set(p,++seq);return ids.get(p);};
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0');};
function stage(){
 if(!prep&&typeof __ev==='function')try{prep=__ev("typeof AKICI754!=='undefined'?AKICI754.S:null")}catch(_){}
 if(!prep||!prep.on)return window.__nativeGL?.phase||'navigation';
 const a=prep.asama||[],last=a.length?a[a.length-1][0]:'';
 return 'load:'+({'':'dosya',dosya:'beden',beden:'efekt',efekt:'doku',halk:'doku',doku:'sahne',sahne:'deneme',deneme:'panel',panel:'ayar',ayar:'final'}[last]||'unknown');
}
function sig(m,o){
 if(!m)return null;
 return {id:m.id,type:m.type,name:String(m.name||'').slice(0,60),shape:o?.type||null,object:String(o?.name||'').slice(0,60),
  parent:String(o?.parent?.name||'').slice(0,60),skin:!!o?.isSkinnedMesh,instanced:!!o?.isInstancedMesh,receiveShadow:!!o?.receiveShadow,
  transparent:!!m.transparent,side:m.side,version:m.version,vertexColors:!!m.vertexColors,fog:!!m.fog,flatShading:!!m.flatShading,
  map:!!m.map,normalMap:!!m.normalMap,roughnessMap:!!m.roughnessMap,metalnessMap:!!m.metalnessMap,emissiveMap:!!m.emissiveMap,
  alphaMap:!!m.alphaMap,envMap:!!m.envMap,shader:!!m.isShaderMaterial};
}
function record(p,phase,how,info){
 if(!p||typeof p.cacheKey!=='string'||seen.has(p))return;
 seen.add(p);const k=p.cacheKey,parts=k.split(',');
 R.programs.push({id:p.id,native:uid(p.program),phase,how,name:String(p.name||'').slice(0,60),keyHash:hash(k),keyLength:k.length,
  prefix:parts.slice(0,32).map(x=>x.slice(0,70)),tailHash:hash(parts.slice(32).join(',')),vertex:shaderHashes.get(p.vertexShader)||null,fragment:shaderHashes.get(p.fragmentShader)||null,
  material:info||null,t:performance.now()});
}
function attachList(r){
 const p=r.info.programs;if(!p||lists.has(p))return;
 lists.add(p);for(const item of p)record(item,stage(),'existing',null);
 const original=p.push;p.push=function(...args){
  const out=Reflect.apply(original,this,args);
  for(const v of args)record(v,stage(),active?.how||'unattributed',active?.material||null);return out;
 };
}
function wrapMethod(r,name,snapshot){
 const fn=r[name];if(typeof fn!=='function')return;
 r[name]=function(...args){
  attachList(r);const prev=active;active=snapshot(args);
  try{return Reflect.apply(fn,this,args)}finally{active=prev}
 };
}
R.install=()=>{
 if(R.installed)return true;
 const r=typeof __ev==='function'?__ev("typeof renderer!=='undefined'?renderer:null"):null;
 if(!r)return false;attachList(r);
 wrapMethod(r,'renderBufferDirect',a=>({how:'draw',material:sig(a[3],a[4])}));
 wrapMethod(r,'compile',a=>{const list=a[0]?.children||[],objects=list.filter(o=>o.material);
  const o=objects.length===1?objects[0]:null;return {how:'compile',material:o?sig(Array.isArray(o.material)?o.material[0]:o.material,o):null};});
 R.installed=true;return true;
};
for(const C of [globalThis.WebGLRenderingContext,globalThis.WebGL2RenderingContext]){
 if(!C)continue;
 const sd=Object.getOwnPropertyDescriptor(C.prototype,'shaderSource');
 if(sd&&typeof sd.value==='function'&&sd.writable){const f=sd.value;Object.defineProperty(C.prototype,'shaderSource',{...sd,value:function(shader,source){const v=Reflect.apply(f,this,arguments);if(shader&&typeof source==='string')shaderHashes.set(shader,hash(source));return v;}});}
 const d=Object.getOwnPropertyDescriptor(C.prototype,'getProgramParameter');
 if(!d||typeof d.value!=='function'||!d.writable)continue;
 const original=d.value;Object.defineProperty(C.prototype,'getProgramParameter',{...d,value:function(program,pname){
  const id=uid(program),s=stage(),t=performance.now();let v,failed=false;
  try{v=Reflect.apply(original,this,arguments);return v;}catch(e){failed=true;throw e;}
  finally{const ms=performance.now()-t,group=R.queries[id]||(R.queries[id]=Object.create(null)),key=s+':'+pname,
   x=group[key]||(group[key]={n:0,ms:0,max:0,throws:0});x.n++;x.ms+=ms;x.max=Math.max(x.max,ms);if(failed)x.throws++;}
 }});
}
window.__lateProgram=R;
})()
