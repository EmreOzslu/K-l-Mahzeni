const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const bones=['spine_01','upperarm_l','thigh_r'].map(n=>{const b=new THREE.Bone();b.name=n;return {b};});
const K={bones,s:{visible:true},motion180:{clip:'idle'}},r={},arm=bones[1].b,leg=bones[2].b;
const P={rig:r,cls:'sovalye',x:0,z:0,act:null,moving:0,actStamp:0};
const ctx={P,SET:{},Z:{},KOR182:{reduce:{matches:false}},gate180:p=>!p.roll,
 applyStance180(){arm.rotation.x=goal;leg.rotation.x=goal;return 42;}};
vm.runInNewContext(fs.readFileSync(__dirname+'/../../src/js/x/585_ashengine.js','utf8'),ctx);
let goal=0;
function frame(t){
 assert.equal(ctx.applyStance180(r,K,P,t),42);assert(Math.abs(leg.rotation.x-goal)<1e-6);
 return arm.rotation.x+0;
}
assert.equal(frame(0),0);
goal=1;K.motion180.clip='run';assert.equal(frame(16),0);
const mid=frame(80);assert(mid>0&&mid<1);
Object.assign(P,{actStamp:1,actContactStamp07:1,act:'slash',actT:0,actDur:.45,actContact07:.06});
goal=-1;assert(Math.abs(frame(96)-mid)<1e-6);
P.actT=.06;assert(Math.abs(frame(156)+1)<1e-6);
P.act=null;goal=1;assert(Math.abs(frame(170)+1)<1e-6);
ctx.Z={};assert(Math.abs(frame(180)-1)<1e-6);
P.roll=1;goal=0;assert.equal(frame(200),0);
P.cls='cadi';P.roll=0;goal=.75;assert(Math.abs(frame(210)-.75)<1e-6);
K.motion180.clip='walk';goal=0;assert(frame(230)>.7);
ctx.KOR182.reduce.matches=true;assert.equal(frame(240),0);
console.log('PASS · interruptions, contact, feet, recovery, zone, roll, reduced motion');
