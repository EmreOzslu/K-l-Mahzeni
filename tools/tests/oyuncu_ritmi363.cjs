// Fast, offline coverage for a free-armed town rig. The real-GLB proof is game_oyuncu363.py.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const r={chest:new THREE.Group()},p={cls:'dansci',rig:r,ail:{},moving:0};
r.weapon={parent:r.chest,visible:true};r.weaponL10={parent:r.chest,visible:true};
const names=['upperarm_r','lowerarm_r','upperarm_l','lowerarm_l','spine_02','neck_01','pelvis','foot_l','foot_r','hand_l','hand_r'];
const K=r.kg170={s:r.chest,bones:names.map(n=>({n,b:new THREE.Bone(),g:{},C:new THREE.Quaternion(),Ci:new THREE.Quaternion()}))};
for(const {b} of K.bones)r.chest.add(b);
for(const i of [0,2]){
 const b=K.bones[i].b;b.position.x=i===0?-.2:.2;
 b.add(K.bones[i+1].b);K.bones[i+1].b.position.y=-.3;
}
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),clip={r,u:0,ok:1,G:1};
let active=true,calls=0;
const ctx=vm.createContext({THREE,P:p,Z:{kind:'town'},MODE:'play',enabled173:()=>true,
 SET:{},LOW:false,KOR182:{reduce:{matches:false}},CHG10:{on:false},klip125:clip,clamp,
 ease180:x=>(x=clamp(x,0,1),x*x*(3-2*x)),last:0,applyBody180(){calls++;return active;}});
for(const file of ['348_mocap_kasaba','363_oyuncu_ritmi'])
 vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/'+file+'.js'),'utf8'),ctx);
let stamp=0;
function frame(ms=1000/60){
 stamp+=ms;for(const {b} of K.bones)b.quaternion.identity();
 const n=calls;assert.equal(ctx.applyBody180(r,K,p,stamp),active);assert.equal(calls,n+1);
 for(const {b} of K.bones)assert(Math.abs(b.quaternion.length()-1)<1e-6);
 for(const {b} of K.bones.slice(4))assert.deepEqual(b.quaternion.toArray(),[0,0,0,1]);
 return K.bones.slice(0,4).map(v=>v.b.quaternion.clone());
}
function off(label){
 for(const q of frame())assert.deepEqual(q.toArray(),[0,0,0,1],label);
}
for(const cls of ['dansci','avci','arbalet']){
 p.cls=cls;
 for(const hz of [30,60,120]){
  K.arms363=null;clip.u=0;p.moving=0;
  for(let i=0;i<hz;i++)frame(1000/hz);
  let prev=frame(0);assert(prev.every(q=>q.angleTo(new THREE.Quaternion())>.015));
  p.moving=4.3;
  for(let i=0;i<hz*2;i++){
   clip.u=i/hz;const now=frame(1000/hz);
   assert(Math.max(...now.map((q,j)=>q.angleTo(prev[j])))*hz<10,'transition ceiling');
   prev=now;
  }
  assert(prev[1].angleTo(new THREE.Quaternion())>1.5);
  assert(prev[3].angleTo(new THREE.Quaternion())>1.4);
  const repeat=frame(0);assert(repeat.every((q,i)=>q.angleTo(prev[i])<1e-6));
  p.moving=1.7;for(let i=0;i<hz;i++)frame(1000/hz);
  off('unmodified walk');
 }
}
p.moving=4;
for(const [obj,key,val] of [[p,'cls','rahip'],[p,'act','skill'],[p,'roll',.4],[p,'dead',true],[p,'busy',.1],
 [p,'hurt',.4],[p,'pend',{}],[p,'riding',true],[p,'dashS',{}],[p,'jump',true],[p.ail,'frozen',.2],
 [r,'vA',{}],[r,'kmPickup349',{}],[r,'ev215',{left:1}],[r,'shield',{visible:true}],[r,'tool',{}],
 [r.weapon,'parent',{}],[r.weaponL10,'parent',{}],[ctx.Z,'kind','dungeon'],[ctx,'LOW',true],
 [ctx.KOR182.reduce,'matches',true],[ctx.CHG10,'on',true],[ctx.SET,'nf12',true],[ctx.SET,'motion180',false],
 [ctx.SET,'klip',false],[clip,'ok',false],[clip,'ad','forced'],[clip,'r',{}],[K.s,'visible',false]]){
 const old=obj[key];obj[key]=val;off(key);obj[key]=old;
}
active=false;off('base layer veto');active=true;
K.arms363=null;K.bones[0].C=null;off('missing mapping');
console.log('363: three class masks, 30/60/120 Hz, same stamp, walk, fallback and vetoes OK');
