'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto'),{performance}=require('node:perf_hooks');
const [root,before,after,out]=process.argv.slice(2);if(!out)throw Error('repo baseline candidate output');
const T=require(path.join(root,'vendor/three-r147/build/three.min.js'));
function factory(file){
 const s=fs.readFileSync(file,'utf8'),a=s.indexOf('function obscuringSpark610('),b=s.indexOf('const PA=new PSys',a);assert(a>=0&&b>a);
 const code=s.slice(a,b);
 return new Function('THREE','scene','activeContrast610','camera','P','pick',code+'\nlet PA;return {PSys,asPA:p=>PA=p};');
}
const factories=[factory(before),factory(after)],keys=['p','v','c','s','a','baseAlpha','l','ml','g','d','gr','s0','liveSlots','slotIndex'];
function rng(seed){let state=seed>>>0,n=0;return {r:()=>{n++;state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296},get:()=>[state,n]}}
function make(w,prof,seed){
 const rr=rng(seed),scene=new T.Scene(),camera={position:{x:-3,y:4,z:-5}},P={x:0,z:0},F=factories[w](T,scene,()=>prof.fade,camera,P,a=>a[Math.floor(rr.r()*a.length)]);
 const p=new F.PSys(prof.n,true);F.asPA(p);return {p,rr,F,camera,P};
}
function emit(q,life){
 const r=q.rr.r,range=(a,b)=>a+r()*(b-a),p=q.p;
 p.emit(range(-8,8),range(.05,4),range(-8,8),range(-2,2),range(-1,2),range(-2,2),life===undefined?range(-.1,2):life,range(.01,.8),[r(),r(),r()],range(-1,12),range(0,3),range(-.2,2),r(),r()<.4);
}
function bytes(q){
 const p=q.p,bufs=keys.map(k=>{const a=p[k];return Buffer.from(a.buffer,a.byteOffset,a.byteLength)});
 const x=[p.i,p.alive,p.sparkCount||0,p.geo.drawRange.start,p.geo.drawRange.count,...q.rr.get()];
 for(const a of Object.values(p.geo.attributes))x.push(a.version,a.updateRange.offset,a.updateRange.count);
 bufs.push(Buffer.from(Float64Array.from(x).buffer));return Buffer.concat(bufs);
}
function hash(q){return crypto.createHash('sha256').update(bytes(q)).digest('hex')}
const modes=[{name:'desktop-full',n:3200,fade:false},{name:'mobile-fade',n:2200,fade:true},{name:'sparse-low',n:1200,fade:false}];
const parity=[];
for(const prof of modes)for(const seed of [1,85401,4294967295]){
 const a=make(0,prof,seed),b=make(1,prof,seed);let nBytes=0,checks=0,expires=0;
 for(let step=0;step<400;step++){
  const n=step===0?prof.n:step%9===0?prof.n/4|0:step%7===0?30:4;
  for(let i=0;i<n;i++){const life=step%13===0&&i%7===0?0:undefined;emit(a,life);emit(b,life);}
  const dt=[0,-.001,1/120,1/60,.033,.1,1.2][step%7],old=a.p.alive;a.p.update(dt);b.p.update(dt);expires+=Math.max(0,old-a.p.alive);
  if(step%13===0)for(const q of [a,b])for(const attr of Object.values(q.p.geo.attributes))attr.onUploadCallback();
  if(step%53===0){a.p.clear();b.p.clear();}
  const A=bytes(a),B=bytes(b);assert(A.equals(B),prof.name+' seed'+seed+' step'+step);nBytes+=A.length;checks++;
 }
 parity.push({profile:prof.name,seed,checks,bytes:nBytes,expires,hash:hash(a),rng:a.rr.get()});
}
function sample(w,p,mode,steps){
 const q=make(w,p,85401),n=mode==='dense'?p.n:mode==='sparse'?Math.max(1,p.n/8|0):p.n;
 for(let i=0;i<n;i++)emit(q,mode==='churn'?(i%31+1)/60:2000);
 // warm before measuring but reset state in same deterministic way per run
 for(let i=0;i<400;i++){if(mode==='churn')for(let j=0;j<40;j++)emit(q);q.p.update(1/60);}
 const t=performance.now();for(let i=0;i<steps;i++){if(mode==='churn')for(let j=0;j<40;j++)emit(q);q.p.update(1/60);}const ms=performance.now()-t;
 return {w,ms,hash:hash(q),alive:q.p.alive};
}
const bench=[];
for(const p of modes)for(const mode of ['dense','sparse','churn']){
 const steps=mode==='churn'?2200:1600,rows=[];
 // Warm both independently outside timed samples.
 sample(0,p,mode,500);sample(1,p,mode,500);
 for(let i=0;i<8;i++){const order=i%2?[1,0,0]:[0,0,1],r=[];for(const w of order){if(global.gc)global.gc();r.push(sample(w,p,mode,steps));}
  assert(r.every(x=>x.hash===r[0].hash));rows.push(r);}
 const a=rows.flat().filter(x=>x.w===0).map(x=>x.ms).sort((x,y)=>x-y),b=rows.flat().filter(x=>x.w===1).map(x=>x.ms).sort((x,y)=>x-y),med=x=>(x[(x.length-1)>>1]+x[x.length>>1])/2;
 bench.push({profile:p.name,mode,steps,rows,aMedian:med(a),bMedian:med(b),deltaPct:(med(b)/med(a)-1)*100,aaSpanPct:(a[a.length-1]/a[0]-1)*100,bWins:rows.filter(r=>r.find(x=>x.w===1).ms<Math.min(...r.filter(x=>x.w===0).map(x=>x.ms))).length});
 console.log(JSON.stringify(bench.at(-1) && {profile:p.name,mode,aMedian:med(a),bMedian:med(b),deltaPct:(med(b)/med(a)-1)*100,bWins:bench.at(-1).bWins}));
}
const result={three:T.REVISION,parity,bench};fs.writeFileSync(out,JSON.stringify(result,null,2));
console.log('PARITY',parity.length,parity.reduce((x,y)=>x+y.checks,0),parity.reduce((x,y)=>x+y.bytes,0));
