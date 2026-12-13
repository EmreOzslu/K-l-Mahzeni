const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const a={},r={wm10:'blades'},p={rig:r,cls:'dansci',act:'dn_throw',actSk:a,actStamp:1,actContactStamp07:1,actContact07:.15,actDur:.55,t:.25};
const bones=['spine_01','spine_02','spine_03','head','upperarm_r','lowerarm_r','upperarm_l','lowerarm_l','pelvis','thigh_l','foot_l','foot_r','hand_l','hand_r'];
let writes=[];const K={bones:bones.map(n=>({n,b:Object.fromEntries(['X','Y','Z'].map(k=>['rotate'+k,v=>writes.push([n,k,v])]))}))};
const ctx=vm.createContext({P:p,SKILLS:{y_yay:a},MODE:'play',Z:{kind:'dungeon'},CLS17:{on:true},enabled173:()=>true,SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},
 applyBody180(){return 2;},TEMAS272:{phase:o=>o.t},ease180:v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v))});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/325_ayna_yay.js'),'utf8')+';globalThis.x=AYNA325;',ctx);
const run=()=>{writes=[];assert.equal(ctx.applyBody180(r,K,p),2);return writes;};const v=[];
for(const t of [0,1]){ctx.x.accents(t,v);assert.ok(v.every(n=>n===0));}
ctx.x.accents(.16,v);assert.ok(v[3]>v[4]*4);
ctx.x.accents(.56,v);assert.ok(v[4]>v[3]*2);
assert.ok(run().some(w=>w[0]==='spine_03'&&Math.abs(w[2])>.06));assert.ok(r.yay325.on);
assert.ok(writes.every(w=>bones.indexOf(w[0])<8));
r.vA={n:'v_firlat'};assert.ok(run().length);r.vA={n:'v_sendele'};assert.equal(run().length,0);delete r.vA;
for(const [k,x] of [['moving',2],['t',.15],['t',.52],['actStamp',2],['actSk',{}],['dead',true],['hurt',.04],['roll',.1],['dashS',{}],['riding',true],['jump',{}],['leap',{}],['whirl',{}]]){
 const s=p[k];p[k]=x;assert.equal(run().length,0,k);assert.equal(r.yay325.on,false,k);p[k]=s;
}
ctx.KOR182.reduce.matches=true;assert.equal(run().length,0);
console.log('325: original staggered recovery, release/movement gates, mask and feet preserved');
