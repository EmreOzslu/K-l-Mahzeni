/* Headless contract for presentation budgets, shape placement and lifetime.
   Browser smoke separately checks the GLSL on the real game renderer. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'../..');
const THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const camera=new THREE.PerspectiveCamera(42,1.7,.1,100);
camera.position.set(0,12,8);camera.lookAt(0,0,0);camera.updateMatrixWorld();
const fxl=[],PROJ=[],scene=new THREE.Scene(),R2={minion:false};
const ctx=vm.createContext({THREE,camera,LOW:false,R2,fxl,PROJ,
 addFx:(mesh,life,update)=>{scene.add(mesh);fxl.push({mesh,life,update});}});
vm.runInContext(fs.readFileSync(path.join(root,'src/js/x/267_buyu_silueti.js'),'utf8')+'\nthis.s=SPELL282;',ctx);
const s=ctx.s;
s.wall(1,2,4);
assert.equal(fxl[0].mesh.name,'spell282-flame-wall');
assert.equal(fxl[0].life,4);
fxl[0].update(fxl[0].mesh,.67);
assert.equal(fxl[0].mesh.material.uniforms.fadeAt.value,.87);
assert.equal(fxl[0].mesh.position.z,2);
s.flare(0,.2,0,1.5);
assert.equal(fxl[1].mesh.material.uniforms.fadeAt.value,.52);
s.breath(0,0,0,5,1.1);
const shots=fxl.filter(q=>q.mesh.name.endsWith('-breath'));
assert.equal(shots.length,5);
for(const a of shots){a.update(a.mesh,.4);assert(a.mesh.position.z>1&&Math.abs(a.mesh.position.x)<2);}
s.frost(0,.045,0,3.7);
const ice=fxl.at(-1).mesh;
assert.equal(ice.name,'spell282-ice-shards');
assert.equal(ice.geometry.attributes.position.count,165);
assert.equal(ice.geometry.attributes.color.count,165);
const p={m:new THREE.Group(),kind:'fireball',own:'p',x:0,z:0,y:1,vx:2,vz:8,life:1,r:.28};
s.trail(p);s.track(p,1/60);
assert.deepEqual([p.x,p.z,p.y,p.life,p.r],[0,0,1,1,.28]);
assert.equal(p.fire282.parent,p.m);
assert(p.fire282.quaternion.toArray().every(Number.isFinite));
assert.equal(p.fire282.material.uniforms.age.value,1/60);
for(const o of [{own:'e',kind:'fireball'},{own:'p',kind:'arrow'}]){s.trail(o);assert(!o.fire282);}
PROJ.length=18;const capped={own:'p',kind:'fireball'};s.trail(capped);assert(!capped.fire282);
fxl.length=66;assert.equal(s.flare(0,0,0,1),undefined);s.frost(0,0,0,2);assert.equal(fxl.length,66);
console.log('Spell shapes, persistent fire lifetime, projectile invariants and effect budgets passed.');
