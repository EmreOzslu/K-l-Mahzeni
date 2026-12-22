import assert from 'node:assert/strict';
import test from 'node:test';
import {ashOpeningRatio as ratio,ashCardWeight as weight,ashCardAllowed as allowed} from './early-balance.mjs';

const good={il:12,rar:2};
test('opening damage preserves small hits and rewards both gear and level',()=>{
 for(const basic of [true,false])for(const crit of [true,false]){
  for(const weapon of [null,{il:1,rar:4},good]){
   let previous=0;
   for(let level=1;level<=21;level++){
    assert.equal(ratio(7,100,basic,level,weapon,crit),1);
    const burst=500*ratio(500,100,basic,level,weapon,crit);
    assert.ok(burst>=previous&&burst<=500);
    if(level<=5)assert.ok(burst<80);
    previous=burst;
   }
  }
 }
 assert.ok(150*ratio(150,100,true,15,null,false)<100);
 assert.equal(ratio(150,100,true,15,good,false),1);
 assert.equal(ratio(150,100,true,21,null,false),1);
 assert.equal(ratio(150,5000,true,1,null,false),1);
});
test('early draft excludes autonomous effects, duo and epic rolls even with luck',()=>{
 for(let f=1;f<=3;f++){
  for(const lucky of [false,true])assert.deepEqual([0,1,2].map(r=>weight(f,r,lucky)),[90,10,0]);
  for(const k of ['b4','b6','b10','b13','b16','b18','b19'])assert.ok(!allowed({k},f));
  assert.ok(allowed({k:'b15'},f));
  assert.ok(!allowed({req:['firt','ates']},f));
 }
 assert.ok(allowed({req:['firt','ates']},6));
 assert.ok(allowed({k:'b16'},9));
});
