import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {test} from 'node:test';
import {marketAction1054 as market,trustedGoldGrant1054 as gold,trustedItemGrant1054 as item,verifiedBalance1054 as balance,verifiedItem1054 as owned,MAX_GOLD1054 as CAP} from './economy1054.mjs';
import {createSavesWorker} from './saves.mjs';
const schema=readFileSync(new URL('./economy1054.sql',import.meta.url),'utf8');
const gear=()=>({kind:'gear',rar:3,name:'Test miğferi',slot:'head',mods:[{k:'armor',v:4}],unid:0});
const open=(path=':memory:',init=true)=>{const sql=new DatabaseSync(path);sql.exec('PRAGMA busy_timeout=20000; PRAGMA foreign_keys=ON;');if(init){sql.exec(schema);sql.exec(schema);}return sql;};
const adapt=(sql,{afterRun}={})=>({prepare(q){const s=sql.prepare(q);return {bind(...b){return {async run(){const r=s.run(...b);afterRun?.(q,r);return {success:true,meta:{changes:Number(r.changes)}};},async first(){return s.get(...b)??null;}};}};}});
const act=(action,requestId,listingId,extra={})=>({action,requestId,listingId,...extra});
const list=(d,actor,requestId,listingId,itemId,generation=0,price=100)=>market(d,actor,act('list',requestId,listingId,{itemId,generation,price}));
const reject=(p,code)=>assert.rejects(p,e=>e?.name==='Economy1054Error'&&e.code===code,code);
const row=(s,id)=>s.prepare('SELECT * FROM econ1054_listings WHERE id=?').get(id);
const count=(s,t)=>s.prepare(`SELECT COUNT(*) n FROM ${t}`).get().n;
async function race(file,jobs){
 const gate=new SharedArrayBuffer(4),shared=new Int32Array(gate);
 const wrappers=jobs.map(job=>{
  const w=new Worker(new URL(import.meta.url),{workerData:{file,job,gate},execArgv:[]});
  let ready,done;const first=new Promise((r,j)=>{ready=r;w.once('error',j);});
  const result=new Promise((r,j)=>{done=r;w.once('error',j);w.once('exit',code=>{if(code!==0)j(Error('worker exit '+code));});});
  w.on('message',msg=>{if(msg.ready)ready();else done(msg);});return{w,first,result};
 });
 try{await Promise.all(wrappers.map(x=>x.first));Atomics.store(shared,0,1);Atomics.notify(shared,0);return await Promise.all(wrappers.map(x=>x.result));}finally{await Promise.all(wrappers.map(x=>x.w.terminate()));}
}
if(!isMainThread){
 const {file,job,gate}=workerData,sql=open(file,false),db=adapt(sql);parentPort.postMessage({ready:true});
 Atomics.wait(new Int32Array(gate),0,0,20000);
 try{const receipt=await market(db,job.actor,job.command);parentPort.postMessage({ok:true,receipt});}catch(e){parentPort.postMessage({ok:false,code:e.code});}finally{sql.close();}
}else{
 test('unconfigured schema fails closed; synthetic forged gameplay save cannot fund or prove an item',async()=>{
  const s=open(':memory:',false),d=adapt(s);await reject(balance(d,'forger'),'unavailable');await reject(market(d,'forger',act('buy','q','market')),'unavailable');
  s.exec(schema);s.exec('CREATE TABLE save_slots(account_id TEXT,slot INTEGER,rev INTEGER,data TEXT,updated_at INTEGER,PRIMARY KEY(account_id,slot));');
  const w=createSavesWorker(async()=>({sub:'forger'})),data=JSON.stringify({lvl:9,cls:'sovalye',name:'Synthetic',gold:999999999999,inv:[{...gear(),iid:'fake',gen734:0}],stash:[],eq:{}});
  const res=await w.fetch(new Request('https://local.test/api/saves/0',{method:'PUT',headers:{origin:'https://local.test','x-km-save-account':'forger','content-type':'application/json'},body:JSON.stringify({rev:0,data})}),{SAVES:d});
  assert.equal(res.status,200,'existing save shape validation is not economy attestation');
  assert.equal(await balance(d,'forger'),0);assert.equal(await owned(d,'forger','fake'),null);
  await item(d,'seller','server-item-1','real',gear());await list(d,'seller','list-1','real-list','real');
  await reject(market(d,'forger',act('buy','forge-buy','real-list')),'insufficient_verified_gold');
  await reject(list(d,'forger','fake-list','fake-list','fake'),'item_not_owned');
  await reject(market(d,'forger',{action:'buy',requestId:'inject',listingId:'real-list',gold:999999999}),'invalid_action');
  await reject(market(d,'forger',{action:'grant_gold',requestId:'inject',amount:999999999}),'invalid_action');
  await reject(market(d,'forger',{action:'list',requestId:'inject2',listingId:'a',itemId:'real',generation:0,price:1,owner:'seller'}),'invalid_action');
  assert.equal(row(s,'real-list').state,'open');assert.equal(count(s,'econ1054_events'),2);s.close();
 });
 test('server grants canonical idempotence, global replay, strict integer and bounded item validation',async()=>{
  const s=open(),d=adapt(s);const a=await gold(d,'alice','g1',500);assert.deepEqual(await gold(d,'alice','g1',500),a);
  await reject(gold(d,'alice','g1',501),'request_conflict');await reject(gold(d,'bob','g1',500),'grant_conflict');
  assert.equal(await balance(d,'alice'),500);assert.equal(await balance(d,'bob'),0);
  for(const bad of [0,-1,1.5,NaN,Infinity,CAP+1,'50'])await reject(gold(d,'alice','bad',bad),'invalid_grant');
  await gold(d,'full','whole',CAP);await reject(gold(d,'full','overflow',1),'balance_limit');
  const it=await item(d,'alice','g2','h1',gear());assert.deepEqual(await item(d,'alice','g2','h1',{mods:[{v:4,k:'armor'}],slot:'head',rar:3,name:'Test miğferi',kind:'gear',unid:0}),it);
  await reject(item(d,'bob','g3','h1',gear()),'item_conflict');await reject(item(d,'bob','g2','other',gear()),'grant_conflict');
  for(const bad of [{}, {...gear(),rar:1},{...gear(),unid:1},{...gear(),lock:true},{...gear(),bound:1},{...gear(),kopya735:1},{...gear(),name:'<bad>'},{...gear(),mods:[{n:Infinity}]},{...gear(),mods:Array(15).fill({})},{...gear(),stuff:'x'.repeat(6000)}])await reject(item(d,'alice','bad2','bad-id',bad),'invalid_item');
  const original=await owned(d,'alice','h1');assert.deepEqual(original.payload,gear());original.payload.mods[0].v=999999;assert.deepEqual((await owned(d,'alice','h1')).payload,gear());assert.equal(await owned(d,'bob','h1'),null);assert.equal(count(s,'econ1054_events'),3);s.close();
 });
 test('exact mutation receipts, self/other actor and stale generation rejection, delayed single 10% tax payout',async()=>{
  const s=open(),d=adapt(s);await gold(d,'buyer','gb',500);await item(d,'seller','gs','s1',gear());
  const listing=await list(d,'seller','l1','l1','s1',0,101);assert.equal(listing.state,'open');assert.equal((await owned(d,'seller','s1')).escrow,'l1');
  await reject(list(d,'seller','dup','another','s1'),'stale_item');await reject(market(d,'buyer',act('withdraw','wrong','l1')),'not_open_owner');
  await reject(market(d,'seller',act('buy','self','l1')),'self_purchase');await reject(market(d,'seller',act('payout','notyet','l1')),'not_sold_owner');
  const b=await market(d,'buyer',act('buy','buy1','l1'));assert.equal(b.verifiedGold,399);assert.equal(b.generation,1);assert.equal(b.amount,101);
  assert.equal(await owned(d,'seller','s1'),null);assert.equal((await owned(d,'buyer','s1')).escrow,null);assert.equal(await balance(d,'seller'),0);
  await reject(market(d,'buyer',act('payout','steal','l1')),'not_sold_owner');await reject(market(d,'buyer',act('buy','double','l1')),'listing_not_open');
  const p=await market(d,'seller',act('payout','pay1','l1'));assert.equal(p.amount,90);assert.equal(p.verifiedGold,90);assert.equal(row(s,'l1').state,'paid');
  assert.deepEqual(await market(d,'buyer',act('buy','buy1','l1')),b);assert.deepEqual(await market(d,'seller',act('payout','pay1','l1')),p);
  assert.deepEqual(await list(d,'seller','l1','l1','s1',0,101),listing);await reject(list(d,'seller','l1','l1','s1',0,99),'request_conflict');
  await reject(market(d,'seller',act('payout','pay2','l1')),'not_sold_owner');assert.equal(await balance(d,'seller')+await balance(d,'buyer'),489);
  await reject(list(d,'buyer','stale','l2','s1',0,100),'stale_item');await list(d,'buyer','good','l2','s1',1,100);
  const back=await market(d,'buyer',act('withdraw','w','l2'));assert.equal(back.generation,2);assert.deepEqual(await market(d,'buyer',act('withdraw','w','l2')),back);
  await reject(market(d,'buyer',act('withdraw','w2','l2')),'not_open_owner');assert.equal((await owned(d,'buyer','s1')).generation,2);
  assert.throws(()=>s.exec("DELETE FROM econ1054_events WHERE actor='buyer'"),/history_immutable/);assert.throws(()=>s.exec("UPDATE econ1054_receipts SET amount=5"),/history_immutable/);s.close();
 });
 test('strict market inputs, eight outstanding listings, real rollback and lost acknowledgement',async()=>{
  const s=open(),d=adapt(s);await gold(d,'buyer','buyerfund',1000);
  for(const n of [0,-1,1.5,50000001,NaN,'1'])await reject(list(d,'seller','invalid','invalid','i',0,n),'invalid_action');
  for(let i=0;i<9;i++)await item(d,'seller','r'+i,'i'+i,gear());
  for(let i=0;i<8;i++)await list(d,'seller','l'+i,'l'+i,'i'+i);
  await reject(list(d,'seller','l8','l8','i8'),'listing_limit');
  const pre=count(s,'econ1054_events');s.exec("CREATE TRIGGER stop_receipt BEFORE INSERT ON econ1054_receipts WHEN NEW.kind='buy' BEGIN SELECT RAISE(ABORT,'fixture_disk_failure'); END;");
  await reject(market(d,'buyer',act('buy','b0','l0')),'unavailable');assert.equal(count(s,'econ1054_events'),pre);assert.equal(await balance(d,'buyer'),1000);assert.equal(row(s,'l0').state,'open');assert.equal((await owned(d,'seller','i0')).escrow,'l0');
  s.exec('DROP TRIGGER stop_receipt');const lost=adapt(s,{afterRun(q,r){if(q.startsWith('INSERT INTO econ1054_events')&&r.changes===1)throw Error('transport disconnected after commit');}});
  const b=await market(lost,'buyer',act('buy','b0','l0'));assert.equal(b.verifiedGold,900);assert.deepEqual(await market(d,'buyer',act('buy','b0','l0')),b);
  await reject(list(d,'seller','l8','l8','i8'),'listing_limit');await market(d,'seller',act('payout','p0','l0'));await list(d,'seller','l8','l8','i8');
  assert.equal((await owned(d,'buyer','i0')).generation,1);
  // The payout cannot silently overflow the verified purse or mark the sale paid.
  await gold(d,'seller','cap',CAP-90);await market(d,'buyer',act('buy','b1','l1'));
  await reject(market(d,'seller',act('payout','p1','l1')),'balance_limit');assert.equal(row(s,'l1').state,'sold');assert.equal(await balance(d,'seller'),CAP);
  s.close();
 });
 test('true shared SQLite concurrent buyers and receipt replays, no overspend, withdraw race',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'dot-c6-')),file=join(dir,'market.sqlite');const s=open(file);s.exec('PRAGMA journal_mode=WAL;');const d=adapt(s);
  try{
   await item(d,'seller','r','first',gear());await list(d,'seller','l','first-list','first',0,101);
   for(let i=0;i<8;i++)await gold(d,'buyer'+i,'reward'+i,200);
   const R=await race(file,Array.from({length:8},(_,i)=>({actor:'buyer'+i,command:act('buy','try'+i,'first-list')})));
   assert.equal(R.filter(x=>x.ok).length,1);assert.equal(R.filter(x=>x.code==='listing_not_open').length,7);
   const n=R.findIndex(x=>x.ok);assert.equal(row(s,'first-list').buyer,'buyer'+n);assert.equal((await owned(d,'buyer'+n,'first')).generation,1);
   assert.deepEqual(await Promise.all(Array.from({length:8},(_,i)=>balance(d,'buyer'+i))),Array.from({length:8},(_,i)=>i===n?99:200));
   await item(d,'seller','r2','second',gear());await list(d,'seller','l2','second-list','second',0,100);await gold(d,'retry','retryfund',500);
   const retryJob={actor:'retry',command:act('buy','same','second-list')};const rr=await race(file,Array.from({length:8},()=>retryJob));
   assert(rr.every(x=>x.ok));for(const x of rr)assert.deepEqual(x.receipt,rr[0].receipt);assert.equal(await balance(d,'retry'),400);assert.equal((await owned(d,'retry','second')).generation,1);
   await gold(d,'one','onefund',100);for(let i=0;i<2;i++){await item(d,'seller','rr'+i,'i'+i,gear());await list(d,'seller','ll'+i,'list'+i,'i'+i);}
   const S=await race(file,[{actor:'one',command:act('buy','spend1','list0')},{actor:'one',command:act('buy','spend2','list1')}]);assert.equal(S.filter(x=>x.ok).length,1);assert.equal(S.filter(x=>x.code==='insufficient_verified_gold').length,1);assert.equal(await balance(d,'one'),0);
   await item(d,'seller','r3','third',gear());await list(d,'seller','l3','third-list','third');
   const W=await race(file,[{actor:'retry',command:act('buy','racewith','third-list')},{actor:'seller',command:act('withdraw','racewith','third-list')}]);assert.equal(W.filter(x=>x.ok).length,1);
   assert.equal(row(s,'third-list').state,W[0].ok?'sold':'back');assert.equal(await balance(d,'retry'),W[0].ok?300:400);assert.equal((await owned(d,W[0].ok?'retry':'seller','third')).generation,1);
   console.log('SQLite shared-file concurrent outcomes: 8 buyers / 1; 8 same-id requests / 1 debit; 2 listings / 1 solvent buy; withdraw-vs-buy / 1.');
  }finally{s.close();rmSync(dir,{recursive:true,force:true});}
 });
}
