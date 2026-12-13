const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const k={},r={},p={cls:'rahip',rig:r,act:'cast',actSk:k,actDur:.62,actContact07:.12,actStamp:1,actContactStamp07:1,t:.14};
const names=['spine_01','spine_02','spine_03','head','neck_01','pelvis','foot_l','foot_r','hand_l','hand_r'];
let writes=[];const K={bones:names.map(n=>({n,b:{rotateX:x=>writes.push([n,'x',x]),rotateY:y=>writes.push([n,'y',y])}}))};
const c=vm.createContext({P:p,MODE:'play',Z:{kind:'dungeon'},SKILLS:{r_dalga:k},CLS17:{on:true},enabled173:()=>true,
 SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},TEMAS272:{phase:p=>p.t},applyBody180:()=>3,
 ease180:v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v))});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/327_kan_dalgasi.js'),'utf8')+';globalThis.w=WAVE327;',c);
const w=c.w,v=[];let d=0;
for(let j=0;j<=100;j++){w.profile(j/100,v);assert.ok(v[0]>=d&&v[0]<=1&&v[1]>=0&&v[1]<=1&&v[2]>=0&&v[2]<=.68);d=v[0];}
assert.equal(v[2],0);assert.equal(d,1);assert.equal(w.matches({sk:k}),true);assert.equal(w.matches({sk:k,cosm:true}),false);
const run=()=>{writes=[];assert.equal(c.applyBody180(r,K,p),3);return writes;};
assert.ok(run().some(x=>x[0]==='spine_03'&&x[1]==='x'&&x[2]<-.07));assert.ok(writes.every(x=>names.indexOf(x[0])<5));
p.t=.053;assert.ok(run().some(x=>x[0]==='spine_03'&&x[1]==='x'&&x[2]>.07));p.t=.14;
for(const [n,x] of [['actSk',{}],['hurt',.1],['dead',true],['roll',.1],['leap',{}],['actStamp',2],['t',.52]]){const s=p[n];p[n]=x;assert.equal(run().length,0,n);p[n]=s;}
r.vA={n:'v_kasirga'};assert.ok(run().length);r.vA={n:'v_sendele'};assert.equal(run().length,0);
console.log('327: bounded radius, short fade, correct skill/contact, grounded stance preserved');
