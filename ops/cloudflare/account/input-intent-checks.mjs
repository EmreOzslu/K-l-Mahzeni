import assert from 'node:assert/strict';
import {ashIntent008 as state} from './input-intent.mjs';
const p={},z={},q={i:1,p,z,key:'c_atestopu',t:1000};
const c={valid:true,p,z,key:q.key,ready:true};
const checks=[
 [q,c,1001,'accept'],[q,{...c,ready:false},1001,'wait'],
 [q,c,1120,'accept'],[q,c,1121,'drop'],
 [{...q,i:-1},c,1000,'empty'],[q,{...c,valid:false},1010,'drop'],
 [q,{...c,p:{}},1001,'drop'],[q,{...c,z:{}},1001,'drop'],
 [q,{...c,key:'c_zincir'},1001,'drop'],
];
for(const [intent,f,now,want] of checks)assert.equal(state(intent,f,now),want);
console.log('PASS 9 timestamp, scope, identity and retirement input-buffer policies');
