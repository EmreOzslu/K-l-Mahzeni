const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const combat=fs.readFileSync('src/js/oynanis/07_combat.js','utf8'),source=fs.readFileSync('src/js/x/456_ates_topu.js','utf8');
let rng=0,damage=0,sounds=0,fires=0,broken=0;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(),fxl=[];
const stock=Array.from({length:16},()=>new THREE.Group());
const ctx=vm.createContext({THREE,scene,camera,PROJ:[],fxl,NET:{cosm:false},SET:{nf12:false},FX13:{on:true},LOW:false,KOR182:{reduce:{matches:false}},
 Z:{enemies:[]},ST:{asp:{kivilcim:0}},TEX:{scorch:{}},FOLEY281:{blast:()=>false},SPELL282:{track(){},trail(){}},
 clamp:(x,min,max)=>Math.max(min,Math.min(max,x)),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
 prjMesh:()=>stock.pop(),netEmitFX(){},fireBurst(){fires++;},sfx(){sounds++;},
 impactDecal(){},addLight(){},shake(){},breakAt(){broken++;},dealHit(e,s,m){e.hp-=7*m;damage+=7*m;},
 addFx(m,life,upd){scene.add(m);fxl.push({m,life,upd});}});
const base=combat.slice(combat.indexOf('function spawnProj('),combat.indexOf('function updateProj('))+
 combat.slice(combat.indexOf('function explode('),combat.indexOf('/* ---------- player skills ---------- */'));
vm.runInContext(base+'\n'+source,ctx);
const nativeRand=Math.random;Math.random=()=>{rng++;return .52;};
const spawn=(key='c_atestopu',kind='fireball')=>ctx.spawnProj({kind,own:'p',x:4,y:1,z:6,ang:.42,spd:15,life:1,expl:1.6,s:{key,area:1,sk:{el:'fire'}}});
try{
 const target={hp:100,r:.3,x:4.2,z:6,dead:false};ctx.Z.enemies=[target];
 const p=spawn();assert.equal(ctx.PROJ[0],p);assert.equal(p.vx,Math.sin(.42)*15);
 const core=p.m.getObjectByName('ates456-cekirdek');assert(core);
 ctx.SPELL282.track(p,.1);assert.equal(core.material.uniforms.t.value,.1);
 ctx.explode(p,target);assert.deepEqual([target.hp,damage,fires,sounds,broken],[93,7,1,1,1]);
 const first=fxl[0];assert.equal(first.life,.40);assert.equal(first.m.position.y,.75);
 first.upd(first.m,.5);assert.equal(first.m.material.uniforms.life.value,.5);assert(first.m.position.y>.9);
 ctx.killProj(0);assert.equal(core.parent,null);
 assert.equal(spawn().m.getObjectByName('ates456-cekirdek'),core);
 const other=spawn('s_kiyamet');assert(!other.m.getObjectByName('ates456-cekirdek'));
 ctx.explode(other,target);assert.equal(fxl.length,1);assert.equal(target.hp,86);
 ctx.KOR182.reduce.matches=true;
 assert(!spawn().m.getObjectByName('ates456-cekirdek'));ctx.explode(p,target);assert.equal(fxl.length,1);
 ctx.KOR182.reduce.matches=false;
 const active=ctx.PROJ[0];scene.remove(active.m);ctx.PROJ.splice(0,1);
 assert.equal(spawn().m.getObjectByName('ates456-cekirdek'),core);
 for(let i=0;i<9;i++)ctx.explode(p,null);
 assert.equal(fxl.length,4);
 assert.equal(damage,84);assert.equal(fires,12);assert.equal(sounds,12);assert.equal(broken,12);
 assert.equal(rng,0);
}finally{Math.random=nativeRand;}
console.log('Ateş Topu: original spawn/explode/kill; native damage/sound/RNG, effect budgets and cleanup verified');
