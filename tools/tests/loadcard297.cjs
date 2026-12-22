const vm=require('vm'),assert=require('node:assert/strict'),fs=require('fs');
let frame=[],micro=[],timers=new Map(),id=0,now=0,sideways=false,damage=0,frames=0,trans=[];
const n=()=>({hidden:true,textContent:'',style:{removeProperty(){},setProperty(){}},addEventListener(){},setAttribute(){},focus(){},dataset:{}});
function node(){const cc=Array.from({length:5},n);cc[4].lastElementChild=n();return {...n(),lastElementChild:{children:cc}}}
const body={append(c){ctx.card=c}},doc={hidden:false,createElement:node,body,addEventListener(){}};
const ctx=vm.createContext({console,document:doc,MODE:'play',P:{x:0,z:0},Z:{kind:'town'},DZ:{floor:1},NET:{on:false},TOWN:null,GFX69:{lost:false},FGOV:{grace:0},SET:{},last:0,ACTS:[{n:'Crypt'}],FLOORS_PER_ACT:50,MAXFLOOR:50,SLOT:0,INP:{},IBUF:{i:9},
 K21:{go:0,cinOn:false,cx:0,cz:0,cage:{}},T16:(tr,en)=>tr,landscapeBlock87:()=>sideways,clamp:(x,a,b)=>Math.max(a,Math.min(x,b)),floorAct:()=>0,floorFF:f=>f,Image:class{},
 classPlayable406:(c)=>c==='sovalye'||c==='cadi',startGame(p,fresh){trans.push([p.cls,fresh]);ctx.MODE='play';ctx.P=p;},
 loop:(t)=>{frames++},enemyHitPlayer:()=>{damage++},pwarp(fn){setTimeout(fn,520)},goTown(){ctx.pwarp(()=>trans.push('town'))},returnToDungeon(){trans.push('back')},enterFloor(f){if(ctx.cage)ctx.K21.desc={run(){trans.push(f)}};else trans.push(f)},releaseGfx69(){},performance:{now:()=>now},addEventListener(){},msg(){},queueMicrotask:x=>micro.push(x),requestAnimationFrame:x=>frame.push(x),setTimeout:(x,n)=>{const at=now+n;timers.set(++id,{x,at});return id},clearTimeout:i=>timers.delete(i)});
ctx.TOWN=ctx.Z;
vm.runInContext(fs.readFileSync('src/js/x/297_yukleme.js','utf8'),ctx);
const step=()=>frame.splice(0).forEach(fn=>fn(now)), after=()=>micro.splice(0).forEach(fn=>fn());
const advance=dt=>{now+=dt;for(let [i,t] of timers)if(t.at<=now){timers.delete(i);t.x()}};
ctx.enterFloor(1);ctx.enterFloor(2);assert.deepEqual(trans,[]);after();assert.equal(ctx.card.hidden,false);
ctx.loop(now);ctx.enemyHitPlayer();assert.equal(frames,0);assert.equal(damage,0);step();step();advance(3149);assert.deepEqual(trans,[]);advance(1);assert.deepEqual(trans,[1]);assert.equal(ctx.card.hidden,true);
ctx.NET.on=true;ctx.enterFloor(3);assert.deepEqual(trans,[1,3]);assert.equal(ctx.card.hidden,true);
ctx.NET.on=false;ctx.cage=true;ctx.K21.cinOn=true;ctx.enterFloor(4);assert.equal(ctx.card.hidden,true);assert.ok(ctx.K21.desc);
const run=ctx.K21.desc.run;ctx.K21.desc=null;run();after();assert.equal(ctx.card.hidden,false);step();step();advance(3150);assert.deepEqual(trans,[1,3,4]);assert.equal(ctx.card.hidden,true);
ctx.K21.cinOn=false;ctx.Z={kind:'dungeon'};ctx.goTown();after();step();step();advance(3150);assert.equal(trans.at(-1),'town');assert.equal(ctx.P.ifr,1.4);
ctx.cage=false;ctx.enterFloor(5);after();step();step();advance(800);sideways=true;ctx.loop(now);advance(5000);assert.equal(ctx.card.hidden,false);assert.equal(trans.at(-1),'town');sideways=false;ctx.loop(now);step();step();advance(3149);assert.equal(ctx.card.hidden,false);advance(1);assert.equal(trans.at(-1),5);assert.equal(ctx.card.hidden,true);
ctx.loop(now-1200);assert.equal(ctx.last,now-1200);
console.log('PASS stale rAF rebased, landscape suspend/return, no second portal wipe, solo blocks damage and loop, duplicate ignored, 3150 ms hold, coop synchronous bypass, cage callback wraps once');

ctx.MODE='create';ctx.P={cls:'sovalye'};ctx.startGame({cls:'avci'},true);
assert.deepEqual(trans.at(-1),['avci',true]); // invalid class stays in the native handler
ctx.MODE='create';const p={cls:'cadi'};ctx.startGame(p,true);ctx.startGame({cls:'sovalye'},true);after();
assert.equal(ctx.card.hidden,false);assert.equal(ctx.card.dataset.start,'1');
assert.equal(ctx.card.lastElementChild.children[0].textContent,'Yeni oyun');
step();step();advance(4000);ctx.loop(now);assert.match(ctx.card.lastElementChild.children[2].textContent,/Kat Bekçisi/);
doc.hidden=true;ctx.loop(now);advance(12000);assert.equal(ctx.MODE,'create');
doc.hidden=false;ctx.loop(now);step();step();advance(7999);assert.equal(ctx.MODE,'create');advance(1);
assert.deepEqual(trans.at(-1),['cadi',true]);assert.equal(ctx.card.hidden,true);
ctx.MODE='title';ctx.startGame({cls:'sovalye'},false);after();assert.equal(ctx.card.lastElementChild.children[0].textContent,'Kayıttan devam');
step();step();advance(11999);assert.equal(ctx.MODE,'title');advance(1);
assert.deepEqual(trans.at(-1),['sovalye',false]);assert.equal(ctx.card.hidden,true);
console.log('PASS new and saved starts: 12 visible seconds, rotating tips, duplicate suppression and pause/resume');

const count=trans.length;
ctx.enterFloor(6);after();assert.equal(ctx.card.hidden,false);
advance(6751); // renderer never paints / requestAnimationFrame is not delivered
assert.equal(ctx.card.hidden,true);assert.equal(trans.length,count);
step();step();assert.equal(trans.length,count); // late callbacks cannot commit
ctx.enterFloor(6);after();step();step();advance(3150);assert.equal(trans.at(-1),6);
ctx.enterFloor(7);after();ctx.SLOT=1;ctx.loop(now);
assert.equal(ctx.card.hidden,true);assert.equal(trans.at(-1),6);step();step();advance(7000);assert.equal(trans.at(-1),6);
console.log('PASS lost paint retires the card without changing zones; late callbacks stale; retry succeeds; changed slot releases controls');
