import assert from 'node:assert/strict';
import {ashTeachForge035 as guide} from './forge-lesson.mjs';
for(const rar of [1,2])assert.equal(guide({kind:'gear',rar,cls:'cadi'},'cadi'),true);
for(const o of [null,{kind:'cur',rar:1},{kind:'gear',rar:0},{kind:'gear',rar:3},{kind:'gear',rar:2,hidden:true},{kind:'gear',rar:1,gone:true},{kind:'gear',rar:1,cls:'bekci'}])assert.equal(guide(o,'cadi'),false);
console.log('PASS actual owned eligible early rarity preconditions; invalid inputs ignored');
