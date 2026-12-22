import {restoreEmptySlots} from './gameplay-save.mjs';
import assert from 'node:assert/strict';
const local=new Map([['0','local']]),tombs=new Set(['1']),lookups=[];
const game={keyForSlot:i=>String(i),inPlay:()=>false,refresh(){this.refreshed=true;}};
const safety={mayRestore:k=>!local.has(k)&&!tombs.has(k),recordDeletion:k=>tombs.add(k),restore:(k,data)=>{if(!safety.mayRestore(k))return false;local.set(k,data);return true;}};
const real=JSON.stringify({cls:'sovalye',lvl:12});
const cloud={async load(i){lookups.push(i);if(i===3)return {rev:2,data:null};if(i===4){local.set('4','created mid-request');return {rev:1,data:real};}if(i===6)return {rev:1,data:'{}'};if(i===7)throw Error('offline');if(i===8)return {rev:0,data:real};return i===2?{rev:7,data:real}:{rev:0,data:null};},
put(){throw Error('Never write automatically');},remove(){throw Error('Never remove automatically');}};
assert.deepEqual(await restoreEmptySlots({cloud,game,safety}),{restored:1,unavailable:1});
assert.deepEqual([local.get('0'),local.get('1'),local.get('2'),local.get('3'),local.get('4'),local.get('6'),local.get('8')],['local',undefined,real,undefined,'created mid-request',undefined,undefined]);
assert.equal(tombs.has('3'),true);assert.equal(lookups.includes(0),false);assert.equal(lookups.includes(1),false);
await restoreEmptySlots({cloud,game,safety});assert.equal(lookups.filter(x=>x===3).length,1);
assert.equal(game.refreshed,true);
assert.deepEqual(await restoreEmptySlots({cloud,game:{...game,inPlay:()=>true},safety}),{restored:0,unavailable:0});
console.log('8 auto-restore checks passed');
