import assert from 'node:assert/strict';
import {ashGearSet030 as identify,ashGearTrigger030 as trigger} from './gear-archetypes.mjs';
const create=(part,il,m='steel',cls)=>({kind:'gear',m,slot:part,il,cls});
const set=(level,m,cls)=>({weapon:create('weapon',level,m,cls),armor:create('armor',level),boots:create('boots',level)});
for(const [m,c] of [['sword','sovalye'],['axe','sovalye'],['mace','sovalye'],['great','sovalye'],['wand','cadi'],['staff','cadi'],['orb','cadi']]){
 for(const [l,r] of [[9,0],[10,1],[99,1],[100,2]]){
  const o=set(l,m,c),before=JSON.stringify(o);
  assert.equal(identify(c,o).rank,r);assert.equal(JSON.stringify(o),before);
 }
 assert.equal(identify(c,{...set(100,m,c),boots:{il:100,kind:'gear',slot:'helm'}}).rank,0);
 assert.equal(identify(c,{...set(100,m,c),boots:{...create('boots',100),unid:true}}).rank,0);
 assert.equal(identify(c==='cadi'?'sovalye':'cadi',set(100,m,c)),null);
}
const ice=identify('cadi',set(100,'orb','cadi'));
const opts={...ice,sameCast:true,chilled:true,contacts:1};assert.equal(trigger({used:false},opts),true);
assert.equal(trigger({used:true},opts),false);
assert.equal(trigger({used:false},{...opts,chilled:false}),false);
assert.equal(trigger({used:false},{...opts,sameCast:false}),false);
console.log('PASS six profiles, novice/master threshold, wrong identity/slot and false trigger');
