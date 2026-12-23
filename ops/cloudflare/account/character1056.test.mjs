import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {createSavesWorker} from './saves.mjs';
import {activeCharacter1056 as active} from './character1056.mjs';
const original=readFileSync(new URL('./migration.sql',import.meta.url),'utf8'),schema=readFileSync(new URL('./character1056.sql',import.meta.url),'utf8');
const origin='https://fixture.local.test';
const open=(path=':memory:',init=true,registry=true)=>{const sql=new DatabaseSync(path);sql.exec('PRAGMA busy_timeout=20000; PRAGMA foreign_keys=ON;');if(init){sql.exec(original);if(registry){sql.exec(schema);sql.exec(schema);}}return sql;};
const db=(sql,{afterRun,observe}={})=>({prepare(q){observe?.(q);const s=sql.prepare(q);return {bind(...b){return{async first(){return s.get(...b)??null;},async run(){const r=s.run(...b);afterRun?.(q,r);return{success:true,meta:{changes:Number(r.changes)}};}};}};}});
const w=createSavesWorker(async req=>req.headers.has('x-fixture-sub')?{sub:req.headers.get('x-fixture-sub')}:undefined);
function character(name='Fixture'){return {cls:'sovalye',name,lvl:1,xp:0,maxFloor:1,createdAt:123456,inv:[],stash:[],eq:{},gold:5};}
const create=(rev=0,name='Fixture')=>({rev,data:JSON.stringify(character(name)),intent:'create'});
const tomb=rev=>({rev,data:null,intent:'delete'});
async function put(d,actor,slot,body,header=actor){const res=await w.fetch(new Request(`${origin}/api/saves/${slot}`,{method:'PUT',headers:{origin,'x-km-save-account':header,'x-fixture-sub':actor,'content-type':'application/json'},body:JSON.stringify(body)}),{SAVES:d});return {status:res.status,body:await res.json()};}
async function get(d,actor,slot){const res=await w.fetch(new Request(`${origin}/api/saves/${slot}`,{headers:{'x-km-save-account':actor,'x-fixture-sub':actor}}),{SAVES:d});assert.equal(res.status,200);return res.json();}
const rows=(s,a,slot)=>s.prepare('SELECT * FROM character1056_generations WHERE account_id=? AND slot=? ORDER BY born_rev').all(a,slot);
const err=(p,code)=>assert.rejects(p,e=>e?.name==='Character1056Error'&&e.code===code,code);
async function race(file,jobs){const gate=new SharedArrayBuffer(4),c=new Int32Array(gate);const W=jobs.map(job=>{const worker=new Worker(new URL(import.meta.url),{workerData:{file,job,gate},execArgv:[]});let ready,end;const first=new Promise((r,j)=>{ready=r;worker.once('error',j);});const final=new Promise((r,j)=>{end=r;worker.once('error',j);worker.once('exit',v=>{if(v!==0)j(Error('worker exit '+v));});});worker.on('message',m=>{if(m.ready)ready();else end(m);});return{worker,first,final};});
 try{await Promise.all(W.map(x=>x.first));Atomics.store(c,0,1);Atomics.notify(c,0);return await Promise.all(W.map(x=>x.final));}finally{await Promise.all(W.map(x=>x.worker.terminate()));}}
