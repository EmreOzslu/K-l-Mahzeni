// R200/H142/H155: Ajv is an optional pinned offline test dependency only.
// Validate wire schemas against actual current Worker parsers. Fake accounts,
// local Request/Response, no outbound fetch or production database access.
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {join,isAbsolute} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {createSavesWorker} from '../../ops/cloudflare/account/saves.mjs';
import {createV10C5Routes} from '../../ops/cloudflare/account/v10-c5-routes.mjs';
import {score1055} from '../../ops/cloudflare/account/weekly1055.mjs';
const deps=process.env.KM_SCHEMA_DEPS;
assert(deps&&isAbsolute(deps),'KM_SCHEMA_DEPS must point to isolated pinned Ajv installation');
const require=createRequire(join(deps,'package.json'));
assert.equal(require('ajv/package.json').version,'8.17.1');
const Ajv=require('ajv');
const schema=JSON.parse(readFileSync(new URL('./save_api_contracts.schema.json',import.meta.url),'utf8'));
const ajv=new Ajv({strict:true,allErrors:true,validateSchema:true});
ajv.addSchema(schema);
const validate=name=>{const f=ajv.getSchema(schema.$id+'#/definitions/'+name);assert.equal(typeof f,'function');return f;};
const origin='https://synthetic.invalid',account='qa-schema-account';
const headers={'origin':origin,'content-type':'application/json','x-km-save-account':account};
const hero=JSON.stringify({cls:'sovalye',name:'Synthetic',createdAt:123456,lvl:1,xp:0,maxFloor:1,inv:[],stash:[],eq:{}});
function wire(body){return JSON.parse(JSON.stringify(body));}
function req(path,body,method='POST'){return new Request(origin+path,{method,headers,...(body===undefined?{}:{body:JSON.stringify(body)})});}
function matrix(bases){
 const bad=[null,true,false,0,-1,1,1.25,16,50_000_001,2_147_483_647,Number.MAX_SAFE_INTEGER+1,'','a b','a'.repeat(129),'x\n',{},[]];
 const out=[null,[],false,0,'bad',{}];
 for(const b of bases){
  out.push(b,{...b,unexpected:'not-a-command'}, {...b,__proto__:null});
  for(const k of Object.keys(b)){
   let missing={...b};delete missing[k];out.push(missing);
   for(const v of bad)out.push({...b,[k]:v});
  }
 }
 return [...new Map(out.map(x=>[JSON.stringify(x),wire(x)])).values()];
}
function failClosedDb(){let queries=0;const db={prepare(){queries++;throw Error('synthetic DB unavailable');}};return {db,count:()=>queries};}
test('save envelope schema parity with actual Worker before SQL (including legacy extras)',async()=>{
 const v=validate('saveEnvelope'), worker=createSavesWorker(async()=>({sub:account}));
 const bases=[{rev:0,data:hero},{rev:1,data:hero,intent:'create'},{rev:2,data:null,intent:'delete'},{rev:Number.MAX_SAFE_INTEGER,data:'opaque'}];
 const inputs=matrix(bases);let allowed=0,denied=0;
 for(const body of inputs){
   const {db,count}=failClosedDb(),ok=v(body);
   const r=await worker.fetch(req('/api/saves/0',body,'PUT'),{SAVES:db});
   assert.equal(r.status,ok?503:400,'envelope diff: '+JSON.stringify(body).slice(0,230));
   assert.equal(count(),ok?1:0,'invalid envelope must not touch SQL');
   if(ok)allowed++;else denied++;
 }
 assert(allowed>10&&denied>30);
 console.log(JSON.stringify({contract:'saveEnvelope',cases:inputs.length,allowed,denied}));
});
test('market/weekly request contracts reject malformed inputs before SQL on actual local router',async()=>{
 const routes=createV10C5Routes({
   identify:async()=>({sub:account}),
   resolveCharacter:async(_,{accountId,slot})=>({accountId,slot,characterId:'synthetic-character',eligible:true,marketEligible:true,classId:'sovalye',name:'Synthetic',level:20,maxFloor:5,solo:true}),
   weeklyOptions:{now:()=>1760000000000,newAttemptId:()=> 'synthetic-attempt'},
 });
 const groups=[
  ['marketCommand','/api/v10/market/action',[
   {slot:0,action:'list',requestId:'req',listingId:'listing',itemId:'item',generation:0,price:1},
   ...['buy','withdraw','payout'].map(action=>({slot:15,action,requestId:'req',listingId:'listing'})),
  ]],
  ['weeklyReserve','/api/v10/weekly/reserve',[{slot:0,requestId:'req'},{slot:15,requestId:'x'.repeat(128)}]],
  ['weeklyFinish','/api/v10/weekly/finish',[
    {requestId:'req',attemptId:'a',floors:3,seconds:45,kills:600,score:4455},
    {requestId:'req',attemptId:'a',floors:0,seconds:0,kills:0,score:0},
  ]],
 ];
 for(const [name,path,bases] of groups){
  let allowed=0,denied=0,formulaRejected=0;
  const valid=validate(name),inputs=matrix(bases);
  for(const body of inputs){
   const {db,count}=failClosedDb();
   const env={KM_V10_C5_PRIMARY:'1',KM_V10_MARKET_ENABLED:'1',KM_V10_MARKET_PROVENANCE:'1',
    KM_V10_WEEKLY_ENABLED:'1',KM_V10_WEEKLY_FORMULA_ONLY:'1',SAVES:{withSession:()=>db}};
   let ok=valid(body);
   if(ok&&name==='weeklyFinish'&&score1055(body.floors,body.seconds,body.kills)!==body.score){ok=false;formulaRejected++;}
   const r=await routes.fetch(req(path,body),env);
   assert.equal(r.status,ok?503:400,name+' schema diff: '+JSON.stringify(body).slice(0,250));
   assert.equal(count()>0,ok,name+' invalid payload must not access SQL');
   const detail=await r.json();assert(validate('error')(detail));
   if(ok)allowed++;else denied++;
  }
  assert(allowed>0&&denied>20);
  console.log(JSON.stringify({contract:name,cases:inputs.length,allowed,denied,formulaRejected}));
 }
});
test('save GET/PUT ACK and error response shapes on real in-memory SQLite',async()=>{
 const sql=new DatabaseSync(':memory:');
 try{
  sql.exec(readFileSync(new URL('../../ops/cloudflare/account/migration.sql',import.meta.url),'utf8'));
  const kv={prepare(q){const s=sql.prepare(q);return{bind(...b){return {
   async first(){return s.get(...b);},async run(){return {success:true,meta:{changes:Number(s.run(...b).changes)}};},
  };}};}};
  const worker=createSavesWorker(async()=>({sub:account}));
  const call=(body,method)=>worker.fetch(req('/api/saves/0',body,method),{SAVES:kv});
  let r=await call(undefined,'GET');assert.equal(r.status,200);let data=await r.json();assert(validate('saveState')(data));assert.deepEqual(data,{rev:0,data:null});
  r=await call({rev:0,data:hero,intent:'create'},'PUT');assert.equal(r.status,200);data=await r.json();assert(validate('saveAck')(data));assert.deepEqual(data,{rev:1});
  r=await call(undefined,'GET');assert.equal(r.status,200);data=await r.json();assert(validate('saveState')(data));assert.deepEqual(data,{rev:1,data:hero});
  r=await call({rev:1,data:null,intent:'delete'},'PUT');assert.equal(r.status,200);data=await r.json();assert(validate('saveAck')(data));assert.deepEqual(data,{rev:2});
  r=await call({rev:1,data:hero},'PUT');assert.equal(r.status,409);assert(validate('error')(await r.json()));
  assert.deepEqual({...sql.prepare('SELECT rev,data FROM save_slots WHERE slot=0').get()},{rev:2,data:null});
 }finally{sql.close();}
});
