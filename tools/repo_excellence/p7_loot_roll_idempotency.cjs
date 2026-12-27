'use strict';
/* Native combat + native dropLoot decisions; leaf item constructors and mesh
 * delivery intentionally synthetic, not production affix/rarity distribution. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../..'),fixtureFile=path.join(root,'tools/tests/v10_projectile1053.cjs');
const read=p=>fs.readFileSync(path.join(root,'src/js',p),'utf8');
const span=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,a);return s.slice(i,j);};
let source=fs.readFileSync(fixtureFile,'utf8').split('const oldNormal=fixture(')[0];
function once(a,b){assert.equal(source.split(a).length,2,'Fixture anchor changed: '+a);source=source.replace(a,b);}
once('function fixture(candidate,scenario){','function fixture(candidate,scenario,seed0,rar,duplicate){');
once('let seed=123456;','let seed=seed0;');
const lootCode=span(read('oynanis/08_events.js'),'const plainLoot08=','function removeGround(');
const rarity=span(read('oynanis/05_items.js'),'function rollRarity(','\n',);
const currency=span(read('oynanis/05_items.js'),'function rollCurrency(','\n');
const wpick=span(read('cekirdek/01_util.js'),'function wpick(','\n');
const curr=span(read('oynanis/02_data.js'),'const CURR=','const CHARMS=');
const ilah=span(read('oynanis/07f_ilah.js'),'function ilahLoot(','\n');
const myth=span(read('oynanis/07g_mythic.js'),'const MY_ODDS=','\n');
const floors=span(read('oynanis/02b_data.js'),'const floorAct=','\n');
once("if(scenario==='ordinary'){",`if(scenario==='p7_native_loot'){
  context.TIERS[0].drop=1;Z.ff=47;context.realFloor=()=>true;context.hasI=()=>false;
  function deliver(kind,value,x,z){log.push(['deliver',kind,value,x,z]);}
  context.makeGear=(il,rar)=>({kind:'gear',il,rar});
  context.makeMythic=il=>({kind:'gear',il,rar:5});
  context.makeSupport=()=>({kind:'support'});
  context.makeCharm=il=>({kind:'charm',il});
  context.makeWaystone=(tier,rar)=>({kind:'waystone',tier,rar});
  context.dropItem=(it,x,z)=>deliver('item',it,x,z);
  context.dropCur=(k,x,z)=>deliver('currency',k,x,z);
  context.dropGold=(n,x,z)=>deliver('gold',n,x,z);
  context.dropMat=(k,n,x,z)=>deliver('material',[k,n],x,z);
  context.dropOrb=(x,z,t)=>deliver('orb',t,x,z);
  vm.runInContext(${JSON.stringify('Math.random=()=>R(0,1);const FLOORS_PER_ACT=50;'+floors+curr+myth+wpick+rarity+'\n'+currency+'\n'+ilah+'\n'+lootCode)},C);
  const e=enemy('target',0,0,1,{rar});Z.enemies.push(e);
  spawn('first','p',0,0);spawn('second','p',0,0);tick();
  if(duplicate){C.killEnemy(e,sk);C.dealHit(e,sk,1,{fx:0,fz:0});}
 }else if(scenario==='ordinary'){`);
const sandbox={require,__dirname:path.dirname(fixtureFile),process:{env:{V10_ROOT:root,V10_SOURCE:root}},console};
const raw=vm.runInNewContext(source+'\nfixture;',sandbox),fixture=(...a)=>JSON.parse(JSON.stringify(raw(...a)));
let cases=0,delivered=0,draws=0,withLoot=0,types={};
for(let seed=0;seed<128;seed++)for(const rar of [0,1,2]){
 const one=fixture(true,'p7_native_loot',seed,rar,false),duplicate=fixture(true,'p7_native_loot',seed,rar,true),old=fixture(false,'p7_native_loot',seed,rar,false);
 assert.deepEqual(one,duplicate,'duplicate native death/hit changed state/RNG seed '+seed+' rarity '+rar);
 assert.deepEqual(one,old,'native drop parity seed '+seed+' rarity '+rar);
 assert.equal(one.err,null);assert.equal(one.damage.length,1);assert.equal(one.hero[1],1);
 assert.equal(one.log.filter(x=>x[0]==='kill').length,1);
 const loot=one.log.filter(x=>x[0]==='deliver');if(loot.length)withLoot++;
 for(const x of loot)types[x[1]]=(types[x[1]]||0)+1;
 cases++;delivered+=loot.length;draws+=one.rng.length;
}
assert(withLoot>0&&types.item>0&&types.currency>0&&types.gold>0);
console.log(JSON.stringify({cases,withLoot,delivered,types,randomDraws:draws,duplicateDeathAndHitExact:true,frozenPreviousProjectileParity:true}));
