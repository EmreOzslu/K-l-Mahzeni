import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHmac} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
import {isMainThread,Worker,parentPort,workerData} from 'node:worker_threads';
import realWorker from './firebase-worker.mjs';
import {createV10C5Routes,marketOwner105x} from './v10-c5-routes.mjs';
import {trustedGoldGrant1054 as gold,trustedItemGrant1054 as item,verifiedBalance1054 as balance} from './economy1054.mjs';
import {bindGeneration1057} from './generation_guard1057.mjs';
import {score1055} from './weekly1055.mjs';
const schema=['migration.sql','economy1054.sql','character1056.sql','generation_guard1057.sql','weekly1055.sql'].map(p=>readFileSync(new URL(p,import.meta.url),'utf8')).join('\n');
const site='https://fixture.local.test',at=Date.parse('2026-12-21T00:00:00.000Z');
const open=(file=':memory:',init=true)=>{const s=new DatabaseSync(file);s.exec('PRAGMA busy_timeout=20000; PRAGMA foreign_keys=ON;');if(init)s.exec(schema);return s;};
const binding=(s)=>{const calls=[];const db={prepare(q){const stmt=s.prepare(q);return{bind(...b){return{async first(){return stmt.get(...b)??null;},async run(){const r=stmt.run(...b);return{success:true,meta:{changes:Number(r.changes)}};},async all(){return{success:true,results:stmt.all(...b)};}};}};}};return {...db,calls,withSession(mode){calls.push(mode);assert.equal(mode,'first-primary');return db;}};};
const envFor=s=>({SAVES:binding(s),KM_V10_C5_PRIMARY:'1',KM_V10_MARKET_ENABLED:'1',KM_V10_MARKET_PROVENANCE:'1',KM_V10_WEEKLY_ENABLED:'1',KM_V10_WEEKLY_FORMULA_ONLY:'1'});
const identify=async r=>r.headers.has('x-fixture-account')?{sub:r.headers.get('x-fixture-account')}:undefined;
const resolver=async(db,{accountId,slot})=>{
 const row=await db.prepare('SELECT generation_id FROM generation1057_active WHERE account_id=? AND slot=?').bind(accountId,slot).first();
 // Weekly fixture eligibility remains synthetic; actual market reads require
 // the real generation mapping and fail closed if this fallback is used.
 return {accountId,slot,characterId:row?.generation_id??'hero-'+slot,name:'Hero '+accountId,classId:'sovalye',level:20,maxFloor:5,eligible:true,solo:true,marketEligible:true};
};
async function actorFor(s,e,account,slot=0){
 s.prepare('INSERT INTO save_slots(account_id,slot,rev,data) VALUES(?,?,1,?)').run(account,slot,JSON.stringify({gold:1e12,equipment:['fake']}));
 const x=await bindGeneration1057(e.SAVES,account,slot);assert(x?.identityOnly);return x.actor;
}
function retire(s,account,slot=0){assert.equal(s.prepare('UPDATE save_slots SET data=NULL,rev=rev+1 WHERE account_id=? AND slot=? AND data IS NOT NULL').run(account,slot).changes,1);}
async function reuse(s,e,account,slot=0){
 assert.equal(s.prepare('UPDATE save_slots SET data=?,rev=rev+1 WHERE account_id=? AND slot=? AND data IS NULL').run('{"gold":999999999}',account,slot).changes,1);
 return (await bindGeneration1057(e.SAVES,account,slot)).actor;
}
function router(now=()=>at,resolveCharacter=resolver){return createV10C5Routes({identify,resolveCharacter,weeklyOptions:{now}});}
function request(path,{account='alice',method='GET',body,origin=site,fetchSite='same-origin',headers={},raw}={}){
 const h={...headers};if(account!==null)h['x-fixture-account']=account;if(origin!==null)h.origin=origin;if(fetchSite!==null)h['sec-fetch-site']=fetchSite;
 if((body!==undefined||raw!==undefined)&&!Object.keys(h).some(k=>k.toLowerCase()==='content-type'))h['content-type']='application/json';
 return new Request(site+path,{method,headers:h,...(body!==undefined?{body:JSON.stringify(body)}:{}),...(raw!==undefined?{body:raw,duplex:'half'}:{})});
}
async function send(router,env,path,args={}){const res=await router.fetch(request(path,args),env);assert.equal(res.headers.get('cache-control'),'private, no-store');assert.equal(res.headers.get('access-control-allow-origin'),null);return{status:res.status,body:await res.json()};}
const expect=async(p,n,code)=>{const r=await p;assert.equal(r.status,n,JSON.stringify(r));if(code)assert.equal(r.body.error,code);return r.body;};
const gear=()=>({kind:'gear',rar:3,name:'Sentetik miğfer',slot:'head',il:10,mods:[{k:'armor',v:12}],internalMemo:'fixture-private'});
const cmd=(action,requestId,listingId,extra={})=>({slot:0,action,requestId,listingId,...extra});
const claim=(attemptId,requestId='f1')=>({attemptId,requestId,floors:3,seconds:60,kills:50,score:score1055(3,60,50)});
async function race(file,jobs){
 const gate=new SharedArrayBuffer(4),c=new Int32Array(gate);
 const W=jobs.map(job=>{const w=new Worker(new URL(import.meta.url),{workerData:{file,gate,job},execArgv:[]});let ready,done;const first=new Promise((r,j)=>{ready=r;w.once('error',j);});const final=new Promise((r,j)=>{done=r;w.once('error',j);w.once('exit',x=>{if(x!==0)j(Error('exit '+x));});});w.on('message',x=>{if(x.ready)ready();else done(x);});return{w,first,final};});
 try{await Promise.all(W.map(x=>x.first));Atomics.store(c,0,1);Atomics.notify(c,0);return await Promise.all(W.map(x=>x.final));}finally{await Promise.all(W.map(x=>x.w.terminate()));}
}
if(!isMainThread){const {file,gate,job}=workerData,s=open(file,false),e=envFor(s),r=router(()=>job.now??at);parentPort.postMessage({ready:true});Atomics.wait(new Int32Array(gate),0,0,20000);
 try{if(job.retire){retire(s,job.retire);parentPort.postMessage({retired:true});}else parentPort.postMessage(await send(r,e,job.path,job.args));}finally{s.close();}
}else{
 test('actual firebase-worker route uses existing signed session and cleanly defaults off; flags alone stay closed',async()=>{
  const s=open(),e=envFor(s);s.exec("CREATE TABLE beta_allowlist(email TEXT PRIMARY KEY,approved INTEGER); INSERT INTO beta_allowlist VALUES('synthetic@example.invalid',1);");
  e.SESSION_SECRET='a5'.repeat(32);const payload=Buffer.from(JSON.stringify({v:1,sub:'verified-fixture',email:'synthetic@example.invalid',origin:site,exp:Math.floor(Date.now()/1000)+900})).toString('base64url');
  const cookie='__Host-kmbeta='+payload+'.'+createHmac('sha256',Buffer.from(e.SESSION_SECRET,'hex')).update(payload).digest('base64url');
  const q=()=>request('/api/v10/weekly/status',{headers:{cookie}});
  let r=await realWorker.fetch(q(),{...e,KM_V10_WEEKLY_ENABLED:'0'});assert.equal(r.status,404);assert.equal((await r.json()).error,'feature_disabled');assert.deepEqual(e.SAVES.calls,[]);
  r=await realWorker.fetch(request('/api/v10/weekly/status',{headers:{cookie:cookie+'x'}}),e);assert.equal(r.status,401);assert.deepEqual(e.SAVES.calls,[]);
  r=await realWorker.fetch(q(),e);assert.equal(r.status,503);assert.equal((await r.json()).error,'character_provenance_unavailable');assert.deepEqual(e.SAVES.calls,['first-primary']);
  r=await realWorker.fetch(request('/api/v10/market/status?slot=0',{headers:{cookie}}),e);assert.equal(r.status,503);assert.equal((await r.json()).error,'character_provenance_unavailable');s.close();
 });
 test('route gates: explicit flags, methods, same-origin/session, primary session, bounds, strict actor/context',async()=>{
  const s=open(),e=envFor(s),r=router();const P='/api/v10/weekly/status',M='/api/v10/market/action';
  await expect(send(r,{...e,KM_V10_WEEKLY_FORMULA_ONLY:'0'},P),404,'feature_disabled');await expect(send(r,{...e,KM_V10_MARKET_PROVENANCE:''},M,{method:'POST',body:{}}),404,'feature_disabled');
  await expect(send(r,e,'/api/v10/market/grant',{method:'POST',body:{gold:1}}),404,'not_found');await expect(send(r,e,P,{method:'POST',body:{}}),405,'method');
  await expect(send(r,e,P,{account:null}),401,'unauthenticated');await expect(send(r,e,P,{origin:'https://other.test'}),403,'origin');await expect(send(r,e,P,{origin:null,fetchSite:'cross-site'}),403,'origin');await expect(send(r,e,P,{origin:null,fetchSite:null}),403,'origin');
  await expect(send(r,e,P,{origin:null}),200);await expect(send(r,e,'/api/v10/weekly/reserve',{method:'POST',origin:null,body:{slot:0,requestId:'r'}}),403,'origin');
  await expect(send(r,{...e,KM_V10_C5_PRIMARY:'0'},P),503,'unavailable');await expect(send(r,{...e,SAVES:{}},P),503,'unavailable');assert(e.SAVES.calls.every(x=>x==='first-primary'));
  const W='/api/v10/weekly/reserve';await expect(send(r,e,W,{method:'POST',headers:{'content-type':'text/plain'},body:{}}),415,'type');
  await expect(send(r,e,W,{method:'POST',headers:{'content-length':'4097'},body:{slot:0,requestId:'r'}}),413,'too_large');
  const stream=new ReadableStream({start(c){c.enqueue(new Uint8Array(3000));c.enqueue(new Uint8Array(2000));c.close();}});await expect(send(r,e,W,{method:'POST',raw:stream}),413,'too_large');
  for(const body of [[],{slot:16,requestId:'r'},{slot:'0',requestId:'r'},{slot:0,requestId:'r',account:'seller'},{slot:0,requestId:'r',week:999},{slot:0,requestId:'r',classId:'cadi'}])await expect(send(r,e,W,{method:'POST',body}),400,'invalid_request');
  await expect(send(r,e,W+'?q=1',{method:'POST',body:{slot:0,requestId:'r'}}),400,'invalid_request');await expect(send(r,e,P+'?account=bob'),400,'invalid_request');await expect(send(r,e,'/api/v10/weekly/board?limit=10&limit=100'),400,'invalid_request');
  const wrong=router(()=>at,async(_,{slot})=>({...await resolver(_,{accountId:'other',slot}),accountId:'other'}));await expect(send(wrong,e,W,{method:'POST',body:{slot:0,requestId:'r'}}),403,'character_unavailable');
  const blocked=router(()=>at,async(...a)=>({...await resolver(...a),marketEligible:false,eligible:false}));await expect(send(blocked,e,W,{method:'POST',body:{slot:0,requestId:'r'}}),403,'character_unavailable');
  await expect(send(r,e,M,{method:'POST',body:{...cmd('grant_gold','fake','x'),amount:999}}),400,'invalid_action');assert.equal(s.prepare('SELECT COUNT(*) n FROM weekly1055_attempts').get().n,0);s.close();
 });
 test('weekly HTTP flow remains formula-only; strict subject authority, one result, no reward, private board',async()=>{
  const s=open(),e=envFor(s);let now=at;const r=router(()=>now);const W='/api/v10/weekly/';
  const a=await expect(send(r,e,W+'reserve',{method:'POST',body:{slot:0,requestId:'r'}}),200);assert.equal(a.verification,'formula_only');assert.deepEqual(await expect(send(r,e,W+'reserve',{method:'POST',body:{slot:0,requestId:'r'}}),200),a);
  await expect(send(r,e,W+'reserve',{method:'POST',body:{slot:1,requestId:'other'}}),409,'attempt_used');const b=claim(a.attemptId);
  await expect(send(r,e,W+'finish',{account:'bob',method:'POST',body:b}),404,'attempt_unavailable');await expect(send(r,e,W+'finish',{method:'POST',body:{...b,account:'alice'}}),400,'invalid_request');
  await expect(send(r,e,W+'finish',{method:'POST',body:b}),400,'elapsed_invalid');now+=61000;
  const f=await expect(send(r,e,W+'finish',{method:'POST',body:b}),200);assert.equal(f.rewardGranted,false);assert.equal(f.verification,'formula_only');assert.deepEqual(await expect(send(r,e,W+'finish',{method:'POST',body:b}),200),f);
  await expect(send(r,e,W+'finish',{method:'POST',body:{...b,requestId:'again'}}),409,'already_completed');assert.equal((await expect(send(r,e,W+'status'),200)).result.score,b.score);assert.equal((await expect(send(r,e,W+'status',{account:'bob'}),200)).result,null);
  const board=await expect(send(r,e,W+'board',{account:'bob'}),200);assert.equal(board.entries.length,1);assert.deepEqual(Object.keys(board.entries[0]).sort(),['classId','floors','kills','level','name','score','seconds','verification'].sort());
  assert.equal(await balance(e.SAVES,await marketOwner105x('alice','hero-0')),0);assert.equal(s.prepare('SELECT COUNT(*) n FROM econ1054_events').get().n,0);s.close();
 });
 test('market HTTP verified wallet/escrow, forged balance+actor denied, sanitized preview, buy/payout/retry and owned item',async()=>{
  const s=open(),e=envFor(s),r=router();const A=await actorFor(s,e,'seller'),B=await actorFor(s,e,'buyer');assert.notEqual(A,B);assert.notEqual(B,await actorFor(s,e,'buyer',1));await actorFor(s,e,'forger');
  await item(e.SAVES,A,'real-earned-item','real',gear());await gold(e.SAVES,B,'real-wallet',500);const M='/api/v10/market/';
  await expect(send(r,e,M+'action',{account:'seller',method:'POST',body:cmd('list','l','l',{itemId:'real',generation:0,price:101})}),200);
  const ls=await expect(send(r,e,M+'listings?slot=0',{account:'buyer'}),200);assert.equal(ls.entries.length,1);assert.equal(ls.entries[0].price,101);assert.equal(ls.entries[0].own,false);assert(!JSON.stringify(ls).includes('fixture-private'));assert(!JSON.stringify(ls).includes(A));
  await expect(send(r,e,M+'action',{account:'forger',method:'POST',body:cmd('buy','g','l',{gold:1e12})}),400,'invalid_action');await expect(send(r,e,M+'action',{account:'forger',method:'POST',body:cmd('buy','g','l',{owner:B})}),400,'invalid_action');
  await expect(send(r,e,M+'action',{account:'forger',method:'POST',body:cmd('buy','g','l')}),409,'insufficient_verified_gold');
  await expect(send(r,e,M+'item?slot=0&itemId=real',{account:'buyer'}),404,'not_found');assert.equal((await expect(send(r,e,M+'status?slot=1',{account:'buyer'}),200)).verifiedGold,0);
  const pay=cmd('buy','b','l'),b=await expect(send(r,e,M+'action',{account:'buyer',method:'POST',body:pay}),200);assert.equal(b.verifiedGold,399);assert.deepEqual(await expect(send(r,e,M+'action',{account:'buyer',method:'POST',body:pay}),200),b);
  const owned=await expect(send(r,e,M+'item?slot=0&itemId=real',{account:'buyer'}),200);assert.equal(owned.payload.internalMemo,'fixture-private');assert.equal(owned.generation,1);
  await expect(send(r,e,M+'item?slot=0&itemId=real',{account:'seller'}),404,'not_found');await expect(send(r,e,M+'action',{account:'buyer',method:'POST',body:cmd('payout','steal','l')}),403,'not_sold_owner');
  const p=await expect(send(r,e,M+'action',{account:'seller',method:'POST',body:cmd('payout','p','l')}),200);assert.equal(p.amount,90);assert.equal(p.verifiedGold,90);
  assert.equal((await expect(send(r,e,M+'status?slot=0',{account:'seller'}),200)).verifiedGold,90);s.close();
 });
 test('market read snapshots reject stale exact generations, hide retired sellers before LIMIT and preserve retained value',async()=>{
  const s=open(),e=envFor(s),r=router(),M='/api/v10/market/';
  const A=await actorFor(s,e,'seller'),B=await actorFor(s,e,'buyer'),C=await actorFor(s,e,'other');
  await item(e.SAVES,A,'cheap-key','cheap',gear());await item(e.SAVES,C,'next-key','next',gear());await gold(e.SAVES,B,'own-gold',33);await item(e.SAVES,B,'own-key','owned',gear());
  for(const [account,key,price] of [['seller','cheap',2],['other','next',100]])await expect(send(r,e,M+'action',{account,method:'POST',body:cmd('list','l'+key,'l'+key,{itemId:key,generation:0,price})}),200);
  // Inject a corrupt/unbound seller only in this disposable test DB; the
  // real event gate cannot create it. It is cheaper than both valid offers.
  const unboundSeller=await marketOwner105x('unbound-seller','ghost');
  s.prepare('INSERT INTO econ1054_items(id,owner,generation,payload,escrow) VALUES(?,?,?,?,?)').run('orphan',unboundSeller,0,JSON.stringify(gear()),'lorphan');
  s.prepare("INSERT INTO econ1054_listings(id,seller,item_id,generation,price,state) VALUES(?,?,?,?,?,'open')").run('lorphan',unboundSeller,'orphan',0,1);
  const stale=await resolver(e.SAVES,{accountId:'buyer',slot:0}),frozen=router(()=>at,async()=>stale),sellerStale=await resolver(e.SAVES,{accountId:'seller',slot:0});
  const read=(route,path,account='buyer')=>send(route,e,M+path,{account});
  assert.equal((await expect(read(r,'listings?slot=0&limit=1'),200)).entries[0].listingId,'lcheap');
  retire(s,'seller');assert.equal((await expect(read(r,'listings?slot=0&limit=1'),200)).entries[0].listingId,'lnext');
  const own=await expect(read(r,'item?slot=0&itemId=owned'),200);assert.equal(own.payload.internalMemo,'fixture-private');
  // Stale authenticated resolver context cannot revive an old generation.
  retire(s,'buyer');for(const x of ['status?slot=0','listings?slot=0','item?slot=0&itemId=owned'])await expect(read(frozen,x),403,'character_unavailable');
  const fresh=await reuse(s,e,'buyer');assert.notEqual(fresh,B);assert.equal(await balance(e.SAVES,B),33);
  assert.equal((await expect(read(r,'status?slot=0'),200)).verifiedGold,0);await expect(read(r,'item?slot=0&itemId=owned'),404,'not_found');
  await expect(read(frozen,'status?slot=0'),403,'character_unavailable');
  const bad=router(()=>at,async()=>({...sellerStale,accountId:'buyer'}));await expect(read(bad,'status?slot=0'),403,'character_unavailable');
  retire(s,'other');assert.deepEqual(await expect(read(r,'listings?slot=0'),200),{entries:[]});
  // A current but unbound generation is never auto-bound by a read.
  s.prepare('INSERT INTO save_slots(account_id,slot,rev,data) VALUES(?,?,1,?)').run('unbound',0,'{}');
  const row=s.prepare('SELECT generation_id FROM character1056_generations WHERE account_id=?').get('unbound'),unbound=router(()=>at,async()=>({...stale,accountId:'unbound',characterId:row.generation_id}));
  await expect(read(unbound,'status?slot=0','unbound'),403,'character_unavailable');assert.equal(s.prepare('SELECT COUNT(*) n FROM generation1057_aliases WHERE generation_id=?').get(row.generation_id).n,0);
  s.exec('DROP TRIGGER generation1057_event_active');await expect(read(r,'status?slot=0'),503,'unavailable');
  s.close();
  const missing=open(':memory:',false),em=envFor(missing);missing.exec(readFileSync(new URL('economy1054.sql',import.meta.url),'utf8'));
  try{const existing=router(()=>at,async()=>stale);await expect(send(existing,em,M+'status?slot=0',{account:'buyer'}),503,'unavailable');}finally{missing.close();}
 });
 test('WAL read/delete race returns only a complete authorized snapshot or deny; resolver/read TOCTOU cannot expose old item',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'v10-read-race-')),file=join(dir,'routes.sqlite'),s=open(file);s.exec('PRAGMA journal_mode=WAL;');const e=envFor(s),r=router(),M='/api/v10/market/';
  try{
   const actor=await actorFor(s,e,'buyer');await item(e.SAVES,actor,'key','own',gear());await gold(e.SAVES,actor,'g',12);
   const before=await resolver(e.SAVES,{accountId:'buyer',slot:0});
   const X=await race(file,[{retire:'buyer'},...Array.from({length:8},()=>({path:M+'item?slot=0&itemId=own',args:{account:'buyer'}}))]);
   assert.equal(X[0].retired,true);for(const x of X.slice(1)){assert([200,403].includes(x.status),JSON.stringify(x));if(x.status===200)assert.equal(x.body.payload.internalMemo,'fixture-private');else assert.equal(x.body.error,'character_unavailable');}
   await reuse(s,e,'buyer');const frozen=router(()=>at,async()=>before);
   await expect(send(frozen,e,M+'item?slot=0&itemId=own',{account:'buyer'}),403,'character_unavailable');await expect(send(r,e,M+'item?slot=0&itemId=own',{account:'buyer'}),404,'not_found');
   const seller=await actorFor(s,e,'seller'),seller2=await actorFor(s,e,'seller2');
   await item(e.SAVES,seller,'seller-key','cheap',gear());await item(e.SAVES,seller2,'seller2-key','next',gear());
   for(const [account,key,price]of [['seller','cheap',1],['seller2','next',2]])await expect(send(r,e,M+'action',{account,method:'POST',body:cmd('list','l'+key,'l'+key,{itemId:key,generation:0,price})}),200);
   const Y=await race(file,[{retire:'seller'},...Array.from({length:8},()=>({path:M+'listings?slot=0&limit=1',args:{account:'buyer'}}))]);
   assert.equal(Y[0].retired,true);for(const x of Y.slice(1)){assert.equal(x.status,200);assert.equal(x.body.entries.length,1);assert(['lcheap','lnext'].includes(x.body.entries[0].listingId));assert(!JSON.stringify(x).includes('fixture-private'));}
   assert.equal((await expect(send(r,e,M+'listings?slot=0&limit=1',{account:'buyer'}),200)).entries[0].listingId,'lnext');
   const resolved=await resolver(e.SAVES,{accountId:'buyer',slot:0}),other=open(file,false);
   try{const toctou=router(()=>at,async()=>{retire(other,'buyer');return resolved;});await expect(send(toctou,e,M+'status?slot=0',{account:'buyer'}),403,'character_unavailable');}finally{other.close();}
  }finally{s.close();rmSync(dir,{recursive:true,force:true});}
 });
 test('real route races over separate SQLite WAL connections, exact receipts and primary session call',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'v10-routes-')),file=join(dir,'routes.sqlite'),s=open(file);s.exec('PRAGMA journal_mode=WAL;');const e=envFor(s),r=router(),M='/api/v10/market/action',W='/api/v10/weekly/';
  try{
   const seller=await actorFor(s,e,'seller');await item(e.SAVES,seller,'item1','i',gear());await expect(send(r,e,M,{account:'seller',method:'POST',body:cmd('list','l','l',{itemId:'i',generation:0,price:101})}),200);
   const buyers=[];for(let i=0;i<8;i++){buyers.push(await actorFor(s,e,'buyer'+i));await gold(e.SAVES,buyers[i],'grant'+i,200);}
   const purchase=account=>({path:M,args:{account,method:'POST',body:cmd('buy','same','l')}});
   const X=await race(file,Array.from({length:8},(_,i)=>purchase('buyer'+i)));assert.equal(X.filter(x=>x.status===200).length,1);assert.equal(X.filter(x=>x.status===503&&x.body.error==='unavailable').length,7,JSON.stringify(X));
   const winner=X.findIndex(x=>x.status===200),repeat=await race(file,Array.from({length:8},()=>purchase('buyer'+winner)));assert(repeat.every(x=>x.status===200));for(const x of repeat)assert.deepEqual(x.body,X[winner].body);assert.equal(await balance(e.SAVES,buyers[winner]),99);
   const U=await race(file,Array.from({length:8},(_,i)=>({path:W+'reserve',args:{account:'week',method:'POST',body:{slot:0,requestId:'r'+i}}})));assert.equal(U.filter(x=>x.status===200).length,1);assert.equal(U.filter(x=>x.status===409&&x.body.error==='attempt_used').length,7);
   const u=U.find(x=>x.status===200).body,fin=claim(u.attemptId);const F=await race(file,Array.from({length:8},()=>({path:W+'finish',now:at+61000,args:{account:'week',method:'POST',body:fin}})));assert(F.every(x=>x.status===200&&x.body.verification==='formula_only'&&x.body.rewardGranted===false));for(const x of F)assert.deepEqual(x.body,F[0].body);assert.equal(s.prepare('SELECT COUNT(*) n FROM weekly1055_results').get().n,1);
   console.log('HTTP contract via real shared SQLite: 8 buyers/1, 8 exact buy retries/1 debit, 8 reserves/1, 8 exact finish retries/1 result.');
  }finally{s.close();rmSync(dir,{recursive:true,force:true});}
 });
}
