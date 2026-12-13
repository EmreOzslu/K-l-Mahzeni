const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const src=fs.readFileSync('src/js/x/454_kivilcim_temasi.js','utf8');
const combat=fs.readFileSync('src/js/oynanis/07_combat.js','utf8');
const proj=combat.slice(combat.indexOf('function updateProj('),combat.indexOf('function bounceProj('));
assert(proj.includes("arrow281:p.kind"));
const scene=new THREE.Scene(),fxl=[]; let hits=0,blocked=false,rng=0;
const ctx=vm.createContext({THREE,console,fxl,MODE:'play',Z:{kind:'dungeon',enemies:[]},P:{cls:'cadi',face:0},NET:{cosm:false},SET:{nf12:false},FX13:{on:true},KOR182:{reduce:{matches:false}},LOW:false,
 PROJ:[],ST:{explAll:false},QF:.7,C_LIT:[[1,1,1]],PA:{emit(){}},SPELL282:{track(){}},R:()=>0,pick:a=>a[0],sparks(){},hitBreakable:()=>false,projWall:()=>false,
 dealHit(e,s,m,o){hits++;assert(o.cue262&&o.arrow281);if(blocked)return 0;e.hp-=4;return 4;},
 killProj(i){ctx.PROJ.splice(i,1)},addFx(o,life,upd){scene.add(o);fxl.push({o,life,upd});}});
vm.runInContext(proj+'\n'+src,ctx);
const skills={key:'c_kivilcim'},enemy=(x=1)=>({hp:99,r:.45,x,z:1,d:{sc:1.2}});
function shoot(s,e,kind='bolt'){
 ctx.Z.enemies=[e];ctx.PROJ.push({kind,x:e.x,z:e.z,y:1.1,vx:.21,vz:.06,r:.26,life:1,tr:.2,own:'p',s,pierce:0,hit:new Set(),m:{position:{set(){}},userData:{}}});
 ctx.updateProj(1/60);
}
const actualRandom=Math.random;Math.random=()=>{rng++;return .25;};
try{
 const first=enemy(),second=enemy(3);
 shoot(skills,first,'fireball');assert.equal(fxl.length,0);
 blocked=true;shoot(skills,first);assert.equal(fxl.length,0);blocked=false;
 shoot(skills,first);assert.equal(fxl.length,1);
 assert.equal(first.hp,91);assert.equal(fxl[0].life,.185);
 assert.equal(fxl[0].o.geometry.getAttribute('position').count,24);
 assert(Math.abs(fxl[0].o.rotation.y-Math.atan2(.21,.06))<.001);
 shoot(skills,first);assert.equal(fxl.length,1);
 shoot(skills,second);assert.equal(fxl.length,2);
 ctx.KOR182.reduce.matches=true;shoot(skills,enemy());assert.equal(fxl.length,2);ctx.KOR182.reduce.matches=false;
 ctx.SET.nf12=true;shoot(skills,enemy());assert.equal(fxl.length,2);ctx.SET.nf12=false;
 ctx.NET.cosm=true;shoot(skills,enemy());assert.equal(fxl.length,2);ctx.NET.cosm=false;
 ctx.LOW=true;shoot(skills,enemy());assert.equal(fxl[2].life,.145);ctx.LOW=false;
 shoot(skills,enemy());shoot(skills,enemy());assert.equal(fxl.length,4);
 for(const x of fxl){x.upd(x.o,1);assert.equal(x.o.material.opacity,0);scene.remove(x.o);x.o.material.dispose();}
 fxl.length=0;
 shoot(skills,enemy());assert.equal(fxl.length,1);assert.equal(rng,0);
 assert.equal(hits,12);
}finally{Math.random=actualRandom;}
console.log('Projectile integration: real bolt contact, four pooled flashes, no damage or RNG changes');
