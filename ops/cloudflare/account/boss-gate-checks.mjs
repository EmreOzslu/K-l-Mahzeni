import assert from 'node:assert/strict';
import {ashInsideSeal018 as inside} from './boss-gate.mjs';
const a={x:15,z:15,r:6};assert.equal(inside(a,15,15,.65),true);
assert.equal(inside(a,20.34,15,.65),true);assert.equal(inside(a,20.36,15,.65),false);
assert.equal(inside(a,Infinity,15,.65),false);assert.equal(inside(a,19,19,.65),false);
console.log('PASS arena participant envelope policy');
