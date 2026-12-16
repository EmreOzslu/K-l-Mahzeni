import assert from 'node:assert/strict';
import {waitingWindow,sampleScenarioRows} from './loot-waiting-model.mjs';
const a=waitingWindow(2,[{name:'test',perActiveHour:2,chance:.25}]);
assert.equal(a.p50,2+Math.log(2)*2);
assert.equal(a.p90,2+Math.log(10)*2);
assert.equal(a.mean,4);assert.equal(a.sourceShares[0].share,1);
assert.equal(waitingWindow(10,[]).p90,null);
assert.throws(()=>waitingWindow(2,[{name:'bad',perActiveHour:2,chance:-.1}]));
for(const r of sampleScenarioRows()){
 assert.ok(r.p50>=r.lower&&r.p90>r.p50);
 assert.ok(Math.abs(r.sourceShares.reduce((n,x)=>n+x.share,0)-1)<1e-12);
}
console.log('PASS 6 scenarios, time floor and chance-weighted contribution');
