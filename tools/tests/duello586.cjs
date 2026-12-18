const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const hooks={},lights=[],names=[];
const ctx={THREE,T:1,MODE:'play',LOW:false,SET:{},NET:{},P:{cls:'sovalye',x:0,z:0},Z:{kind:'dungeon',enemies:[]},
 scene:new THREE.Scene(),camera:new THREE.PerspectiveCamera(),KOR182:{reduce:{matches:false}},FX13:{on:true},fxLv110:()=>1,
 ON:{add(k,f){hooks[k]=f}},XTICK:[],T16:x=>x,dmgNum:(x,z,s)=>names.push(s),PA:{emit(){}},addLight:(...a)=>lights.push(a)};
const d=vm.runInNewContext(fs.readFileSync(__dirname+'/../../src/js/x/586_duello.js','utf8')+';DUEL586',ctx);
const enemy=()=>({x:1,z:2,d:{ai:'melee'},ail:{},aff:[],rig:{root:new THREE.Group()},act:'swing',actDur:1,actT:.36});
const skill=(key,el='phys')=>({key,sk:{el}});
function strike(e,s,ok=true){
 const C={m:1};hooks.preHit(e,s,C);if(ok)hooks.hit(e,s,100,false,{});return C.m;
}
let e=enemy();strike(e,skill('s_ezici'));assert(e.act);
e.actT=.38;strike(e,skill('s_ezici'));assert.equal(e.act,null);assert.equal(e.ail.stunned,.4);
assert.equal(lights.length,1);assert.equal(lights[0][0],e.x);
for(const prop of [{boss:true},{hitAt:2},{hitDone:true},{shieldT:1},{sumNow:1},{onAct(){}}]){
 e=Object.assign(enemy(),prop,{actT:.4});strike(e,skill('s_ezici'));assert(e.act);
}
e=enemy();e.aff=['hiz'];assert(d.remaining(e)<.18);
const slash=skill('s_yarma');strike(e,slash);strike(e,slash);assert.equal(d.current(e).count,1);
strike(e,skill('s_yarma'));strike(e,skill('s_ezici'),false);assert.equal(d.current(e).count,2);
assert.equal(strike(e,skill('s_ezici')),1.32);assert.equal(e.ail.vuln,2);
ctx.T+=3;assert(!d.current(e));
ctx.P.cls='cadi';
for(const [a,b,m] of [['cold','light',1.16],['fire','cold',1.16],['light','fire',1.28]]){
 for(const pair of [[a,b],[b,a]]){
  e=enemy();
  const cast=el=>strike(e,skill({fire:'c_atestopu',light:'c_kivilcim',cold:'c_buzhalka'}[el],el));
  assert.equal(cast(pair[0]),1);assert.equal(cast(pair[0]),1);assert.equal(cast(pair[1]),m);
  assert.equal(cast(pair[1]),1);
 }
}
ctx.Z.enemies=Array.from({length:60},enemy);d.draw();
const mesh=ctx.scene.children[0];assert(mesh.visible);assert(mesh.geometry.drawRange.count<=320);
for(let i=0;i<100;i++)d.draw();
assert.equal(ctx.scene.children.length,1);
ctx.LOW=true;d.draw();assert(mesh.geometry.drawRange.count<=128);
ctx.NET.on=true;d.draw();assert(!mesh.visible);
e=enemy();strike(e,skill('c_atestopu','fire'));assert(!d.current(e));
console.log('PASS • interrupts, marks, reactions, single buffer, low, online');
