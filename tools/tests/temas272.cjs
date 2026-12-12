// node tools/tests/temas272.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const P={rig:{wm10:'great'},actStamp:1,act:'arc',actT:.28,actContact07:.26,actDur:.55};
const s={sk:{a:'arc'},combo:2},o={cue262:true},e={x:1,z:0};
P.x=P.z=0;P.actSk=s.sk;
let pulses=0;
const world={P,Z:{kind:'dungeon'},SET:{impact:1},T:1,MOBILE:true,LOW:true,
 KOR182:{reduce:{matches:false}},EPIC266:{strong:()=>false},camPunch(){pulses++},
 clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),ease180:x=>x*x*(3-2*x)};
const api=vm.runInNewContext(fs.readFileSync(__dirname+'/../../src/js/x/259_temas.js','utf8')+';TEMAS272',world);
api.begin(s);
assert.equal(api.phase(P),.28);
api.hit(e,s,o);api.hit({x:0,z:1},s,o);
assert.equal(pulses,1);assert.equal(api.phase(P),.26);assert.equal(P.actT,.28);
assert(api.held(e));e.act='attack';assert(!api.held(e));e.act=null;
world.T+=.021;P.actT+=.021;assert.equal(api.phase(P),.26);
world.T+=.18;P.actT+=.18;assert.equal(api.phase(P),P.actT);assert(!api.held(e));
for(const combo of [0,1,2]){
 const cast={sk:s.sk,combo};P.actStamp++;api.begin(cast);P.jump=combo===2;
 api.hit(e,cast,o);assert.equal(api.phase(P),P.actT);assert(!api.held(e));
}
assert.equal(pulses,1);
console.log('Temas, çoklu hedef, toparlanma, hafif vuruş ve havada iptal geçti.');
