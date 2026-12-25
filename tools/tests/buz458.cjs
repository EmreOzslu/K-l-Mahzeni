const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const read=p=>fs.readFileSync('src/js/'+p,'utf8');
const combat=read('oynanis/07_combat.js'),skills=read('oynanis/07b_skills.js');
const source=read('x/458_buz_halkasi.js'),scene=new THREE.Scene(),fxl=[];
let rng=0,nativeChimes=0,nativeRings=0;
const env={THREE,scene,fxl,LOW:false,P:{cls:'cadi'},NET:{cosm:false},SET:{nf12:false},FX13:{on:true},KOR182:{reduce:{matches:false}},
 Z:{kind:'dungeon',enemies:[]},T:2,dist:(x,z,a,b)=>Math.hypot(x-a,z-b),clamp:(x,a,b)=>Math.min(b,Math.max(x,a)),
 fadeMat:(color,opacity)=>new THREE.MeshBasicMaterial({color,opacity,transparent:true,side:THREE.DoubleSide,depthWrite:false}),
 addFx(m,life,upd){scene.add(m);fxl.push({m,life,upd});},
 ICE328:{pick:(s,voiced)=>voiced&&s.key==='c_buzhalka'?1:0,draw(){nativeRings++;}},
 ELFX:{cold:0x91d1ee},cue262:{phase:()=>true},SPELL282:{frost(){}},frostBurst(){},ringFx(){},breakAt(){},sfx(){nativeChimes++;},dmgNum(){},
 dealHit(e,s){if(e.shieldT)return 0;e.hp-=s.dmg;e.ail.frz+=s.frz;return s.dmg;}};
const ctx=vm.createContext(env);
const chunk=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b));
vm.runInContext(chunk(combat,'function ailTick','function dealHit')+chunk(skills,'function inRadius07b','function hitArea')+'\n'+combat.match(/^function controlLife07.*$/m)[0]+'\n'+chunk(skills,'function hitArea','function arcFx')+chunk(skills,'function circleAt','function novaAt')+'\n'+source,ctx);
const a=(frz,x)=>({x,z:5,hp:60,r:.34,ail:{frz,frozen:0},tm:{}}),spell={key:'c_buzhalka',sk:{el:'cold'},frz:.74,dmg:5};
const e=a(.4,4),slow=a(0,6),outside=a(.9,15);
ctx.Z.enemies=[e,slow,outside];
const actual=Math.random;Math.random=()=>{rng++;return .37;};
try{
 ctx.circleAt(5,5,spell,3,1,true);
 assert.equal(nativeRings,1);assert.equal(fxl.length,1);
 assert.equal(fxl[0].m.name,'buz458-dalga');
 ctx.ailTick(e,.1);ctx.ailTick(slow,.1);ctx.ailTick(outside,.1);
 assert.equal(fxl.length,2);assert.equal(e.ail.frozen,1.7);assert.equal(slow.ail.frozen,0);
 assert.deepEqual([e.hp,slow.hp,outside.hp],[55,55,60]);
 assert.equal(nativeChimes,1);
 assert(fxl[1].m.name.endsWith('dondu'));
 ctx.ailTick(e,.1);assert.equal(fxl.length,2);
 e.dead=true;fxl[1].upd(fxl[1].m,.25);assert.equal(fxl[1].m.material.opacity,0);
 const block=a(.4,5);block.shieldT=1;ctx.dealHit(block,spell,1,{cue262:true});ctx.ailTick(block,.1);assert.equal(fxl.length,2);
 const boss=a(.42,5);boss.boss=true;ctx.dealHit(boss,spell,1,{cue262:true});ctx.ailTick(boss,.1);
 assert.equal(boss.ail.frozen,.7);assert.equal(fxl.length,3);
 const other=a(.4,5);ctx.dealHit(other,spell,1,{cue262:true});ctx.dealHit(other,{...spell,key:'c_sifir'},1,{cue262:true});ctx.ailTick(other,.1);
 assert.equal(other.ail.frozen,1.7);assert.equal(fxl.length,3);
 const reduced=a(.4,5);ctx.KOR182.reduce.matches=true;ctx.Z.enemies=[reduced];ctx.circleAt(5,5,spell,3,1,true);ctx.ailTick(reduced,.1);
 assert.equal(reduced.ail.frozen,1.7);assert.equal(fxl.length,3);
 assert.equal(rng,0);
}finally{Math.random=actual;}
console.log('Buz Halkası: native area and ailTick, real freeze vs buildup, boss/blocked/low motion; no added RNG.');
