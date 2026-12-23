import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';
import {weekly1055,week1055,law1055,score1055,WEEKLY_PROOF1055} from './weekly1055.mjs';
const schema=readFileSync(new URL('./weekly1055.sql',import.meta.url),'utf8');
const start=Date.parse('2026-12-21T00:00:00.000Z'),next=start+7*86400000;
const ctx=(id='hero')=>({id,name:'Sentetik Kahraman',classId:'sovalye',level:20,maxFloor:5,eligible:true,solo:true});
const open=(path=':memory:',init=true)=>{const s=new DatabaseSync(path);s.exec('PRAGMA busy_timeout=20000; PRAGMA foreign_keys=ON;');if(init){s.exec(schema);s.exec(schema);}return s;};
const adapter=(s,{afterRun}={})=>({prepare(q){const stmt=s.prepare(q);return{bind(...args){return{async first(){return stmt.get(...args)??null;},async all(){return{success:true,results:stmt.all(...args)};},async run(){const r=stmt.run(...args);afterRun?.(q,r);return{success:true,meta:{changes:Number(r.changes)}};}};}};}});
const reject=(p,code)=>assert.rejects(p,e=>e?.name==='Weekly1055Error'&&e.code===code,code);
const count=(s,t)=>s.prepare(`SELECT COUNT(*) n FROM ${t}`).get().n;
const submission=(attemptId,requestId,floors=3,seconds=60,kills=50)=>({attemptId,requestId,floors,seconds,kills,score:score1055(floors,seconds,kills)});
async function race(file,jobs){
 const gate=new SharedArrayBuffer(4),control=new Int32Array(gate);
 const W=jobs.map(job=>{
  const w=new Worker(new URL(import.meta.url),{workerData:{file,gate,job},execArgv:[]});
  let ready,done;const first=new Promise((r,j)=>{ready=r;w.once('error',j);});const result=new Promise((r,j)=>{done=r;w.once('error',j);w.once('exit',c=>{if(c!==0)j(Error('worker exit '+c));});});
  w.on('message',m=>{if(m.ready)ready();else done(m);});return{w,first,result};
 });
 try{await Promise.all(W.map(x=>x.first));Atomics.store(control,0,1);Atomics.notify(control,0);return await Promise.all(W.map(x=>x.result));}finally{await Promise.all(W.map(x=>x.w.terminate()));}
}
if(!isMainThread){
 const {file,gate,job}=workerData,s=open(file,false),api=weekly1055(adapter(s),{now:()=>job.at});parentPort.postMessage({ready:true});
 Atomics.wait(new Int32Array(gate),0,0,20000);
 try{const value=job.kind==='reserve'?await api.reserve(job.account,job.context,job.command):await api.finish(job.account,job.command);parentPort.postMessage({ok:true,value});}catch(e){parentPort.postMessage({ok:false,code:e.code});}finally{s.close();}
}else{
 test('native Monday UTC week, deterministic 3-floor/2-curse seed and score formula parity',()=>{
  assert.equal(week1055(start),week1055(start-1)+1);assert.equal(week1055(next-1),week1055(start));assert.equal(week1055(next),week1055(start)+1);
  const nativeWeek=readFileSync(new URL('../../..'+'/src/js/paket/13_content.js',import.meta.url),'utf8').match(/function weekNo\(\)\{[^\n]+\}/)?.[0];
  const nativeRng=readFileSync(new URL('../../../src/js/ag/12_net.js',import.meta.url),'utf8').match(/^function mulberry\([^\n]+$/m)?.[0];
  const nativeWeekly=readFileSync(new URL('../../../src/js/x/732_haftalik_yasa.js',import.meta.url),'utf8');
  const yasa=nativeWeekly.split('\n').find(l=>l.trimStart().startsWith('const yasa=w=>'));
  const puan=nativeWeekly.split('\n').find(l=>l.trimStart().startsWith('const puan='));
  const nativeCurse=readFileSync(new URL('../../../src/js/x/730_sonsuz_inis.js',import.meta.url),'utf8').split('const L={')[1].split('const A=')[0];
  const K=[...nativeCurse.matchAll(/\b([a-z]+):\{y:/g)].map(x=>x[1]);assert.equal(K.length,10);assert(nativeWeek&&nativeRng&&yasa&&puan);
  let nativeNow=0;const native=runInNewContext(`${nativeWeek}\n${nativeRng}\n${yasa}\n${puan}\n({weekNo,yasa,puan})`,{Date:{now:()=>nativeNow},LANET730:{L:Object.fromEntries(K.map(k=>[k,{}]))},N:3});
  for(const t of [0,start-1,start,start+1,next-1,next,next+1,Date.parse('2026-12-24T12:00:00Z')]){nativeNow=t;assert.equal(native.weekNo(),week1055(t));}
  for(const w of [...Array.from({length:512},(_,i)=>week1055(start)-256+i),0,3000]){
   const a=law1055(w);assert.equal(JSON.stringify(a),JSON.stringify(native.yasa(w)));assert.equal(new Set(a.l).size,2);assert.equal(a.kat.length,3);assert(a.seed.every(v=>Number.isInteger(v)&&v>=1&&v<=100000000));
  }
  for(let f=0;f<=3;f++)for(const t of [0,1,44,45,46,899,900,901,14400])for(const k of [0,1,299,300,301,600]){
   if(f===3&&t<45)assert.throws(()=>score1055(f,t,k),/invalid_score/);else assert.equal(score1055(f,t,k),native.puan(f,t,k));
  }
 });
 test('no schema fails closed; trusted context only; one reservation by account/week with stable retry',async()=>{
  const s=open(':memory:',false),api=weekly1055(adapter(s),{now:()=>start});await reject(api.status('alice'),'unavailable');await reject(api.reserve('alice',ctx(),{requestId:'q'}),'unavailable');
  s.exec(schema);for(const c of [{...ctx(),eligible:false},{...ctx(),solo:false},{...ctx(),maxFloor:4},{...ctx(),classId:'unauthorized'},{...ctx(),level:121},{...ctx(),name:'<bad>'},{...ctx(),name:'  '},{...ctx(),uid:'forged'}])await reject(api.reserve('alice',c,{requestId:'bad'}),'character_ineligible');
  for(const c of [{requestId:'bad',week:999},{requestId:'bad',account:'bob'},{requestId:'bad',now:start+500000},{requestId:'bad',maxFloor:999},{requestId:''},null])await reject(api.reserve('alice',ctx(),c),'invalid_request');
  assert.equal((await api.status('alice')).attempt,null);
  const r=await api.reserve('alice',ctx(),{requestId:'r1'}),b=await api.reserve('alice',ctx(),{requestId:'r1'});assert.deepEqual(r,b);
  assert.equal(r.week,week1055(start));assert.equal(r.expiresAt,next);assert.equal(r.verification,'formula_only');assert(!('account_id' in r));assert.equal(r.state,'reserved');
  await reject(api.reserve('alice',ctx('other-char'),{requestId:'r1'}),'request_conflict');await reject(api.reserve('alice',ctx('other-char'),{requestId:'r2'}),'attempt_used');
  const other=await api.reserve('bob',ctx(),{requestId:'r1'});assert.notEqual(other.attemptId,r.attemptId);assert.deepEqual(other.challenge,r.challenge);assert.equal(count(s,'weekly1055_attempts'),2);s.close();
 });
 test('bounded claims, server time, immutable exact completion and sanitized formula-only board; no reward or save mutation',async()=>{
  const s=open(),d=adapter(s);s.exec("CREATE TABLE save_slots(account_id TEXT,data TEXT); INSERT INTO save_slots VALUES('alice','untouched');");let at=start;const api=weekly1055(d,{now:()=>at});
  const a=await api.reserve('alice',ctx(),{requestId:'r'}),b=await api.reserve('bob',{...ctx('b'),name:'Başka Oyuncu',classId:'cadi'},{requestId:'r'});
  const c=submission(a.attemptId,'finish');
  const sql=s.prepare('INSERT INTO weekly1055_results(account_id,week,attempt_id,request_id,floors,seconds,kills,score,finished_at,verification) VALUES(?,?,?,?,?,?,?,?,?,?)');
  assert.throws(()=>sql.run('alice',a.week,a.attemptId,'direct-forged',3,60,50,9999,start+61000,'formula_only'),/CHECK constraint/);
  assert.throws(()=>sql.run('bob',a.week,a.attemptId,'direct-stolen',3,60,50,c.score,start+61000,'formula_only'),/attempt_unavailable/);
  assert.throws(()=>sql.run('alice',a.week,a.attemptId,'direct-too-fast',3,60,50,c.score,start,'formula_only'),/elapsed_invalid/);
  assert.throws(()=>sql.run('alice',a.week,a.attemptId,'direct-proof',3,60,50,c.score,start+61000,'verified'),/CHECK constraint/);
  assert.equal(count(s,'weekly1055_results'),0);await reject(api.finish('bob',c),'attempt_unavailable');await reject(api.finish('alice',{...c,week:a.week}),'invalid_request');
  await reject(api.finish('alice',{...c,score:c.score+1}),'invalid_score');await reject(api.finish('alice',{...c,seconds:'60'}),'invalid_score');await reject(api.finish('alice',{...c,floors:4}),'invalid_score');await reject(api.finish('alice',{...c,kills:601}),'invalid_score');await reject(api.finish('alice',{...c,seconds:44,score:4056}),'invalid_score');await reject(api.finish('alice',c),'elapsed_invalid');
  at=start-1;await reject(api.finish('alice',c),'attempt_expired');
  at=start+5000;const timeCase=await api.reserve('clock',ctx(),{requestId:'r'});at=start+4000;await reject(api.finish('clock',submission(timeCase.attemptId,'clock-f',0,0,0)),'time_invalid');
  at=start+61000;
  const r=await api.finish('alice',c);assert.equal(r.verification,'formula_only');assert.equal(r.rewardGranted,false);assert.equal(r.score,c.score);assert.equal(r.finishedAt,at);assert.deepEqual(await api.finish('alice',c),r);
  await reject(api.finish('alice',{...c,kills:49,score:score1055(3,60,49)}),'request_conflict');await reject(api.finish('alice',{...c,requestId:'f2'}),'already_completed');
  const st=await api.status('alice');assert.equal(st.attempt.state,'completed');assert.deepEqual(st.result,r);
  const q=submission(b.attemptId,'f',2,30,100);await api.finish('bob',q);const board=await api.board('viewer',2);
  assert.equal(board.verification,WEEKLY_PROOF1055);assert.deepEqual(board.entries.map(x=>x.name),['Sentetik Kahraman','Başka Oyuncu']);assert(board.entries.every(x=>x.verification==='formula_only'&&!Object.keys(x).some(k=>/account|request|attempt|character_id|email/i.test(k))));
  await reject(api.board('',2),'invalid_account');await reject(api.board('a',101),'invalid_request');
  assert.equal(count(s,'weekly1055_results'),2);assert.equal(s.prepare('SELECT data FROM save_slots').get().data,'untouched');assert.equal(s.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE name LIKE 'econ1054_%'").get().n,0);
  assert.throws(()=>s.exec('DELETE FROM weekly1055_attempts'),/history_immutable/);assert.throws(()=>s.exec('UPDATE weekly1055_results SET score=1'),/history_immutable/);s.close();
 });
 test('lost acknowledgement, atomic trigger rollback, request ID replay across UTC week boundary',async()=>{
  const s=open();let at=start;const standard=weekly1055(adapter(s),{now:()=>at});const lost=weekly1055(adapter(s,{afterRun(q,r){if(r.changes===1)throw Error('connection dropped after commit');}}),{now:()=>at});
  const a=await lost.reserve('alice',ctx(),{requestId:'same'});assert.deepEqual(await standard.reserve('alice',ctx(),{requestId:'same'}),a);
  s.exec("CREATE TRIGGER fixture_failure AFTER INSERT ON weekly1055_results BEGIN SELECT RAISE(ABORT,'fixture_disk_failure'); END;");
  at=start+61000;const c=submission(a.attemptId,'f');await reject(standard.finish('alice',c),'unavailable');assert.equal(count(s,'weekly1055_results'),0);assert.equal((await standard.status('alice')).attempt.state,'reserved');
  s.exec('DROP TRIGGER fixture_failure');const r=await lost.finish('alice',c);assert.deepEqual(await standard.finish('alice',c),r);
  const b=await standard.reserve('bob',ctx(),{requestId:'same'});at=next;
  assert.deepEqual(await standard.finish('alice',c),r,'lost-response replay returns immutable previous-week receipt');
  const old=await standard.reserve('bob',ctx(),{requestId:'same'});assert.equal(old.attemptId,b.attemptId);assert.equal(old.state,'expired');await reject(standard.finish('bob',submission(b.attemptId,'expired')),'attempt_expired');
  const n=await standard.reserve('bob',ctx(),{requestId:'different'});assert.equal(n.week,a.week+1);assert.notEqual(n.attemptId,b.attemptId);assert.equal((await standard.status('alice')).attempt,null);assert.equal((await standard.board('alice')).entries.length,0);
  const aa=await standard.reserve('alice',ctx(),{requestId:'new-week'});at+=61000;await reject(standard.finish('alice',submission(aa.attemptId,'f')),'request_conflict');assert.equal(count(s,'weekly1055_results'),1);s.close();
 });
 test('true shared SQLite races: 8 simultaneous reserves, same-request retries, completions and replay storms',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'dot-weekly-')),file=join(dir,'weekly.sqlite'),s=open(file);s.exec('PRAGMA journal_mode=WAL;');let at=start;
  const api=weekly1055(adapter(s),{now:()=>at});const reserveJob=(account,requestId)=>({kind:'reserve',at:start,account,context:ctx(),command:{requestId}});
  try{
   const R=await race(file,Array.from({length:8},(_,i)=>reserveJob('alice','r'+i)));assert.equal(R.filter(x=>x.ok).length,1);assert.equal(R.filter(x=>x.code==='attempt_used').length,7);const a=R.find(x=>x.ok).value;
   const B=await race(file,Array.from({length:8},()=>reserveJob('bob','same')));assert(B.every(x=>x.ok));const b=B[0].value;for(const x of B)assert.deepEqual(x.value,b);assert.equal(count(s,'weekly1055_attempts'),2);
   const finishJob=(account,a,requestId)=>({kind:'finish',account,at:start+61000,command:submission(a.attemptId,requestId)});
   const F=await race(file,Array.from({length:8},(_,i)=>finishJob('alice',a,'f'+i)));assert.equal(F.filter(x=>x.ok).length,1);assert.equal(F.filter(x=>x.code==='already_completed').length,7);
   const Q=await race(file,Array.from({length:8},()=>finishJob('bob',b,'same-finish')));assert(Q.every(x=>x.ok));for(const x of Q)assert.deepEqual(x.value,Q[0].value);assert.equal(count(s,'weekly1055_results'),2);
   at=start+70000;assert.equal((await api.board('alice')).entries.length,2);assert.equal((await api.status('alice')).attempt.state,'completed');
   console.log('SQLite WAL shared-file: 8 requests / 1 reservation; 8 exact reserve replays / 1; 8 results / 1 immutable result; 8 exact result replays / 1.');
  }finally{s.close();rmSync(dir,{recursive:true,force:true});}
 });
}
