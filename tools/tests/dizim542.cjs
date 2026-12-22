/* No browser required: exact boundaries, rarity ordering, hybrids, special factories. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.resolve(__dirname,'../../src/js/x/542_kalip_dengesi.js'),'utf8');
const bases={
 iron:{d:'arm'},silk:{d:'es'},hide:{d:'eva'},mix:{d:'armes'},
 steel:{cls:'sovalye',m:'great',imp:{physFlat:[7,12]}},
 wood:{cls:'cadi',m:'staff',imp:{spellP:[18,28]}},fixed:{cls:'cadi',m:'staff',imp:{spellP:[23,23]}}
};
const env={
 P:{cls:'sovalye'},DEFM:{armor:1,helm:.5,gloves:.35,boots:.35},
 W498:{great:{cls:'sovalye'},staff:{cls:'cadi'}},VK72:{byBase:{}},
 baseOf:n=>bases[n],FLATK:new Set(['physFlat']),tierM:il=>1+(il-1)*.15,
 makeGear(it){return it},makeChase(it){return env.makeGear(it)},
 makeMythic(it){if(!it)throw Error('bad template');return env.makeChase(it)}
};
vm.runInNewContext(source,env);
const plain=(extra={})=>({kind:'gear',base:'iron',slot:'armor',bt:0,il:10,rar:1,def:{armor:45},...extra});
const verify=it=>{const prior=structuredClone(it);assert.equal(it,env.makeGear(it));assert.deepEqual(it,prior)};
for(const k of ['uid','set','setId','fate','bound','quest','shop47','lock','chase','mx','myth','cor','kmStarter225','mw523','tp523','codex523'])verify(plain({[k]:1}));
for(const il of [0,1,2.5,101,NaN,Infinity])verify(plain({il}));
for(const rar of [-1,1.2,4,5,6,Infinity])verify(plain({rar}));
for(const o of [{slot:'ring'},{kind:'support'},{base:'other'},{cls:'avci'},{bt:4},{def:{armor:300}}])verify(plain(o));
env.VK72.byBase.iron={};verify(plain());delete env.VK72.byBase.iron;
for(const fn of [env.makeChase,env.makeMythic])assert.deepEqual(fn(plain()),plain());
assert.throws(()=>env.makeMythic(),/bad template/);
assert.equal(env.makeGear(plain()).def.armor,49);
assert.equal(env.makeGear(plain({km222:{from:'iron'},base:'renamed'})).def.armor,49);
let cases=0,hybrids=0;
function curve(low,high,go){
 const prev=[0,0,0,0];
 for(let old=low;old<=high;old++){
  let weaker=0;
  for(let r=0;r<=3;r++){
   const y=go(old,r);
   assert(y>=weaker&&y>=prev[r],'inversion at '+[old,r,y,weaker,prev[r]]);
   assert(Number.isInteger(y)&&y>=low&&y<=high&&Math.abs(y-old)*10<=old);
   weaker=prev[r]=y;cases++;
  }
 }
}
for(const il of [2,3,5,10,20,40,60,80,100]){
 for(const [slot,mask] of Object.entries(env.DEFM)){
  for(const [base,k] of [['iron','armor'],['hide','eva'],['silk','es']]){
   const mid=(k==='es'?6+1.7*il:12+4*il)*mask;
   curve(Math.round(mid*.85),Math.round(mid*1.15),(n,rar)=>env.makeGear(plain({base,slot,il,rar,def:{[k]:n}})).def[k]);
  }
  for(let i=0;i<=10;i++){
   const q=.85+.03*i;
   const armor=Math.round(Math.round((12+il*4)*mask*q)*.6),es=Math.round(Math.round((6+il*1.7)*mask*q)*.6);
   const d=env.makeGear(plain({base:'mix',slot,il,def:{armor,es}})).def;
   assert(Math.abs(d.armor-armor)*10<=armor&&Math.abs(d.es-es)*10<=es&&Object.keys(d).length===2);
   hybrids++;
  }
 }
 for(const [base,k] of [['steel','physFlat'],['wood','spellP']]){
  const {cls,m,imp}=bases[base];env.P.cls=cls;
  const [lo,hi]=imp[k].map(x=>Math.round(x*(k==='physFlat'?env.tierM(il):1)));
  curve(lo,hi,(n,rar)=>env.makeGear(plain({slot:'weapon',base,il,rar,cls,m,imp:{[k]:n}})).imp[k]);
 }
}
verify(plain({slot:'weapon',base:'fixed',cls:'cadi',m:'staff',imp:{spellP:23}}));
console.log('PASS 542:',cases,'ordered roll/rarity samples,',hybrids,'hybrids; protected paths intact');
