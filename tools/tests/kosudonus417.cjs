// Scoped eligibility + same-stamp ownership. Real GLB and source comparison: game_kosudonus417.py
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),THREE=require('../../vendor/three-r147/build/three.min.js');
const read=()=>fs.readFileSync(path.join(__dirname,'../../src/js/x/417_sovalye_kosu_donus.js'),'utf8');
const root=new THREE.Group(),tracks=Array.from({length:20},()=>new THREE.Bone());
for(const o of tracks)root.add(o);
const K={s:root,run379:{tracks,stamp:0,weight:1}},r={kg170:K},P={rig:r,cls:'sovalye',moving:4.2,face:0,x:2.75,z:6.3};
const town={kind:'town'};let enabled=true,calls=0;
const c=vm.createContext({THREE,atob,P,TOWN:town,Z:town,PANEL:null,SET:{},
 IDLE375:{gate:()=>enabled},SIRTKALKAN388:{state:new WeakMap()},
 applyStance180:()=>{calls++;return 10},u170:()=>true,updatePlayerVisual:()=>true,
 angDiff:(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),
 ease180:v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}});
vm.runInContext(read(),c);
const api=vm.runInContext('KOSUDONUS417',c),snap=()=>tracks.map(b=>b.quaternion.toArray());
const native=[0,6,7,8,9,10,11,16,17];
let t=0;
function frame(angle,step=16.6667){
 P.face=angle;t+=step;c.last=t;K.run379.stamp=t;
 for(const b of tracks)b.quaternion.identity();
 root.updateMatrixWorld(true);
 const before=snap(),mech=[P.face,P.x,P.z,P.moving],n=calls;
 assert.equal(c.applyStance180(r,K,P,t),10);assert.equal(calls,n+1);
 const after=snap();api.update(r,K,P,t);assert.deepEqual(after,snap());
 for(const j of native)assert.deepEqual(after[j],before[j]);
 assert.deepEqual([P.face,P.x,P.z,P.moving],mech);
 return api.state(K);
}
const payload=new Set();
for(const dt of [1000/30,1000/60,1000/120]){
 for(const [angle,id] of [[45,'L45'],[-45,'R45'],[90,'L90'],[-90,'R90']]){
  const a=angle*Math.PI/180;
  frame(0,100);const s=frame(a,dt);assert.equal(s.c.name,id);
  payload.add(s.c.raw);
  let high=0;
  for(let i=0;i<Math.ceil(620/dt);i++){
   const z=frame(a,dt);if(z.w>.55)high++;
  }
  assert.equal(s.w,0);assert.equal(s.c,null);assert(high*dt>=175);
 }
}
assert.equal(payload.size,4);
// Small stick jitter, dispatch through the ±pi seam, true reversal and a dropped render.
frame(Math.PI-.1,100);assert.equal(frame(-Math.PI+.1).w,0);
frame(0,100);assert.equal(frame(Math.PI).w,0);
frame(Math.PI-.35,100);assert.equal(frame(-Math.PI+.435).c.name,'L45');
assert.equal(frame(0,95).w,0);
for(const [deg,id] of [[45,'L45'],[-45,'R45'],[90,'L90'],[-90,'R90']]){
 frame(0,100);for(let k=1;k<=6;k++)frame(deg*Math.PI/180*(k/6));
 assert.equal(frame(deg*Math.PI/180).c.name,id);
}
for(const [obj,key,value] of [[c,'PANEL',{}],[c,'Z',{}],[c.SET,'kosuDonus417',false],
 [c.SET,'kalkanSirt388',false],[P,'dashS',true],[P,'tpCast',true],[P,'tpBack',true],
 [r,'kmPickup380',true],[K,'donus384',{play:'walk_turn_l45'}],[K,'gecis381',{tail:1}],
 [K,'yurukosu386',{weight:1}],[K,'atil399',{w:1}],[K,'fren387',{w:.9}],
 [K,'yavasla398',{w:.8}],[K.run379,'weight',.98],[P,'moving',2.15]]){
 frame(0,100);const old=obj[key];obj[key]=value;
 const v=frame(1.57);assert(!v?.c&&!v?.w,key);obj[key]=old;
}
enabled=false;frame(0,100);assert(!frame(1.57)?.w);
enabled=true;frame(0,100);frame(.78);for(let i=0;i<7;i++)frame(.78);
let level=1;for(let i=0;i<9;i++){const s=frame(-.8);assert(s.w<=level);level=s.w;}
assert.equal(level,0);
console.log('417: 4 real clip selectors × 30/60/120 Hz, analog, interruption, original legs, idempotence OK');
