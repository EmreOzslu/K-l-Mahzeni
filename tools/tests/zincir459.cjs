const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const read=p=>fs.readFileSync('src/js/'+p,'utf8'),a=read('x/459_zincir_simsek.js');
const chunk=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b));
const engine=read('cekirdek/03_engine.js'),combat=read('oynanis/07_combat.js'),skills=read('oynanis/07b_skills.js');
function run(patched,setup={}){
 let rng=0,seed=3,damage=[],sparksLog=[],audio=[],lights=[],fxl=[];
 const original=Math.random;Math.random=()=>{rng++;seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const scene=new THREE.Scene();
 const r={THREE,fxl,LOW:false,NET:{cosm:false},FX13:{on:true},SET:{nf12:false},KOR182:{reduce:{matches:false}},C_LIT:[],
  P:{x:0,z:0,cls:'cadi'},Z:{enemies:[]},
  R:(a,b)=>a+(b-a)*Math.random(),lerp:(a,b,x)=>a+(b-a)*x,dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  addFx(m,life,upd){scene.add(m);fxl.push({m,life,upd});},addLight(...x){lights.push(x);},
  dealHit(e,s,m,o){const d=e.shield?0:7;e.hp-=d;damage.push([e.id,d,o.noLuck]);return d;},
  sparks(...x){sparksLog.push(x);},sfx(k){audio.push(k);},ELFX:{light:0xb8a8ff},tpos:()=>[3.6,4.8]};
 const q=vm.createContext(r);
 const bodies=chunk(engine,'function boltFx','/* ---------- decals')+chunk(combat,'function chainFrom','function doRoll')+skills.match(/ chain\(s,t\)\{[^\n]+/)[0].trim().replace(/,$/,'');
 const idx=bodies.lastIndexOf('chain(s,t)');
 vm.runInContext(bodies.slice(0,idx)+'const cast={'+bodies.slice(idx)+'};'+(patched?a:'const ZINCIR459={play:()=>false,air:()=>false};'),q);
 const n=rng,e=(id,x,z,shield=false)=>({id,x,z,hp:80,shield});
 const first=e(1,1,0),second=e(2,3,1,true),third=e(3,4,3),outside=e(4,9,9),never=e(9,-40,0);
 r.Z.enemies=[outside,third,second,first,never];r.KOR182.reduce.matches=!!setup.reduce;
 const spell={key:setup.key||'c_zincir',sk:{el:'light'},chains:4};
 try{vm.runInContext('cast.chain',q)(spell,setup.air?null:{e:first});return {rng:rng-n,damage,sparksLog,audio,lights,fxl};}
 finally{Math.random=original;}
}
function parity(o,p){for(const k of ['rng','damage','sparksLog','audio','lights'])assert.deepEqual(o[k],p[k],k);}
const base=run(false),newer=run(true);parity(base,newer);
assert.deepEqual(newer.damage,[[1,7,false],[2,0,false],[3,7,true]]);
assert.equal(newer.fxl.filter(o=>o.m.visible).length,1);
const chain=newer.fxl[0];assert.equal(chain.m.name,'zincir459-gecis');
const {position,tempo459}=chain.m.geometry.attributes;
assert.equal(chain.m.geometry.drawRange.count,3*60+2*18);
assert(tempo459.getX(10)<tempo459.getX(95)&&tempo459.getX(95)<tempo459.getX(170));
assert(position.array.every(Number.isFinite));
chain.upd(chain.m,.5);assert.equal(chain.m.material.uniforms.age459.value,chain.life*.5);
for(const flags of [{reduce:true},{key:'s_zincir'}]){
 const a=run(false,flags),b=run(true,flags);parity(a,b);assert(b.fxl.every(x=>x.m.visible&&!x.m.name));
}
const miss=run(true,{air:true});parity(run(false,{air:true}),miss);
assert.equal(miss.damage.length,0);assert.equal(miss.fxl.filter(o=>o.m.visible).length,1);
assert.equal(miss.fxl[0].m.geometry.drawRange.count,60);
console.log('Native chain selection parity, damage, shield, miss, timing and RNG; short direction spark only on miss');
