const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'../..'),THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const ctx=vm.createContext({THREE,
 doPattern(e,k){if(k==='fail')return false;e.act=k==='cleave'?'swing':k==='rain'?'cast':'slam';e.actStamp++;return true;},
 Z:{},TEMAS272:{held:()=>false},KOR182:{reduce:{matches:false}},
 clamp:(x,a,b)=>Math.min(b,Math.max(a,x))});
const read=f=>fs.readFileSync(path.join(root,'src/js',f),'utf8');
vm.runInContext(read('x/270_patron_hamle_silueti.js'),ctx);
const P=ctx.BOSSPREP285;
const keys=['cleave','slam','charge','leap','line','summon','rain','ring','spiral','blink','nova','wave','pools'];
function rig(){return {root:new THREE.Group(),chest:new THREE.Group(),armR:new THREE.Group(),armL:new THREE.Group(),head:new THREE.Group()};}
const r=rig(),e={boss:true,ail:{},actT:.28,actDur:1.15,actStamp:0,hp:20};
const joints=[r.chest,r.armR,r.armL,r.head],original=joints.map(j=>j.quaternion.toArray());
const signatures=new Set();
for(const k of keys){
 assert(ctx.doPattern(e,k));
 let t=-1;
 for(let i=0;i<=60;i++){const f=P.phase(k,i*e.actDur/60,e.actDur,e.act);assert(f>=t&&f<=e.actDur+1e-9);t=f;}
 P.apply(e,r);signatures.add(JSON.stringify(joints.map(a=>a.quaternion.toArray())));
 assert.equal(e.actT,.28);assert.equal(e.hp,20);P.undo(r);
 assert.deepEqual(joints.map(j=>j.quaternion.toArray()),original);
}
assert.equal(signatures.size,13);
assert(ctx.doPattern(e,'slam'));e.ail.frozen=1;P.apply(e,r);assert.deepEqual(joints.map(j=>j.quaternion.toArray()),original);
e.ail.frozen=0;e.actStamp++;P.apply(e,r);assert.deepEqual(joints.map(j=>j.quaternion.toArray()),original);
e.boss=false;ctx.doPattern(e,'slam');P.apply(e,r);assert.deepEqual(joints.map(j=>j.quaternion.toArray()),original);
const terrain=read('dunya/99j_terrain10.js'),i=terrain.indexOf('function terPass10()');
const lifted=[],mask={userData:{vm14:1}},pit={userData:{terFixed285:1}},regular={userData:{}};
ctx.Z={h10:[0],group:{children:[mask,pit,regular]}};ctx.P=null;ctx.NET={on:false};
ctx.terLift10=o=>lifted.push(o);
vm.runInContext(terrain.slice(i,terrain.indexOf('\n{const _rn=render',i))+';terPass10();',ctx);
assert.deepEqual(lifted,[regular]);
console.log('13 boss preparations, visual-only resampling, reset, and fixed map layers passed.');
const fixed=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial(),1);
const m=new THREE.Matrix4().makeTranslation(1,1,2);fixed.setMatrixAt(0,m);
fixed.setMatrixAt=()=>{throw Error('combat presentation must not touch wall transforms');};
const haze={userData:{stageHaze285:'mist'},material:{opacity:.16}};
ctx.MODE='play';ctx.P={x:1,z:1,rig:{}};ctx.INP={};ctx.render=()=>{};
ctx.Z={kind:'dungeon',grid:[0,1],group:{children:[fixed,haze]},enemies:[{x:1,z:2,aggro:true,rig:{root:{visible:true}}}]};
vm.runInContext(read('x/269_savas_sahnesi.js')+'\nthis.stage=STAGE285;',ctx);
for(let i=0;i<60;i++)ctx.stage.update(ctx.Z,1/60);
assert(haze.material.opacity<.09);
const cur=new THREE.Matrix4();fixed.getMatrixAt(0,cur);assert(cur.equals(m));
ctx.stage.reset();assert.equal(haze.material.opacity,.16);
console.log("Combat haze recedes without changing any wall transforms.")