if(!isMainThread){const {file,job,gate}=workerData,s=open(file,false);parentPort.postMessage({ready:true});Atomics.wait(new Int32Array(gate),0,0,20000);try{parentPort.postMessage(await put(db(s),job.actor,job.slot,job.body));}finally{s.close();}}
else{
 test('absent migration unavailable; no backfill of occupied legacy rows; future reuse and ordinary save semantics',async()=>{
  const s=open(':memory:',true,false),d=db(s);
  assert.equal((await put(d,'legacy',0,{rev:0,data:JSON.stringify({...character(),lvl:17,gold:99999})})).status,200);
  assert.equal((await put(d,'legacy',1,create())).status,200);assert.equal((await put(d,'legacy',1,tomb(1))).status,200);
  await err(active(d,'legacy',0),'unavailable');s.exec(schema);s.exec(schema);
  assert.equal(await active(d,'legacy',0),null);assert.equal(await active(d,'legacy',1),null);assert.equal(s.prepare('SELECT COUNT(*) n FROM character1056_generations').get().n,0);
  const legacy=await get(d,'legacy',0);assert.equal(legacy.rev,1);const next=JSON.stringify({...JSON.parse(legacy.data),lvl:18,gold:123456});
  assert.deepEqual(await put(d,'legacy',0,{rev:1,data:next}),{status:200,body:{rev:2}});assert.equal(await active(d,'legacy',0),null);assert.equal((await get(d,'legacy',0)).data,next);
  assert.equal((await put(d,'legacy',0,tomb(2))).status,200);assert.equal(await active(d,'legacy',0),null);
  assert.equal((await put(d,'legacy',0,create(3))).status,200);const a=await active(d,'legacy',0);assert.equal(a.source,'reuse');assert.equal(a.bornRevision,4);
  assert.equal((await put(d,'legacy',1,create(2))).status,200);const b=await active(d,'legacy',1);assert.equal(b.bornRevision,3);assert.notEqual(a.generationId,b.generationId);assert.equal(rows(s,'legacy',0).length,1);assert.equal(rows(s,'legacy',1).length,1);s.close();
 });
 test('stable opaque identity ignores client createdAt/class/name/items/gold, no eligibility or grants',async()=>{
  const s=open(),observed=[],d=db(s,{observe:q=>observed.push(q)});
  // Original rev0 path can accept an arbitrary non-create snapshot. Identity
  // allocation is never evidence that this was an explicit, honest birth.
  const raw=JSON.stringify({...character('Legacy shape'),lvl:99,gold:999999999999,inv:[{iid:'forged',name:'private item'}]});
  assert.equal((await put(d,'alice',0,{rev:0,data:raw})).status,200);
  observed.length=0;const a=await active(d,'alice',0);assert.equal(observed.length,1);assert.match(observed[0],/s\.data IS NOT NULL/);assert(!observed[0].includes('JSON'));assert.deepEqual(Object.keys(a).sort(),['accountId','slot','generationId','bornRevision','saveRevision','source','identityOnly','provenance'].sort());
  assert.equal(a.identityOnly,true);assert.equal(a.provenance,'unverified');assert.equal(a.source,'first_write');assert.equal(a.bornRevision,1);assert.match(a.generationId,/^[0-9a-f]{32}$/);assert(!('eligible' in a));assert(!('marketEligible' in a));
  assert.equal((await put(d,'alice',0,{rev:1,data:JSON.stringify({...JSON.parse(raw),gold:1,inv:[],lvl:100})})).status,200);const b=await active(d,'alice',0);assert.equal(b.saveRevision,2);assert.equal(b.generationId,a.generationId);
  for(const changes of [{createdAt:7},{name:'New name'},{cls:'cadi'}])assert.equal((await put(d,'alice',0,{rev:2,data:JSON.stringify({...JSON.parse(raw),lvl:100,...changes})})).status,400);
  assert.equal((await active(d,'alice',0)).generationId,a.generationId);assert.equal(rows(s,'alice',0).length,1);
  assert.equal((await put(d,'alice',1,create())).status,200);assert.equal((await put(d,'bob',0,create())).status,200);
  const c=await active(d,'alice',1),e=await active(d,'bob',0);assert.equal(new Set([a.generationId,c.generationId,e.generationId]).size,3);
  assert.equal(await active(d,'unknown',0),null);await err(active(d,'alice',16),'invalid_identity');await err(active(d,'',0),'invalid_identity');await err(active(d,'alice','0'),'invalid_identity');
  assert.equal(s.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE name LIKE 'econ1054_%'").get().n,0);
  assert.throws(()=>s.exec("UPDATE character1056_generations SET generation_id='00000000000000000000000000000000' WHERE account_id='alice'"),/character1056_immutable/);
  assert.throws(()=>s.exec("UPDATE character1056_generations SET retired_rev=3 WHERE account_id='alice' AND slot=0"),/character1056_immutable/);
  assert.throws(()=>s.exec('DELETE FROM character1056_generations'),/character1056_immutable/);s.close();
 });
 test('actual save-worker lost ACK, tombstone retirement, replay/reuse with identical createdAt and data',async()=>{
  const s=open(),d=db(s),lost=db(s,{afterRun(q,r){if(/^(INSERT INTO|UPDATE) save_slots/.test(q)&&r.changes===1)throw Error('lost acknowledgement after commit');}});
  const first=create();assert.equal((await put(lost,'alice',0,first)).status,503);const a=await active(d,'alice',0);assert.equal(a.bornRevision,1);
  assert.deepEqual(await put(d,'alice',0,first),{status:200,body:{rev:1}});assert.equal((await active(d,'alice',0)).generationId,a.generationId);assert.equal(rows(s,'alice',0).length,1);
  assert.equal((await put(lost,'alice',0,tomb(1))).status,503);assert.equal(await active(d,'alice',0),null);assert.equal(rows(s,'alice',0)[0].retired_rev,2);
  assert.deepEqual(await put(d,'alice',0,tomb(1)),{status:200,body:{rev:2}});assert.equal(rows(s,'alice',0).length,1);
  assert.equal((await put(d,'alice',0,{rev:2,data:first.data})).status,409);assert.equal(await active(d,'alice',0),null);
  const same=create(2);assert.equal(same.data,first.data);assert.equal((await put(lost,'alice',0,same)).status,503);const b=await active(d,'alice',0);assert.equal(b.source,'reuse');assert.equal(b.bornRevision,3);assert.notEqual(a.generationId,b.generationId);
  assert.deepEqual(await put(d,'alice',0,same),{status:200,body:{rev:3}});assert.equal((await active(d,'alice',0)).generationId,b.generationId);assert.equal(rows(s,'alice',0).length,2);
  assert.equal((await put(d,'alice',0,tomb(1))).status,409);assert.equal((await put(d,'alice',0,{rev:1,data:first.data})).status,409);assert.equal((await put(d,'alice',0,tomb(3),'other-account')).status,409);
  assert.equal((await active(d,'alice',0)).generationId,b.generationId);assert.equal(rows(s,'alice',0)[0].retired_rev,2);assert.equal(rows(s,'alice',0)[1].retired_rev,null);assert.equal(await active(d,'other-account',0),null);s.close();
 });
 test('registry trigger failure atomically rolls original save creation, deletion and reuse back',async()=>{
  const s=open(),d=db(s);s.exec("CREATE TRIGGER fixture_birth_failure BEFORE INSERT ON character1056_generations BEGIN SELECT RAISE(ABORT,'fixture_failure'); END;");
  assert.equal((await put(d,'alice',0,create())).status,503);assert.deepEqual(await get(d,'alice',0),{rev:0,data:null});assert.equal(await active(d,'alice',0),null);assert.equal(rows(s,'alice',0).length,0);
  s.exec('DROP TRIGGER fixture_birth_failure');assert.equal((await put(d,'alice',0,create())).status,200);const a=await active(d,'alice',0);
  s.exec("CREATE TRIGGER fixture_retire_failure BEFORE UPDATE OF retired_rev ON character1056_generations BEGIN SELECT RAISE(ABORT,'fixture_failure'); END;");
  assert.equal((await put(d,'alice',0,tomb(1))).status,503);assert.deepEqual(await get(d,'alice',0),{rev:1,data:create().data});assert.equal((await active(d,'alice',0)).generationId,a.generationId);assert.equal(rows(s,'alice',0)[0].retired_rev,null);
  s.exec('DROP TRIGGER fixture_retire_failure');assert.equal((await put(d,'alice',0,tomb(1))).status,200);
  s.exec("CREATE TRIGGER fixture_reuse_failure BEFORE INSERT ON character1056_generations BEGIN SELECT RAISE(ABORT,'fixture_failure'); END;");
  assert.equal((await put(d,'alice',0,create(2))).status,503);assert.deepEqual(await get(d,'alice',0),{rev:2,data:null});assert.equal(await active(d,'alice',0),null);assert.equal(rows(s,'alice',0).length,1);assert.equal(rows(s,'alice',0)[0].retired_rev,2);
  s.exec('DROP TRIGGER fixture_reuse_failure');assert.equal((await put(d,'alice',0,create(2))).status,200);assert.notEqual((await active(d,'alice',0)).generationId,a.generationId);s.close();
 });
 test('actual worker shared SQLite WAL races: 8 exact creates, conflicting creates, delete/save CAS, stale and exact reuse storm',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'dot-character-')),file=join(dir,'registry.sqlite'),s=open(file);s.exec('PRAGMA journal_mode=WAL;');const d=db(s);
  const job=(actor,slot,body)=>({actor,slot,body});try{
   const X=await race(file,Array.from({length:8},()=>job('alice',0,create())));assert(X.every(x=>x.status===200&&x.body.rev===1));assert.equal(rows(s,'alice',0).length,1);const a=await active(d,'alice',0);
   const conflict=await race(file,[job('bob',0,create(0,'One')),job('bob',0,create(0,'Two'))]);assert.equal(conflict.filter(x=>x.status===200).length,1);assert.equal(conflict.filter(x=>x.status===409).length,1);assert.equal(rows(s,'bob',0).length,1);
   // Existing CAS decides the winner, the generation transition must match it.
   const U=await race(file,[job('alice',0,tomb(1)),job('alice',0,{rev:1,data:JSON.stringify({...character(),lvl:2,xp:10})})]);assert.equal(U.filter(x=>x.status===200).length,1);assert.equal(U.filter(x=>x.status===409).length,1);
   if(U[0].status===200){assert.equal(await active(d,'alice',0),null);assert.equal(rows(s,'alice',0)[0].retired_rev,2);}else{assert.equal((await active(d,'alice',0)).generationId,a.generationId);assert.equal(rows(s,'alice',0)[0].retired_rev,null);assert.equal((await put(d,'alice',0,tomb(2))).status,200);}
   const t=(await get(d,'alice',0)).rev;assert.equal(await active(d,'alice',0),null);
   const V=await race(file,[...Array.from({length:8},()=>job('alice',0,create(t))),...Array.from({length:8},()=>job('alice',0,{rev:1,data:create().data}))]);
   assert(V.slice(0,8).every(x=>x.status===200&&x.body.rev===t+1));assert(V.slice(8).every(x=>x.status===409));
   const b=await active(d,'alice',0);assert.notEqual(a.generationId,b.generationId);assert.equal(b.bornRevision,t+1);assert.equal(rows(s,'alice',0).length,2);assert.equal(rows(s,'alice',0)[0].retired_rev,t);assert.equal(rows(s,'alice',0)[1].retired_rev,null);
   console.log('SQLite WAL real save-worker races: 8 exact creates / 1 generation; 2 competing creates / 1; save vs delete / 1; 8 exact reuses / 1 new generation plus 8 stale saves denied.');
  }finally{s.close();rmSync(dir,{recursive:true,force:true});}
 });
}
