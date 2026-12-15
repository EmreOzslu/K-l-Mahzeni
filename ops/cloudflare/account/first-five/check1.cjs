
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const bundle=fs.readFileSync(path.join(__dirname,'floor1.js'),'utf8');
const test=new Function('assert',`
const PERSIST=[],XTICK=[],NET={on:false},INV_MAX=2,realFloor=()=>true,guestNet=()=>false,T16=a=>a;
let MODE='play',PANEL=null,saveCount=0,pop=[],made=[];
const makeZone=()=>({kind:'dungeon',floor:1,inter:[],seed:43,alvl:2,enemies:[]});
let Z=makeZone(),P={cls:'sovalye',inv:[{}]};
const seeded=(s,f)=>f(),makeGear=(il,rar,slot)=>{made.push([il,rar,slot]);return {kind:'gear',slot};};
const invCnt=()=>P.inv.length,msg=s=>pop.push(s),sfx=()=>{},save=()=>saveCount++,window={__saveNow(){}};
let oldOpened=0;
function enemyAct(){}
function openGuardChest(o){o.used=true;oldOpened++;}
`+bundle+`
openGuardChest({x:1,z:2});assert.equal(oldOpened,1);assert.equal(Z.inter.length,1);
const item=Z.inter[0]; P.inv.push({});item.act();assert.equal(made.length,0);assert.equal(item.used,false);
P.inv.pop();item.act();item.act();assert.deepEqual(made,[[2,1,'armor']]);assert.ok(P.ashFirstChestReward&&saveCount===1);
Z=makeZone();openGuardChest({x:1,z:2});assert.equal(Z.inter.length,0);
P={cls:'cadi',inv:[]};Z=makeZone();openGuardChest({x:1,z:2});Z.inter[0].act();assert.equal(made[1][2],'helm');assert.equal(P.inv[0].unid,false);
NET.on=true;P={cls:'sovalye',inv:[]};Z=makeZone();openGuardChest({x:1,z:2});assert.equal(Z.inter.length,0);
`);
test(assert);console.log('First floor: real slot compatibility, full bag, unclaimed reward, at-most-once save and co-op exclusion.');
