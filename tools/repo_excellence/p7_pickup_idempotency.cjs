'use strict';
/* Real ground pickup, disposal, bulk pickup, counters, companion overflow.
 * Synthetic geometry/audio and generated fixture items, no live account. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../..'),read=p=>fs.readFileSync(path.join(root,'src/js',p),'utf8');
const span=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,a);return s.slice(i,j);};
const native=span(read('oynanis/08_events.js'),'function removeGround(','/* Sınır dışındaki etiket');
const counter=span(read('arayuz/09_ui.js'),'function invCnt()','let itabOk=');
const all=span(read('arayuz/09c_icons.js'),'function pickAll()','\n');
const summary=span(read('x/121_ozet.js'),'/* eşya ve küre sayımı */','/* çıkış: ana menü');
const companion=read('x/723_yoldas.js');
function rig(seed){
 let rng=seed>>>0,draws=0;const counts={group:0,mat:0,geo:0,label:0,particle:0},messages=[];
 const random=()=>{draws++;rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/2**32;},R=(a,b)=>a+(b-a)*random(),chance=x=>random()<x;
 const user={cls:'sovalye',x:0,z:0,dead:false,hp:25,mp:10,gold:100,cur:{},mats:{},inv:[],eq:{},fullWarn:0,merc:'dora'};
 const zone=()=>({kind:'dungeon',floor:1,ground:[],allies:[{merc:'dora'}],group:{remove(){counts.group++;}}});
 const create=(id,props)=>{
  const o={id,x:.1,z:.1,t:.4,g:{position:{x:.1,y:0,z:.1},userData:{},children:[{rotation:{y:0}}],traverse(fn){fn({userData:{own:true},material:{dispose(){counts.mat++;}},geometry:{dispose(){counts.geo++;}}});}},el:{remove(){counts.label++;}},...props};return o;
 };
 const item=(id,kind='gear',rar=0)=>({kind:'item',it:{id,name:'Fixture '+id,kind,rar,unid:false,slot:'armor',mods:[]}});
 const C=vm.createContext({P:user,Z:zone(),SET:{pick:2},ST:{maxHp:100,maxMp:80,asp:{}},INV_MAX:3,CHARM_MAX:2,
  PERSIST:[],XTICK:[],ON:{add(){}},XP:{tav:{html(){return'';}}},MERCS:{dora:{n:'Dora'}},MODE:'play',TOWN:{},OZ121:{it:0,cu:0,best:null},
  acik710:()=>true,T16:(a,b)=>a,killAlly(){},msg:x=>messages.push(x),sfx(){},upToast(){},rarCls:()=>'',esc:String,labelText:it=>it.name,isUpgrade:()=>0,
  CURR:{wis:{n:'Wisdom'}},MATS:{demir:{c:'#111',n:'Iron'}},dmgNum(){},sparks(){},buff(){},dist:(a,b,x,z)=>Math.hypot(a-x,b-z),C_MY:[],PA:{emit(){counts.particle++;}},R,chance,carp08(){throw Error('No airborne fixture');},
  plainLoot08:new WeakMap()});
 vm.runInContext(counter+'\n'+native+'\n'+all+'\n'+summary+'\n'+companion,C);
 const run=code=>vm.runInContext(code,C);
 const snapshot=()=>JSON.parse(JSON.stringify({P:C.P,OZ:C.OZ121,ground:C.Z.ground.map(o=>o.id),counts,draws,rng}));
 return {C,run,create,item,snapshot,zone,messages};
}
function mixed(seed,path,duplicate){
 const e=rig(seed),{C,run,create,item}=e;
 C.refs=[
  create('gear',item(1,'gear',5)),create('charm',item(2,'charm',1)),create('support',item(3,'support',1)),
  create('cur',{kind:'cur',ck:'wis'}),create('material',{kind:'mat',mk:'demir',n:7}),
  create('gold',{kind:'gold',n:31}),create('life',{kind:'orb',ot:'life'}),create('mana',{kind:'orb',ot:'mana'})
 ];
 C.Z.ground=C.refs.slice();
 if(path==='manual')run('for(const o of refs)pickup(o,true)');
 else if(path==='auto')run('updatePickups(1/60)');
 else run('pickAll()');
 if(duplicate)run('for(const o of refs){pickup(o,true);pickup(o,false)};updatePickups(1/60);pickAll();pickAll()');
 const r=e.snapshot();assert.equal(r.ground.length,0);assert.equal(r.P.inv.length,3);
 assert.equal(new Set(r.P.inv.map(x=>x.id)).size,3);
 assert.deepEqual(r.P.inv.map(x=>x.id).sort(),[1,2,3]);
 assert.deepEqual(r.P.cur,{wis:1});assert.deepEqual(r.P.mats,{demir:7});assert.equal(r.P.gold,131);
 assert.equal(r.P.hp,47);assert.equal(r.P.mp,30);
 assert.equal(r.OZ.it,3);assert.equal(r.OZ.cu,1);
 assert.deepEqual([r.counts.group,r.counts.mat,r.counts.geo,r.counts.label],[8,8,8,8]);
 return r;
}
function overflow(seed,duplicate){
 const e=rig(seed),{C,run,create,item}=e;
 C.P.inv=[100,101,102].map(id=>item(id).it);
 C.refs=Array.from({length:9},(_,i)=>create('carry'+i,item(i+1)));
 C.Z.ground=C.refs.slice();
 if(duplicate)run('for(const o of refs){pickup(o,true);pickup(o,true)}');
 else run('for(const o of refs)pickup(o,true)');
 const first=e.snapshot();
 assert.equal(first.P.inv.length,3);assert.deepEqual(first.P.yol723.c.map(it=>it.id),[1,2,3,4,5,6,7,8]);
 assert.deepEqual(first.ground,['carry8']);
 assert.deepEqual([first.counts.group,first.counts.mat,first.counts.geo,first.counts.label],[8,8,8,8]);
 // New zone contains new object with same item id. Stale old object must not
 // consume it or credit companion; after freeing bag, new object succeeds once.
 const stale=C.refs[8],next=e.zone(),fresh=create('new-zone',item(9));
 next.ground=[fresh];C.Z=next;C.stale=stale;C.fresh=fresh;C.P.inv.pop();
 run('pickup(stale,true)');assert.equal(C.Z.ground[0],fresh);assert.equal(C.P.inv.length,2);
 run(duplicate?'pickup(fresh,true);pickup(fresh,true)':'pickup(fresh,true)');
 const final=e.snapshot();assert.equal(final.ground.length,0);assert.equal(final.P.inv.length,3);assert.equal(final.P.inv[2].id,9);
 assert.equal(final.P.yol723.c.length,8);assert.equal(final.counts.group,9);
 return {first,final};
}
let cases=0,resources=0,draws=0,dispose=0;
for(let seed=0;seed<32;seed++){
 for(const p of ['manual','auto','bulk']){
  const single=mixed(seed,p,false),dup=mixed(seed,p,true);
  assert.deepEqual(single,dup,p+' seed '+seed);cases++;resources+=8;draws+=dup.draws;dispose+=dup.counts.group;
 }
 const one=overflow(seed,false),again=overflow(seed,true);assert.deepEqual(one,again,'overflow seed '+seed);
 cases++;resources+=9;draws+=again.final.draws;dispose+=again.final.counts.group;
}
console.log(JSON.stringify({seededCases:cases,deliveredObjects:resources,sceneRemovals:dispose,randomDraws:draws,exactDuplicateResourceAndDisposalParity:true,oldZoneIsolation:true,companionCap:8}));
