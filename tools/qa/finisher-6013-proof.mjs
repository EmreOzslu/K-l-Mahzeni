import assert from 'node:assert/strict';
import fs from 'node:fs';
const [old,newer]=process.argv.slice(2).map(p=>JSON.parse(fs.readFileSync(p,'utf8')).out);
for(const [tag,prior] of Object.entries(old)){
 const now=newer[tag];assert(now);
 assert.deepEqual(prior.hits.map(x=>[x.value,x.hp,x.vuln,x.combo,x.step]),now.hits.map(x=>[x.value,x.hp,x.vuln,x.combo,x.step]),tag);
 if(tag.startsWith('lane')||tag.startsWith('mark')){
  assert.deepEqual(now.hits[0].dir,[0,-1],tag);
  assert(Math.abs(now.e1[0]-now.e0[0])<Math.abs(prior.e1[0]-prior.e0[0])*.25,tag);
  assert(Math.abs(now.e1[0]-now.e0[0])<.06,tag);
 }else{
  assert.deepEqual(now.e1,prior.e1,tag);
  assert(now.hits.every(h=>h.dir===null),tag);
 }
}
console.log('PASS damage, statuses, hit counts preserved; narrow lane stays axial at 30/60 simulated ticks; open/crowd/front unchanged');
