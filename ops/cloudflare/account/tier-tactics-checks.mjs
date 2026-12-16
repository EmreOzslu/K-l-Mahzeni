import assert from 'node:assert/strict';
import {ashTierTactics026 as t} from './tier-tactics.mjs';
assert.deepEqual(Array.from({length:24},(_,i)=>t(i)),[
 0,0,0,0,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2
]);
for(const x of [-1,24,Infinity,NaN,5.5,null,'10'])assert.equal(t(x),0);
console.log('PASS all 24 tier identity bands and 7 invalid values');
