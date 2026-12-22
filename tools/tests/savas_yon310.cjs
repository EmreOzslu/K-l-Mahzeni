// DOT-310: visual turn only. Real mutable Three.js bones, deterministic action clock.
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const THREE = require('../../vendor/three-r147/build/three.min.js');
const root = path.join(__dirname,'../..');
const file = path.join(root,'src/js/x/310_savas_yon_gecisi.js');
const zone={kind:'dungeon'}, I={mv:{x:1,z:0}}, settings={}, media={reduce:{matches:false}};
const steer=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const nativeCalls=[];
const context={THREE, MODE:'play',Z:zone,SET:settings,KOR182:media,INP:I,angDiff:steer,
 TEMAS272:{phase:p=>p.hold??p.actT},
 updatePlayerVisual(){},applyStance180(){},
 solveLeg180:(l,v,w,reach)=>nativeCalls.push({l,v:v.clone(),w,reach})};
const source=fs.readFileSync(file,'utf8'), turn=vm.runInNewContext(source+'\nTURN310',context);
const always=(a,b)=>Math.abs(a-b)<1e-8, near=(a,b)=>assert(always(a,b),`${a} != ${b}`);
const jq=()=>new THREE.Object3D();
const world=p=>p.rig.yaw.rotation.y;
const fighter=()=>{
 let yaw=jq(),hips=jq(),legL=jq(),legR=jq(),kneeL=jq(),kneeR=jq();
 let r={yaw,hips,legL,legR,kneeL,kneeR};
 return {rig:r,face:0,act:'swing',actSk:{a:'arc',tags:['attack']},actStamp:1,actContactStamp07:1,actContact07:.24,
  actT:0,actDur:.56,busy:.72,moving:.94,ail:{}};
};
const frame=(p,x,dt=1/60,z=zone,i=I)=>{
 p.actT=x;const face=p.face,phase=p.actT,stamp=p.actStamp,x0=p.x,z0=p.z;
 turn.start(p.rig);turn.step(p,p.rig,dt,z,i);
 assert.equal(p.face,face);assert.equal(p.actT,phase);assert.equal(p.actStamp,stamp);
 assert.equal(p.x,x0);assert.equal(p.z,z0);
 return world(p);
};
const p=fighter(),zero=[0,.1,.239,.24,.30,.319];
for(const x of zero) near(frame(p,x),0);
p.pend={};near(frame(p,.41),0);delete p.pend;
p.hold=.24;near(frame(p,.42),0);delete p.hold;
const track=Array.from({length:13},(_,i)=>frame(p,.32+i*.012));
assert(track[0]>0);assert(track.at(-1)>.20&&track.at(-1)<.315);
for(let j=1;j<track.length;j++)assert(track[j]-track[j-1]<=125*Math.PI/(180*60)+1e-7);
assert(p.rig.hips.rotation.y>.01&&p.rig.kneeL.rotation.x>.01);
const fL=jq(),fR=jq();fL.position.set(-.4,0,.3);fR.position.set(.2,.2,-.1);
for(const b of [p.rig.yaw,fL,fR])b.updateMatrixWorld(true);
const L={f:fL},R={f:fR};
turn.settle(p.rig,{motion180:{legs:[L,R]}},p);
assert.equal(nativeCalls.length,1);assert.equal(nativeCalls[0].l,L);assert.equal(nativeCalls[0].reach,.095);
assert(nativeCalls[0].v.distanceTo(fL.position)>0);
p.act=null;p.busy=.12;
assert(frame(p,.56)>.10);
p.busy=0;let yaw=frame(p,.58);
for(let j=0;j<18;j++)yaw=frame(p,.58+j*.01);
near(yaw,0);near(p.rig.hips.rotation.y,0);near(p.rig.kneeL.rotation.x,0);
for(const [tag,v] of [['roll',.2],['dashS',{}],['leap',{}],['whirl',{}],['jump',{}],['riding',true],['hurt',.08]]){
 const c=fighter();
 c[tag]=v;near(frame(c,.49),0);
}
for(const i of [{mv: I.mv,padAim:true},{mv:I.mv,mouse:true,mAim:true,mDown:true},
 {mv:I.mv,lockE:{}},{mv:I.mv,skillAim311:true},{mv:{x:.08,z:.1}},{mv:{x:0,z:1}}])near(frame(fighter(),.49,1/60,zone,i),0);
const directed=fighter();directed.skillAimStamp311=directed.actStamp;near(frame(directed,.45),0);
directed.actStamp++;directed.actContactStamp07=directed.actStamp;assert(frame(directed,.45)>0);
const still=fighter();still.moving=0;near(frame(still,.49),0);
const mult=fighter();mult.actSk.p={hits:2};near(frame(mult,.40),0);assert(frame(mult,.45)>0);
const rev=fighter();for(let j=0;j<10;j++)frame(rev,.35+j*.012);
assert(frame(rev,.495,1/60,zone,{mv:{x:-1,z:0}})<world(p)+.315);
const shop=fighter();near(frame(shop,.49,1/60,{kind:'town'}),0);
const reduced=fighter();media.reduce.matches=true;near(frame(reduced,.49),0);media.reduce.matches=false;
const starter=fighter();for(let j=0;j<9;j++)frame(starter,.40);
starter.actStamp++;starter.actContactStamp07=starter.actStamp;
const carry=frame(starter,.03);assert(carry>0);
for(let j=0;j<12;j++)frame(starter,.04+j*.01);
near(world(starter),0);
const quick=fighter();for(let j=0;j<12;j++)frame(quick,.45);
quick.actStamp++;quick.actContactStamp07=quick.actStamp;quick.actContact07=.083;
assert(frame(quick,.017)>0);
for(let j=2;j<=5;j++)frame(quick,j===5?.083:j/60);
near(world(quick),0);
// Pause at contact, release into the same step, then finish; twice for one rig.
const reuse=fighter(),cycles=[];
for(let rep=0;rep<2;rep++){
 reuse.act='swing';reuse.actStamp++;reuse.actContactStamp07=reuse.actStamp;reuse.busy=.7;
 reuse.hold=.24;
 for(let i=0;i<12;i++){near(frame(reuse,.4),0);near(reuse.rig.kneeL.rotation.x,0);}
 delete reuse.hold;
 const steps=Array.from({length:11},(_,i)=>frame(reuse,.33+i*.012));
 assert(steps.at(-1)>.29);
 assert(reuse.rig.kneeL.rotation.x>.04);
 reuse.act=null;reuse.busy=0;
 for(let i=0;i<20;i++)frame(reuse,.56+i*.010);
 near(world(reuse),0);near(reuse.rig.hips.rotation.z,0);near(reuse.rig.kneeL.rotation.x,0);
 cycles.push(steps);
}
assert.deepEqual(cycles[0],cycles[1]);
assert(!/^\s*p\.(face|x|z|busy|actT|actContact07)\s*=[^=]/m.test(source));
console.log('DOT-310: contact, pending, hit-stop, multi-hit, input/caps, stance/ankle, walk handoff, 7 movement guards, aim and reduced motion OK.');
