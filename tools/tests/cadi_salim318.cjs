/* 318: real phase curve + projectile module, small rig and FX13-shaped bolt fixture.
   The browser comparison separately checks the skinned Cadı, shader and actual timings. */
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'../..'),THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(),fxl=[],PROJ=[],legs=[];
const SKILLS={c_atestopu:{},c_buzmizrak:{},c_zincir:{},c_kivilcim:{}},keys=Object.keys(SKILLS);
const mesh=()=>new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial());
const parts='hips chest head armR armL elbowR elbowL handR handL'.split(' ');
const rig=()=>Object.assign({yaw:new THREE.Group(),full268:{on:true},m215:{showStamp:1,showContact:.25}},
 Object.fromEntries(parts.map(k=>[k,new THREE.Group()])));
const r=rig(),P={rig:r,x:4,z:8,cls:'cadi',act:'cast',actStamp:1,actContactStamp07:1,actContact07:.1,actDur:.4,actT:.1};
const unit180=t=>Math.min(1,Math.max(0,t)),ease180=v=>{const t=unit180(v);return t*t*(3-2*t);};
const env=vm.createContext({THREE,scene,camera,fxl,PROJ,P,SKILLS,MODE:'play',Z:{kind:'dungeon'},LOW:false,
 R2:{minion:false},SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},
 unit180,ease180,angDiff:(a,b)=>a-b,clamp:(x,a,b)=>Math.min(b,Math.max(a,x)),
 ACRO281:{apply:()=>33,undo:()=>44},applyStance180:()=>55,
 leg180:()=>({f:new THREE.Group()}),solveLeg180:(l,t,w,cap)=>legs.push([w,cap]),
 TEMAS272:{phase:p=>p.actT,begin:()=>66},ARCH:{chain(s){
  if(s.skip)return;
  const a=new THREE.Float32BufferAttribute([P.x,1.2,P.z,3,1,2,3,1,2,8,1,1],3);
  const m=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',a));
  for(const o of [m,m.clone(),new THREE.Sprite()]){scene.add(o);fxl.push({mesh:o});}
  return a;
 }}});
for(const file of ['256_esnek_darbe','267_buyu_silueti','318_cadi_salim'])
 vm.runInContext(fs.readFileSync(path.join(root,'src/js/x',file+'.js'),'utf8'),env);
const {ACRO281:pose,ARCH,TEMAS272:contact}=env,spell=vm.runInContext('SPELL282',env);
const snapshot=()=>parts.flatMap(k=>[...r[k].position.toArray(),...r[k].quaternion.toArray()]);
const neutral=snapshot(),shapes=new Set(),K={grip:{R:Array.from({length:8},(_,i)=>{
 const b=new THREE.Group();b.position.set(1+i,2,3);b.updateMatrixWorld();return b;
})}};
for(const id of keys.slice(0,3)){
 P.actSk=SKILLS[id];
 for(const t of [.05,.10,.20,.32]){
  P.actT=t;
  assert.equal(pose.apply(r,P),33);const shape=snapshot();
  assert.notDeepEqual(shape,neutral);assert(shape.every(Number.isFinite));shapes.add(JSON.stringify(shape));
  pose.apply(r,P);assert.deepEqual(snapshot(),shape);
  assert.equal(pose.undo(r),44);assert.deepEqual(snapshot(),neutral);
 }
}
assert.equal(shapes.size,12);
P.actT=.1;
for(const patch of [{cls:'rahip'},{actSk:SKILLS.c_kivilcim},{actStamp:8},{hurt:1},{roll:.2},{dashS:1},{dead:true},{rig:rig()}]){
 pose.apply(r,{...P,...patch});assert.deepEqual(snapshot(),neutral);
}
env.KOR182.reduce.matches=true;pose.apply(r,P);assert.deepEqual(snapshot(),neutral);env.KOR182.reduce.matches=false;
const local={sk:P.actSk};
assert.equal(contact.begin(local),66);
const peer=ARCH.chain({...local}),peerBytes=[...peer.array];
assert(!r.wire318);
ARCH.chain(Object.assign(local,{skip:true}));assert(!r.wire318);local.skip=false;
const a=ARCH.chain(local),old=[...a.array];
pose.apply(r,P);assert.equal(env.applyStance180(r,K,P),55);
assert(Math.abs(a.getX(0)-((5+.55)*6+7+8)/8)<1e-5);assert.equal(a.getY(0),2);assert.equal(a.getZ(0),3);
assert.deepEqual([...a.array].slice(3),old.slice(3));assert.deepEqual([...peer.array],peerBytes);
assert.deepEqual(legs,[[1,.18],[1,.18]]);
pose.undo(r);P.moving=1;pose.apply(r,P);env.applyStance180(r,K,P);pose.undo(r);
assert.equal(legs.length,2);assert.deepEqual(snapshot(),neutral);
for(const LOW of [false,true]){
 env.LOW=LOW;
 function launch(kind,own='p',accept=true){
  P.actSk=kind==='fireball'?SKILLS.c_atestopu:SKILLS.c_buzmizrak;
  const s={sk:P.actSk},m=new THREE.Group();m.add(mesh(),mesh());
  if(accept)contact.begin(s);
  const p={s,m,own,kind,x:1,z:2,y:.9,vx:4,vz:5,r:.16,life:.8};
  spell.trail(p);spell.track(p,1/60);
  assert.deepEqual([p.x,p.z,p.y,p.vx,p.vz,p.r,p.life,p.s],[1,2,.9,4,5,.16,.8,s]);
  return p;
 }
 const p=launch('fireball');
 assert.equal(p.m.children.length,3);assert.equal(p.m.children[1].visible,false);
 assert.equal(p.fire282.material.uniforms.age.value,1/60);
 p.m.updateMatrixWorld(true);
 assert(p.fire282.localToWorld(new THREE.Vector3(0,.21,0)).length()<1e-6);
 const ice=launch('ice');assert.equal(ice.m.children.length,2);assert.equal(ice.m.children[1].material.opacity,.27);
 for(const foreign of [launch('fireball','e'),launch('fireball','p',false),launch('ice','p',false)]){
  assert(foreign.m.children[1].visible);assert.equal(foreign.m.children[1].material.opacity,1);
 }
 PROJ.length=18;const capped=launch('fireball');assert(!capped.fire282);assert(capped.m.children[1].visible);PROJ.length=0;
}
console.log('318: 3 cast/recovery profiles, pose restore, support gates, palm-only bolt, fire/ice budget and isolation passed.');
