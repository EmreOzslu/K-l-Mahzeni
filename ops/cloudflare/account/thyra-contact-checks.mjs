import assert from 'node:assert/strict';
import {ashContactProof021 as credit} from './thyra-contact.mjs';
const p={},z={};assert.equal(credit({p,z},p,z),true);
assert.equal(credit({p:{},z},p,z),false);
assert.equal(credit({p,z:{}},p,z),false);
assert.equal(credit(null,p,z),false);
console.log('PASS actor and zone ownership for the first hit');
