import assert from 'node:assert/strict';
import {ashRecovery001 as rec,ashCrushBonus001 as bonus,ashCleaveReady001 as ready} from './yarma-opening.mjs';
const e={act:'swing',hitDone:true,actT:.7,actDur:1,ail:{},rar:0},m={count:1,start:10,until:12.1};
assert(rec(e));assert(ready(m,e,10));assert(ready(m,e,12.099));
assert(!ready(null,e,10));assert(!ready(m,e,9.999));assert(!ready(m,e,12.1));
for(const patch of [{hitDone:false},{act:null},{actT:1},{shieldT:.2},{dead:true},{ail:{stunned:1}},{ail:{frozen:1}},{sumNow:true}])assert(!ready(m,{...e,...patch},11));
assert.equal(bonus(e),.22);assert.equal(bonus({...e,rar:2}),.16);assert.equal(bonus({...e,guard:1}),.16);
assert.equal(bonus({...e,boss:true}),.10);assert.equal(bonus({...e,rar:3}),.10);
console.log('PASS P001 readiness, timing, rank limit, blocked and disabled targets');
