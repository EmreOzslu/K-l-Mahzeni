const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const sk={},r={wm10:'wand'},p={rig:r,cls:'cadi',act:'cast',actSk:sk,actStamp:1,actContactStamp07:1,actContact07:.10,actDur:.46};
const names=['spine_01','spine_02','spine_03','neck_01','head','pelvis','foot_l','foot_r','hand_l','hand_r'];
const w=[],K={bones:names.map(n=>({n,b:Object.fromEntries(['X','Y','Z'].map(k=>['rotate'+k,v=>w.push([n,k,v])]))}))};
const c=vm.createContext({P:p,MODE:'play',Z:{kind:'dungeon'},SKILLS:{c_kivilcim:sk},CLS17:{on:true},enabled173:()=>true,SET:{},KOR182:{reduce:{matches:false}},CHG10:{on:false},TEMAS272:{phase:p=>p.actT},applyBody180:()=>7,spawnProj:o=>o,ease180:v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v))});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/337_kivilcim_durusu.js'),'utf8')+';globalThis.x=KIV337;',c);
const run=t=>{w.length=0;p.actT=t;assert.equal(c.applyBody180(r,K,p),7);return w;};
for(const t of [0,.46,1])assert.equal(run(t).length,0);
const chest=axis=>w.find(a=>a[0]==='spine_03'&&a[1]===axis)[2];
assert.equal(run(.042).length,15);assert.ok(chest('Y')>.10);
run(.15);assert.ok(chest('Y')<-.16&&chest('X')>.11);
assert.ok(w.every(([n,,v])=>names.indexOf(n)<5&&Number.isFinite(v)));
const stop=chest('X');p.moving=2.4;run(.15);assert.ok(chest('X')<stop*.5);p.moving=0;
for(const [k,v] of [['actSk',{}],['roll',.2],['hurt',.1],['actContactStamp07',3]]){
 const old=p[k];p[k]=v;assert.equal(run(.16).length,0,k);assert.equal(K.kiv337.on,false);p[k]=old;
}
c.KOR182.reduce.matches=true;assert.equal(run(.18).length,0);
console.log('337: late shoulders, opposed anticipation, unchanged legs/grip bones, reduced motion and interrupt isolation');
class Geometry{constructor(){this.attributes={};}setAttribute(k,v){this.attributes[k]=v;}}
class Attr{constructor(a,n){assert.ok(a.every(Number.isFinite));this.count=a.length/n;}}
class Color{constructor(h){this.r=(h>>16)/255;this.g=((h>>8)&255)/255;this.b=(h&255)/255;}}
c.THREE={BufferGeometry:Geometry,Float32BufferAttribute:Attr,Color,DoubleSide:2};
c.KOR182.reduce.matches=false;
const bolt=(own='p',spell=sk)=>({own,kind:'bolt',s:{sk:spell},vx:4,vz:12,x:1,z:2,m:{children:[
 {isMesh:true,material:{},scale:{setScalar(k){this.v=k;}},userData:{},visible:true},
 {isMesh:true,userData:{},visible:true},{userData:{p13:true},visible:true}]}});
const b=bolt(),b2=bolt();assert.equal(c.spawnProj(b),b);c.spawnProj(b2);
assert.equal(b.m.children[0].name,'kivilcim-izi337');
assert.equal(b.m.children[0].geometry.attributes.position.count,60);
assert.equal(b.m.children[0].geometry,b2.m.children[0].geometry);
assert.deepEqual(b.m.children.map(m=>m.visible),[true,false,false]);
assert.deepEqual([b.x,b.z,b.vx,b.vz],[1,2,4,12]);
for(const bad of [bolt('e'),bolt('p',{}),{...bolt(),s:{sk,cosm:true}}]){
 c.spawnProj(bad);assert.deepEqual(bad.m.children.map(m=>m.visible),[true,true,true]);
}
console.log('337: native projectile retained, shared 20-triangle branching spark, nonlocal/other spell isolation');
