import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {createSavesWorker} from './saves.mjs';
import {bindGeneration1057 as bind} from './generation_guard1057.mjs';
import {marketAction1054 as market,trustedGoldGrant1054 as gold,trustedItemGrant1054 as item,verifiedBalance1054 as balance,verifiedItem1054 as owned} from './economy1054.mjs';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const schema=read('generation_guard1057.sql');
const gear={kind:'gear',rar:3,name:'Fixture',slot:'head',mods:[]};
const open=(file=':memory:',init=true,guard=true)=>{const s=new DatabaseSync(file);s.exec('PRAGMA busy_timeout=20000; PRAGMA foreign_keys=ON;');if(init){for(const n of ['migration.sql','economy1054.sql','character1056.sql'])s.exec(read(n));if(guard)install(s);}return s;};
function install(s){s.exec('BEGIN IMMEDIATE;');try{s.exec(schema);s.exec('COMMIT;');}catch(e){s.exec('ROLLBACK;');throw e;}}
const db=(s,{afterRun,beforeRun}={})=>({prepare(q){const v=s.prepare(q);return{bind(...a){return{async first(){return v.get(...a)??null;},async run(){beforeRun?.(q);const r=v.run(...a);afterRun?.(q,r);return{success:true,meta:{changes:Number(r.changes)}};}};}};}});
const w=createSavesWorker(async req=>({sub:req.headers.get('x-fixture-sub')}));
const body=JSON.stringify({cls:'sovalye',name:'Fixture',lvl:1,xp:0,maxFloor:1,createdAt:12345,inv:[{...gear,iid:'fake'}],stash:[],eq:{},gold:999999999999});
const create=rev=>({rev,data:body,intent:'create'}),del=rev=>({rev,data:null,intent:'delete'});
async function put(d,a,b,slot=0){const r=await w.fetch(new Request('https://fixture.test/api/saves/'+slot,{method:'PUT',headers:{origin:'https://fixture.test','x-km-save-account':a,'x-fixture-sub':a,'content-type':'application/json'},body:JSON.stringify(b)}),{SAVES:d});return r.status;}
const count=(s,t)=>s.prepare('SELECT COUNT(*) n FROM '+t).get().n;
const reject=p=>assert.rejects(p,e=>e?.name==='Economy1054Error'&&e.code==='unavailable');
const cmd=(action,requestId,listingId,extra={})=>({action,requestId,listingId,...extra});
const list=(d,actor,listingId,itemId)=>market(d,actor,cmd('list','list-'+listingId,listingId,{itemId,generation:0,price:100}));
async function birth(d,a,rev=0){assert.equal(await put(d,a,create(rev)),200);const c=await bind(d,a,0);assert(c);return c;}
async function setup(d){const seller=await birth(d,'seller'),buyer=await birth(d,'buyer');await gold(d,buyer.actor,'initial-gold',200);await item(d,seller.actor,'initial-item','gear-1',gear);await list(d,seller.actor,'listing','gear-1');return {seller,buyer};}
async function job(d,j){try{
 if(j.op==='delete')return{status:await put(d,j.account,del(j.rev))};
 if(j.op==='reuse')return{status:await put(d,j.account,create(j.rev))};
 if(j.op==='bind')return{alias:await bind(d,j.account,0)};
 if(j.op==='grant')return{receipt:await gold(d,j.actor,j.id,20)};
 return{receipt:await market(d,j.actor,cmd('buy',j.id,'listing'))};
 }catch(e){return{error:e.code};}}
