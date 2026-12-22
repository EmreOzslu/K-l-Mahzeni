const fs=require('fs'),assert=require('node:assert/strict');
const source=fs.readFileSync(require('node:path').join(__dirname,'floor5.js'),'utf8');
const verify=new Function('assert',`
const PERSIST=[],XTICK=[],XP={},NET={on:false}, ST={maxHp:100}, window={__saveNow(){saves++}};
let saves=0,pan='',calls=0,notices=[],damage=[],ring=[],panel=new Map(),P={x:1,z:2,hp:100,mats:{},cls:'sovalye'};
const e={guard:true,x:0,z:0,aggro:true,act:null,hp:100,max:100,dmg:80,cd:0};
const make=(floor)=>({kind:'dungeon',floor,inter:[],enemies:[e]});
let Z=make(5),MODE='play',PANEL=null;
const T16=a=>a,realFloor=()=>true,tele=o=>damage.push(o),sfx=x=>ring.push(x),msg=x=>notices.push(x),save=()=>saves++,openX=x=>pan=x,closePanel=()=>pan='';
function openGuardChest(x){calls++;x.used=true;}
`+source+`
XTICK[0](.2);assert.equal(damage.length,0);assert.ok(ring.includes('clang'));
e.hp=65;XTICK[0](.2);assert.equal(damage[0].shape,'line');assert.ok(damage[0].dmg<=10&&damage[0].cancelOnDeath);
XTICK[0](.2);assert.equal(damage.length,1);
e.hp=31;XTICK[0](.2);assert.equal(damage[1].shape,'circle');
NET.on=true;Z=make(5);XTICK[0](.2);openGuardChest({x:2,z:3});assert.equal(damage.length,2);assert.equal(Z.inter.length,0);
NET.on=false;Z=make(5);openGuardChest({x:2,z:3});assert.equal(Z.inter.length,1);assert.equal(calls,2);
Z.inter[0].act();assert.equal(pan,'ashFive');const b={dataset:{ashFive:'0'}};XP.ashFive.bind({querySelectorAll:()=>[b]});
b.onclick();b.onclick();assert.equal(P.mats.demir,8);assert.equal(P.ashFiveClaim,true);assert.equal(pan,'');assert.ok(saves&&PERSIST.includes('ashFiveClaim'));
Z=make(5);openGuardChest({x:2,z:3});assert.equal(Z.inter.length,0);
Z=make(6);XTICK[0](.2);assert.equal(damage.length,2);
`);
verify(assert);console.log('floor 5 guard phases, capped telegraphs, coop fallback, first claim, save and other floors passed');
