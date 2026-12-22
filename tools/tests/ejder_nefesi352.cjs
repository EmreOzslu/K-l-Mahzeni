const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const sk={},r={wm10:'staff'},p={rig:r,cls:'cadi',act:'cast',actSk:sk,actStamp:1,actContactStamp07:1,actContact07:.10,actDur:.46};
const names=['spine_01','spine_02','spine_03','neck_01','head','pelvis','foot_l','foot_r','hand_l','hand_r'],w=[];
const K={bones:names.map(n=>({n,b:Object.fromEntries(['X','Y','Z'].map(k=>['rotate'+k,v=>w.push([n,k,v])]))}))};
const c=vm.createContext({P:p,MODE:'play',Z:{kind:'dungeon'},SKILLS:{c_ejder:sk},CLS17:{on:true},enabled173:()=>true,SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},TEMAS272:{phase:p=>p.actT},applyBody180:()=>7,ease180:v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v))});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/352_ejder_nefesi.js'),'utf8')+';globalThis.x=NEFES352;',c);
const run=t=>{w.length=0;p.actT=t;assert.equal(c.applyBody180(r,K,p),7);return w;};
for(const t of [0,.46,1])assert.equal(run(t).length,0);
const joint=(n,k)=>w.find(q=>q[0]===n&&q[1]===k)[2],chest=()=>joint('spine_03','X');
assert.equal(run(.034).length,15);assert.ok(chest()<-.08&&joint('head','X')<0);
run(.16);assert.ok(chest()>.15&&joint('head','X')<-.13);
assert.ok(w.every(([n,,v])=>names.indexOf(n)<5&&Number.isFinite(v)));
run(.40);assert.ok(Math.abs(chest())<.04);
run(.16);const stop=chest();p.moving=3;run(.16);assert.ok(chest()<stop*.43);p.moving=0;
for(const [k,v] of [['actSk',{}],['roll',.2],['hurt',.1],['actContactStamp07',3]]){
 const old=p[k];p[k]=v;assert.equal(run(.16).length,0,k);assert.equal(K.nefes352.on,false);p[k]=old;
}
r.wm10='wand';assert.equal(run(.16).length,0);r.wm10='staff';
c.KOR182.reduce.matches=true;assert.equal(run(.18).length,0);
console.log('352: staff-only gather/cast/recover, instant gates, hips, legs and hand bones unchanged');