async function race(file,jobs){const gate=new SharedArrayBuffer(4),sync=new Int32Array(gate);
 const xs=jobs.map(j=>{const w=new Worker(new URL(import.meta.url),{workerData:{file,j,gate},execArgv:[]});let ready,done;const a=new Promise((r,x)=>{ready=r;w.once('error',x);});const b=new Promise((r,x)=>{done=r;w.once('error',x);w.once('exit',c=>{if(c!==0)x(Error('worker '+c));});});w.on('message',m=>m.ready?ready():done(m));return{w,a,b};});
 try{await Promise.all(xs.map(x=>x.a));Atomics.store(sync,0,1);Atomics.notify(sync,0);return await Promise.all(xs.map(x=>x.b));}finally{await Promise.all(xs.map(x=>x.w.terminate()));}
}
if(!isMainThread){const {file,j,gate}=workerData,s=open(file,false);parentPort.postMessage({ready:true});Atomics.wait(new Int32Array(gate),0,0,20000);try{parentPort.postMessage(await job(db(s),j));}finally{s.close();}}
else{
 test('initial nonempty staging ledger rejected transactionally; missing migration unavailable; no production fallback',async()=>{
  const missing=new DatabaseSync(':memory:');missing.exec(read('migration.sql'));missing.exec(read('economy1054.sql'));assert.throws(()=>install(missing),/CHECK constraint failed/);assert.equal(missing.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE name LIKE 'generation1057_%'").get().n,0);missing.close();
  const s=open(':memory:',true,false),d=db(s);
  assert.equal(await put(d,'legacy',create(0)),200);await assert.rejects(bind(d,'legacy',0),e=>e.code==='unavailable');
  await gold(d,'fixture-only','prior',11);
  assert.throws(()=>install(s),/CHECK constraint failed/);
  assert.equal(await balance(d,'fixture-only'),11);assert.equal(s.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE name LIKE 'generation1057_%'").get().n,0);s.close();
 });
 test('no legacy backfill, alias stable, exact hash, forged save cannot buy/list; raw reassignment rejected',async()=>{
  const s=new DatabaseSync(':memory:');s.exec('PRAGMA foreign_keys=ON;');s.exec(read('migration.sql'));const d=db(s);
  assert.equal(await put(d,'legacy',create(0)),200);s.exec(read('economy1054.sql'));s.exec(read('character1056.sql'));install(s);
  assert.equal(await bind(d,'legacy',0),null);await reject(gold(d,'legacy','legacy-gold',100));
  const a=await birth(d,'buyer');assert.equal(a.identityOnly,true);assert.equal(a.provenance,'unverified');assert(!('eligible' in a));assert(!('marketEligible' in a));
  assert.equal(a.actor,'km-v10:'+createHash('sha256').update(JSON.stringify(['buyer',a.generationId])).digest('hex'));
  assert.equal(await put(d,'buyer',{rev:1,data:body}),200);assert.deepEqual(await bind(d,'buyer',0),a);
  const seller=await birth(d,'seller');await item(d,seller.actor,'s1','real',gear);await list(d,seller.actor,'listing','real');
  await assert.rejects(market(d,a.actor,cmd('buy','forge','listing')),e=>e.code==='insufficient_verified_gold');
  await assert.rejects(list(d,a.actor,'forge-l','fake'),e=>e.code==='item_not_owned');
  await reject(gold(d,'unknown','unmapped',1));await reject(market(d,'unknown',cmd('buy','unknown','listing')));
  assert.throws(()=>s.prepare('INSERT OR REPLACE INTO generation1057_aliases VALUES(?,?)').run(a.actor,seller.generationId),/immutable/);
  assert.throws(()=>s.prepare('INSERT OR REPLACE INTO generation1057_aliases VALUES(?,?)').run(seller.actor,a.generationId),/immutable/);
  assert.throws(()=>s.exec('DELETE FROM generation1057_aliases'),/immutable/);assert.throws(()=>s.exec("UPDATE generation1057_aliases SET actor='fake'"),/immutable/);
  assert.equal(count(s,'generation1057_aliases'),2);install(s);assert.deepEqual(await bind(d,'buyer',0),a);
  s.exec('DROP TRIGGER generation1057_event_active');await assert.rejects(bind(d,'buyer',0),e=>e.code==='unavailable');install(s);assert.deepEqual(await bind(d,'buyer',0),a);
  s.close();
 });
 test('seller retired: no purchase/withdraw/grant, old escrow and balance preserved; reuse cannot inherit',async()=>{
  const s=open(),d=db(s),{seller,buyer}=await setup(d);const prior=await gold(d,seller.actor,'seller-balance',13);
  assert.equal(await put(d,'seller',del(1)),200);assert.equal(await bind(d,'seller',0),null);
  await reject(market(d,buyer.actor,cmd('buy','b','listing')));await reject(market(d,seller.actor,cmd('withdraw','w','listing')));await reject(gold(d,seller.actor,'late',20));
  assert.deepEqual(await gold(d,seller.actor,'seller-balance',13),prior); // historical receipt only; no new write
  const newSeller=await birth(d,'seller',2);assert.notEqual(newSeller.actor,seller.actor);
  assert.equal(await balance(d,newSeller.actor),0);assert.equal(await owned(d,newSeller.actor,'gear-1'),null);
  assert.equal(await balance(d,seller.actor),13);assert.equal((await owned(d,seller.actor,'gear-1')).escrow,'listing');
  assert.equal(s.prepare("SELECT state FROM econ1054_listings WHERE id='listing'").get().state,'open');assert.equal(await balance(d,buyer.actor),200);
  await assert.rejects(market(d,newSeller.actor,cmd('withdraw','new-w','listing')),e=>e.code==='not_open_owner');
  assert.equal(count(s,'generation1057_aliases'),3);s.close();
 });
 test('late alias race, lost ACK, buy rollback and post-retirement receipt exactness',async()=>{
  const s=open(),d=db(s);
  assert.equal(await put(d,'late',create(0)),200);
  // Interleave a synthetic direct save CAS transition between identity read and insert; real worker races below.
  let once=false;const late=db(s,{beforeRun(q){if(q.startsWith('INSERT INTO generation1057_aliases')&&!once){once=true;s.exec("UPDATE save_slots SET rev=2,data=NULL WHERE account_id='late' AND slot=0 AND rev=1");}}});
  assert.equal(await bind(late,'late',0),null);assert.equal(count(s,'generation1057_aliases'),0);
  assert.equal(await put(d,'late',create(2)),200);const ack=db(s,{afterRun(q,r){if(q.startsWith('INSERT INTO generation1057_aliases')&&r.changes)throw Error('lost ACK');}});
  const a=await bind(ack,'late',0);assert.deepEqual(await bind(d,'late',0),a);
  const {seller,buyer}=await setup(d);const pre=count(s,'econ1054_events');
  s.exec("CREATE TRIGGER fixture_fail BEFORE INSERT ON econ1054_receipts WHEN NEW.kind='buy' BEGIN SELECT RAISE(ABORT,'fixture'); END;");
  await reject(market(d,buyer.actor,cmd('buy','buy','listing')));assert.equal(count(s,'econ1054_events'),pre);assert.equal(await balance(d,buyer.actor),200);assert.equal((await owned(d,seller.actor,'gear-1')).escrow,'listing');
  s.exec('DROP TRIGGER fixture_fail');
  const loss=db(s,{afterRun(q,r){if(q.startsWith('INSERT INTO econ1054_events')&&r.changes)throw Error('lost ACK');}});
  const receipt=await market(loss,buyer.actor,cmd('buy','buy','listing'));assert.equal(receipt.verifiedGold,100);
  assert.equal(await put(d,'buyer',del(1)),200);assert.deepEqual(await market(d,buyer.actor,cmd('buy','buy','listing')),receipt);
  await reject(gold(d,buyer.actor,'new',20));assert.equal(await balance(d,buyer.actor),100);
  const replacement=await birth(d,'buyer',2);assert.equal(await balance(d,replacement.actor),0);assert.equal(await owned(d,replacement.actor,'gear-1'),null);
  assert.equal((await owned(d,buyer.actor,'gear-1')).escrow,null);
  assert.equal(await put(d,'seller',del(1)),200);await reject(market(d,seller.actor,cmd('payout','pay','listing')));
  const sellerReplacement=await birth(d,'seller',2);await assert.rejects(market(d,sellerReplacement.actor,cmd('payout','pay','listing')),e=>e.code==='not_sold_owner');
  assert.equal(s.prepare("SELECT state FROM econ1054_listings WHERE id='listing'").get().state,'sold');s.close();
 });
 test('shared WAL threads: seller/buyer retirement versus buy/grant, reuse and alias storm',async()=>{
  for(const retiring of ['seller','buyer']){
   const dir=mkdtempSync(join(tmpdir(),'dot1057-')),file=join(dir,'race.db'),s=open(file);s.exec('PRAGMA journal_mode=WAL;');const d=db(s);
   try{
    const {seller,buyer}=await setup(d),old=retiring==='seller'?seller:buyer;
    const R=await race(file,[{op:'delete',account:retiring,rev:1},...Array.from({length:6},(_,i)=>({op:'buy',actor:buyer.actor,id:'buy'+i})),{op:'grant',actor:old.actor,id:'race-grant'}]);
    assert.equal(R[0].status,200);const wins=R.slice(1,7).filter(x=>x.receipt).length;assert(wins===0||wins===1);assert.equal(await balance(d,buyer.actor),200-100*wins+(retiring==='buyer'&&R[7].receipt?20:0));
    assert.equal(s.prepare("SELECT state FROM econ1054_listings WHERE id='listing'").get().state,wins?'sold':'open');
    assert.equal(await bind(d,retiring,0),null);await reject(gold(d,old.actor,'post-retire',1));
    if(!wins)await reject(market(d,buyer.actor,cmd('buy','post-retire','listing')));
    const reuses=await race(file,Array.from({length:6},()=>({op:'reuse',account:retiring,rev:2})));assert(reuses.every(x=>x.status===200));
    const aliases=await race(file,Array.from({length:8},()=>({op:'bind',account:retiring})));assert(aliases.every(x=>x.alias&&x.alias.actor===aliases[0].alias.actor));
    assert.notEqual(aliases[0].alias.actor,old.actor);assert.equal(await balance(d,aliases[0].alias.actor),0);
    assert.equal(count(s,'generation1057_aliases'),3);assert.equal(await owned(d,aliases[0].alias.actor,'gear-1'),null);
    console.log('WAL retirement '+retiring+': '+wins+' buy, '+Number(!!R[7].receipt)+' grant won before retirement; six exact reuses / one new hero; eight aliases / one identity.');
   }finally{s.close();rmSync(dir,{recursive:true,force:true});}
  }
 });
}
