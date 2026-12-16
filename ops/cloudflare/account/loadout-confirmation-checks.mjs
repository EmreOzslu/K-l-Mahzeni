import assert from 'node:assert/strict';
import {ashLockedProfileSlot033 as blocked} from './loadout-confirmation.mjs';
const lock={id:7,lock:true},unlocked={id:8};
assert.equal(blocked(lock,lock),false);
for(const [a,b] of [[lock,null],[null,lock],[lock,unlocked],[unlocked,lock]])assert.equal(blocked(a,b),true);
assert.equal(blocked(unlocked,{id:9}),false);
assert.equal(blocked(null,null),false);
console.log('PASS moved locked item protection and safe unchanged slot');
