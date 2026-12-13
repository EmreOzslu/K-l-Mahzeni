const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
class Vec {set(x,y,z){this.x=x;this.y=y;this.z=z;return this;}}
class Mesh {constructor(g,material){this.g=g;this.material=material;this.position=new Vec;this.scale=new Vec;this.rotation=new Vec;this.userData={};}}
const sk={},zone={kind:'dungeon'},rig={handR:{getWorldPosition:v=>v.set(.7,1.4,1)}};
const P={x:0,z:0,rig,actDur:.62,actStamp:8},fxl=[];
const c=vm.createContext({P,Z:zone,SKILLS:{b_bomba:sk},SET:{},KOR182:{reduce:{matches:false}},fxl,LOW:false,
 THREE:{Vector3:Vec,OctahedronGeometry:class{},Mesh,MeshBasicMaterial:class{constructor(o){Object.assign(this,o);}}},
 unit180:x=>Math.max(0,Math.min(1,x)),ease180:x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x)),
 lerp:(a,b,k)=>a+(b-a)*k,addFx:(mesh,life,fn)=>fxl.push({mesh,life,fn})
});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/330_barut_yolu.js'),'utf8')+';globalThis.x=BARUT330;',c);
const original={g:{parent:{}},s:{sk},delay:.55,x:0,z:4,t:0};
for(const s of [undefined,{sk:{}},{sk,cosm:1}]){
 c.x.flight({...original,s});assert.equal(fxl.length,0);
}
c.KOR182.reduce.matches=true;c.x.flight(original);assert.equal(fxl.length,0);c.KOR182.reduce.matches=false;
c.x.flight(original);assert.equal(fxl.length,1);const {mesh,life,fn}=fxl[0];assert.equal(life,.625);
for(const clock of [.10,.21,.237,.39,.54]){
 original.t=clock;fn(mesh);assert.equal(mesh.visible,clock>=.62*.38);
 if(clock===.237)assert.ok(Math.abs(mesh.position.x-.7)<.01&&mesh.position.y>1.40);
 if(clock===.39)assert.ok(mesh.position.y>1.7);
 if(clock===.54)assert.ok(mesh.position.z>3.89&&mesh.position.y<.40);
}
original.g.parent=null;fn(mesh);assert.equal(mesh.visible,false);
original.g.parent={};c.Z={kind:'dungeon'};fn(mesh);assert.equal(mesh.visible,false);
assert.equal(original.delay,.55);assert.equal(original.z,4);
console.log('330: asset-free hand-to-target flight, unchanged target clock, isolation and accessibility gates');
