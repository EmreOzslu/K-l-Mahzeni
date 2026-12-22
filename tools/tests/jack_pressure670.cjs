const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../../src/js/x/670_kor_baskisi.js'),'utf8');
let hits={},notes=[],P={lvl:5},e={d:{}};
const c={P,Z:{kind:'dungeon'},MODE:'play',INP:{mv:{x:1,z:0}},NET:{},SET:{},T16:t=>t,mSpeed:()=>1,realFloor:z=>z.kind==='dungeon',msg:s=>notes.push(s),ON:{add:(k,f)=>hits[k]=f}};
vm.runInNewContext(src+'\nglobalThis.k=KOR670;',c);
for(const kind of ['map','dungeon'])for(const floor of [1,2,5,15,50,250])for(const ty of ['attack','proj','aoe'])for(const src of [e,{boss:true,d:{}},{net:1,d:{}}]){
 c.Z={kind,floor};assert.equal(hits.hurt(100,src,'phys',ty),135);
}
for(const z of [{kind:'town'},{kind:'dungeon',pvp:1},{kind:'dungeon',train:1},{kind:'dungeon',tutorial:1},{kind:'map',practice:1}]){
 c.Z=z;assert.equal(hits.hurt(100,e,'phys','attack'),undefined);
}
c.Z={kind:'dungeon'};assert.equal(hits.hurt(100,null,'fire','aoe'),135);
for(const src of [{d:{},ally:1},{d:{},friendly:true},{d:{},pvp:0},{d:{},nineFirst:1},P,null])assert.equal(hits.hurt(100,src,'phys','attack'),undefined);
assert.equal(hits.hurt(100,e,'phys','self'),undefined);assert.equal(hits.hurt(0,e,'phys','attack'),undefined);
c.Z.nineWon=true;assert.equal(hits.hurt(100,{d:{},nineFirst:1},'phys','attack'),135);
c.INP.joy={};let previous=0;
for(let i=150;i<=1000;i++){const l=i/1000;c.INP.mv={x:l,z:0};const speed=l*c.mSpeed();assert.ok(speed>=previous-1e-12);previous=speed;}
c.INP.mv={x:.16004,z:0};assert.ok(c.mSpeed()*.16004<.02);
c.INP.mv={x:.35,z:0};assert.equal(c.mSpeed(),1);
delete c.INP.joy;c.INP.mv={x:.16,z:0};assert.equal(c.mSpeed(),1);
for(let f=1;f<=5;f++){c.Z={kind:'dungeon',act:0,floor:f};hits.floor(f);hits.floor(f);}
assert.equal(notes.length,5);
c.Z={kind:'dungeon',act:0,floor:2};c.NET.on=true;c.P={lvl:5};hits.floor(2);assert.equal(notes.length,5);
console.log('PASS: 108 hostile PvE profiles at 1.35, protections, monotone analog ramp, five unique path hints.');
