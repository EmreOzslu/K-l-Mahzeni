import assert from 'node:assert/strict';
import {ashMapPoint024 as inView} from './vertical-link.mjs';
assert.equal(inView(100,100),true);
assert.equal(inView(180,100),true);
assert.equal(inView(182,100),false);
assert.equal(inView(-1,100),false);
assert.equal(inView(100,200),false);
console.log('PASS minimap connector visibility boundary');
