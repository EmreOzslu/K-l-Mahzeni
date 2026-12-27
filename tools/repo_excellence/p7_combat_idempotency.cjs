'use strict';
/* Extend the existing accepted native projectile fixture with deterministic
 * same-frame damage/kills and pierce reuse checks. Game source is untouched. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../..'),fixtureFile=path.join(root,'tools/tests/v10_projectile1053.cjs');
const source=fs.readFileSync(fixtureFile,'utf8');
const stop=source.indexOf('const oldNormal=fixture(');
assert(stop>0,'Missing fixture boundary');
let fixtureSource=source.slice(0,stop);
function once(a,b){assert.equal(fixtureSource.split(a).length,2,'Fixture anchor changed: '+a);fixtureSource=fixtureSource.replace(a,b);}
once('function fixture(candidate,scenario){','function fixture(candidate,scenario,seed0){');
once('let seed=123456;','let seed=seed0;');
once("if(scenario==='ordinary'){",`if(scenario==='p7_weak'){
  Z.enemies.push(enemy('weak',0,0,1));spawn('first','p',0,0);spawn('second','p',0,0);tick();
 }else if(scenario==='p7_two'){
  Z.enemies.push(enemy('durable',0,0,100));spawn('first','p',0,0);spawn('second','p',0,0);tick();
 }else if(scenario==='p7_pierce'){
  Z.enemies.push(enemy('durable',0,0,100));spawn('pierce','p',0,0,{pierce:2});tick(4);
 }else if(scenario==='p7_splash'){
  Z.enemies.push(enemy('one',0,0,1),enemy('two',.8,0,1),enemy('durable',.3,.3,100));
  spawn('first','p',0,0,{kind:'fireball',expl:1.6});spawn('second','p',0,0,{kind:'fireball',expl:1.6});tick();
 }else if(scenario==='ordinary'){`);
const sandbox={require,__dirname:path.dirname(fixtureFile),process:{env:{V10_ROOT:root,V10_SOURCE:root}},console};
const vmFixture=vm.runInNewContext(fixtureSource+'\nfixture;',sandbox);
const fixture=(...args)=>JSON.parse(JSON.stringify(vmFixture(...args)));
const scenarios=['p7_weak','p7_two','p7_pierce','p7_splash'];
let total={cases:0,damage:0,kills:0,loot:0,rng:0};
for(let seed=0;seed<32;seed++){
 for(const scenario of scenarios){
  const a=fixture(true,scenario,seed),b=fixture(true,scenario,seed),old=fixture(false,scenario,seed);
  assert.deepEqual(a,b,scenario+' repeat; seed '+seed);
  assert.deepEqual(a,old,scenario+' old/new native parity; seed '+seed);
  assert.equal(a.err,null);
  const loot=a.log.filter(v=>v[0]==='loot'),kills=a.log.filter(v=>v[0]==='kill');
  assert.equal(loot.length,kills.length);assert.equal(a.hero[1],kills.length);
  assert.equal(new Set(loot.map(v=>v[1])).size,loot.length);
  assert.equal(new Set(a.removed).size,a.removed.length);
  if(scenario==='p7_weak'){
   assert.equal(a.damage.length,1);assert.equal(kills.length,1);
   assert.deepEqual(a.projectiles.map(p=>p.id),['first']);assert.deepEqual(a.removed,['second']);
   assert.equal(a.hero[2],63);assert.equal(a.hero[3],2);
  }else if(scenario==='p7_two'){
   assert.equal(a.damage.length,2);assert.equal(kills.length,0);
   assert.equal(a.enemies[0][1],100-a.damage.reduce((n,v)=>n+v[2],0));
   assert.equal(a.projectiles.length,0);
  }else if(scenario==='p7_pierce'){
   assert.equal(a.damage.length,1);assert.equal(kills.length,0);
   assert.deepEqual(a.projectiles.map(p=>[p.id,p.pierce,p.hit]),[['pierce',1,['durable']]]);
   assert.equal(a.enemies[0][1],100-a.damage[0][2]);
  }else{
   assert.equal(kills.length,2);assert.equal(a.damage.length,4);
   assert.equal(a.hero[2],126);assert.equal(a.hero[3],4);
   assert.equal(a.enemies[2][1],100-a.damage.filter(v=>v[0]===.3&&v[1]===.3).reduce((n,v)=>n+v[2],0));
  }
  total.cases++;total.damage+=a.damage.length;total.kills+=kills.length;total.loot+=loot.length;total.rng+=a.rng.length;
 }
}
console.log(JSON.stringify({sameFrame:total,repeatExact:true,frozenPreviousProjectileParity:true,scenarios}));
