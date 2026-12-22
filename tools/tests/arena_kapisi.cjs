const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const p=process.argv[2]||'.';
const code=fs.readFileSync(p+'/src/js/oynanis/57_bossroom.js','utf8');
const wave=fs.readFileSync(p+'/src/js/x/499_kat_tasarimi.js','utf8');
const make=()=>({arena:{x:15.5,z:15.5,r:7},W:31,H:31,grid:new Uint8Array(961),lordArena:0,
 kind:'dungeon',group:{add(){},remove(){}},enemies:[],boss:true,bossOn:1,act:0,floor:5});
const p1={x:14.5,z:14.5,dead:false};
let now=1000,cards=0,spawns=0,exits=0,loot=0,map;
const j={NET:{on:false,host:true,peers:[]},P:p1,Z:null,MODE:'play',MAXFLOOR:250,XTICK:[],performance:{now:()=>now},
 THREE:{MeshStandardMaterial:class{dispose(){}},Mesh:class{constructor(){this.position=this.scale={set(){}};}}},RG:{box:{}},
 document:{body:{classList:{toggle(){}},appendChild(){}},createElement(){return {style:{setProperty(){}},classList:{add(){}}};},getElementById(){}},
 T16:a=>a,esc:a=>a,dist:(x,y,a,b)=>Math.hypot(x-a,y-b),sfx(){},banner(){},hitstop(){},shake(){},flashFx(){},cine(){},setTimeout(){},msg(){},
 bossRoomCard(){cards++;},respawn(){},LD_ARCH:{k:{n:'Test'}},BOSS:{test:{n:'Patron'}},ACTS:[{boss:'test',n:'Test'}],
 lordSpawn(z){spawns++;z.lord.e={x:15.5,z:15.5,dead:false};},addExit(){exits++;return {};}};
vm.createContext(j);vm.runInContext(code,j);
vm.runInContext(wave.slice(wave.indexOf(' function waveCanSeal499'),wave.indexOf(' // The normal after() timer')),j);
j.bossCard=()=>{cards++;};
const tick=(ms=100)=>{now+=ms;for(const f of j.XTICK)f(ms/1000);};
let count=0;
function fresh(){
 j.NET.on=false;j.NET.host=true;j.NET.peers=[];p1.x=14.5;p1.z=14.5;p1.dead=false;
 const z=j.Z=map=make();z.bossE={x:17.5,z:15.5,dead:false};count++;return z;
}
{
 const z=fresh();p1.x=4.5;tick();assert.equal(z.sealed,undefined);assert.equal(p1.x,4.5);
}
{
 const z=fresh();z.bossE.x=5.5;tick();assert.equal(z.sealed,undefined);
 assert.equal(z.grid.reduce((s,k)=>s+k,0),0,'candidate must not scribble on the map');
}
{
 const z=fresh();p1.x=8.45;p1.z=15.5;assert.equal(j.bossSeal(z),false,'threshold is not a safe seal');
}
{
 const z=fresh();for(let y=0;y<31;y++)z.grid[y*31+16]=1;
 tick();assert.equal(z.sealed,undefined,'inside the radius is not proof of a path');
}
{
 const z=fresh();tick();assert.ok(z.sealed.length>0);const prev=cards;tick();assert.equal(cards,prev);
 p1.x=4.5;tick(350);assert.equal(z.sealed,null);assert.equal(p1.x,4.5,'do not teleport the player');
 assert.equal(z.bossE.dead,false);assert.equal(z.sealRecover57,1);p1.x=15.5;tick(450);assert.equal(z.sealed,null,'no repeated closing after rescue');
}
{
 const z=fresh();tick();z.bossE.x=5.5;tick(350);assert.equal(z.sealed,null);assert.equal(z.bossE.x,5.5);assert.equal(z.bossE.dead,false);
}
{
 const z=fresh();tick();z.bossE.ltot=[{x:4.5,z:15.5,dead:false}];tick(350);assert.equal(z.sealed,null);
}
{
 const z=fresh();tick();p1.dead=true;tick();assert.equal(z.sealed,null);
}
{
 const z=fresh();tick();j.NET.on=true;j.NET.peers=[{}];tick();assert.equal(z.sealed,null);assert.equal(z.bossE.dead,false);
}
{
 const z=fresh();j.NET.on=true;j.NET.host=false;j.NET.peers=[{}];tick();assert.equal(z.sealed,undefined);
}
{
 const z=fresh();z.lordArena=1;delete z.bossE;z.lord={x:15.5,z:15.5,L:{n:'Lord',k:'k',c:1}};z.lordWait=1;
 j.NET.on=true;j.NET.host=true;j.NET.peers=[{}];
 tick();const pre=spawns,preExit=exits;tick(1700);assert.equal(spawns,pre+1);
 assert.equal(z.sealed,undefined);tick(2800);assert.equal(exits,preExit,'no exit for a live lord');
 z.lord.dead=true;z.lord.e.dead=true;tick();tick(2600);tick(50);
 assert.equal(exits,preExit+1,'exactly one exit after lord falls, even if never sealed');
}
const rec=[];const room={x:10,y:10,w:12,h:12};const o={r:room,i:0,op:[{x:10,y:14}]};
Object.assign(j,{S:{},blocked:(x,y,r)=>!j.sealFits57(j.Z,null,x,y,r),guestNet:()=>false,
 inR:(r,x,y,m)=>x>r.x+m&&x<r.x+r.w-m&&y>r.y+m&&y<r.y+r.h-m,
 T:a=>a,setSeal(o,on){j.S.seal=on?{o}:null;},send(p){rec.push(p);},reward(){loot++;},
 fam:()=>['mob'],partyN:()=>1,pick:x=>x[0],chance:()=>false,randIn:()=>({x:16.5,z:16.5}),bigMsg(){},smoke(){},
 spawnEnemy(z,t,x,y){if(j.failSpawn)return null;let e={x,z:y,dead:false};z.enemies.push(e);return e;},P:p1});
