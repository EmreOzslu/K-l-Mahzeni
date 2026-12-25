'use strict';
// acorn kurulu değilse node'un kendi kopyasıyla yeniden çalış (CI'da ve temiz kopyada kırılmasın).
{let ok=true;try{require.resolve('acorn');}catch(_){ok=false;}
 if(!ok&&!process.execArgv.includes('--expose-internals')){
  const r=require('node:child_process').spawnSync(process.execPath,['--expose-internals',...process.execArgv,__filename,...process.argv.slice(2)],{stdio:'inherit'});
  process.exit(r.status==null?1:r.status);}}
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {previewDamage,previewEhp}=require('../lib/combat_preview.cjs');
const {parse}=require('../combat_wrap_audit.cjs');
const src=fs.readFileSync(path.join(__dirname,'../../src/js/oynanis/07_combat.js'),'utf8');
const wanted=new Set(['controlLife07','dealHit','enemyHitPlayer','evadeChance']);
const underTest=parse(src).body.filter(n=>n.type==='FunctionDeclaration'&&wanted.has(n.id.name));
assert.equal(underTest.length,4);
const el=['phys','fire','cold','light'],noop=()=>{},ST={asp:{}},P={buff:{},ail:{}},NET={};
const env=vm.createContext({
  ST,P,NET,Z:{alvl:1},ELS:el,Math:Object.freeze({...Math,abs:Math.abs,min:Math.min,max:Math.max,round:Math.round,hypot:Math.hypot,atan2:Math.atan2}),
  WARN_GROUND390:{},SET:{},roomParty:noop, surface265:{blocked:noop,absorb:noop,armor:noop},
  FOLEY281:{block:noop,contact:noop}, DARBE393:{plan:noop,hit:noop},
  TRACE271:{hit:noop},EPIC266:{hit:noop},TEMAS272:{hit:noop},cue262:{hit:noop},
  clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),R:(a,b)=>a+(b-a)*env.jitter,
  chance:p=>env.coin<p,sparks:noop,enemies:[],mode:'play',feel:()=>1,
  aggro:noop,dmgNum:noop,vSprite:noop,critFlash:noop,camPunch:noop,hitstop:noop,shake:noop,rumble:noop,
  navigator:{},MOBILE:false,blood:noop,luckyHit:noop,mOnHit:noop,uHit:noop,sfx:noop,
  killEnemy:(e)=>{e.dead=1;},hexArr:x=>x,dismount:noop,charmTrigger:noop,
  $:()=>({style:{}}),uHurt:noop,uLethal:()=>true,ilahLethal:()=>true,playerDie:noop
});
vm.runInContext(underTest.map(n=>src.slice(n.start,n.end)).join('\n'),env);
let seed=0x134e3695;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const between=(a,b)=>a+(b-a)*rand();
const close=(a,b,msg)=>assert.ok(Math.abs(a-b)<1e-8,msg+' '+a+' != '+b);
const frozen=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(frozen);Object.freeze(x);}return x;};
let out=0,inc=0,warm;
for(let i=0;i<1600;i++){
  const stats={critM:between(1,3),vsVuln:between(0,45),vsStun:between(0,32),vsIgnited:between(0,50),vsFrozen:between(0,38),forceCrit:i%17===0};
  const skill={mult:i%107===0?0:between(.15,6),crit:i%31===0?122:between(0,90),pk:Object.fromEntries(el.map((k,j)=>[k,i%5===0&&j===2?0:between(0,700)])),hitsPerSecond:2.7};
  const target={shieldT:i%25===0?1:0,res:Object.fromEntries(el.map(k=>[k,between(-160,125)])),
    ail:Object.fromEntries(['shock','curse','vuln','stunned','frozen','ign'].map(k=>[k,rand()>.5?2:0]))};
  const rolls={crit:rand(),jitter:rand()};
  const enemy={hp:1e8,hurt:0,res:{...target.res},ail:{...target.ail},shieldT:target.shieldT};
  Object.assign(ST,stats);
  P.buff={olum:stats.forceCrit};env.coin=rolls.crit;env.jitter=rolls.jitter;
  const live=env.dealHit(enemy,{...skill,sk:{tags:[]}},skill.mult,{noLuck:true,local272:true});
  const got=previewDamage(frozen(stats),frozen(skill),frozen(target),frozen(rolls));
  assert.equal(got.hit,live,'base damage case '+i);
  if(!got.blocked){
    assert.ok(got.expectedHit>=got.min-1e-8&&got.expectedHit<=got.max+1e-8);
    assert.equal(got.dps,got.expectedHit*2.7);
  }
  if(i===3)warm={stats,skill,target,rolls,got};
  out++;
}
for(let i=0;i<1100;i++){
  const stats={lvl:Math.floor(between(1,60)),hp:30000,es:i%3===0?100:between(0,120),maxEs:100,kemik:30,shield:between(0,350),
    armor:between(0,8000),physRed:between(0,.4),eva:between(0,2000),shocked:i%5===0,res:Object.fromEntries(el.map(k=>[k,between(-50,90)]))};
  const threat={rawDamage:between(.05,1000),fireAdd:between(0,.25),element:el[i%4],kind:['attack','aoe','proj'][i%3],level:Math.floor(between(1,50))};
  const rolls={evade:rand(),jitter:rand()};
  Object.assign(ST,stats,{asp:{kemik:stats.kemik},rage:false,maxHp:stats.hp});
  Object.assign(P,{lvl:stats.lvl,hp:stats.hp,es:stats.es,shield:stats.shield,dead:false,ifr:0,buff:{},ail:{shock:stats.shocked?1:0},charms:[],x:0,z:0});
  env.Z.alvl=threat.level;env.coin=rolls.evade;env.jitter=rolls.jitter;
  env.enemyHitPlayer({fireAdd:threat.fireAdd},threat.rawDamage,threat.element,threat.kind);
  const got=previewEhp(frozen(stats),frozen(threat),frozen(rolls));
  close(got.fromHp,stats.hp-P.hp,'HP loss '+i);
  close(got.fromShield,stats.shield-P.shield,'shield '+i);
  close(got.fromEs,stats.es-P.es,'ES '+i);
  inc++;
}
const oldRandom=Math.random;
let calls=0;Math.random=()=>{calls++;throw Error('Preview touched RNG');};
try{
  for(let i=0;i<1000;i++)assert.deepStrictEqual(previewDamage(warm.stats,warm.skill,warm.target,warm.rolls),warm.got);
  assert.equal(calls,0);
}finally{Math.random=oldRandom;}
const sample={pk:{phys:100},crit:0};
const expected=previewDamage({critM:2},sample,{res:{}}).expectedHit;
assert.ok(Math.abs(expected-100)<1e-10);
assert.equal(previewDamage({forceCrit:true,critM:2},sample,{res:{}},{crit:1,jitter:.5}).hit,200);
assert.equal(previewEhp({hp:100,invulnerable:true},{rawDamage:20}).effectiveHp,null);
console.log(`${out} outgoing and ${inc} incoming snapshots exactly match current executable core; 1000 repeat calls and zero RNG draws.`);
