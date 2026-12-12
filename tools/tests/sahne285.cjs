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
ctx.Z={h10:[0],group:{children:[mask,pit,regular]}};ctx.P=null;ctx.NET=null;
ctx.terLift10=o=>lifted.push(o);
vm.runInContext(terrain.slice(i,terrain.indexOf('\n{const _rn=render',i))+';terPass10();',ctx);
assert.deepEqual(lifted,[regular]);
console.log('13 boss preparations, visual-only resampling, reset, and fixed map layers passed.');
