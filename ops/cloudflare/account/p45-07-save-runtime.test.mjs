/* P45-07 DOT: production save comparator, Worker validation and local client transport.
 * All accounts/rows/ACKs/requests are local synthetic fixtures. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {nativeComparable145} from './canonical-game.mjs';
const base=process.env.P45_BASE||'a5c50aeddca8cf3f1e1c171bc726585519ccce93';
const old=n=>execFileSync('git',['show',base+':ops/cloudflare/account/'+n],{encoding:'utf8'});
const fresh=n=>fs.readFileSync(new URL('./'+n,import.meta.url),'utf8');
const asModule=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const normal=raw=>{const d=JSON.parse(raw);delete d._t;return JSON.stringify(d);};
for(const v of [
 {a:'x',nested:{_t:123},_t:1},{'2':'two','1':'one',inv:[null,{a:'🌩',b:'x,"_t":1}'}],_t:1},
 {cls:'sovalye',name:'Kül\uD800',_t:-1},{a:NaN,b:Infinity,c:-0,_t:0},{a:'\u0000\u2028\uFFFF',_t:Number.MAX_SAFE_INTEGER},
 {a:{toJSON(){return {x:1,_t:1}}},_t:1},{_t:1},{_t:1,a:2},{a:1,_t:1,b:undefined}
]){
 const raw=JSON.stringify(v),got=nativeComparable145(raw,v._t);
 if(got!==null)assert.equal(got,normal(raw));
 else assert(!raw.endsWith(',"_t":'+v._t+'}'));
}
assert.equal(nativeComparable145('null',0),null);assert.equal(nativeComparable145('{"_t":1,"a":2}',1),null);
assert.equal(nativeComparable145('{"a":1,"_t":2}',1),null);assert.equal(nativeComparable145('{"a":1,"_t":null}',NaN),null);
const hero={cls:'sovalye',name:'Fixture',createdAt:1234,lvl:1,xp:0,maxFloor:1,inv:[],stash:[],eq:{}};
const payload=(rev,data,intent)=>JSON.stringify({rev,data,...(intent?{intent}:{})});
async function workerCase(src){
 const metrics={sets:0,snapshots:0};
 const countedSet=new Proxy(Set,{construct(t,a){metrics.sets++;return Reflect.construct(t,a);}});
 const ctx=vm.createContext({Set:countedSet,URL,Response,Request,TextDecoder,TextEncoder,Uint8Array,fixtureSnapshot:()=>metrics.snapshots++});
 src=src.replace('function validSnapshot(old,next){','function validSnapshot(old,next){fixtureSnapshot();');
 vm.runInContext((src.includes("from './cache-policy.mjs'")?fresh('cache-policy.mjs').replaceAll('export function ','function ')+'\n'+src.replace(/^import .*cache-policy\.mjs';\n/m,''):src).replaceAll('export async function ','async function ').replaceAll('export function ','function ').replace('export default createSavesWorker();',''),ctx);
 const worker=vm.runInContext('createSavesWorker(async r=>({sub:r.headers.get("x-fixture-account")}))',ctx);
 const seals=vm.runInContext('validSeals',ctx),rows=new Map();
 const db={prepare(sql){return {bind(...a){return {async first(){return rows.get(a[0]+':'+a[1]);},
  async run(){let changes=0;if(sql.startsWith('INSERT')){const k=a[0]+':'+a[1];if(!rows.has(k)){rows.set(k,{rev:1,data:a[2]});changes=1;}}
  else{const k=a[1]+':'+a[2],r=rows.get(k);if(r?.rev===a[3]){rows.set(k,{rev:r.rev+1,data:a[0]});changes=1;}}
  return {success:true,meta:{changes}};
 }};}};}};
 const out=[];
 async function call(slot,raw,account='fixture-A'){
  const req=new Request('https://local.test/api/saves/'+slot,{method:raw===undefined?'GET':'PUT',body:raw,headers:{origin:'https://local.test','content-type':'application/json','x-fixture-account':account,'x-km-save-account':account}});
  const res=await worker.fetch(req,{SAVES:db});const r={status:res.status,data:await res.json(),scope:res.headers.get('X-KM-Save-Account')};out.push(r);return r;
 }
 const raw=JSON.stringify(hero);
 metrics.sets=metrics.snapshots=0;
 for(let i=0;i<16;i++)assert.equal((await call(i,payload(0,raw,'create'))).status,200);
 const creates={...metrics};metrics.sets=metrics.snapshots=0;
 for(let i=0;i<16;i++)for(let j=1;j<=2;j++)assert.equal((await call(i,payload(j,JSON.stringify({...hero,xp:j})))).status,200);
 const emptySeals={...metrics};metrics.sets=metrics.snapshots=0;
 const grown={...hero,lvl:2,xp:4,maxFloor:5,nineSeals:['2','5'],inv:[{nineGrant:'1234/5'}]};
 assert.equal((await call(0,payload(3,JSON.stringify(grown)))).status,200);
 assert.equal((await call(0,payload(4,JSON.stringify({...grown,nineSeals:[]})))).status,409);
 assert.equal((await call(0,payload(4,JSON.stringify({...grown,nineSeals:['2']})))).status,409);
 assert.equal((await call(0,payload(4,JSON.stringify({...grown,nineSeals:['2','5','5']})))).status,409);
 assert.equal((await call(0,payload(4,null,'delete'))).status,200);
 assert.equal((await call(0,payload(5,raw,'create'))).status,200);
 assert.equal((await call(0,payload(6,raw,'create'))).status,409);
 assert.equal((await call(0,payload(6,JSON.stringify({...hero,lvl:0}),'create'))).status,400);
 assert.equal((await call(0,payload(0,JSON.stringify({...hero,createdAt:null}),'create'),'fixture-B')).status,400);
 assert.equal((await call(0,payload(0,JSON.stringify({...hero,xp:3}),'create'),'fixture-B')).status,409);
 assert.equal((await call(0,payload(0,raw,'create'),'fixture-B')).status,200);
 assert.equal((await call(0)).data.rev,6);assert.deepEqual((await call(0,undefined,'fixture-B')).data,{rev:1,data:raw});
 const direct=[
  [null,{nineSeals:[]}],[{nineSeals:['2']},{nineSeals:[]}],[{nineSeals:{}},{nineSeals:[]}],[{nineSeals:new Array(2)},{nineSeals:[]}],
  [null,{nineSeals:'bad'}],[null,{nineSeals:[null],maxFloor:2}],[null,{nineSeals:['2'],maxFloor:2,inv:[],stash:[],eq:{}}],
  [{nineSeals:[undefined]},{nineSeals:[]}],[null,{nineSeals:[],inv:null}]
 ].map(args=>seals(...args));
 assert.deepEqual(direct,[true,false,false,true,false,false,true,false,true]);
 return {out,rows:[...rows].sort(),direct,creates,emptySeals};
}
const wA=await workerCase(old('saves.mjs')),wB=await workerCase(fresh('saves.mjs'));
for(const k of ['out','rows','direct'])assert.deepEqual(wB[k],wA[k]);
assert.equal(wA.creates.snapshots,32);assert.equal(wB.creates.snapshots,16);
assert.equal(wA.emptySeals.sets,32);assert.equal(wB.emptySeals.sets,0);
console.log('Worker exact '+wA.out.length+' requests + 9 direct malformed/legacy seal cases. 16 create envelope checks',wA.creates.snapshots,'→',wB.creates.snapshots,'; 32 early saves Set constructions',wA.emptySeals.sets,'→',wB.emptySeals.sets,'; no lost seal or account/revision change.');

async function clientCase(source,account='fixture/ç%colon:'){
 const {createAccountSaves}=await import(asModule(source));
 const accountKey=encodeURIComponent(account).replaceAll('%2F','%2F'),raw=JSON.stringify(hero);
 const legacyRaw=JSON.stringify({...hero,createdAt:undefined});
 const draft=JSON.stringify({...hero,fixtureDraft:'x'.repeat(40000)});
 let enc=0,draftParse=0,play=false,callback;
 const orgEnc=globalThis.encodeURIComponent,orgParse=JSON.parse,prevWin=globalThis.window;
 const backing=new Map(),store={getItem:k=>backing.get(k)??null,setItem:(k,v)=>backing.set(k,v),removeItem:k=>backing.delete(k)};
 const rows=Array.from({length:16},(_,i)=>({rev:1,data:i===2?legacyRaw:raw}));
 const requests=[];let working=draft;
 globalThis.encodeURIComponent=s=>{enc++;return orgEnc(s);};
 JSON.parse=function(s,...a){if(typeof s==='string'&&s.includes('"fixtureDraft"'))draftParse++;return orgParse.call(JSON,s,...a);};
 globalThis.window={__kmCloudCheckpoint145:()=>true,__kmCloudSaveGame:{inPlay:()=>play,playingId:()=>2,working:()=>working},addEventListener:(n,f)=>{if(n==='pagehide')callback=f;}};
 try{
  backing.set('ash-final-put:'+accountKey+':2',JSON.stringify({rev:1,data:draft}));
  const api=await createAccountSaves({keyForSlot:String,storage:store,fetchFn:async(url,init)=>{
   requests.push([url,init.method||'GET',init.body||null,init.headers?.['X-KM-Save-Account']??null]);
   if(url==='/api/account')return Response.json({accountId:account});
   const i=Number(url.split('/').at(-1));
   if(init.method==='PUT'){const p=orgParse(init.body);assert.equal(p.rev,rows[i].rev);rows[i]={rev:p.rev+1,data:p.data};return Response.json({rev:rows[i].rev},{headers:{'X-KM-Save-Account':account}});}
   return Response.json(rows[i],{headers:{'X-KM-Save-Account':account}});
  }});
  for(let i=0;i<16;i++)await api.load(i);
  const load={enc,draftParse};play=true;callback({persisted:false});await new Promise(r=>setImmediate(r));
  assert.equal(requests.filter(r=>r[1]==='PUT').length,0,'legacy no identity cannot replay or unload');
  assert.equal(backing.get('ash-final-put:'+accountKey+':2'),JSON.stringify({rev:1,data:draft}));
  assert.deepEqual(rows[2],{rev:1,data:legacyRaw});
  return {load,enc,draftParse,exact:{rows,requests,backing:[...backing]}};
 }finally{globalThis.encodeURIComponent=orgEnc;JSON.parse=orgParse;globalThis.window=prevWin;}
}
const cA=await clientCase(old('client.mjs')),cB=await clientCase(fresh('client.mjs'));
assert.deepEqual(cB.exact,cA.exact);
assert.equal(cA.load.enc,16);assert.equal(cB.load.enc,1);
assert.equal(cA.draftParse,2);assert.equal(cB.draftParse,0);
console.log('Protected client 16-slot catalog exact scoped reads: account encoding',cA.load.enc,'→',cB.load.enc,'; missing identity replay+unload full draft parses',cA.draftParse,'→',cB.draftParse,'; no PUT, outbox bytes retained.');
// A malformed account string must fail only at existing guarded storage access,
// not make createAccountSaves reject sooner. Use response-like headers locally.
async function malformedAccount(src){
 const {createAccountSaves}=await import(asModule(src)),prev=globalThis.window;
 const id='broken\uD800',ops=[];globalThis.window={__kmCloudSaveGame:{inPlay:()=>false},addEventListener(){}};
 try{const api=await createAccountSaves({keyForSlot:String,storage:{getItem(k){ops.push(k);return null;}},fetchFn:async(url)=>({ok:true,status:200,headers:{get:()=>id},json:async()=>url==='/api/account'?{accountId:id}:{rev:0,data:null}})});
  return {id:api.accountId,row:await api.load(0),ops};
 }finally{globalThis.window=prev;}
}
assert.deepEqual(await malformedAccount(old('client.mjs')),await malformedAccount(fresh('client.mjs')));

if(process.argv.includes('--browser')){
 const {chromium}=createRequire(import.meta.url)('playwright'),browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||undefined,args:['--no-sandbox']});
 const module='gameplay-save-canonical.mjs',origin='http://127.0.0.1:35820',scope=Buffer.from(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('fixture'))).toString('hex');
 const html=`<!doctype html><button id=bSlots>Slots</button><button id=bNew>New</button><div id=slotO></div><script>
 const M=window.M={parse:0,stringify:0,push:[],drafts:0};
 const nativeParse=JSON.parse,nativeStringify=JSON.stringify;
 JSON.parse=function(s,...a){if(typeof s==='string'&&s.includes('"nativeWork145"'))M.parse++;return nativeParse.call(JSON,s,...a);};
 JSON.stringify=function(d,...a){if(d?.nativeWork145===1)M.stringify++;return nativeStringify.call(JSON,d,...a);};
 ${nativeComparable145.toString()}
 const rows=[];const p={cls:'sovalye',name:'Fixture',createdAt:1234,lvl:1,xp:0,maxFloor:1,inv:Array.from({length:140},(_,i)=>({j:i,text:'x'.repeat(180)})),stash:[],eq:{},nativeWork145:1};
 const baseline=JSON.stringify(p);let stamp=1,local=baseline,comparable=null,play=false,bridgeFail=false,reply=null,mode='',remote={rev:1,data:baseline};
 const copies=new Map();const saveNative=()=>{p._t=stamp++;local=JSON.stringify(p);comparable=null;document.dispatchEvent(new Event('ash-cloud-working145'));};
 window.__kmVerifiedSaveScope='${scope}';window.__kmCloudRecovery145={pending:()=>copies.size,put(k,v){copies.set(k,v);M.drafts++;},remove:k=>copies.delete(k)};
 window.__kmCloudSaveGame={catalog:()=>{},inPlay:()=>play,enter(){play=true;return true;},selected:()=>0,playingId:()=>0,baseline:()=>baseline,working:()=>local,startState:()=>play?'play':'idle',
  workingComparable:raw=>{if(bridgeFail)throw Error('fixture fallback');return raw===local?(comparable??=nativeComparable145(raw,p._t)):null;}};
 window.cloud={accountId:'fixture',async load(i){return i===0?{...remote}:{rev:0,data:null};},async push(i,rev,data){M.push.push([i,rev,data]);if(mode==='reject')throw Object.assign(Error('fixture reject'),{status:400});if(mode==='hold')await new Promise(r=>reply=r);
  if(rev!==remote.rev)throw Object.assign(Error('fixture CAS'),{status:409});remote={rev:rev+1,data};return {...remote};}};
 const ticks={};window.setInterval=(f,n)=>ticks[n]=f;const settle=()=>new Promise(r=>setTimeout(r,0));const flush=async()=>{ticks[15000]();await settle();await settle();};
 </script><script type=module>import '/${module}';window.ready=true;</script>`;
 async function run(source){
  const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin!==origin)return r.abort();if(u.pathname==='/')return r.fulfill({contentType:'text/html',body:html});
   if(u.pathname==='/client.mjs')return r.fulfill({contentType:'application/javascript',body:'export const createAccountSaves=async()=>window.cloud;'});
   if(u.pathname==='/'+module)return r.fulfill({contentType:'application/javascript',body:source});
   return r.fulfill({status:404,body:''});});
  try{await page.goto(origin);await page.waitForFunction(()=>window.ready);
   const result=await page.evaluate(async()=>{
    document.dispatchEvent(new CustomEvent('ash-cloud-intent145',{detail:{id:'bCont'}}));await settle();await settle();
    saveNative();if(copies.size||window.__kmCloudCheckpoint145())throw Error('startup normalization');
    window.dispatchEvent(new Event('ash-cloud-advance145'));
    M.parse=M.stringify=0;for(let i=1;i<=90;i++){p.xp=i;saveNative();}
    const during={parse:M.parse,stringify:M.stringify};await flush();
    if(remote.rev!==2||remote.data!==local)throw Error('exact first ack');
    mode='hold';p.xp=91;saveNative();await flush();p.xp=92;saveNative();mode='';reply();await settle();await settle();await flush();
    if(remote.rev!==4||remote.data!==local)throw Error('stale ack lost newer draft');
    mode='reject';p.xp=93;saveNative();await flush();const count=M.push.length;saveNative();await flush();
    if(M.push.length!==count||copies.size!==1)throw Error('rejected comparable retried');
    mode='';bridgeFail=true;p.xp=94;saveNative();await flush();
    if(remote.rev!==5||remote.data!==local||copies.size)throw Error('fallback sync');
    return {during,exact:{remote,local,push:M.push,drafts:M.drafts,checkpoint:window.__kmCloudCheckpoint145(),
     copies:[...copies.values()],status:document.querySelector('#ashCloud145Status').textContent}};
   });
   assert.deepEqual(errors,[]);return result;
  }finally{await page.close();}
 }
 try{const a=await run(old(module)),b=await run(fresh(module));assert.deepEqual(b.exact,a.exact);
  assert.equal(a.during.parse,90);assert.equal(b.during.parse,0);assert.equal(a.during.stringify,180);assert.equal(b.during.stringify,90);
  console.log('Actual Chromium protected canonical source, 90 distinct touched native-serialization events: full parses',a.during.parse,'→',b.during.parse,
   '; total full stringify (including one necessary native serialization/event)',a.during.stringify,'→',b.during.stringify,'; exact working bytes, draft count, CAS, stale ACK, rejection and bridge fallback.');
 }finally{await browser.close();}
}
