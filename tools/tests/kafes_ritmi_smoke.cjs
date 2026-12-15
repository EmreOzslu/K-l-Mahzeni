const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||'src/js/x/598_kafes_ritmi.js','utf8');
function model(keys,override={}){
 let normal=0,ring=0,out=[];
 const q={SET:{},Z:{kind:'dungeon',floor:1,hand557:true},P:{kills:0,maxFloor:1,z:78.2,lastHit:9},NET:{on:false},MODE:'play',DLG:{on:false},
   document:{hidden:false,body:{classList:{remove(){}}}},XTICK:[],FEV:{},fevRoll(){normal++},F(){},
   shuffle(){return keys},chance(){return true},panelOpen(){return !!q.panel},dlgPassive146(){return false},console,...override};
 for(const id of ['ayna','kizilAy','ejderha','altinFici','ozan','kristal'])q.FEV[id]=()=>out.push(id);
 vm.createContext(q);vm.runInContext(source,q);
 return {q,out,normal:()=>normal,tick:q.XTICK[0]};
}
const m=model(['ayna','ejderha','altinFici','ozan']);
m.q.fevRoll();m.q.fevRoll();assert.deepEqual(m.out,[]);assert.equal(m.normal(),0);
for(let i=0;i<1800;i++)m.tick();assert.deepEqual(m.out,[]);
m.q.P.kills=2;m.tick();assert.deepEqual(m.out,[]);
m.q.P.z=63;m.q.P.busy=.1;m.tick();assert.deepEqual(m.out,[]);
m.q.P.busy=0;m.q.panel=1;m.tick();assert.deepEqual(m.out,[]);
m.q.panel=0;m.q.P.lastHit=.3;m.tick();assert.deepEqual(m.out,[]);
m.q.P.lastHit=2;m.tick();m.tick();assert.deepEqual(m.out,['altinFici']);
const hard=model(['ayna','kizilAy','ejderha','kristal']);
hard.q.fevRoll();hard.q.P.kills=4;hard.q.P.z=60;hard.tick();assert.deepEqual(hard.out,[]);
for(const prop of [{floor:2},{kind:'map'},{train:true},{hand557:false},{kuyu:true}]){
 const {q,normal}=model(['ayna']);Object.assign(q.Z,prop);q.fevRoll();assert.equal(normal(),1);
}
for(const status of [{multiplayer:true},{optout:true},{replay:true}]){
 const {q,normal}=model(['ayna']);if(status.multiplayer)q.NET.on=true;if(status.optout)q.SET.kafesRitmi598=false;if(status.replay)q.P.maxFloor=2;
 q.fevRoll();assert.equal(normal(),1);
}
const stale=model(['kristal']);stale.q.fevRoll();stale.q.P.kills=2;stale.q.P.z=60;stale.q.Z.g557={st:1};
stale.tick();stale.q.Z.g557.st=0;stale.tick();assert.deepEqual(stale.out,[]);
console.log('Opening gate, 30 s at default tick rate, once-only safe event, progression/replay/party guards passed');
