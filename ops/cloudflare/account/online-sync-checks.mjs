import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {BrorestPresence,cleanPresence} from './brorest.mjs';
const s=vm.runInNewContext(fs.readFileSync(new URL('./online-sync.js',import.meta.url),'utf8')+'\nAshSync');
const plain=x=>JSON.parse(JSON.stringify(x));
for(const [name,p,k] of [
 ['no motion',{},0],['standard dash',{roll:.34},1],['forward skill dash',{dashS:{t:.18}},2],['intentional backflip',{dashS:{t:.12,back:true}},3],['leap',{leap:{a:.2,d:.5}},4],['jump',{jump:{t:.3}},5],['death cancels dash',{dead:1,roll:.3},0]
])test(name,()=>assert.equal(s.classify(p)[0],k));
test('dash phase recovered from gameplay clock',()=>assert.equal(s.classify({roll:.17})[1],.5));
test('out-of-order and same sequence discarded',()=>{assert.equal(s.ahead(10,9),false);assert.equal(s.ahead(10,10),false);assert.equal(s.ahead(10,11),true);});
test('jitter extrapolation hard cap',()=>{assert.equal(s.delay(6000),.55);assert.equal(s.delay(-100),0);});
test('town interest hysteresis',()=>{assert.equal(s.within(49,false),false);assert.equal(s.within(49,true),true);});
test('parties have separate interest threshold',()=>{assert.equal(s.within(59,false),false);assert.equal(s.within(59,false,true),true);});
test('motion decoder accepts complete phase and rejects unknown schema or large phase',()=>{
 assert.deepEqual(plain(s.clean([1,2,.5,.34,1])),[1,2,.5,.34,1]);
 assert.equal(s.clean([32,0,1,.34,0]),null);assert.equal(s.clean([1,0,2,.34,0]),null);
});
test('quantized pose bounds prevent invalid animation data',()=>{assert.ok(s.poseBounds(new Array(212).fill(2047)));assert.equal(s.poseBounds(new Array(212).fill(2048)),false);});
const origin={zone:'town',c:'sovalye',n:'QA Knight',x:30,z:30,f:.5,mt:[1,15,.5,.34,1],ts:50,pg:[.9,1.2,0],gb:31};
test('server forwards typed motion, root model offset and gear only in shared town',()=>{
 const town=cleanPresence(origin);assert.deepEqual(town.mt,origin.mt);assert.deepEqual(town.pg,[.9,1.2,0]);assert.equal(town.gb,31);assert.equal(town.ts,50);
 const inst=cleanPresence({...origin,zone:'instance'});for(const f of ['x','z','mt','pg','pose','gb','ts'])assert.equal(inst[f],undefined);
});
test('server bounds scope and rejects malformed motions without destroying valid avatar',()=>{
 const row=cleanPresence({...origin,mt:[1,-1,.2,.34,1],pg:[1,100,2]});assert.equal(row.mt,undefined);assert.equal(row.pg,undefined);assert.equal(row.c,'sovalye');
});
const room=new BrorestPresence({getWebSockets:()=>[]});
test('server interest does not leak poses to other dungeons or distant town players',()=>{
 const a={zone:'town',state:origin};assert.ok(room.near(a,{zone:'town',state:{...origin,x:34}}));
 assert.equal(room.near(a,{zone:'town',state:{...origin,x:100}}),false);assert.equal(room.near(a,{zone:'instance',state:origin}),false);
});
test('transient socket closure retains stable avatar id; explicit leave does not',()=>{
 const a={id:'in-test',key:'test-key',zone:'town'};
 const fake=()=>({a,deserializeAttachment(){return this.a;},serializeAttachment(v){this.a=v;}});
 const ws=fake();room.webSocketClose(ws,1006);assert.equal(room.retained.get('test-key').state.id,a.id);assert.equal(ws.a,null);
 room.retained.clear();room.webSocketClose(fake(),1000,'left');assert.equal(room.retained.size,0);
});
