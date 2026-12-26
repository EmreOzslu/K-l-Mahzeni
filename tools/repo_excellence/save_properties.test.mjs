// R200 E83/H141–149/155: deterministic, model-based tests against the actual
// Worker and real SQLite schema. All account IDs/data are fabricated.
// No outbound fetch, network, actual credentials or player records.
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {createSavesWorker} from '../../ops/cloudflare/account/saves.mjs';
const origin='https://synthetic.invalid';
const schema=readFileSync(new URL('../../ops/cloudflare/account/migration.sql',import.meta.url),'utf8');
const seedText=process.env.KM_TOHUM||'314159';
if(!/^\d{1,10}$/.test(seedText)||Number(seedText)>0xffffffff)throw Error('KM_TOHUM must be an unsigned 32-bit integer');
const seed=Number(seedText);
function generator(initial){
  let s=initial>>>0;
  return n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return Math.floor(s/4294967296*n);};
}
const record=(generation=1,progress=0)=>JSON.stringify({
  cls:generation%2?'sovalye':'cadi',name:'Sentetik '+generation,createdAt:100000+generation,
  lvl:1,xp:progress,maxFloor:1,inv:[],stash:[],eq:{},
});
function setup(){
  const sql=new DatabaseSync(':memory:');sql.exec(schema);
  const env={SAVES:{prepare(q){const s=sql.prepare(q);return {bind(...b){return {
    async first(){return s.get(...b);},async run(){return {success:true,meta:{changes:Number(s.run(...b).changes)}};},
  };}};}}};
  const worker=createSavesWorker(async req=>req.headers.has('x-fixture-user')?
    {sub:req.headers.get('x-fixture-user'),email:'qa@synthetic.invalid',isAdmin:false}:null);
  async function request(account,slot,method,body,overrides={}){
    let headers={'x-fixture-user':account,'x-km-save-account':account,origin,'content-type':'application/json',...overrides};
    headers=Object.fromEntries(Object.entries(headers).filter(([,v])=>v!==undefined));
    const r=await worker.fetch(new Request(origin+'/api/saves/'+slot,{method,headers,...(body===undefined?{}:{body:typeof body==='string'?body:JSON.stringify(body)})}),env);
    assert.match(r.headers.get('cache-control'),/no-store/);
    return {status:r.status,body:await r.json()};
  }
  const snapshot=()=>sql.prepare('SELECT account_id,slot,rev,data FROM save_slots ORDER BY account_id,slot').all().map(r=>({...r}));
  return {sql,request,snapshot};
}
const key=(a,s)=>a+':'+s;
test('R200/H143–149: seeded mixed devices retain CAS, tombstones and exact retry receipts',async()=>{
  const {sql,request,snapshot}=setup(),rnd=generator(seed),model=new Map();
  const accounts=Array.from({length:6},(_,i)=>'account-'+i),history=[];
  let gen=0,accepted=0,rejected=0,receipts=0;
  try{
    for(let frame=0;frame<800;frame++){
      const a=accounts[rnd(accounts.length)],slot=rnd(16),k=key(a,slot),old=model.get(k)||{rev:0,data:null};
      const operation=rnd(8);
      let body,expect;
      if(operation===0||old.rev===0){
        body={rev:old.rev,data:record(++gen),intent:'create'};
        expect=old.data===null?200:400;
      }else if(operation===1){
        body={rev:old.rev,data:null,intent:'delete'};expect=old.data===null?409:200;
      }else if(operation===2&&history.length){
        const replay=history[rnd(history.length)];body=replay.body;
        expect=old.rev===body.rev+1&&old.data===body.data&&(body.data!==null||body.intent==='delete')?200:409;
      }else if(operation===3){
        body={rev:old.rev+10,data:record(++gen),intent:'create'};expect=409;
      }else if(operation===4){
        body={rev:old.rev,data:null};expect=400;
      }else if(operation===5){
        body={rev:old.rev,data:JSON.stringify({lvl:-1}),intent:'create'};expect=400;
      }else if(old.data!==null){
        let next=JSON.parse(old.data);next.xp=(next.xp||0)+1+rnd(10);body={rev:old.rev,data:JSON.stringify(next)};expect=200;
      }else{
        body={rev:old.rev,data:record(++gen)};expect=409;
      }
      // A random global replay may coincide with a current revision in another
      // account. Test only stale receipts; do not model unknown cross-account
      // save compatibility as an auth rule when current rev coincides.
      if(operation===2&&body.rev===old.rev){body={...body,rev:old.rev+10};expect=409;}
      const before=old.rev,actual=await request(a,slot,'PUT',body);
      assert.equal(actual.status,expect,`seed=${seed} frame=${frame} op=${operation} account=${a} slot=${slot}`);
      if(expect===200){
        if(body.rev===before){
          assert.equal(actual.body.rev,before+1);
          model.set(k,{rev:before+1,data:body.data});
          history.push({body});
          const retry=await request(a,slot,'PUT',body);assert.deepEqual(retry,actual);receipts++;accepted++;
        }else{
          assert.equal(actual.body.rev,before);receipts++;
        }
      }else rejected++;
      const got=await request(a,slot,'GET');
      assert.deepEqual(got,{status:200,body:model.get(k)||{rev:0,data:null}},`seed=${seed} frame=${frame}`);
      // Whole DB equality detects cross-account or cross-slot corruption,
      // including tombstone resurrection or unintended extra mutations.
      const expected=[...model].map(([k,v])=>{let [account_id,s]=k.split(':');return {account_id,slot:+s,...v};}).sort((x,y)=>x.account_id.localeCompare(y.account_id)||x.slot-y.slot);
      assert.deepEqual(snapshot(),expected,`seed=${seed} frame=${frame} database tracks accepted CAS only`);
    }
    assert(accepted>100&&rejected>100&&receipts>100);
    console.log(JSON.stringify({seed,operations:800,accepted,rejected,receipts,accounts:accounts.length}));
  }finally{sql.close();}
});
test('R200/H142/149/155: malformed/auth/size/seal payloads fail without writes',async()=>{
 const {sql,request,snapshot}=setup();
 try{
   const hero=record(1),create={rev:0,data:hero,intent:'create'};
   assert.equal((await request('a',0,'PUT',create)).status,200);
   const baseline=snapshot();
   const cases=[
    ['bad JSON','{',400],
    ['negative revision',{rev:-1,data:hero},400],
    ['unsafe revision',{rev:Number.MAX_SAFE_INTEGER+1,data:hero},400],
    ['numeric data',{rev:1,data:7},400],
    ['explicit deletion absent',{rev:1,data:null},400],
    ['invalid intent',{rev:1,data:hero,intent:'replace'},400],
    ['cross-origin',{rev:1,data:hero},403,{origin:'https://other.invalid'}],
    ['cross-account',{rev:1,data:hero},409,{'x-km-save-account':'b'}],
    ['wrong content type',{rev:1,data:hero},415,{'content-type':'text/plain'}],
    ['missing identity',{rev:1,data:hero},401,{'x-fixture-user':undefined}],
    ['body exceeds streaming limit','x'.repeat(256*1024+1),400],
    ['wrong creation identity',{rev:1,data:record(3)},400],
    ['invalid inventory',{rev:1,data:JSON.stringify({...JSON.parse(hero),inv:7})},400],
    ['duplicate seals',{rev:1,data:JSON.stringify({...JSON.parse(hero),maxFloor:2,nineSeals:['2','2']})},409],
    ['auspicious floor too high',{rev:1,data:JSON.stringify({...JSON.parse(hero),maxFloor:2,nineSeals:['3']})},409],
    ['duplicate reward',{rev:1,data:JSON.stringify({...JSON.parse(hero),maxFloor:2,nineSeals:['2'],inv:[{nineGrant:'100001/2'}],stash:[{nineGrant:'100001/2'}]})},409],
    ['seal reward outside membership',{rev:1,data:JSON.stringify({...JSON.parse(hero),maxFloor:3,nineSeals:['2'],inv:[{nineGrant:'100001/3'}]})},409],
   ];
   for(const [label,body,status,headers] of cases){
     assert.equal((await request('a',0,'PUT',body,headers)).status,status,label);
     assert.deepEqual(snapshot(),baseline,label);
   }
   const valid={rev:1,data:JSON.stringify({...JSON.parse(hero),maxFloor:3,nineSeals:['2','3'],inv:[{nineGrant:'100001/2'}]})};
   assert.equal((await request('a',0,'PUT',valid)).status,200);
   const after=snapshot();
   const remove={rev:2,data:JSON.stringify({...JSON.parse(valid.data),nineSeals:['3']})};
   assert.equal((await request('a',0,'PUT',remove)).status,409);
   assert.deepEqual(snapshot(),after);
   assert.deepEqual(await request('b',0,'GET'),{status:200,body:{rev:0,data:null}});
   assert.equal((await request('a',16,'GET')).status,404);
   assert.equal((await request('a',0,'POST',{})).status,405);
   console.log(JSON.stringify({malformedRejected:cases.length+3,validAccepted:2,scope:'synthetic local Worker'}));
 }finally{sql.close();}
});
test('R200/H143–148: two same-revision writes race, exact replay does not double-advance',async()=>{
 const {sql,request,snapshot}=setup();
 try{
   const start=record(1);
   assert.equal((await request('a',0,'PUT',{rev:0,data:start,intent:'create'})).status,200);
   const a={rev:1,data:record(1,2)},b={rev:1,data:record(1,3)};
   const results=await Promise.all([request('a',0,'PUT',a),request('a',0,'PUT',b)]);
   assert.deepEqual(results.map(x=>x.status).sort(),[200,409]);
   const winner=results[0].status===200?a:b;
   assert.deepEqual(snapshot(),[{account_id:'a',slot:0,rev:2,data:winner.data}]);
   const same={rev:2,data:record(1,4)};
   const retries=await Promise.all(Array.from({length:8},()=>request('a',0,'PUT',same)));
   assert(retries.every(x=>x.status===200&&x.body.rev===3));
   assert.deepEqual(snapshot(),[{account_id:'a',slot:0,rev:3,data:same.data}]);
 }finally{sql.close();}
});
