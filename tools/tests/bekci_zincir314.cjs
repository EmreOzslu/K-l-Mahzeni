// DOT-314: exact ownership, authored lag, length and rollback across casts.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const root=path.join(__dirname,'../..'),sk={},settings={},z={kind:'dungeon'},media={reduce:{matches:false}};
const unit=n=>Math.max(0,Math.min(1,n)),lerp=(a,b,t)=>a+(b-a)*t,e=t=>{t=unit(t);return t*t*(3-2*t);};
const visits=[];
const env={THREE,MODE:'play',Z:z,KOR182:media,SKILLS:{z_savur:sk},SET:settings,lerp,ease180:e,
 FLUID269:{sample:(v,c)=>v<=c?-1+v/c:(v-c)/(1-c)},TEMAS272:{phase:p=>p.actT},impact180:p=>p.actContact07/p.actDur,
 updatePlayerVisual(){},ACRO281:{apply(){},undo(){}},applyStance180(){},renderer:{render(){}},
 solveLeg180:(l,goal,w,cap)=>visits.push([l,goal.clone(),w,cap])};
const txt=fs.readFileSync(path.join(root,'src/js/x/314_bekci_zincir_hatti.js'),'utf8');
const D=vm.runInNewContext(txt+'\nCHAIN314',env);
const fixture=()=>{
 const o=()=>new THREE.Object3D(),r={root:o(),wm10:'flail'},bones=['hips','chest','head','legR','legL','kneeR','kneeL','armR','elbowR','handR','armL','elbowL','handL'];
 for(const k of bones){r[k]=o();r.root.add(r[k]);r[k].rotation.set(.11,-.08,.14);}
 const w=r.weapon=o(),c=o();r.handR.add(w);w.add(c);c.position.z=.39;c.rotation.x=.80;w.kor182={chain:c};
 const p={cls:'bekci',rig:r,combo:2,actSk:sk,act:'combo2',actT:.22,actDur:.60,actStamp:3,actContactStamp07:3,actContact07:.30,
 face:.45,x:2,z:3,busy:.5,ail:{}};
 return {r,p,c,bones};
};
const neutral=D.sample(-1);for(const x of neutral)assert.equal(x,0);for(const x of D.sample(1))assert.equal(x,0);
const f=fixture(),{r,p,c,bones}=f,base=bones.map(k=>r[k].quaternion.clone()),p0=r.hips.position.clone(),hinge=c.quaternion.clone(),c0=c.position.clone(),weaponW=r.weapon.parent;
const pKeys=['face','x','z','busy','actContact07','actT','actDur','actStamp'],uniq=[];
for(let run=0;run<2;run++){
 p.actStamp++;p.actContactStamp07=p.actStamp;
 for(const at of [.18,.30,.43,.55]){
  p.actT=at;
  const native=pKeys.map(k=>p[k]);D.apply(r,p);
  assert(p0.distanceTo(r.hips.position)>.005);
  assert(r.armL.quaternion.angleTo(base[bones.indexOf('armL')])>.01);
  const snapshot=bones.map(k=>r[k].quaternion.toArray());
  D.draw(r,p,()=>{
   assert(c.quaternion.angleTo(hinge)>.02);assert(c.position.equals(c0));
   assert.equal(r.weapon.parent,weaponW);
  });
  assert(c.quaternion.equals(hinge));assert.deepEqual(native,pKeys.map(k=>p[k]));
  D.clear(r);assert(p0.equals(r.hips.position));assert.deepEqual(base.map(q=>q.toArray()),bones.map(k=>r[k].quaternion.toArray()));
  uniq.push(snapshot);
 }
}
assert(uniq.slice(0,4).flat(2).every((n,i)=>Math.abs(n-uniq.slice(4).flat(2)[i])<1e-12));
const grip=fixture();grip.r.shield={visible:true};
D.apply(grip.r,grip.p);
assert(grip.r.armL.quaternion.equals(base[bones.indexOf('armL')]));
assert(!grip.r.armR.quaternion.equals(base[bones.indexOf('armR')]));
let thrown=false;try{D.draw(r,p,()=>{throw Error('aborted render');});}catch{thrown=true;}assert(thrown&&c.quaternion.equals(hinge));
for(const [k,v] of [['combo',1],['act','rollstrike'],['cls','sovalye'],['roll',.3],['dashS',{}],['riding',true],['hurt',.2]]){
 const g=fixture();g.p[k]=v;D.apply(g.r,g.p);assert(g.r.hips.position.equals(p0));}
const clips=D.sample(-.2),impact=D.sample(0),later=D.sample(.36);
assert(impact[2]>later[2]&&Math.abs(later[6])>Math.abs(impact[6])&&clips[2]<impact[2]);
const foot=fixture(),j=new THREE.Object3D(),L={f:j};j.position.set(-.22,0,.28);j.updateMatrixWorld(true);
foot.p.actT=.297;D.apply(foot.r,foot.p);D.settle(foot.r,{motion180:{legs:[{},L]}},foot.p);D.clear(foot.r);
foot.p.actT=.34;j.position.z+=.06;j.updateMatrixWorld(true);D.apply(foot.r,foot.p);D.settle(foot.r,{motion180:{legs:[{},L]}},foot.p);
assert.equal(visits.at(-1)[0],L);assert(visits.at(-1)[1].distanceTo(j.position)>.03);
const floor=fixture(),skin=new THREE.Group(),left=new THREE.Bone();
floor.r.root.add(skin);skin.add(left);left.position.y=-.07;floor.r.root.updateMatrixWorld(true);
floor.p.actT=.35;D.apply(floor.r,floor.p);D.settle(floor.r,{s:skin,ft:[null,left]},floor.p);
assert(left.getWorldPosition(new THREE.Vector3()).y>=.003-1e-9);
assert(floor.r.root.position.y===0);
const starter=fixture();starter.r.weapon.kor182=null;starter.p.eq={weapon:{base:'Zincirli Gürz'}};
starter.r.weapon.remove(starter.c);
for(let i=0;i<13;i++){const a=new THREE.Mesh();a.position.set(0,-i*.06,i===0?.18:i===1?.45:i===6?.72:.56);starter.r.weapon.add(a);}
starter.r.root.updateMatrixWorld(true);const before=starter.r.weapon.children.map(o=>[o,o.getWorldPosition(new THREE.Vector3())]);
const pivot=D.hinge(starter.r,starter.p);assert(pivot&&pivot.children.length===12);assert.equal(D.hinge(starter.r,starter.p),pivot);
starter.r.root.updateMatrixWorld(true);
for(const [o,v] of before)assert(o.getWorldPosition(new THREE.Vector3()).distanceTo(v)<1e-12);
assert(!/\b(after|hitArea|dealHit|hitstop|impactDecal|sparks|PA\.emit|moveEnt)\s*\(/.test(txt));
console.log('DOT-314: two deterministic full-chain cycles, delayed hinge, right grip, left shield/counterweight, planted boot and restoration passed.');
