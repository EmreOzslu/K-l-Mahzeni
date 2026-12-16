import assert from 'node:assert/strict';
import {ashLost020 as net} from './death-recap.mjs';
assert.equal(net(80,80),0);assert.equal(net(80,120),0);
assert.equal(net(80,40),40);assert.equal(net(4.5,-20),4.5);assert.equal(net(NaN,0),0);
console.log('PASS verified net loss only, capped at remaining resources');
