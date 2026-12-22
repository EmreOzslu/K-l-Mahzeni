const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const a={},b={},r={},p={cls:'cadi',rig:r,act:'cast',actSk:a,actDur:.62,actContact07:.12,actStamp:1,actContactStamp07:1,t:.17};
const names=['spine_01','spine_02','spine_03','head','neck_01','pelvis','foot_l','foot_r','hand_l','hand_r'];
let writes=[];const K={bones:names.map(n=>({n,b:{rotateX:x=>writes.push([n,'x',x]),rotateY:y=>writes.push([n,'y',y])}}))};
const c=vm.createContext({P:p,MODE:'play',Z:{kind:'dungeon'},SKILLS:{c_buzhalka:a,c_sifir:b},CLS17:{on:true},enabled173:()=>true,
 SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},TEMAS272:{phase:p=>p.t},applyBody180:()=>3,
 ease180:v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v))});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/328_buz_taci.js'),'utf8')+';globalThis.i=ICE328;',c);
const i=c.i;
assert.deepEqual([i.pick({sk:a},true),i.pick({sk:b},true),i.pick({sk:a},false),i.pick({sk:b,cosm:true},true)],[1,2,0,0]);
for(const k of [1,2]){const v=[];let d=0;for(let n=0;n<=100;n++){i.profile(k,n/100,v);assert.ok(v[0]>=d&&v[0]<=1&&v[2]>=0&&v[2]<=.79);d=v[0];}assert.equal(d,1);assert.equal(v[2],0);}
const run=()=>{writes=[];assert.equal(c.applyBody180(r,K,p),3);return writes;};
const small=run().find(x=>x[0]==='spine_03'&&x[1]==='x')[2];p.actSk=b;
const big=run().find(x=>x[0]==='spine_03'&&x[1]==='x')[2];
assert.ok(big<small*1.6);assert.ok(writes.every(x=>names.indexOf(x[0])<5));
for(const [n,x] of [['actSk',{}],['hurt',.1],['dead',true],['roll',.1],['leap',{}],['actStamp',2],['t',.52]]){
 const s=p[n];p[n]=x;assert.equal(run().length,0,n);p[n]=s;
}
r.vA={n:'v_dokuma'};assert.ok(run().length);r.vA={n:'v_sendele'};assert.equal(run().length,0);
console.log('328: distinct ice timing and cast silhouettes, both radii bounded');
