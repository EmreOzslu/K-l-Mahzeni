'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../../src/js/x/1005_perf45_ses.js'),'utf8');
const old=String.raw`function sndDecode10(k,s){return start(k,s);}`;
async function run(mobile, candidate){
 const order=[],works=[],results=[],stats={live:0,peak:0};
 const start=(k,s)=>new Promise((ok,no)=>{order.push(s);stats.live++;stats.peak=Math.max(stats.peak,stats.live);setImmediate(()=>{stats.live--;if(s%11===0)no(new Error('synthetic failed decode'));else ok([k,s]);});});
 const c=vm.createContext({MOBILE:mobile,start,Promise});vm.runInContext(old+(candidate?'\n'+source:''),c);
 const submit=vm.runInContext('((k,s)=>sndDecode10(k,s))',c);
 // 24 concurrent background samples plus a second batch, errors and an exact priority-start order.
 for(let i=0;i<24;i++)works.push(submit('combat',i).then(x=>results.push(x),()=>results.push(['failed',i])));
 for(let i=24;i<64;i++)works.push(submit('variant',i).then(x=>results.push(x),()=>results.push(['failed',i])));
 await Promise.all(works);await new Promise(r=>setImmediate(r));
 assert.deepEqual(order,Array.from({length:64},(_,i)=>i));assert.equal(stats.live,0);
 if(candidate){const q=vm.runInContext('({active:SESQ1005.active,n:SESQ1005.q.length,peak:SESQ1005.peak})',c);assert.equal(q.active,0);assert.equal(q.n,0);assert.equal(q.peak,mobile?4:6);}
 return {peak:stats.peak,results:results.sort((a,b)=>a[1]-b[1])};
}
(async()=>{const [base,mob,pc]=await Promise.all([run(true,false),run(true,true),run(false,true)]);assert.deepEqual(mob.results,base.results);assert.deepEqual(pc.results,base.results);assert.equal(base.peak,64);assert.equal(mob.peak,4);assert.equal(pc.peak,6);console.log(`background audio attempts ${base.peak}→${mob.peak} mobile / ${pc.peak} desktop; 64 result identities, failures, FIFO and drained state exact`);})().catch(e=>{console.error(e);process.exitCode=1;});
