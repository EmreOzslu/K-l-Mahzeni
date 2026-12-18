// 446 · pose ownership and interrupted recovery. Actual game A/B: game_sovalye_donus446.py.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const js=fs.readFileSync(path.join(__dirname,'../../src/js/x/446_sovalye_donus.js'),'utf8');
function fresh(){
 const parent=new THREE.Group(),legs=[-1,1].map(i=>{
  const u=new THREE.Bone(),f=new THREE.Bone();u.position.x=.11*i;f.position.set(0,-.92,.15*i);
  parent.add(u);u.add(f);return {u,f};
 });
 const K={s:{visible:true},sole:legs.map(()=>({fl:new THREE.Vector3(0,-.05,0)})),yarma396:{legs}};
 const sk={},handR={},weapon={visible:true,parent:handR};
 const r={kg170:K,handR,weapon,yaw:parent,wm10:'sword',m215:{stamp:7,view:{act:'c17_267_sword_2'}}};
 const P={rig:r,cls:'sovalye',combo:2,actSk:sk,act:'c17_sovalye_2',actT:.729,actDur:.744,actStamp:7,actContactStamp07:7,x:7,z:4,eq:{weapon:{base:'Kül Kılıcı'}}};
 const Z={kind:'dungeon'},hit={stamp:7,confirmed:true,fin:true,r,w:weapon,z:Z,cast:{sk,combo:2}};
 const ctx=vm.createContext({THREE,Z,P,T:4,currentCast271:hit,SKILLS:{s_yarma:sk},DUEL279:{owns:()=>true},
  gate180:p=>!p.dead&&!p.roll&&!p.dashS&&!p.leap&&!p.whirl,SET:{},KOR182:{reduce:{matches:false}},
  CLS17:{on:true},CHG10:{},VK72:{},angDiff:(a,b)=>a-b,ease180:x=>x*x*(3-2*x),applyStance180:()=>17});
 vm.runInContext(js,ctx);
 function step(){
  for(const {u} of legs)u.quaternion.identity();
  parent.updateMatrixWorld(true);
  assert.equal(ctx.applyStance180(r,K,P),17);
  return legs.map(({u})=>u.quaternion.toArray());
 }
 function end(dt){
  P.actT=.75;P.act=null;ctx.T=4+dt;
  for(const {f} of legs)f.position.x=.09;
  return step();
 }
 return {step,end,P,K,hit,r,ctx};
}
const base=[[0,0,0,1],[0,0,0,1]];
for(const hz of [30,60,120]){
 const a=fresh();assert.deepEqual(a.step(),base);
 const t=a.end(1/hz);assert.notDeepEqual(t,base);assert.deepEqual(t,a.end(1/hz));
 assert.deepEqual(a.end(.19),base);assert.deepEqual(a.end(.08),base);
}
const cuts=[
 a=>a.ctx.Z={kind:'dungeon'},a=>a.P.x+=.04,a=>a.P.z-=.01,a=>a.P.moving=.5,a=>a.P.hurt=.1,
 a=>a.P.roll=.34,a=>a.P.dashS={},a=>a.P.actStamp++,a=>a.P.cls='rahibe',a=>a.P.dead=true,
 a=>a.ctx.KOR182.reduce.matches=true,a=>a.ctx.CHG10.on=true,a=>a.r.gm=true,a=>a.r.whiff324={on:true},
 a=>a.ctx.VK72.preview=true,a=>a.r.wm10='great',a=>a.P.eq.weapon.base='other',
 a=>a.P.actSk={},a=>a.P.combo=0,a=>a.ctx.SET.nf12=true,a=>a.K.s.visible=false,
 a=>a.r.yaw.rotation.y+=.5,a=>a.P.actContactStamp07++,a=>a.ctx.CLS17.on=false,
];
for(const cut of cuts){
 const a=fresh();a.step();cut(a);assert.deepEqual(a.end(.016),base,String(cut));
}
for(const off of [a=>a.hit.fin=false,a=>a.hit.confirmed=false,a=>a.hit.r=null,a=>a.P.actT=.5,a=>a.ctx.DUEL279.owns=()=>false]){
 const a=fresh();off(a);a.step();assert.deepEqual(a.end(.016),base,String(off));
}
console.log('446: 30/60/120 Hz, same stamp, expiry, '+cuts.length+' cuts and 5 non-finisher guards OK');
