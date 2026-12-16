import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {patchCastRelease44} from './cast-release.mjs';

// Use the private beta's generated game HTML before the cast-release post-process.
const file=process.argv[2];
assert.ok(file,'Pass the pre-cast-release protected game HTML');
const base=fs.readFileSync(file,'utf8');
const patched=patchCastRelease44(base);
assert.throws(()=>patchCastRelease44(patched),/source mismatch/);
const i=patched.indexOf('function cancelStaff44(');
const j=patched.indexOf('const fwd=',i);
assert.ok(i>=0&&j>i);
const c=vm.createContext({
 P:null,Z:null,NET:{on:false},ST:{bloodMagic:false,cdr:0,maxMp:100},
 SKILLS:{c_atestopu:{a:'proj',anim:'cast',cd:2,tags:[]},c_kivilcim:{a:'proj',anim:'cast',gen:3,tags:[]}},
 CLASSES:{cadi:{res:'Mana'}},
 skillInst:(key)=>({cost:key==='c_atestopu'?9:0,rate:1}),mBusy:()=>1,uBusy:()=>1,
 uCast:()=>{},aimTarget:()=>null,firstSkillImpact07:()=>0,ELS:[],
 DUEL279:{begin(){}},TEMAS272:{begin(){}},surface265:{accept(){}},cue262:{begin(){}},EPIC266:{accept(){}},TRACE271:{accept(){},focus(){}},EFFORT276:{accept(){}},
 ARCH:{proj:()=>{c.shots++;}},comboCheck:()=>{},netUseSkill:()=>{c.broadcasts++;},
 msg:()=>{},sfx:()=>{},payCost:n=>{
  const key=c.ST.bloodMagic?'hp':'mp', n2=c.ST.bloodMagic?n*1.2:n;
  if((c.ST.bloodMagic&&c.P.hp<=n2+1)||c.P[key]<n2)return false;
  c.P[key]-=n2;return true;
 }
});
vm.runInContext(patched.slice(i,j),c);
function reset(key='c_atestopu',net=false){
 c.P={cls:'cadi',load:[null,key],hp:40,mp:25,cds:{},cdMax:{},buff:{},ail:{},busy:0};
 c.Z={kind:'dungeon'};c.NET.on=net;c.ST.bloodMagic=false;c.shots=0;c.broadcasts=0;
}
const start=()=>assert.equal(c.useSkill(1),true);
function release(){const p=c.P.pend;c.P.pend=null;p.fn();}
reset();start();assert.equal(c.P.mp,25);assert.equal(c.P.cds.c_atestopu,undefined);release();assert.equal(c.P.mp,16);assert.equal(c.P.cds.c_atestopu,2);assert.equal(c.shots,1);
for(const mode of ['stun','freeze','dead','roll','zone','depleted']){
 reset();start();
 if(mode==='zone')c.Z={kind:'dungeon'};
 else if(mode==='depleted')c.P.mp=1;
 else if(mode==='stun')c.P.ail.stunned=.1;
 else if(mode==='freeze')c.P.ail.frozen=.1;
 else c.P[mode]=true;
 release();assert.equal(c.P.mp,mode==='depleted'?1:25);assert.equal(c.P.cds.c_atestopu,undefined);assert.equal(c.shots,0);
}
reset();start();c.cancelStaff44();assert.equal(c.P.act,null);assert.equal(c.P.busy,0);assert.equal(c.P.pend,null);
reset('c_kivilcim');start();assert.equal(c.P.mp,25);release();assert.equal(c.P.mp,28);
reset('c_atestopu',true);start();assert.equal(c.P.pend.staff44,undefined);assert.equal(c.P.mp,16);assert.equal(c.broadcasts,1);release();assert.equal(c.shots,1);
reset();c.ST.bloodMagic=true;start();assert.equal(c.P.hp,40);release();assert.equal(c.P.hp,40-9*1.2);assert.equal(c.P.mp,25);
console.log('Local Witch release, six interruptions, Spark, blood cost, and untouched network path passed');
