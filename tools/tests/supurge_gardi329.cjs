const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const sk={},r={wm10:'spear'},p={rig:r,cls:'rahibe',act:'attack',actSk:sk,actStamp:1,actContactStamp07:1,actContact07:.25,actDur:.62};
const names=['spine_01','spine_02','spine_03','neck_01','head','pelvis','foot_l','foot_r','hand_l','hand_r'];
let writes=[];
const K={bones:names.map(n=>({n,b:Object.fromEntries(['X','Y','Z'].map(k=>['rotate'+k,v=>writes.push([n,k,v])]))}))};
const c=vm.createContext({P:p,MODE:'play',Z:{kind:'dungeon'},SKILLS:{m_supurge:sk},CLS17:{on:true},enabled173:()=>true,SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},TEMAS272:{phase:p=>p.actT},applyBody180:()=>7,ease180:v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v))});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/329_supurge_gardi.js'),'utf8')+';globalThis.x=SUPURGE329;',c);
const run=t=>{writes=[];p.actT=t;assert.equal(c.applyBody180(r,K,p),7);return writes;};
for(const t of [0,.24,.25,.29,.61,.62])assert.equal(run(t).length,0,t);
assert.equal(run(.39).length,15);
assert.ok(writes.every(w=>names.indexOf(w[0])<=4&&Number.isFinite(w[2])));
assert.ok(writes.find(w=>w[0]==='spine_03'&&w[1]==='Y')[2]<-.10);
run(.46);
assert.ok(writes.find(w=>w[0]==='head'&&w[1]==='Y')[2]>.14);
for(const [k,x] of [['actContactStamp07',11],['hurt',.1],['dead',true],['roll',.1],['leap',{}],['moving',2.1],['actSk',{}]]){
 const b=p[k];p[k]=x;assert.equal(run(.43).length,0,k);assert.equal(K.supurge329.on,false);p[k]=b;
}
c.KOR182.reduce.matches=true;assert.equal(run(.43).length,0);
c.KOR182.reduce.matches=false;r.vA={n:'v_firlat'};assert.equal(run(.43).length,0);
r.vA={n:'v_balyoz'};assert.equal(run(.43).length,15);
console.log('329: delayed sweep recovery, opposite gaze, lower body and grip bones untouched');
