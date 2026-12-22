import test from 'node:test';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('./floor1.js',import.meta.url),'utf8');
function setup({cls='sovalye',lang='tr',worn='',full=false,online=false,floor=1}={}){
 const logs=[],calls=[],slot=cls==='cadi'?'helm':'armor';
 const p={cls,inv:full?[{}]:[],eq:worn?{[slot]:{name:worn}}:{}};
 const z={kind:'dungeon',floor,seed:23,alvl:9,inter:[]},chest={kind:'gchest',used:false,x:5,z:6};
 const c={P:p,Z:z,MODE:'play',PANEL:false,NET:{on:online},XTICK:[],PERSIST:[],INV_MAX:1,realFloor:()=>true,guestNet:()=>online,enemyAct(){},
  T16:(a,b)=>lang==='tr'?a:b,openGuardChest:i=>{i.used=true;return 17;},window:{__saveNow:()=>calls.push('now')},save:()=>calls.push('save'),
  invCnt:()=>p.inv.length,seeded:(seed,f)=>{calls.push(seed);return f();},makeGear:(il,rar,s)=>{calls.push([il,rar,s]);return {kind:'gear',slot:s,il,rar};},
  sfx:s=>calls.push(s),msg:s=>logs.push(s)};
 runInNewContext(source,c);
 assert.equal(c.openGuardChest(chest),17);
 return {p,z,c,chest,logs,calls,slot,fitting:z.inter[0]};
}
for(const [cls,lang,worn,exp] of [
 ['sovalye','tr','<Başlık>','&lt;Başlık&gt; ile karşılaştır'],
 ['cadi','en','Old & "Hood" ','Compare it with Old &amp; &quot;Hood&quot;'],
 ['sovalye','en','','empty slot'],
 ['cadi','tr','','boş yuvaya']
])test([cls,lang,!!worn].join(' '),()=>{
 const x=setup({cls,lang,worn}),eq=JSON.stringify(x.p.eq);
 assert.match(x.fitting.label,cls==='cadi'?/Köz Dikişi|Cinderstitch/:/Ocak Nöbeti|Hearthwatch/);
 x.fitting.act();x.fitting.act();x.c.openGuardChest(x.chest);
 assert.equal(x.z.inter.length,1);assert.equal(x.p.inv.length,1);assert.equal(JSON.stringify(x.p.eq),eq);
 assert.equal(x.p.inv[0].slot,x.slot);assert.ok(x.logs[0].includes(exp));assert.deepEqual(x.calls.slice(1),[[5,1,x.slot],'now','save','pick']);
});
test('bag full keeps reward available and does not save',()=>{
 const x=setup({full:true});x.fitting.act();assert.equal(x.fitting.used,false);assert.equal(x.calls.length,0);
 x.p.inv.pop();x.fitting.act();assert.equal(x.p.inv.length,1);
});
test('online or other floors do not add fittings',()=>{
 for(const opts of [{online:true},{floor:2},{cls:'avci'}])assert.equal(setup(opts).fitting,undefined);
});
test('changing player or zone after opening cannot claim',()=>{
 const x=setup();x.c.P={};x.fitting.act();assert.equal(x.p.inv.length,0);x.c.P=x.p;x.c.Z={};x.fitting.act();assert.equal(x.calls.length,0);
});

test('recovery cue skips winding-up and occluded guards, then shows once',()=>{
 const x=setup();
 x.p.x=0;x.p.z=0;
 const guard=(x,extra)=>({guard:true,act:'strike',x,z:0,actT:.5,actDur:1,hitDone:true,...extra});
 x.z.enemies=[guard(1,{hitDone:false}),guard(2),guard(3,{actT:.97}),guard(6)];
 x.c.losClear=(_x,_z,ex)=>ex!==2;
 const tick=x.c.XTICK[0];
 tick(.13);assert.equal(x.logs.length,0);
 x.z.enemies.push(guard(4));x.c.PANEL=true;tick(.13);assert.equal(x.logs.length,0);
 x.c.PANEL=false;tick(.13);tick(.13);
 assert.equal(x.logs.length,0);
});
test('recovery does not raise an unsolicited toast in solo or shared play',()=>{
 for(const online of [true,false]){
  const x=setup({cls:'cadi',lang:'en',online});
  Object.assign(x.p,{x:0,z:0});x.z.enemies=[{guard:true,act:'strike',x:2,z:1,actT:.5,actDur:1,hitDone:true}];
  x.c.XTICK[0](.13);assert.equal(x.logs.length,0);
  x.c.losClear=()=>true;x.c.XTICK[0](.13);
  assert.deepEqual(x.logs,[]);
 }
});

