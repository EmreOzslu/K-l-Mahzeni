const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const a={},r={wm10:'bow'},p={cls:'avci',rig:r,act:'shoot',actSk:a,actStamp:1};
const names=['spine_01','spine_02','spine_03','neck_01','head','pelvis','foot_l','foot_r','hand_l','hand_r'];
let writes=[];const K={bones:names.map(n=>({n,b:Object.fromEntries(['X','Y','Z'].map(k=>['rotate'+k,v=>writes.push([n,k,v])]))}))};
const c=vm.createContext({P:p,MODE:'play',Z:{kind:'dungeon'},SKILLS:{a_geri:a},CLS17:{on:true},enabled173:()=>true,SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},applyBody180:()=>7,ease180:v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v))});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/326_avci_inis.js'),'utf8')+';globalThis.x=INIS326;',c);
const run=t=>{writes=[];assert.equal(c.applyBody180(r,K,p,t),7);return writes;};
const dash=(t=.03)=>({t,back:true,s:{sk:a}});
assert.equal(run(5).length,0);
p.dashS=dash(.15);assert.equal(run(80).length,0);delete p.dashS;assert.equal(run(100).length,0);assert.equal(run(120).length,0);
p.dashS=dash();assert.equal(run(170).length,0);delete p.dashS;assert.equal(run(185).length,0);
assert.equal(run(248).length,15);assert.ok(writes.every(w=>names.indexOf(w[0])<=4));
const chest=writes.find(x=>x[0]==='spine_03'&&x[1]==='X'),head=writes.find(x=>x[0]==='head'&&x[1]==='X');assert.ok(chest[2]>.10&&head[2]<-.08);
p.moving=3;assert.equal(run(272).length,0);p.moving=0;
assert.equal(run(420).length,0);assert.equal(K.inis326.close,false);
for(const [k,x] of [['actStamp',2],['hurt',.1],['dead',true],['roll',.1],['leap',{}],['actSk',{}]]){
 p.dashS=dash();run(500);delete p.dashS;run(515);
 const b=p[k];p[k]=x;assert.equal(run(560).length,0,k);p[k]=b;assert.equal(run(575).length,0,k);
}
const t=[];c.x.curve(.065,t);assert.ok(t[0]>.24);c.x.curve(.14,t);assert.ok(t[0]<0);c.x.curve(.23,t);assert.ok(t.every(x=>x===0));
console.log('326: back dash exit only, layered torso, movement/interruption gates and grounded limbs');
