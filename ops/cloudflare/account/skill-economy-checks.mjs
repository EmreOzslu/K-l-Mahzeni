import assert from 'node:assert/strict';
import {ashCanPay007 as can,ashCooldown007 as time} from './skill-economy.mjs';
assert(can(28,false,100,28));assert(!can(28,false,100,27.99));assert(can(0,true,1,0));
const threshold=9*1.2+1;
assert(!can(9,true,threshold,90));assert(can(9,true,threshold+.01,0));assert(!can(9,true,11.7,100));
assert.equal(time(2.3,1,0,false),2.3);assert.equal(time(2.3,1,0,true),1.15);
assert.equal(time(4.4,.65,15,false),4.4*.65*.85);assert.equal(time(0,1,25,false),0);
console.log('PASS P007 same payment boundary, Blood Magic, no-cost and cooldown adjustments');
