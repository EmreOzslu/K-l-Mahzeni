const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
let now=1,visible=false,base=0;
const events={},guard={guard:true},chest={kind:'gchest',hidden:true},door={hidden:true};
const env={T16:(a,b)=>b,acik710:()=>true,ON:{add:(k,f)=>events[k]=f},rehTick96(){base++;},
 rehBox96(){visible=true;},rehShow96:b=>{visible=b;},rehGoal96(){},rehLive96:()=>true,
 P:{load:['base','fire'],cds:{},mp:25,x:1,z:0},MODE:'play',SET:{},NET:{},Z:{kind:'dungeon',floor:2,inter:[chest],exitIt:door,enemies:[guard],tele:[]},
 REH96:{},realFloor:()=>true,BOON_OPEN:false,PANEL:null,DLG:{},MAP114:{},document:{querySelector:()=>null},
 performance:{now:()=>now},dev131:()=> 'pad',nearestInter:()=>env.near,YON965:{valid:o=>o.risk},
 ST:{costMul:1},SKILLS:{fire:{cost:5}},CONFP:null};
env.REH96.owner=env.P;
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../../src/js/x/1070_sefer.js'),'utf8')+';this.S=SEFER1070.S',env);
function check(id){env.rehTick96();assert.equal(env.S.lesson,id);assert.ok(visible);}
check('guard');now=13000;env.rehTick96();assert.ok(!visible);
Object.assign(guard,{x:0,z:2,aggro:true});check('skill');
events.skill(0);assert.ok(!env.S.skill);events.skill(1);assert.ok(env.S.skill);
env.Z.tele.push({risk:true});check('roll');events.roll();env.rehTick96();assert.ok(!visible);
chest.hidden=false;check('chestfalsefalse');env.near=chest;check('chesttruefalse');
chest.used=true;door.hidden=false;env.near=door;check('doortruefalse');
env.CONFP={it:door,t:now};check('doortruetrue');
env.PANEL='set';env.rehTick96();assert.ok(!visible);
env.PANEL=null;env.Z.floor=3;env.rehTick96();assert.equal(base,1);
console.log('Astra · floor 2 practice, timeout, chest, exit and hand-off OK');
