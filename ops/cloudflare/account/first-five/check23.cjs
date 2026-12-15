const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,n+'.js'),'utf8');
const run2=new Function('assert',`
const realm={w:10,h:8,x:2,y:2,cx:7,cy:6},r0={w:3,h:5,x:0,y:0,cx:1,cy:2},exit={cx:16,cy:6};
const mob={x:5,z:6.4,dead:false,aggro:true,cd:0,flash:0};
let Z={kind:'dungeon',floor:2,rooms:[r0,realm,exit],exitRoom:exit,enemies:[mob]},P={x:5,z:6.2},MODE='play',PANEL=null;
const XTICK=[],NET={on:false},ST={maxHp:100},events=[];
const realFloor=()=>true,T16=a=>a,blocked=()=>false,sfx=()=>{},msg=()=>{},tele=x=>events.push(x),losClear=()=>true;
`+read('floor2')+`
XTICK[1](2.3);assert.equal(events.length,1);assert.ok(events[0].delay>1&&events[0].los545&&events[0].dmg<7);
events[0].onRes();assert.ok(mob.cd>1);
NET.on=true;XTICK[1](12);assert.equal(events.length,1);
NET.on=false;Z.floor=3;XTICK[1](12);assert.equal(events.length,1);
`);
run2(assert);
const run3=new Function('assert',`
const XTICK=[],XP={},ACTS=[{mobs:['g']}],ENEMY={g:{}},NET={on:false};
let P={dead:false},MODE='play',Z,opened='',material=0,spawns=0,baseCalls=0;const btn={dataset:{ashShipment:'risk'}};
const T16=a=>a,closePanel=()=>opened='',openX=k=>opened=k,msg=()=>{},sfx=()=>{},blocked=()=>false,realFloor=()=>true,losClear=()=>true;
const guard={dead:false},spawnEnemy=()=>{spawns++;return guard},dropMat=(k,n)=>{material+=n};
const make=()=>{const it={x:3,z:5,used:false,act(){baseCalls++;if(this.cage.open)this.used=true;}};
const cage={open:false,it};it.cage=cage;
return {zone:{kind:'dungeon',floor:3,act:0,p499:{cages:[cage]},inter:[]},it,cage};};
`+read('middle')+`
let x=make();Z=x.zone;XTICK[1]();x.it.act();assert.equal(baseCalls,1);assert.equal(opened,'');
x.cage.open=true;x.it.act();assert.equal(opened,'ashShipment');
XP.ashShipment.bind({querySelectorAll:()=>[btn]});btn.onclick();assert.equal(spawns,1);x.it.act();assert.ok(!x.it.used);
guard.dead=true;x.it.act();x.it.act();assert.equal(material,3);assert.ok(x.it.used);
x=make();Z=x.zone;NET.on=true;XTICK[1]();x.cage.open=true;x.it.act();assert.equal(spawns,1);
`);
run3(assert);
console.log('Second-floor shelter/guard response and third-floor optional shipment path passed synthetic tests');
