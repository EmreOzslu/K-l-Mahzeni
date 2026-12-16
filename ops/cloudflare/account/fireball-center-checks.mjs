import assert from 'node:assert/strict';
import {ashFireImpact003 as scale,ashImpactOrigin003 as origin} from './fireball-center.mjs';
assert.equal(scale(true,1,1),1.12);
assert.equal(scale(false,0,1),1.03);
assert.equal(scale(false,.34,1),1.03);
assert(Math.abs(scale(false,.90,1)-.82)<1e-9);
for(let d=.35;d<=1.01;d+=.02){assert(scale(false,d,1)<=scale(false,d-.02,1));assert(scale(false,d,1)>=.82-1e-9);}
assert.deepEqual(origin(2,3,1,0,()=>false),[2,3]);
assert.deepEqual(origin(2,3,1,0,x=>x>=1.7),[1.6,3]);
assert.equal(origin(2,3,0,0,()=>true),null);
assert.equal(origin(2,3,1,0,()=>true),null);
console.log('PASS P003: center/edge, smooth falloff and bounded wall origin');