function wf(){const z=fresh();z.p499={gd:0};j.S={};j.failSpawn=false;rec.length=0;loot=0;return z;}
{
 wf();p1.x=7.5;j.startWave(o,'kapan');assert.equal(j.S.wv.closed,false);j.waveTick(1.21);assert.equal(j.S.wv.w,1);
 assert.equal(j.S.wv.L.length,5);assert.equal(loot,0);
}
{
 const z=wf();j.startWave(o,'kapan');assert.equal(j.S.wv.closed,true);
 j.waveTick(1.21);const e=j.S.wv.L[0];e.x=9.5;
 j.waveTick(.31);assert.equal(j.S.seal,null);assert.equal(j.S.wv.w,1);assert.equal(loot,0);assert.ok(rec.some(m=>m.o==='ws'&&m.on===0&&!m.won));
 j.waveTick(60);assert.equal(j.S.wv.w,1,'elapsed time does not waive kills');
 const judge=()=>{j.S.wv.L.forEach(e=>e.dead=true);j.waveTick(1.1);};
 judge();judge();judge();assert.equal(j.S.wv,null);assert.equal(loot,1);
}
{
 const z=wf();j.startWave(o,'kapan');j.waveTick(1.21);z.enemies.shift();j.waveTick(.3);
 assert.equal(j.S.wv,null);assert.equal(j.S.seal,null);assert.equal(loot,0);
}
{
 wf();j.startWave(o,'kapan');j.failSpawn=true;j.waveTick(1.21);assert.equal(j.S.wv,null);assert.equal(loot,0);
}
{
 wf();j.NET.on=true;j.NET.host=true;j.NET.peers=[{}];j.startWave(o,'kapan');assert.equal(j.S.wv.closed,false);assert.equal(j.S.seal,undefined);
}
console.log('Arena gate:',count,'fixtures passed (doors, targets, party, death, waves and victory).');


// Test-only optional property lane. Install fast-check@4.3.0 outside the game bundle;
// pass FAST_CHECK_MODULE=/absolute/path/to/node_modules/fast-check/lib/cjs/fast-check.js.
if(process.env.FAST_CHECK_MODULE){
 const path=require('node:path');assert.ok(path.isAbsolute(process.env.FAST_CHECK_MODULE));
 const fc=require(process.env.FAST_CHECK_MODULE);
 const standard={seed:0xA5B010,numRuns:600};
 const interior=fc.record({px:fc.integer({min:13,max:15}),pz:fc.integer({min:13,max:17}),
  bx:fc.integer({min:17,max:18}),bz:fc.integer({min:13,max:17})});
 const set=(z,a)=>{p1.x=a.px+.5;p1.z=a.pz+.5;z.bossE.x=a.bx+.5;z.bossE.z=a.bz+.5;};
 const emptyCounters=()=>[spawns,exits,loot];
 fc.assert(fc.property(interior,fc.constantFrom('player','boss','totem','path','party','guest'),(a,blocker)=>{
  const z=fresh();set(z,a);
  if(blocker==='player')p1.x=4.5;
  if(blocker==='boss')z.bossE.x=4.5;
  if(blocker==='totem')z.bossE.ltot=[{x:4.5,z:15.5,dead:false}];
  if(blocker==='path')for(let y=0;y<z.H;y++)z.grid[y*z.W+16]=1;
  if(blocker==='party'){j.NET.on=true;j.NET.peers=[{}];}
  if(blocker==='guest'){j.NET.on=true;j.NET.host=false;}
  const old=Uint8Array.from(z.grid), counters=emptyCounters();
  assert.equal(j.bossSeal(z),false,blocker);
  assert.deepEqual(z.grid,old);
  assert.deepEqual(emptyCounters(),counters);
  assert.equal(z.bossE.dead,false);
 }),standard);
 fc.assert(fc.property(interior,fc.constantFrom('player','boss','totem','death','peer'),fc.integer({min:300,max:1250}),(a,disruption,elapsed)=>{
  const z=fresh();set(z,a);
  const old=Uint8Array.from(z.grid), counters=emptyCounters();
  tick();assert.ok(z.sealed?.length,'open arena should seal');
  if(disruption==='player')p1.x=4.5;
  if(disruption==='boss')z.bossE.x=4.5;
  if(disruption==='totem')z.bossE.ltot=[{x:4.5,z:15.5,dead:false}];
  if(disruption==='death')p1.dead=true;
  if(disruption==='peer'){j.NET.on=true;j.NET.peers=[{}];}
  const before=[p1.x,p1.z,z.bossE.x,z.bossE.z];
  tick(elapsed);
  assert.deepEqual([p1.x,p1.z,z.bossE.x,z.bossE.z],before,'rescue does not move either character');
  assert.equal(z.sealed,null,disruption);
  assert.deepEqual(z.grid,old);
  assert.deepEqual(emptyCounters(),counters);
  assert.equal(z.bossE.dead,false);
  assert.equal(z.sealRecover57,1);
  set(z,a);p1.dead=false;delete z.bossE.ltot;j.NET.on=false;j.NET.peers=[];
  tick(375);assert.equal(z.sealed,null,'no second seal after recovering');
 }),{...standard,seed:standard.seed+1});
 console.log('Arena property probes: 1200 seeded cases, no teleport or automatic victory assumptions.');
}
