const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const r={wm10:'sword'},sk={},p={rig:r,cls:'sovalye',act:'combo2',actSk:sk,actStamp:0,actT:.34,actDur:.744,actContact07:.33,x:0,z:0};
const vals={},K={bones:['spine_01','spine_02','spine_03','neck_01','head','hand_l','hand_r','foot_l','foot_r'].map(n=>{vals[n]=[0,0,0];return{n,b:{rotateX(a){vals[n][0]=a;},rotateY(a){vals[n][1]=a;},rotateZ(a){vals[n][2]=a;}}};})};
const ctx=vm.createContext({P:p,NET:{cosm:false},SKILLS:{s_yarma:sk},MODE:'play',Z:{kind:'dungeon',brk:[]},CLS17:{on:true},SET:{},
 CHG10:{on:false},KOR182:{reduce:{matches:false}},TEMAS272:{begin(){return 9;}},enabled173:()=>true,applyBody180(){return 4;},
 ease180:v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v)),dist:(a,b,c,d)=>Math.hypot(a-c,b-d)});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/324_sovalye_iska.js'),'utf8')+';globalThis.f=WHIFF324;',ctx);
function begin(extra={}){
 p.actStamp++;p.actT=.22;
 const s={sk,combo:2,p:{},...extra};assert.equal(ctx.TEMAS272.begin(s),9);return s;
}
const f=ctx.f,draw=()=>ctx.applyBody180(r,K,p);
let a=begin();
p.actT=.43;draw();assert.equal(r.whiff324,undefined,'must wait for real callback');
p.actT=.34;f.finish(a,0,0,0,0);p.actT=.43;assert.equal(draw(),4);assert.equal(r.whiff324.on,true);assert.ok(vals.spine_03[1]<-.10);
for(const n of ['hand_l','hand_r','foot_l','foot_r'])assert.deepEqual(vals[n],[0,0,0]);
p.actT=.73;draw();assert.equal(r.whiff324.on,false);
for(const type of ['enemy','shield','prop','earlyProp','old','echo','second','multi','stale','cancel','untracked']){
 ctx.Z.brk=type==='earlyProp'?[{x:0,z:.2,r:.5}]:[];p.roll=0;
 const s=begin(type==='echo'?{cosm:true}:type==='second'?{combo:1}:type==='multi'?{p:{hits:2}}:{});
 if(type==='earlyProp')ctx.Z.brk[0].dead=1;
 if(type==='prop')ctx.Z.brk=[{x:0,z:.2,r:.5}];
 if(type==='stale')p.actStamp++;
 if(type==='old')p.actStamp++;
 if(type==='cancel')p.roll=1;
 p.actT=.34;f.finish(type==='untracked'?{sk,combo:2}:s,0,type==='enemy'||type==='shield'?1:0,0,0);
 p.actT=.43;draw();assert.equal(r.whiff324.on,false,type);
}
console.log('324: confirmed miss only; hit, shield, breakable, wrong action and cancelled paths isolated.');
