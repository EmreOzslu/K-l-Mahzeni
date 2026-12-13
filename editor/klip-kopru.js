/* Clip bridge v1. No renderer, storage or network. Browser + CommonJS.
   Rigid local tracks only. This adapter does not translate game events,
   retarget different rest poses or grant rights to a source animation. */
'use strict';
((host,factory)=>{
 if(typeof module==='object'&&module.exports)module.exports=factory();
 else host.KMClipBridge=factory();
})(globalThis,()=>{
 const schema='km.clip-transfer.v1';
 const ok=(x,message)=>{if(!x)throw Error(message);};
 const valid=x=>typeof x==='string'&&/^[A-Za-z_][A-Za-z_0-9-]{0,94}$/.test(x)&&!['constructor','__proto__','prototype'].includes(x);
 const qdist=(a,b)=>2*Math.acos(Math.min(1,Math.abs(a.reduce((sum,x,i)=>sum+x*b[i],0)/(Math.hypot(...a)*Math.hypot(...b)))))*180/Math.PI;
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
 function validateNames(names){
  ok(Array.isArray(names)&&names.length>0&&names.length<=64&&names.every(valid)&&new Set(names).size===names.length,'Kemik adları geçersiz veya tekrarlı.');
 }
 function numbers(x,w){
  const a=x.toArray();
  ok(a.length===w&&a.every(Number.isFinite),'Sonlu olmayan yerel poz.');
  if(w===3)return a;
  const n=Math.hypot(...a);ok(n>1e-8,'Sıfır eklem dönüşü.');
  return a.map(v=>v/n);
 }
 function encode(values,w){
  let s='';
  for(const a of values)for(const value of a){
   const k=Math.round(value*(w===4?32767:12000));
   ok(Number.isInteger(k)&&k<=32767&&k>=-32768,'Yerel konum 173 aralığını aşıyor; kısaltılmadı.');
   s+=String.fromCharCode(k&255,(k>>8)&255);
  }
  return btoa(s);
 }
 function read(pkg){
  ok(pkg?.schema===schema&&valid(pkg.rig)&&valid(pkg.id),'Bilinmeyen klip paketi.');
  const {kemik,clip}=pkg;validateNames(kemik);
  ok(clip&&Number.isInteger(clip.n)&&clip.n>=2&&clip.n<=256&&Number.isFinite(clip.sn)&&clip.sn>0&&clip.sn<=10,'Süre veya örnek sayısı geçersiz.');
  ok(typeof clip.ad==='string'&&clip.ad.length<=160&&typeof clip.loop==='boolean'&&Array.isArray(clip.t)&&clip.t.length>0&&clip.t.length<=64,'İz sayısı veya klip başlığı geçersiz.');
  const seen=new Set();
  return clip.t.map(row=>{
   ok(Array.isArray(row)&&row.length===3,'Klip satırı eksik.');
   const [i,w,b]=row,key=i+':'+w;
   ok(Number.isInteger(i)&&i>=0&&i<kemik.length&&(w===3||w===4)&&!seen.has(key),'Kemik izi tanımsız veya tekrarlı.');seen.add(key);
   ok(typeof b==='string'&&b.length===4*Math.ceil(2*clip.n*w/3),'İz uzunluğu geçersiz.');
   const s=atob(b);ok(s.length===2*clip.n*w,'Eksik kare verisi.');
   const values=[];
   for(let j=0;j<s.length;j+=2*w){
    const a=[];
    for(let k=0;k<w;k++){
     const x=j+k*2;
     a.push((((s.charCodeAt(x)|(s.charCodeAt(x+1)<<8))<<16)>>16)/(w===4?32767:12000));
    }
    if(w===4){
     const n=Math.hypot(...a);ok(Math.abs(n-1)<.0001,'Dönüş normalleştirilemedi.');
     for(let z=0;z<w;z++)a[z]/=n;
    }
    values.push(a);
   }
   return {name:kemik[i],w,values};
  });
 }
 // rest: Map(name -> {p,q}); sample(u) returns Map(name -> {position,quaternion}).
 // Object3D/bone maps can be re-used. Only changed local tracks are written.
 function bake({rig,id,title,loop,duration,rate=60,segments=1,rest,sample,source}){
  ok(valid(rig)&&valid(id)&&Number.isFinite(duration)&&duration>0&&duration<=10,'Süre veya kimlik geçersiz.');
  ok(Number.isFinite(rate)&&rate>=1&&rate<=240,'Örnek frekansı geçersiz.');
  // Align to the native uniform knot grid. A nominal 60 Hz step alone
  // can straddle a sharp turn and make the reconstructed arm cut a corner.
  ok(Number.isInteger(segments)&&segments>=1&&segments<=255,'Kaynak 173 örnek sınırını aşıyor.');
  const mult=Math.min(Math.floor(255/segments),Math.ceil(duration*rate/segments));
  const n=segments*mult+1;
  const rows=[];
  for(const [name,b]of rest){
   for(const w of [3,4])rows.push({name,w,ref:numbers(w===3?b.p:b.q,w),values:[],changed:false});
  }
  for(let f=0;f<n;f++){
   const bones=sample(f/(n-1));
   for(const row of rows){
    const {w,name,ref}=row,b= bones.get(name);ok(b,'Kemik bulunamadı: '+name);
    const a=numbers(w===3?b.position:b.quaternion,w),last=row.values[f-1];
    if(w===4&&last&&a.reduce((sum,x,j)=>sum+x*last[j],0)<0)for(let j=0;j<4;j++)a[j]*=-1;
    if(!row.changed)row.changed=w===3?dist(a,ref)>1e-8:qdist(a,ref)>1e-5;
    row.values.push(a);
   }
  }
  const active=rows.filter(x=>x.changed),kemik=[...new Set(active.map(x=>x.name))];
  const clip={ad:title,sn:duration,loop:!!loop,n,t:active.map(t=>[kemik.indexOf(t.name),t.w,encode(t.values,t.w)])};
  const pkg={schema,rig,id,kemik,clip,source};
  const tracks=read(pkg);
  let position=0,rotation=0,step=0,joint='',frame=0;
  tracks.forEach(({name,w,values},i)=>{
   for(let f=0;f<n;f++){
    const a=values[f],b=active[i].values[f];
    if(w===3)position=Math.max(position,dist(a,b));
    else{
     rotation=Math.max(rotation,qdist(a,b));
     if(f){const d=qdist(a,values[f-1]);if(d>step){step=d;joint=name;frame=f;}}
    }
   }
  });
  pkg.metrics={sampleHz:(n-1)/duration,maxLocalPositionError:position,maxLocalAngleErrorDeg:rotation,maxStepDeg:step,joint,frame};
  return pkg;
 }
 // Valid Three.js AnimationClip JSON. Optional aliases map same-rest-space rigs,
 // not arbitrary skeletons. AnimationClip.parse reads times in seconds.
 function three(pkg,aliases={}){
  const used=new Map(),{n,sn}=pkg.clip;
  const times=Array.from({length:n},(_,i)=>i*sn/(n-1));
  const tracks=read(pkg).map(({name,w,values})=>{
   const id=Object.hasOwn(aliases,name)?aliases[name]:name;
   ok(valid(id)&&(!used.has(id)||used.get(id)===name),'Kemik eşlemesi çakışıyor.');used.set(id,name);
   return {name:id+(w===4?'.quaternion':'.position'),type:w===4?'quaternion':'vector',times,values:values.flat()};
  });
  return {name:pkg.id,duration:sn,tracks,kmSource:pkg.source,kmRig:pkg.rig,kmLoop:pkg.clip.loop};
 }
 // Return a new *raw* 173 bank ready for decode173. Never mutate live assets.
 function stage(bank,pkg,key){
  read(pkg);
  ok(bank?.v===1&&bank.id===pkg.rig&&bank.klip&&Object.keys(bank.klip).length===30&&valid(key)&&Object.hasOwn(bank.klip,key),'Aynı sınıftan var olan bir 173 yuvası seç.');
  validateNames(bank.kemik);
  const next=JSON.parse(JSON.stringify(bank));
  const t=pkg.clip.t.map(([i,w,b])=>{
   const name=pkg.kemik[i];let k=next.kemik.indexOf(name);
   if(k===-1)k=next.kemik.push(name)-1;
   return [k,w,b];
  });
  validateNames(next.kemik);
  next.klip[key]={ad:pkg.clip.ad,sn:pkg.clip.sn,loop:pkg.clip.loop,n:pkg.clip.n,t};
  return next;
 }
 return Object.freeze({schema,bake,read,three,stage});
});