test('in-world inlay has class silhouette, soft opacity and one-shot disposal',()=>{
 for(const cls of ['sovalye','cadi']){
  const x=setup({cls});const made=[],disposed=[];
  class Shape {constructor(){this.ops=[];this.holes=[];}moveTo(...p){this.ops.push(p);}lineTo(...p){this.ops.push(p);}closePath(){}}
  class Geo {constructor(shape){this.shape=shape;}dispose(){disposed.push('geo');}}
  class Mat {constructor(opts){Object.assign(this,opts);}dispose(){disposed.push('mat');}}
  class Mesh {constructor(geometry,material){Object.assign(this,{geometry,material,rotation:{},position:{set(...p){this.at=p;}}});made.push(this);}}
  x.c.THREE={Shape,Path:Shape,ShapeGeometry:Geo,MeshBasicMaterial:Mat,Mesh};
  x.z.group={add(m){m.parent=this;},remove(m){m.parent=null;}};
  Object.assign(x.p,{x:0,z:0});x.c.losClear=()=>true;
  const guard={guard:true,act:'strike',x:2,z:1,actT:.5,actDur:1,hitDone:true};
  x.z.enemies=[guard];const tick=x.c.XTICK[0];tick(.13);
  assert.equal(made.length,1);assert.equal(made[0].geometry.shape.ops.length,cls==='cadi'?3:4);
  assert.equal(made[0].material.opacity,.18);assert.equal(made[0].material.depthWrite,false);
  guard.z=2;tick(.01);assert.deepEqual(made[0].position.at,[2,.038,2]);
  if(cls==='cadi')x.c.PANEL=true;else x.c.losClear=()=>false;
  tick(.13);tick(.13);
  assert.deepEqual(disposed,['geo','mat']);assert.equal(made[0].parent,null);
  assert.equal(made.length,1);
 }
});

test('arrival and nearby equipment remain quiet; explicit fitting is the only message',()=>{
 const x=setup();
 Object.assign(x.p,{x:0,z:0});
 x.z.enemies=[];x.z.ground=[{x:1,z:1,it:{kind:'gear'}}];
 for(let i=0;i<70;i++)x.c.XTICK[0](.13);
 assert.deepEqual(x.logs,[]);
 x.fitting.act();assert.equal(x.logs.length,1);
 assert.match(x.logs[0],/boş yuvaya/);
});
test('existing guide advances on real-action events in order and yields to escape and skip',()=>{
 const enemy={hp:100,x:2,z:0,act:'strike',actT:.1,actDur:.8,hitDone:false};
 const guard={...enemy,guard:true};const handlers={}, P={load:['a','b'],kills:0,x:0,z:0};
 let made=null;const c={skillInst:key=>({key}),useSkill(i){made=c.skillInst(P.load[i]);return true;},P,Z:{kind:'dungeon',floor:1,enemies:[enemy,guard],inter:[]},MODE:'play',PANEL:false,NET:{on:false},SET:{},XTICK:[],PERSIST:[],REH96:{next:0},realFloor:()=>true,enemyAct(){},openGuardChest(){},rehBox96:k=>k,rehGoal96(){},dev131:()=>'ptr',tch131:()=>true,L96:a=>a,losClear:()=>true,ON:{add:(ev,f)=>{handlers[ev]=f;}}};
 runInNewContext(source,c);
 const show=()=>c.rehBox96('guard:ptr');
 const hit=(i,e=enemy,dmg=1)=>{c.useSkill(i);handlers.hit(e,made,dmg);};
 assert.equal(c.rehBox96('attack:ptr'),'attack:ptr');
 hit(1);P.rehContact96=1;
 assert.match(show(),/^jackBasic/);
 hit(0,guard);hit(0,enemy,0);handlers.hit(enemy,{key:'a'},1);
 assert.match(show(),/^jackBasic/);
 hit(0);assert.match(show(),/^jackDodge/);
 enemy.hitDone=true;handlers.roll();assert.match(show(),/^jackDodge/);
 enemy.hitDone=false;c.losClear=()=>false;handlers.roll();assert.match(show(),/^jackDodge/);
 c.losClear=()=>true;handlers.roll();assert.match(show(),/^jackSkill/);
 hit(0);assert.match(show(),/^jackSkill/);
 assert.equal(c.rehBox96('portal:ptr'),'portal:ptr');
 P.reh96=1;assert.equal(show(),'guard:ptr');P.reh96=0;
 hit(1);assert.equal(show(),'guard:ptr');
});
