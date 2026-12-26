'use strict';
const assert=require('node:assert/strict');
const {test}=require('node:test');
const {resolveLock,assess,plan}=require('./dependency_remediation_plan.cjs');
const adv=(v)=>[{id:'GHSA-demo',fixed_version_events:v}];
test('nearest lock instance shadows hoisted installation',()=>{
 const p={'node_modules/x':{version:'1.0.0'},'node_modules/y/node_modules/x':{version:'2.0.0'}};
 assert.equal(resolveLock(p,'node_modules/y','x'),'node_modules/y/node_modules/x');assert.equal(resolveLock(p,'node_modules/z','x'),'node_modules/x');
});
test('exact parent blocks even patch fixes',()=>{const p={'node_modules/a':{dependencies:{x:'1.0.0'}},'node_modules/x':{version:'1.0.0'}};assert.equal(assess(p,'x','1.0.0',adv(['1.0.1']))[0].status,'parent_range_blocks_fixed_events');});
test('caret compatible event is not a finding clearance',()=>{const p={'':{devDependencies:{x:'^1.0.0'}},'node_modules/x':{version:'1.0.0'}};let r=assess(p,'x','1.0.0',adv(['1.1.0','2.0.0']))[0];assert.equal(r.status,'compatible_event_requires_rescan');assert.deepEqual(r.compatibleFixedEvents,['1.1.0']);});
test('multiple parents must all permit event',()=>{const p={'node_modules/a':{dependencies:{x:'^1.0.0'}},'node_modules/b':{dependencies:{x:'~1.0.0'}},'node_modules/x':{version:'1.0.0'}};assert.equal(assess(p,'x','1.0.0',adv(['1.1.0']))[0].status,'parent_range_blocks_fixed_events');});
test('unknown package or no fixed event does not claim clearance',()=>{let p={'':{dependencies:{x:'^1.0.0'}},'node_modules/x':{version:'1.0.0'}};assert.equal(assess(p,'x','1.0.0',adv([]))[0].status,'missing_fixed_event');assert.deepEqual(assess(p,'x','1.1.0',adv(['2.0.0'])),[]);});
test('missing consumer is not evidence of a safe upgrade',()=>{assert.equal(assess({'node_modules/x':{version:'1.0.0'}},'x','1.0.0',adv(['1.0.1']))[0].status,'parent_unresolved');});
test('non-tool lock paths cannot be read',()=>{let r=plan('/nope',{triage:[{name:'x',origins:['../../private.json','package-lock.json']} ]});assert.equal(r.summary.instances,0);assert.equal(r.summary.stale,0);assert.equal(r.provesNoAdvisory,false);});
