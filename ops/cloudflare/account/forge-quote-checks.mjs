import assert from 'node:assert/strict';
import {ashForgePlan032 as plan,ashForgeCommit032 as commit} from './forge-quote.mjs';
const p={gold:650,mats:{demir:11,ruh:3,kor:2},inv:[]};
const q=plan('2:armor',{gold:450,demir:11,ruh:3,kor:2},['armor']);
const before=JSON.stringify(p), make=()=>({kind:'gear',slot:'armor',rar:2});
for(const [open,fresh,f] of [[()=>false,()=>true,make],[()=>true,()=>false,make],[()=>true,()=>true,()=>{throw Error();}],[()=>true,()=>true,()=>({kind:'gear',slot:'helm',rar:2})]]){
 assert.equal(commit(p,q,open,fresh,f),null);assert.equal(JSON.stringify(p),before);
}
assert.equal(commit({gold:1,mats:p.mats,inv:p.inv},q,()=>true,()=>true,make),null);
assert.equal(plan('5:armor',{gold:1},['armor']),null);
assert.equal(plan('3:bad',{gold:1,demir:1,ruh:1,kor:1},['armor']),null);
assert.equal(commit(p,q,()=>true,()=>true,make).slot,'armor');
assert.deepEqual(p,{gold:200,mats:{demir:0,ruh:0,kor:2},inv:[{kind:'gear',slot:'armor',rar:2}]});
assert.equal(commit(p,q,()=>true,()=>true,make),null);
console.log('PASS same-price atomic inventory/material state, stale/insufficient/exception rejects without charge');
