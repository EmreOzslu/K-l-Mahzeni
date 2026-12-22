'use strict';
// Real 53/66 scatter and budget wrappers, isolated from rendering and sound.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(path.join(__dirname,'../../src/js',p),'utf8');
const context=vm.createContext({assert});
vm.runInContext(`
let UID=2055,KILL11=0,Z={kind:'dungeon'},P={cls:'sovalye',mats:{}},SET={gn66:'all'};
let t=100,queue=[],items=[],guest=false,promote=false,rows=[],bonus=false,calls=0;
// 415 measures the candidate pool before 418's independent delivery clock.
const CAD418={emit:(fn,...a)=>fn(...a),later:(fn,...a)=>()=>fn(...a)};
const performance={now:()=>t},guestNet=()=>guest,after=(dt,f)=>queue.push(f);
Math.random=()=>{throw Error('Unexpected RNG draw')};
const chance=p=>{calls++;return p===.22&&promote;},RI=()=>1,isUpgrade=()=>0;
const makeGear=(il,rar,slot)=>({kind:'gear',rar,slot,il});
function dropItem(it){items.push(it);}
function dropLoot(x,z,rar,isBoss){for(const item of rows)dropItem({...item},x,z);}
function enemyLoot08(e){dropLoot(e.x,e.z,e.rar);}
function killEnemy(e){
 KILL11++;
 try{
  e.dead=true;
  if(e.fail)throw Error('sentinel');
  if(e.boss)dropLoot(2,2,3,true);else enemyLoot08(e);
  if(e.w3dbl)dropLoot(2,2,2);
  if(e.child)killEnemy(e.child);
  if(bonus)dropLoot(2,2,2,false);
 }finally{KILL11--;}
}
`+read('oynanis/53_design.js').split('/* 2)')[0]+
read('x/66_ganimet.js').split('/* nadir+ ekipmanın')[0]+read('x/415_ganimet_orani.js')+`
function gear(rar){return {kind:'gear',rar};}
function drain(){while(queue.length)queue.pop()();}
function reset(){items=[];queue=[];t+=100;}
for(const kind of [2,3]){
 const ratios=kind===3?[1,.95,.30*45000/24090,.11*45000/16360,.03*45000/25346,1,1]:[1,.95,.95,1,.30,1,1];
 const N=25000,counts=Array(7).fill(0);
 rows=[0,1,2,3,4,5,6].map(gear);
 for(let i=0;i<N;i++){
  reset();P.tier=i%4;killEnemy({rar:kind,boss:kind===3,w3dbl:kind===2});drain();
  for(let r=0;r<=6;r++){
   const n=items.filter(it=>it.rar===r).length;
   assert.ok(!n||n===(kind===2?2:1),'doubled color did not share decision');
   if(n)counts[r]++;
  }
 }
 for(let r=0;r<=6;r++)assert.ok(ratios[r]===1?counts[r]===N:Math.abs(counts[r]/N-ratios[r])<.012,'ratio '+kind+' / '+r);
}
rows=[gear(2),gear(2),gear(2),gear(0)];
for(let i=0;i<500;i++){
 reset();const n=GN66.n;killEnemy({rar:2});drain();
 assert.equal(GN66.n,n+1);assert.ok(!items.some(it=>it.rar===0));assert.ok([0,3].includes(items.length));
}
// An item upgraded by 53 follows its final color, not the original one.
promote=true;rows=[gear(1),gear(2)];
for(let i=0;i<500;i++){reset();killEnemy({rar:3,boss:true});drain();assert.ok([0,2].includes(items.length));}
promote=false;
rows=[gear(3),gear(4)];
for(const e of [{rar:0},{rar:1},{rar:2,quest:1},{rar:3,boss:true,wboss:true},{rar:2,duel:true}]){
 for(let i=0;i<100;i++){reset();killEnemy({...e});drain();assert.equal(items.length,2);}
}
guest=true;reset();killEnemy({rar:3,boss:true});drain();assert.equal(items.length,2);guest=false;
rows=[{...gear(4),bound:1},{...gear(4),quest:true},{kind:'charm',rar:4},{kind:'support',rar:1},{kind:'waystone',rar:2}];
for(let i=0;i<200;i++){reset();killEnemy({rar:3,boss:true});drain();assert.equal(items.length,rows.length);}
rows=[gear(4)];
for(let i=0;i<100;i++){
 reset();assert.throws(()=>killEnemy({rar:2,fail:true}));dropLoot(0,0,2,false);dropItem(gear(4));dropLoot(0,0,3,true);
 drain();assert.equal(items.length,3);
}
`,context);
console.log('PASS 415: shared colors, delayed scatter, promotion, 66 cap/melt, protected rewards and exception cleanup');
