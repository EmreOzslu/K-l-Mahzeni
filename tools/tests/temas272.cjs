// node tools/tests/temas272.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const P={rig:{wm10:'great'},actStamp:1,act:'arc',actT:.28,actContact07:.26,actDur:.55};
const s={sk:{a:'arc'},combo:2},o={cue262:true},e={x:1,z:0};
P.x=P.z=0;P.actSk=s.sk;
let pulses=0,clock=1000;
const grains=[];
const world={P,SURFACE_HAZE276:.4,performance:{now:()=>clock},document:{body:{classList:{contains:()=>true}}},FX13:{on:true},fxLv110:()=>1,PN:{n:100,emit(...a){grains.push(a);}},Z:{kind:'dungeon'},SET:{impact:1},T:1,MOBILE:true,LOW:true,
 KOR182:{reduce:{matches:false}},EPIC266:{strong:()=>false},camPunch(){pulses++},
 clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),ease180:x=>x*x*(3-2*x)};
const api=vm.runInNewContext(fs.readFileSync(__dirname+'/../../src/js/x/259_temas.js','utf8')+';TEMAS272',world);
api.begin(s);
assert.equal(api.phase(P),.28);
api.hit(e,s,o);api.hit({x:0,z:1},s,o);
assert.equal(pulses,1);assert.equal(api.phase(P),.26);assert.equal(P.actT,.28);
assert(api.held(e));e.act='attack';assert(!api.held(e));e.act=null;
world.T+=.021;clock+=21;P.actT+=.021;assert.equal(api.phase(P),.26);
clock+=180;P.actT+=.18;assert.equal(api.phase(P),P.actT);assert(!api.held(e));
for(const combo of [0,1,2]){
 const cast={sk:s.sk,combo};P.actStamp++;api.begin(cast);P.jump=combo===2;
 api.hit(e,cast,o);assert.equal(api.phase(P),P.actT);assert(!api.held(e));
}
assert.equal(pulses,1);
console.log('Temas, çoklu hedef, toparlanma, hafif vuruş ve havada iptal geçti.');

const ground={sk:{a:'leap'}};P.actStamp++;P.jump=false;P.actT=.28;P.face=0;
api.begin(ground);world.PN.sparkCount=0;
const before=grains.length;
api.land(ground,2,3);api.land(ground,2,3);
assert.equal(grains.length,before+2);assert(grains.at(-2)[3]*grains.at(-1)[3]<0);assert.equal(grains.at(-1)[12],.4);
world.SET.nf12=true;const quiet={sk:{a:'leap'}};P.actStamp++;api.begin(quiet);
api.land(quiet,2,3);assert.equal(grains.length,before+2);
console.log('Toz iki yana, inişte bir kez, sade modda kapalı; görsel tutuş duvar saatiyle açılır.');
