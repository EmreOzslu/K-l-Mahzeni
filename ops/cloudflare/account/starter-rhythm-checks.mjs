import assert from 'node:assert/strict';
import {ashRecoveryBonus010 as q} from './starter-rhythm.mjs';
const p={cls:'cadi',lvl:1},z={floor:1},e={d:{ai:'melee'},rar:0,act:'claw'};
assert.equal(q(p,z,e,0,false,4.25),.35);
assert.equal(q({...p,cls:'sovalye'},z,e,1,false,1),.35);
for(const [c,f,a,n,seen,d] of [
 [p,z,e,2,false,1],[p,z,e,0,true,1],[p,z,e,0,false,4.3],
 [{...p,lvl:5},z,e,0,false,1],[p,{floor:2},e,0,false,1],[p,z,{...e,guard:true},0,false,1],
 [p,z,{...e,rar:2},0,false,1],[p,z,{...e,hitAt:2},0,false,1],[p,z,{...e,act:'cast'},0,false,1],
 [p,z,{...e,d:{ai:'ranged'}},0,false,1],
])assert.equal(q(c,f,a,n,seen,d),0);
console.log('PASS 12 scoped opening-recovery policy cases');
