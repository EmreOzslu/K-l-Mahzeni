const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const dir=process.argv[2]||'.';
const source=fs.existsSync(dir+'/src/js/oynanis/07_combat.js')?dir+'/src/js/oynanis/07_combat.js':dir+'/07-new.js';
const text=fs.readFileSync(source,'utf8');
const travel=text.slice(text.indexOf('function paceLife07('),text.indexOf('function spawnEnemy('));
const context={P:{tier:0},NET:{on:false},realFloor:z=>!!(z&&z.kind==='dungeon'&&!z.world&&!z.kuyu&&!z.sea&&!z.heart&&!z.pvp&&!z.train&&!z.rift&&z.atlasN==null)};
vm.runInNewContext(travel,context);
const {paceLife07: hp,controlLife07:control}=context, zone=(floor,obj={})=>({kind:'dungeon',floor,...obj});
assert.equal(hp(zone(1,{hand557:true,arena:{}}),2,{},'handGuard'),1);
context.P.tier=1;
assert.equal(hp(zone(1,{hand557:true,arena:{}}),2,{},'handGuard'),1.2);
assert.equal(hp(zone(2,{hand557:true,arena:{}}),2,{},'handGuard'),1.23);
assert.equal(hp(zone(1,{hand557:true}),2),1);
assert.equal(hp(zone(4),2),1.22);
assert.equal(hp(zone(9),2),1.3);
assert.equal(hp(zone(9),2,{},'guard'),1.35);
assert.equal(hp(zone(5,{arena:{}}),3,{boss:true}),1.42);
assert.equal(hp(zone(50),3,{boss:true}),1.5);
for(const n of [0,1])for(const f of [1,2,5,50,200])assert.equal(hp(zone(f),n),1);
for(const flag of ['world','kuyu','sea','heart','pvp','train','rift','prolog10','drill416','trial','wave','atlasN'])assert.equal(hp(zone(30,{[flag]:true}),3,{boss:true}),1,flag);
for(const flag of ['summon','ally','breach','ev'])assert.equal(hp(zone(8),2,{[flag]:true}),1,flag);
for(const o of [{kind:'town',floor:10},{kind:'map',floor:10},zone(0),zone(null),zone(NaN),zone(1.5)])assert.equal(hp(o,2),1);
context.NET.on=true;assert.equal(hp(zone(30),3,{boss:true}),1);assert.equal(hp(zone(2,{hand557:true}),2,{},'handGuard'),1);
context.NET.on=false;
for(const m of [1.2,1.22,1.23,1.30,1.35,1.42,1.50]){
 for(const pre of [16,500,2e5])assert.ok(Math.abs(control({max:pre*m,paceLife07:m})-pre)<1e-8);
}
assert.equal(control({max:333}),333);
console.log('Durability/classification + crowd-control invariants passed.');
