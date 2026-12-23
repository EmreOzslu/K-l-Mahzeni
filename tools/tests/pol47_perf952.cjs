'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({location:{search:''},nearestInter(){},SET:{},MODE:'play'});
vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../../src/js/x/952_akilli_etkilesim.js'),'utf8'),ctx);
const choose=vm.runInContext('SEC952.choose',ctx),safe=vm.runInContext('SEC952.safe',ctx);
function oldChoose(native,z,p,clear){
 if(!native||!safe(native)||!z?.inter||!p||p.dead||!z.inter.includes(native))return native;
 const x=native.x-p.x,y=native.z-p.z,dd=Math.hypot(x,y);
 if(dd<.12||dd>=native.r)return native;
 const fx=Math.sin(p.face||0),fz=Math.cos(p.face||0),f0=(x*fx+y*fz)/dd;
 let best=null,score=-Infinity;
 for(const it of z.inter){
  if(it===native||!safe(it)||!Number.isFinite(it.r)||it.r<=0)continue;
  const dx=it.x-p.x,dz=it.z-p.z,lim=Math.min(it.r,dd+.48);
  if(Math.abs(dx)>=lim||Math.abs(dz)>=lim)continue;
  const q=dx*dx+dz*dz;if(q>=lim*lim||q<.0144)continue;
  const d=Math.sqrt(q),f=(dx*fx+dz*fz)/d;
  if(f<.80||f-f0<.52)continue;
  const k=f-d*.24;if(k>score){score=k;best=it;}
 }
 if(!best)return native;
 if(!clear(p.x,p.z,best.x,best.z))return native;
 return best;
}
let seed=47,count=0,totalOld=0,totalNew=0,checks=0,selected=0;
const r=()=>{seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296;};
const make=(x,z,rad,kind='npc',extra={})=>({x,z,r:rad,kind,label:'QA',act(){},...extra,get used(){count++;return this._used||false;}});
for(let k=0;k<1400;k++){
 const p={x:r()*15,z:r()*15,face:r()*Math.PI*2,dead:k%37===0},native=make(p.x+.9,p.z,1.6,k%29===0?'portal':'npc');
 const inter=[native,...Array.from({length:89},(_,i)=>make(p.x+(r()-.5)*60,p.z+(r()-.5)*60,r()*3+.1,i%9===0?'shrine':'npc',{hidden:i%11===0,_used:i%7===0}))];
 for(let i=0;i<4;i++){const a=r()*Math.PI*2;inter.push(make(p.x+Math.sin(a)*.94,p.z+Math.cos(a)*.94,1.8,i===0?'chest':'npc'));}
 const z={inter},calls=[];const ray=(...a)=>{calls.push(a);return k%5!==0;};
 count=0;const a=oldChoose(native,z,p,ray);totalOld+=count;const oldCalls=calls.splice(0);
 count=0;const b=choose(native,z,p,ray);totalNew+=count;
 assert.equal(a,b,'target '+k);assert.deepEqual(calls,oldCalls,'line check '+k);
 if(a!==native)selected++;checks++;
}
assert.ok(totalNew<totalOld*.25,[totalOld,totalNew]);
console.log('PASS',checks,'exact targets and wall tests;',selected,'deliberate alternatives; eligibility reads',totalOld,'→',totalNew);
