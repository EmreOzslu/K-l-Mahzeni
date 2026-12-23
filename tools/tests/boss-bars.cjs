const {readFileSync}=require('node:fs');
const {resolve}=require('node:path');
const vm=require('node:vm');
const code=readFileSync(resolve(__dirname,'../../ops/cloudflare/account/boss-bars.js'),'utf8');
const original="const hp=Number.isFinite(tg.hp)&&Number.isFinite(tg.max)&&tg.max>0?clamp(tg.hp/tg.max,0,1):0,hf=(hp*100).toFixed(1)+'%';setS('#bbH','width',hf);HC.bbg=Math.max(parseFloat(hf),(Number.isFinite(HC.bbg)?HC.bbg:100)-dt*18);if(HC.bbt!==tg){HC.bbt=tg;HC.bbg=parseFloat(hf);}setS('#bbG','width',HC.bbg.toFixed(1)+'%');setS('#bbS','width',(clamp(Number.isFinite(tg.ail?.stunB)?tg.ail.stunB:0,0,1)*100).toFixed(1)+'%');";
const result=vm.runInNewContext(code+`
const counts={oldF:0,newF:0,oldP:0,newP:0};
const f=Number.prototype.toFixed,p=parseFloat;let mode;
Number.prototype.toFixed=function(n){counts[mode+'F']++;return f.call(this,n);};
globalThis.parseFloat=s=>{counts[mode+'P']++;return p(s);};
const HC={},next={};let a=[],b=[];const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const setS=(...args)=>a.push(args), newer=(...args)=>b.push(args);
function oldBoss(tg,dt){`+original+`}
function same(t,dt,i){
 a=[];b=[];mode='old';oldBoss(t,dt);mode='new';ashBossBars(next,t,dt,newer);
 if(JSON.stringify(a)!==JSON.stringify(b)||!Object.is(HC.bbg,next.bbg)||HC.bbt!==next.bbt)throw Error('mismatch '+i);
}
const boss={hp:2000,max:2000,ail:{stunB:0}},elite={hp:100,max:100,ail:{stunB:0}};
for(let i=0;i<1800;i++){
 if(i%135===40){boss.hp=Math.max(0,boss.hp-120);elite.hp=Math.max(0,elite.hp-6);}
 if(i%90===45){boss.ail.stunB=1.2;elite.ail.stunB=.4;}
 if(i%90===47){boss.ail.stunB=0;elite.ail.stunB=0;}
 same(i%211<190?boss:elite,i%30===0?.05:1/60,i);
}
const measured={...counts};
for(const hp of [0,.001,.01,23.449,23.45,47.45,99.95,100,122,-1,NaN,Infinity,-Infinity,-0,Number.MIN_VALUE]){
 for(const max of [0,1,100,1e-21]){const t={hp,max,ail:{stunB:hp}};same(t,1/60,hp);same(t,0,hp);}
}
const broken={hp:99,max:0};same(broken,1/60,'missing ail');
if(b.some(a=>a[2]!=='0.0%'))throw Error('invalid width escaped');
const zero={hp:0,max:100,ail:{stunB:0}};same(zero,1/60,'zero 1');same(zero,1/60,'zero 2');
if(next.bbg!==0||b.some(a=>a[2]!=='0.0%'))throw Error('zero trail resurrected');
measured;
`);
if(result.oldF!==5400||result.newF>320||result.newP>20)throw Error(JSON.stringify(result));
console.log('1923 equivalent native/optimized frames (invalid and zero edges included)',result);
