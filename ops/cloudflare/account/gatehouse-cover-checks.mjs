import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
import {patchGatehouseCover} from './gatehouse-cover.mjs';
const input=fs.readFileSync(process.argv[2]||'index.html','utf8'),out=patchGatehouseCover(input);
assert.throws(()=>patchGatehouseCover(out),/anchor mismatch/);
const runtime=out.slice(out.indexOf('const ashGatehouse='),out.indexOf('function spawn557'));
let sight=true,hits=0,bursts=0,cell=0;
const Z={kind:'dungeon',floor:1,act:0,hand557:1},P={x:35.9,z:51},NET={on:false};
const fx={surface265:{blocked(g){hits++;return true;}},FOLEY281:{block:()=>null},sparks(){bursts++;}};
const cl={P,Z,NET,MODE:'play',XTICK:[],SET:{},LOW:false,cellAt:()=>cell,realFloor:()=>true,losClear:()=>sight,...fx};
const mod=vm.runInNewContext(runtime+';ashGatehouse;',cl);
assert.deepEqual({...mod.place(Z,'archer',43.5,45.5)},{x:36.2,z:42.8});
assert.equal(mod.place(Z,'archer',40,45),null);cell=1;assert.equal(mod.place(Z,'archer',43.5,45.5),null);cell=0;
const e=(x,z)=>({x,z,hp:50,r:.35,aggro:true,rig:{root:{visible:true}},ail:{},tm:{kal:9}});
const a=e(35.9,43),g={...e(35,46),aff:['kalkan']};
mod.register(Z,'knight',35,46.5,g,false);mod.register(Z,'archer',43.5,45.5,a,true);
a.aggro=false;mod.prime(g,.016);assert.equal(g.tm.kal,9);a.aggro=true;
mod.prime(g,.016);assert.ok(g.tm.kal>0&&g.tm.kal<.016);
g.tm.kal=8;mod.prime(g,.016);assert.equal(g.tm.kal,8);
g.shieldT=2.5;g.ashEliteShield=true;
function fire({opts={},final={},change=()=>{},restore=()=>{},dt=.08}={}){
 const p={x:P.x,z:P.z,vx:0,vz:-18,r:.28,own:'p',s:{key:'c_kivilcim',sk:{a:'proj'}},life:.8,kind:'bolt',hit:new Set(),...opts};
 mod.launch(p);Object.assign(p,{z:45.74,...final});change();
 const v=mod.block(p,dt);if(v)assert.equal(mod.block(p,dt),false,'same projectile blocked twice');restore();return v;
}
assert.equal(fire(),true);assert.equal(hits,1);assert.equal(bursts,0);
for(const opts of [{expl:2},{pierce:1},{bounce:1},{own:'e'},{s:{key:'pet',sk:{a:'proj'},call:true}},{s:{key:'s_ezici',sk:{a:'line'}}}])
 assert.equal(fire({opts}),false);
assert.equal(fire({final:{z:46.2}}),false,'has not yet crossed the shield plane');
assert.equal(fire({final:{x:38}}),false,'ray passes beside both actors');
assert.equal(fire({final:{life:.01}}),false,'would expire before reaching archer');
assert.equal(fire({change:()=>a.aggro=false,restore:()=>a.aggro=true}),false);
assert.equal(fire({change:()=>g.shieldT=0,restore:()=>g.shieldT=2.5}),false);
assert.equal(fire({change:()=>g.ail.stunned=1,restore:()=>g.ail.stunned=0}),false);
assert.equal(fire({change:()=>a.x=40,restore:()=>a.x=35.9}),false);
assert.equal(fire({change:()=>sight=false,restore:()=>sight=true}),false);
assert.equal(fire({change:()=>NET.on=true,restore:()=>NET.on=false}),false);
assert.equal(fire({change:()=>cl.SET.gatehouseCover634=false,restore:()=>cl.SET.gatehouseCover634=true}),false);
assert.equal(hits,1,'only one real valid cover interception');
console.log('Gatehouse: 24 positioning, contact, timing, aggro, scope and single-block assertions passed.');
