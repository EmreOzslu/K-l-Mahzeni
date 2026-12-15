const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'src/js/oynanis/57_bossroom.js','utf8');
const events=[],nodes=new Set(),classes=new Set(),timers=[];let now=10,spawns=0,exits=0,builds=0;
const player={x:25,z:25,dead:false},town={kind:'town'};
const doc={
 body:{appendChild(o){nodes.add(o);},classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),toggle(k,on){on?classes.add(k):classes.delete(k);}}},
 getElementById:k=>[...nodes].find(o=>o.id===k),
 createElement:()=>({style:{setProperty(){}},classList:{add(){}},remove(){nodes.delete(this);}})
};
const group=()=>({add(){},remove(){}}), l={L:{n:'Lord',k:'h',c:0x123456}};
const map=()=>({kind:'dungeon',act:0,floor:5,ff:5,seed:9,alvl:2,arena:{x:25,z:25,r:12},grid:new Uint8Array(2500).fill(1),W:50,H:50,group:group(),lord:{...l,x:25.5,z:25.5}});
const z=map();z.lordArena=1;z.lordWait=1;
for(let y=6;y<44;y++)for(let x=6;x<44;x++)z.grid[y*50+x]=0;
class Mesh{constructor(){this.position={set(){}};this.scale={set(){}};}}
const fixture={NET:{on:false,host:true,peers:[]},RG:{box:{}},THREE:{Mesh,MeshStandardMaterial:class{dispose(){}}},document:doc,performance:{now:()=>now},Z:z,P:player,DZ:z,MODE:'play',MAXFLOOR:250,XTICK:events,
 LD_ARCH:{h:{n:'Hüküm'}},ACTS:[{n:'Kül Mahzeni'}],BOSS:{},sfx(){},flashFx(){},banner(){},hitstop(){},cine(){},shake(){},
 esc:x=>x,T16:a=>a,msg(){},dist:(a,b,x,y)=>Math.hypot(a-x,b-y),
 setTimeout:(cb,ms)=>timers.push([now+ms,cb]),lordSpawn(a){spawns++;a.lord.e={dead:false,x:a.lord.x,z:a.lord.z};},
 addExit(){exits++;return {};},switchZone(k){fixture.Z=k;},respawn(){},disposeZone(){},setAmbience(){},
 seeded:(x,fn)=>fn(),genDungeon(){},decorate(){},buildTiles(){},newZone(){builds++;const a=map();a.start={x:25,z:25};return a;}
};
vm.createContext(fixture);vm.runInContext(src,fixture);
function tick(ms){now+=ms;for(let i=0;i<timers.length;){if(timers[i][0]<=now){const q=timers.splice(i,1)[0];q[1]();}else i++;}for(const fn of events)fn(.016);}
tick(16);assert.equal(spawns,0);
fixture.switchZone(town);tick(1700);assert.equal(spawns,0);const clearTown=!classes.has('bossroom');
fixture.switchZone(z);tick(16);
assert(clearTown&&classes.has('bossroom'));assert.equal(spawns,1);tick(16);assert.equal(spawns,1);
z.lord.e.dead=z.lord.dead=true;tick(16);assert.equal(exits,0);
fixture.switchZone(town);tick(2600);assert.equal(exits,0);fixture.switchZone(z);tick(16);assert.equal(exits,1);
tick(400);assert.equal(exits,1);
let source=map();fixture.switchZone(source);fixture.bossRoomEnter(source);fixture.bossRoomEnter(source);
fixture.switchZone(town);tick(300);assert.equal(builds,0);
fixture.switchZone(source);fixture.bossRoomEnter(source);fixture.bossRoomEnter(source);tick(300);assert.equal(builds,1);
console.log('Boss room: town-away spawn and exit retained; repeated door input and stale wipe guarded');
