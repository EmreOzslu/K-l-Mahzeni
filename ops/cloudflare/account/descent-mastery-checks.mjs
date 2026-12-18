import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {ashCreateMastery,ashLesson,ashRetryTip,ashLegionPrize,ashDescentSolo} from './descent-mastery.mjs';
import {observations,frames} from '../../../tools/ash-descent/check.mjs';
function start(cls='sovalye'){
 const g={P:{cls,cds:{s_ezici:2,c_buzhalka:4},eq:{weapon:{}}},MODE:'play',Z:{kind:'dungeon',alvl:4},T:1,
  NET:{},realFloor:()=>true,ashBasicEligible642:()=>true,T16:t=>t,dmgNum:()=>g.count++,count:0};
 const m=vm.runInNewContext([ashDescentSolo,ashCreateMastery,ashLegionPrize,ashRetryTip].join('\n')+
  '\nlet ashClassPrize=false;ashCreateMastery()',g);
 const foe={ail:{}},other={ail:{}};
 function cast(key,...targets){const s={key};m.accept(s);for(const e of targets)m.hit(e,s,1);return s;}
 return {g,m,foe,other,cast};
}
test('line needs two distinct contacts, pays once, either order',()=>{
 for(const reverse of [false,true]){
  const {g,foe,other,cast}=start();
  cast('s_yarma',foe);cast('s_ezici',foe,foe);assert.equal(g.count,0);
  cast('s_ezici',...(reverse?[other,foe]:[foe,other]),foe,other);
  cast('s_yarma',foe);cast('s_kalkan',foe);
  assert.equal(g.P.cds.s_ezici,1.35);assert.equal(g.count,1);
 }
});
test('witch slows only a regular flank, never the boss',()=>{
 const {g,foe,other,cast}=start('cadi'),boss={boss:true,ail:{}};
 cast('c_kivilcim',foe);cast('c_buzhalka',foe,boss,other);
 assert.deepEqual(boss.ail,{});assert.equal(other.ail.cslow,3.2);assert.equal(g.count,1);
});
test('secondary routes refund a running cooldown only',()=>{
 for(const [cls,a,b,key] of [['cadi','c_kivilcim','c_zincir','c_buzhalka'],['sovalye','s_yarma','s_kalkan','s_ezici']]){
  const {g,foe,cast}=start(cls);
  g.P.cds[key]=0;cast(a,foe);cast(b,foe);assert.equal(g.count,0);
  g.P.cds[key]=.5;cast(a,foe);cast(b,foe);assert.equal(g.P.cds[key],.25);
 }
});
test('no stale, remote, dead or cooperative follow-up',()=>{
 for(const change of [g=>g.T+=3,g=>g.Z={...g.Z},g=>g.P.eq.weapon={},g=>g.P.dead=true,g=>g.NET.on=true,g=>g.NET.tg=true,g=>g.NET.cosm=true]){
  const {g,m,foe,cast}=start();
  cast('s_yarma',foe);const s=cast('s_kalkan');m.hit(foe,s,1,false,{remote:true});change(g);m.hit(foe,s,1);
  assert.equal(g.count,0);
 }
});
test('final repeats two lessons once, avoids consecutive duplicate',()=>{
 const pair=['rain','slam'],e={tm:{},d:{pat:pair}};
 assert.equal(ashLesson(e,pair),'rain');e.tm.lessonStep=1;assert.equal(ashLesson(e,pair),'slam');
 e.tm.lessonStep=2;assert.equal(ashLesson(e,pair),undefined);
 e.ph3=1;e.tm.previous277='rain';assert.equal(ashLesson(e,pair),'slam');
 e.tm.lessonStep++;assert.equal(ashLesson(e,pair),'rain');e.tm.lessonStep++;assert.equal(ashLesson(e,pair),undefined);
});
test('unknown death gets no guessed advice',()=>{
 const {g}=start();assert.equal(g.ashRetryTip({k:'unknown'}),'');assert.match(g.ashRetryTip({kind:'proj'}),/dik/);
});
test('one existing loot roll, class filter reset on failure, party unchanged',()=>{
 const {g}=start();g.makeGear=(...args)=>args;
 assert.deepEqual(g.ashLegionPrize(),[5,2,'weapon']);g.makeGear=()=>{throw Error('test');};
 assert.throws(g.ashLegionPrize);assert.equal(vm.runInContext('ashClassPrize',g),false);
 g.NET.on=true;g.makeGear=(...args)=>args;assert.deepEqual(g.ashLegionPrize(),[5,2]);
});
test('synthetic reports expose missing coverage, divergence, duplicate grants and coerced retries',()=>{
 const revision='a'.repeat(40);
 assert.equal(frames([10,20,55,101]).over50,2);
 const r=observations({revision,pairs:[{event:'join',a:{peer:'x'},b:{peer:'y'}}],
  restores:[{event:'during',grant:'x',grants:['x','x'],before:1,after:2}],
  players:[{group:'new',consent:true,id:'a',again:true,voluntary:false}]});
 assert.equal(r.cohorts.new.again,0);assert.ok(r.missing.includes('Android/warm/boss'));
 assert.deepEqual(r.issues,['pair/join','restore/during']);
});
if(process.env.ASH_DESCENT_HTML)test('assembled scripts and actual Three.js skeleton cleanup over 20 transitions',()=>{
 const html=fs.readFileSync(process.env.ASH_DESCENT_HTML,'utf8');
 assert.ok(html.includes("ON.add('hit',ashDescent.hit"));
 for(const [,src] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(src);
 const THREE=createRequire(import.meta.url)('../../../vendor/three-r147/build/three.min.js');
 const FPS17={rigs:[]},dispose=vm.runInNewContext('('+html.match(/function unsk17\(r\)[\s\S]*?FPS17\.rigs\.splice\(i,1\);}/)[0]+')',{THREE,FPS17});
 let freed=0;
 for(let i=0;i<20;i++){
  const skel17=new THREE.Skeleton([new THREE.Bone()]);skel17.computeBoneTexture();
  skel17.boneTexture.addEventListener('dispose',()=>freed++);
  const rig={skel17,sk17:[],s17:[]};FPS17.rigs.push(rig);dispose(rig);dispose(rig);
 }
 assert.equal(freed,20);assert.equal(FPS17.rigs.length,0);
});
import {ashAlternateFamily} from './descent-mastery.mjs';
test('prefer a different viable playstyle without leaving level or class pool',()=>{
 const rows={axe:{7:'A'},mace:{7:'A'},sword:{7:'B'}};
 const pool=[{m:'axe'},{m:'mace'},{m:'sword'}];
 assert.deepEqual(ashAlternateFamily(pool,'axe',rows),[pool[2]]);
 assert.deepEqual(ashAlternateFamily(pool.slice(0,2),'axe',rows),pool.slice(0,2));
});
