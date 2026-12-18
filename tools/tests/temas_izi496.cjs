const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const source=process.argv[2]||path.join(__dirname,'../../src/js/x/496_temasin_iki_izi.js');
const emit=[];let hit;
const enemy={x:2,z:3,r:.5,d:{sc:1.2},hp:41,ail:{}};
const shield={key:'s_kalkan',pk:{phys:41}};
const lance={key:'c_buzmizrak',pk:{cold:41}};
const player={cls:'sovalye',face:.2,dashS:{dx:1,dz:0,s:shield},hp:57};
const ctx={
 MODE:'play',Z:{kind:'dungeon'},P:player,NET:{},FX13:{on:true},SET:{},KOR182:{reduce:{matches:false}},
 PA:{n:1200,alive:1,emit(...args){emit.push(args);}},LOW:false,
 Math:Object.create(Math),
 ON:{add(k,cb,p,id){assert.equal(k,'hit');assert.equal(id,'temas496');hit=cb;}}
};
ctx.Math.random=()=>{throw Error('Gameplay RNG touched')};
vm.runInNewContext(fs.readFileSync(source,'utf8'),ctx);
const first=JSON.stringify([enemy,shield,player]);
hit(enemy,shield,0,false,{kb:4});assert.equal(emit.length,0);
hit(enemy,shield,25,false,{kb:3});assert.equal(emit.length,0);
hit(enemy,shield,25,false,{kb:4});assert.equal(emit.length,6);
const copper=emit.splice(0);
assert.equal(JSON.stringify([enemy,shield,player]),first);
assert(copper.every(e=>e[1]>.5&&e[8][0]>e[8][2]&&e[9]===9.5&&e[12]<.7));
assert(copper.some(e=>e[5]>0)&&copper.some(e=>e[5]<0));
hit({...enemy},shield,25,false,{kb:4});assert.equal(emit.length,0);
player.cls='cadi';player.dashS=null;player.face=0;
hit(enemy,lance,25,false,{cue262:true,arrow281:'bolt'});assert.equal(emit.length,0);
hit(enemy,lance,25,false,{cue262:true,arrow281:'ice',fx:2,fz:1});assert.equal(emit.length,7);
const ice=emit.splice(0);assert(ice.every(e=>e[5]>=2&&e[8][2]>e[8][0]&&e[9]===2.6&&e[12]<.7));
const icy=()=>hit(enemy,{...lance},25,false,{cue262:true,arrow281:'ice'});
ctx.LOW=true;icy();assert.equal(emit.length,4);
emit.length=0;ctx.PA.alive=750;icy();assert.equal(emit.length,0);
ctx.PA.alive=1;ctx.SET.nf12=true;icy();assert.equal(emit.length,0);
ctx.SET.nf12=false;ctx.KOR182.reduce.matches=true;icy();assert.equal(emit.length,0);
ctx.KOR182.reduce.matches=false;ctx.NET.cosm=true;icy();assert.equal(emit.length,0);
ctx.NET.cosm=false;ctx.FX13.on=false;icy();assert.equal(emit.length,0);
ctx.FX13.on=true;ctx.Z.kind='town';icy();assert.equal(emit.length,0);
ctx.Z.kind='dungeon';enemy.dummy10=true;icy();assert.equal(emit.length,0);
console.log('PASS: two distinct local hits; once per cast, no game writes/RNG, LOW=4, reduced motion and budget gates');
