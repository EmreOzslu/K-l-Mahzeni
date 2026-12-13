const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const sk={},r={wm10:'flail'},p={rig:r,cls:'bekci',act:'ch_guard',actSk:sk,actStamp:1,actContactStamp07:1,actDur:.62,buff:{demir:6}};
const names=['spine_01','spine_02','spine_03','neck_01','head','upperarm_l','lowerarm_l','pelvis','foot_l','foot_r','hand_l','hand_r'];
let writes=[];
const K={bones:names.map(n=>({n,b:Object.fromEntries(['X','Y','Z'].map(k=>['rotate'+k,v=>writes.push([n,k,v])]))}))};
const c=vm.createContext({P:p,MODE:'play',Z:{kind:'dungeon'},SKILLS:{z_zirh:sk},CLS17:{on:true},enabled173:()=>true,SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},TEMAS272:{phase:p=>p.actT},applyBody180:()=>7,ease180:v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v))});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/331_zincir_gardi.js'),'utf8')+';globalThis.x=GARD331;',c);
const run=t=>{writes=[];p.actT=t;assert.equal(c.applyBody180(r,K,p),7);return writes;};
for(const t of [0,.02,.62,1])assert.equal(run(t).length,0,t);
assert.equal(run(.24).length,21);
assert.ok(writes.every(w=>names.indexOf(w[0])<=6&&Number.isFinite(w[2])));
assert.ok(writes.find(w=>w[0]==='spine_03'&&w[1]==='X')[2]>.11);
assert.ok(writes.find(w=>w[0]==='head'&&w[1]==='X')[2]<-.07);
const v=[];
c.x.profile(.26,v);assert.ok(v[3]>.24&&v[0]<.15);c.x.profile(.55,v);assert.ok(v[0]>.25&&v[3]<.16);
for(const [k,x] of [['actContactStamp07',9],['hurt',.1],['dead',true],['roll',.1],['leap',{}],['moving',2.1],['actSk',{}],['buff',{}]]){
 const b=p[k];p[k]=x;assert.equal(run(.28).length,0,k);assert.equal(K.gard331.on,false);p[k]=b;
}
c.KOR182.reduce.matches=true;assert.equal(run(.28).length,0);
console.log('331: dedicated stationary Chain Mail pose; foot, grip bones and guard attributes unchanged');
