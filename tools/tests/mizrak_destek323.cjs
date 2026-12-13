const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
class V{set(x=0,y=0,z=0){Object.assign(this,{x,y,z});return this;}copy(v){return this.set(v.x,v.y,v.z);}}
const small={},sweep={},SKILLS={m_durtus:small,m_supurge:sweep},r={wm10:'spear',yaw:{rotation:{y:0}}};
const p={rig:r,cls:'rahibe',x:0,z:0,moving:0,act:'sp_thrust',actSk:small,actStamp:1,actContactStamp07:1,actContact07:.39,actDur:.62,t:.355};
const K={bones:[],legs:[{f:new V().set(.15,.17,-.24)},{f:new V().set(-.15,.16,.25)}]},calls=[];
const q=vm.createContext({P:p,SKILLS,MODE:'play',Z:{kind:'dungeon'},CLS17:{on:true},SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},enabled173:()=>true,
 THREE:{Vector3:V},applyStance180(){return 33;},ease180:v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v)),angDiff:(a,b)=>a-b,
 leg180:(K,s)=>K.legs[s==='l'?0:1],readPos180:(o,v)=>v.copy(o),
 solveLeg180:(l,to,w,cap)=>{calls.push([K.legs.indexOf(l),to.x,to.y,to.z,w,cap]);return .05;},TEMAS272:{phase:p=>p.t}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/323_mizrak_destek.js'),'utf8')+';globalThis.F=SPEAR323;',q);
const t=()=>q.applyStance180(r,K,p);
assert.equal(t(),33);assert.ok(r.plant323.lock);assert.equal(r.plant323.i,0);assert.equal(calls.length,0);
K.legs[0].f.z=-.17;p.t=.40;assert.equal(t(),33);assert.ok(r.plant323.on);
assert.deepEqual(calls.at(-1).slice(0,4),[0,.15,.17,-.24]);assert.ok(calls.at(-1)[4]>.8);
K.legs[0].f.z=.24;p.t=.42;t();assert.equal(r.plant323.on,false);assert.equal(r.plant323.failed,true);
for(const k of ['moving','yaw','zone','hurt','reduced','dash','weapon']){
 p.actStamp++;p.actContactStamp07=p.actStamp;p.t=.355;p.moving=0;p.hurt=0;p.dashS=null;r.wm10='spear';r.yaw.rotation.y=0;K.legs[0].f.z=-.24;q.Z={kind:'dungeon'};q.KOR182.reduce.matches=false;t();
 assert.equal(r.plant323.lock,true,k);
 p.t=.40;K.legs[0].f.z=-.17;
 if(k==='moving')p.moving=.22;
 else if(k==='yaw')r.yaw.rotation.y=.2;
 else if(k==='zone')q.Z={kind:'town'};
 else if(k==='hurt')p.hurt=.1;
 else if(k==='reduced')q.KOR182.reduce.matches=true;
 else if(k==='dash')p.dashS={};
 else if(k==='weapon')r.wm10='staff';
 const n=calls.length;assert.equal(t(),33);assert.equal(calls.length,n,k);
}
assert.ok(q.F.weight(.11,2)>q.F.weight(.11,1));
assert.equal(q.F.choose([new V().set(.15,.37,-.24),new V().set(-.15,.16,.25)],0,0,0),-1);
console.log('323: rear-foot selection, tapered release, turn/move and interruption isolation passed.');
