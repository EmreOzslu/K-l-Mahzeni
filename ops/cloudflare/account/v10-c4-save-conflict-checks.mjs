import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import vm from 'node:vm';
import {createSavesWorker} from './saves.mjs';
import {createAccountSaves} from './client.mjs';

// Real migration, Worker SQL and browser client; no network, credentials or player records.
const db=new DatabaseSync(':memory:');
db.exec(readFileSync(new URL('./migration.sql',import.meta.url),'utf8'));
const env={SAVES:{prepare(sql){const stmt=db.prepare(sql);return {bind(...args){return {
 first:async()=>stmt.get(...args),run:async()=>({success:true,meta:stmt.run(...args)})
};}};}}};
const origin='https://synthetic.invalid',worker=createSavesWorker(async req=>({sub:req.headers.get('x-test-user')}));
const account='device-test',slot=0,neighbor=1;
const hero={cls:'sovalye',name:'Synthetic test',createdAt:123456,lvl:1,xp:0,maxFloor:1,inv:[],stash:[],eq:{}};
const raw=JSON.stringify(hero),draft=x=>JSON.stringify({...hero,xp:x});
const row=(i=slot,a=account)=>db.prepare('SELECT rev,data FROM save_slots WHERE account_id=? AND slot=?').get(a,i);
const seed=(i,data,rev=1,a=account)=>db.prepare('INSERT OR REPLACE INTO save_slots(account_id,slot,rev,data) VALUES(?,?,?,?)').run(a,i,rev,data);
const reset=()=>{db.exec('DELETE FROM save_slots');seed(slot,raw);seed(neighbor,draft(97));seed(slot,draft(98),1,'unrelated-account');};
const pocket='ash-final-put:'+account+':'+slot;
const store=()=>{const map=new Map();return {map,getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k)};};
const tick=()=>new Promise(r=>setImmediate(r));
let count=0;
function checked(label){count++;console.log('PASS '+label);}
function expected(rev,data){assert.deepEqual({...row()},{rev,data});assert.equal(row(neighbor).data,draft(97));assert.equal(row(slot,'unrelated-account').data,draft(98));}
async function device(storage=store(),a=account){
 let live=false,allowed=true,working='',callback,loss='',holdResolve,pending;
 const puts=[];
 const fetchFn=async(path,init={})=>{
  const h=new Headers(init.headers);h.set('origin',origin);h.set('x-test-user',a);
  const rq=new Request(origin+path,{...init,headers:h});
  const isPut=init.method==='PUT',mode=isPut?loss:'';
  if(isPut){loss='';puts.push({body:JSON.parse(init.body),keepalive:!!init.keepalive});}
  if(mode==='before')throw Error('synthetic network loss before server');
  const rs=await worker.fetch(rq,env);
  if(mode==='after')throw Error('synthetic ACK loss after commit');
  if(mode==='hold')await new Promise(r=>holdResolve=r);
  return rs;
 };
 const prev=globalThis.window;
 try{
  const deviceWindow=globalThis.window={__kmCloudCheckpoint145:()=>allowed,__kmCloudSaveGame:{inPlay:()=>live,playingId:()=>slot,working:()=>working},
   addEventListener:(n,fn)=>{if(n==='pagehide')callback=fn;}};
  const client=await createAccountSaves({fetchFn:async(path,init)=>{
   const p=fetchFn(path,init);if(init?.keepalive)pending=p;return p;
  },keyForSlot:String,storage});
  return {client,storage,puts,play(v){working=v;live=true;},loss(v){loss=v;},gate(v){allowed=v;},hide(persisted=false){const old=globalThis.window;try{globalThis.window=deviceWindow;callback({persisted});}finally{globalThis.window=old;}},
   async settle(){if(pending)await pending.catch(()=>{});await tick();},
   async release(){while(!holdResolve)await tick();holdResolve();await this.settle();}};
 }finally{globalThis.window=prev;}
}
try{
 // Loss before commit: retry exact revision and bytes after restart, not a newly read revision.
 reset();let A=await device(),B=await device();
 await A.client.load(slot);A.play(draft(2));A.loss('before');A.hide();await A.settle();
 assert.equal(A.storage.getItem(pocket),JSON.stringify({rev:1,data:draft(2)}));expected(1,raw);
 assert.deepEqual(await B.client.load(slot),{rev:1,data:raw});
 let R=await device(A.storage);assert.deepEqual(await R.client.load(slot),{rev:2,data:draft(2)});
 assert.deepEqual(R.puts,[{body:{rev:1,data:draft(2)},keepalive:false}]);
 assert.equal(A.storage.getItem(pocket),null);expected(2,draft(2));checked('before-commit loss: exact CAS retry across restart');
 // Loss after commit: read-only reconciliation, no second revision.
 reset();A=await device();B=await device();await A.client.load(slot);A.play(draft(3));A.loss('after');A.hide();await A.settle();
 expected(2,draft(3));assert.ok(A.storage.getItem(pocket));
 assert.deepEqual(await B.client.load(slot),{rev:2,data:draft(3)});
 R=await device(A.storage);assert.deepEqual(await R.client.load(slot),{rev:2,data:draft(3)});
 assert.equal(R.puts.length,0);assert.equal(A.storage.getItem(pocket),null);checked('after-commit lost ACK: exact read-only receipt');
 // Remote progression and tombstone/replacement must never trigger stale replay/rebase.
 for(const action of ['progress','delete','replace']){
  reset();A=await device();B=await device();await A.client.load(slot);await B.client.load(slot);
  A.play(draft(4));A.loss('before');A.hide();await A.settle();const old=A.storage.getItem(pocket);
  if(action==='progress')await B.client.push(slot,1,draft(5));
  else{await B.client.deleteSlot(slot,1,raw);if(action==='replace')await B.client.createSlot(slot,2,JSON.stringify({...hero,createdAt:123457,name:'Replacement'}));}
  const winner={...row()};R=await device(A.storage);assert.deepEqual(await R.client.load(slot),winner);
  assert.equal(R.puts.length,0);assert.equal(A.storage.getItem(pocket),old);expected(winner.rev,winner.data);checked('stale outbox after remote '+action+' remains separate');
 }
 // Delayed ACK from one tab must not erase a newer outbox body in shared local storage.
 reset();A=await device();B=await device(A.storage);await A.client.load(slot);await B.client.load(slot);
 A.play(draft(6));A.loss('hold');A.hide();while(row().rev===1)await tick();
 B.play(draft(7));B.loss('before');B.hide();await B.settle();
 const newer=JSON.stringify({rev:1,data:draft(7)});assert.equal(A.storage.getItem(pocket),newer);
 await A.release();assert.equal(A.storage.getItem(pocket),newer);expected(2,draft(6));
 R=await device(A.storage);assert.deepEqual(await R.client.load(slot),{rev:2,data:draft(6)});assert.equal(R.puts.length,0);
 assert.equal(A.storage.getItem(pocket),newer);checked('late old ACK does not clear newer body');
 // Unload gates and oversized body: durable local retry, never unsafe keepalive.
 reset();A=await device();await A.client.load(slot);A.play(draft(8));A.gate(false);A.hide();A.gate(true);A.hide(true);await A.settle();
 assert.equal(A.puts.length,0);assert.equal(A.storage.getItem(pocket),null);expected(1,raw);checked('untouched/conflicted gate and bfcache unload send nothing');
 const large=JSON.stringify({...hero,xp:9,inv:[{id:1,description:'a'.repeat(70000)}]});A.play(large);A.hide();await A.settle();
 assert.equal(A.puts.length,0);assert.equal(JSON.parse(A.storage.getItem(pocket)).data,large);expected(1,raw);
 R=await device(A.storage);assert.deepEqual(await R.client.load(slot),{rev:2,data:large});assert.equal(R.puts[0].keepalive,false);
 assert.equal(A.storage.getItem(pocket),null);checked('64KB keepalive ceiling: larger valid payload retries ordinarily');
 // Old account draft and data must not follow account switch.
 reset();A=await device();await A.client.load(slot);A.play(draft(10));A.loss('before');A.hide();await A.settle();
 const stale=A.storage.getItem(pocket);R=await device(A.storage,'unrelated-account');
 assert.deepEqual(await R.client.load(slot),{rev:1,data:draft(98)});assert.equal(R.puts.length,0);assert.equal(A.storage.getItem(pocket),stale);expected(1,raw);checked('account change cannot migrate old outbox');

 // Legacy envelope shape matrix: ordinary CAS allows readable old records,
 // preserving opaque data and known identity; unload is fail-closed without creation identity.
 for(const createdAt of [undefined,null,0,123456])for(const name of [undefined,'','Legacy'])for(const withGear of [false,true]){
  reset();const old={cls:'cadi',lvl:7,xp:0,createdAt,name,...(withGear?{inv:[{id:99,unknown:'preserve'}],stash:[],eq:{}}:{})};
  const before=JSON.stringify(old),after=JSON.stringify({...old,xp:1});seed(slot,before,7);
  A=await device();B=await device();assert.deepEqual(await A.client.load(slot),{rev:7,data:before});
  await A.client.push(slot,7,after);expected(8,after);
  await assert.rejects(B.client.push(slot,7,before),e=>e.status===409);expected(8,after);
  A.play(JSON.stringify({...old,xp:2}));A.hide();await A.settle();
  if(createdAt){expected(9,JSON.stringify({...old,xp:2}));assert.equal(A.puts.length,2);}
  else{expected(8,after);assert.equal(A.puts.length,1);assert.equal(A.storage.getItem(pocket),null);}
  checked('legacy '+String(createdAt)+' / '+String(name)+' / gear='+withGear);
 }

 // Actual storage bootstrap: canonical mode does not overwrite a legacy copy,
 // or automatically import an older epoch into a cloud-authoritative slot.
 const scopeSource=readFileSync(new URL('./save-scope.js',import.meta.url),'utf8'),backing=new Map();
 class Storage{getItem(k){return backing.get(k)??null;}setItem(k,v){backing.set(k,String(v));}removeItem(k){backing.delete(k);}key(i){return [...backing.keys()][i]??null;}get length(){return backing.size;}}
 const legacy='kulmahzeni_e20261213_s0',later='kulmahzeni_e20270101_s0',scope='a'.repeat(64),prefix='km-cf-isolated-v1:'+scope+':';
 const physical=new Storage();physical.setItem(legacy,'unscoped');physical.setItem(prefix+legacy,'older scoped record');
 const boot=(scope,canonical)=>{const context={Storage,localStorage:physical,document:{querySelector(s){return s.includes('scope')?{content:scope}:canonical?{content:'cloud'}:null;}},Event:class{},dispatchEvent(){},stop(){},location:{replace(){throw Error('unexpected redirect');}}};context.window=context;vm.runInNewContext(scopeSource,context);return context;};
 let s=boot(scope,true);assert.equal(s.localStorage.getItem(legacy),'older scoped record');
 s.localStorage.setItem(legacy,'new');s.localStorage.removeItem(legacy);s.localStorage.clear();
 assert.equal(physical.getItem(prefix+legacy),'older scoped record');assert.equal(physical.getItem(legacy),'unscoped');
 assert.equal(s.__kmRestoreSafety.restore(later,'remote'),false);checked('canonical bootstrap preserves scoped and unscoped historical records');
 const fresh='b'.repeat(64),freshPrefix='km-cf-isolated-v1:'+fresh+':';
 s=boot(fresh,false);s.localStorage.setItem(legacy,'older epoch');
 assert.equal(s.__kmRestoreSafety.mayRestore(later),false);s.localStorage.removeItem(legacy);
 assert.equal(physical.getItem(freshPrefix+'@deleted:0'),'1');
 s=boot(fresh,false);assert.equal(s.__kmRestoreSafety.mayRestore(later),false);
 assert.equal(s.__kmRestoreSafety.restore(later,'remote'),false);assert.equal(physical.getItem(prefix+legacy),'older scoped record');checked('older epoch and persisted tombstone prevent auto-restoration');
 console.log(count+' C4 synthetic checks passed; no live requests or real saves.');
}finally{db.close();}
