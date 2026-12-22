const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const source=process.argv[2]||path.join(__dirname,'../../src/js/x/510_yarik_firtina_temasi.js');
const p=[],n=[];let hit;
const e={x:2,z:3,r:.48,d:{sc:1.2},hp:41,ail:{}},player={cls:'sovalye',face:.2,hp:57};
const leap={key:'s_alev',pk:{fire:41}},orb={key:'c_yildirim',pk:{light:41}};
const landing={noLuck:false,cue262:true,kb:3,fx:2,fz:1};
const orbit={kb:1,noLuck:false,fx:2,fz:1};
const ctx={MODE:'play',Z:{kind:'dungeon'},P:player,NET:{},FX13:{on:true},SET:{},KOR182:{reduce:{matches:false}},
 PA:{n:1200,alive:1,emit(...args){p.push(args);}},PN:{n:450,alive:1,emit(...args){n.push(args);}},LOW:false,Math:Object.create(Math),
 ON:{add(k,cb,priority,id){assert.equal(k,'hit');assert.equal(id,'temas510');hit=cb;}}};
ctx.Math.random=()=>{throw Error('Gameplay RNG touched')};
vm.runInNewContext(fs.readFileSync(source,'utf8'),ctx);
const old=JSON.stringify([e,leap,player,landing]);
hit(e,leap,0,false,landing);hit(e,leap,25,false,{...landing,cue262:false});assert.equal(p.length,0);
hit(e,leap,25,false,landing);assert.equal(p.length,6);
assert(p.every(x=>x[8][0]>x[8][2]&&x[9]===2.6)&&p.at(0)[1]<p.at(-1)[1]);
assert.equal(JSON.stringify([e,leap,player,landing]),old);
hit({...e},leap,25,false,landing);assert.equal(p.length,6);p.length=0;
player.cls='cadi';hit(e,orb,25,false,{...orbit,kb:4});assert.equal(p.length,0);
hit(e,orb,25,false,orbit);assert.equal(p.length,6);assert(p.every(x=>x[1]>=1.08&&x[8][2]>x[8][0]&&x[9]===.4));
assert(p.at(-1)[1]>p[0][1]&&n.length===0);p.length=0;
const act=()=>hit(e,{...orb},25,false,orbit);
ctx.LOW=true;act();assert.equal(p.length,3);p.length=0;
ctx.PA.alive=701;act();assert.equal(p.length,0);ctx.PA.alive=1;
ctx.KOR182.reduce.matches=true;act();assert.equal(p.length,0);ctx.KOR182.reduce.matches=false;
ctx.SET.nf12=true;act();assert.equal(p.length,0);ctx.SET.nf12=false;
ctx.FX13.on=false;act();assert.equal(p.length,0);ctx.FX13.on=true;
ctx.NET.cosm=true;act();assert.equal(p.length,0);
console.log('PASS 510: ember cut + lightning crown; prior state unchanged; no RNG; once per cast, LOW and accessibility/budget gates');
