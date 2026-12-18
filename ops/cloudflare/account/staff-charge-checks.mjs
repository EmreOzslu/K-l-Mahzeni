import assert from 'node:assert/strict';
import {ashChargeProgress002 as at} from './staff-charge.mjs';
for(const n of [120,350,800])assert.equal(at(100,100+n,925),n/925);
assert.equal(at(100,1025,925),1);
assert.equal(at(100,2100,925),1);
assert.equal(at(100,20,925),0);
for(const a of [undefined,null,NaN,Infinity])assert.equal(at(a,800,925),0);
assert.equal(at(100,1000,0),0);
console.log('PASS P002 charge clock and bounds');
