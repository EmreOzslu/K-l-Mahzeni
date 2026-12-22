const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
class V{
 constructor(x=0,y=0,z=0){Object.assign(this,{x,y,z});}
 copy(v){return Object.assign(this,v);}
 set(x,y,z){return Object.assign(this,{x,y,z});}
}
const p={cls:'sovalye',x:0,z:0,ail:{},moving:0};
const r=p.rig={yaw:{rotation:{y:0}}};
const legs=[{f:new V(),direct:true},{f:new V(),direct:true}];
const K={s:{},legs};
const calls=[];
const ctx=vm.createContext({
 THREE:{Vector3:V},P:p,Z:{},MODE:'play',SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},
 applyStance180(){calls.push(['base']);return 123;},
 leg180:(K,k)=>K.legs[k==='l'?0:1],
 readPos180:(o,v)=>v.copy(o),angDiff:(a,b)=>a-b,
 solveLeg180:(L,T,w,cap)=>{calls.push(['solve',L===legs[0]?0:1,T.x,T.y,T.z,w,cap]);return .17;}
});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/319_sovalye_durus.js'),'utf8')+';globalThis.api=STOP319;',ctx);
const f=ctx.api,t=(stamp)=>ctx.applyStance180(r,K,p,stamp);
let arr=[new V(0,.10,.37),new V(.12,.07,-.43)];
assert.equal(f.pick(arr,0,0,0,1),0);
arr=[new V(0,.32,.37),new V(.12,.07,.10)];
assert.equal(f.pick(arr,0,0,0,1),1);
assert.equal(f.pick([new V(0,.07,.85),new V(0,.07,-.52)],0,0,0,1),-1);
assert.equal(f.weight(0),f.weight(.02));assert.ok(f.weight(.07)>f.weight(.12));assert.equal(f.weight(.16),0);
p.moving=3; legs[0].f.copy(new V(.1,.10,.35));legs[1].f.copy(new V(-.1,.07,-.4));
assert.equal(t(1000),123);t(1000);
assert.equal(calls.filter(x=>x[0]==='solve').length,0);
p.moving=0;legs[0].f.z=.22;t(1017);t(1050);
assert.deepEqual(calls.at(-1).slice(0,5),['solve',0,.1,.10,.35]);
assert.ok(calls.at(-1)[5]>.72);assert.equal(calls.at(-1)[6],.13);
t(1190);assert.equal(calls.at(-1)[0],'base');
for(const cancel of ['act','riding','dead','jump','leap','dashS','roll','hurt','reduced','zone','teleport','turn','overshoot','rFlag','frozen']){
 p.x=p.z=0;r.yaw.rotation.y=0;p.moving=3;legs[0].f.set(.1,.10,.35);t(2000);
 p.moving=0;
 if(cancel==='reduced')ctx.KOR182.reduce.matches=true;
 else if(cancel==='zone')ctx.Z={};
 else if(cancel==='teleport')p.x=.08;
 else if(cancel==='turn')r.yaw.rotation.y=1;
 else if(cancel==='overshoot')legs[0].f.y=.52;
 else if(cancel==='rFlag')r.vA=true;
 else if(cancel==='frozen')p.ail.frozen=1;
 else p[cancel]=1;
 t(2017);assert.equal(calls.at(-1)[0],'base',cancel);
 ctx.KOR182.reduce.matches=false;p.ail.frozen=0;r.vA=false;delete p[cancel];t(2200); // expire/reset
}
p.moving=3;p.cls='cadi';t(2500);assert.equal(calls.at(-1)[0],'base');
console.log('319: front grounded candidate, ease-out, large gaps, action cancellation, and original path passed.');
