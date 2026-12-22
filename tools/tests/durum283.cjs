const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'../..'),THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const scene=new THREE.Scene(),arena=new THREE.Group();scene.add(arena);
const make=(x,a)=>{const r=new THREE.Group();arena.add(r);r.position.set(x,0,1);
 return {x,z:1,r:.32,d:{sc:1},ail:a,rig:{root:r}};};
const P={x:0,z:0,hp:100};
const ctx=vm.createContext({THREE,scene,P,Z:{kind:'dungeon',enemies:[]},MODE:'play',LOW:false,T:1,SET:{},
 camera:{position:new THREE.Vector3(0,14,8)},FX13:{on:true},KOR182:{reduce:{matches:false}},
 fxLv110:()=>2,clamp:(n,a,b)=>Math.max(a,Math.min(b,n))});
vm.runInContext(fs.readFileSync(path.join(root,'src/js/x/268_durum_silueti.js'),'utf8')+'\nthis.a=AIL283;',ctx);
const q=scene.getObjectByName('ail283-enemy-status'),check=n=>{
 ctx.a.update();assert.equal(q.geometry.drawRange.count,n);assert.equal(q.visible,n>0);
 if(n)assert(q.geometry.attributes.position.array.slice(0,n*3).every(Number.isFinite));
};
const e=make(1,{frz:.9});ctx.Z.enemies=[e];check(0);
for(const [k,n] of [['ign',15],['frozen',18],['shock',24]]){
 e.ail={[k]:.15};const a=JSON.stringify(e.ail);check(n);assert.equal(JSON.stringify(e.ail),a);
 e.ail[k]=0;check(0);
}
e.ail={ign:1,frozen:1,shock:1};check(57);
ctx.KOR182.reduce.matches=true;check(57);
const coords=q.geometry.attributes.position.array.slice(0,57*3);
ctx.T=20;check(57);assert.deepEqual(coords,q.geometry.attributes.position.array.slice(0,57*3));
ctx.Z.enemies=Array.from({length:100},(_,i)=>make(i/10,{ign:1,frozen:1,shock:1}));
check(12*57);
ctx.LOW=true;check(6*45);
ctx.FX13.on=false;check(0);
ctx.FX13.on=true;ctx.Z.kind='town';check(0);
console.log('Three HUD-independent shapes, actual-state gating, expiry, limits, reduced motion passed.');
