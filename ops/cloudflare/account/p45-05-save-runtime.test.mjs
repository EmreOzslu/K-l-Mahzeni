import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
const base=process.env.P45_BASE||'0ede517a443accd5f76739258ee82e80fb9ff080';
const oldSource=name=>execFileSync('git',['show',base+':ops/cloudflare/account/'+name],{encoding:'utf8'});
const freshSource=name=>fs.readFileSync(new URL('./'+name,import.meta.url),'utf8');
const stable=JSON.stringify;
const limit=256*1024;
const normalize=x=>JSON.parse(JSON.stringify(x));
function workerHarness(src){
 const metrics={bodyBufferBytes:0,bodyBufferAllocations:0,flattenReferences:0};
 // This isolated VM uses the actual Worker entrypoint. Count only explicit
 // source-level byte-buffer construction, not Node/decoder/DB internals.
 const countedBytes=new Proxy(Uint8Array,{construct(target,args){
  if(typeof args[0]==='number'){metrics.bodyBufferBytes+=args[0];metrics.bodyBufferAllocations++;}
  return Reflect.construct(target,args);
 }});
 src=src.replace('for(const item of [...next.inv,...next.stash,...Object.values(next.eq||{})])',
  'for(const item of measureFlat([...next.inv,...next.stash,...Object.values(next.eq||{})]))');
 const context=vm.createContext({URL,Response,TextDecoder,TextEncoder,Uint8Array:countedBytes,
  measureFlat(a){metrics.flattenReferences+=a.length;return a;}});
 vm.runInContext((src.includes("from './cache-policy.mjs'")?freshSource('cache-policy.mjs').replaceAll('export function ','function ')+'\n'+src.replace(/^import .*cache-policy\.mjs';\n/m,''):src).replaceAll('export async function ','async function ').replaceAll('export function ','function ')
   .replace('export default createSavesWorker();',''),context);
 const worker=vm.runInContext('createSavesWorker(async req=>({sub:req.headers.get("x-fixture-account")}))',context);
 const seals=vm.runInContext('validSeals',context);
 return {worker,seals,metrics};
}
const hero=(name='Kül 漢🙂',createdAt=1234)=>({cls:'sovalye',name,createdAt,lvl:1,xp:0,maxFloor:1,inv:[],stash:[],eq:{}});
const payload=(rev,data,intent)=>stable({rev,data,...(intent?{intent}:{})});
const bytes=s=>new TextEncoder().encode(s);
function request(account,slot,body,split,declared){
 const headers=new Headers({origin:'https://local.test','content-type':'application/json','x-fixture-account':account,'x-km-save-account':account});
 if(declared!==undefined)headers.set('content-length',String(declared));
 let cancelled=0;
 const chunks=[];let cursor=0;
 if(body!==undefined){
  for(const count of split||[body.length]){chunks.push(body.subarray(cursor,cursor+count));cursor+=count;}
  if(cursor<body.length)chunks.push(body.subarray(cursor));
 }
 let i=0;
 const stream=body===undefined?null:new ReadableStream({
  pull(c){if(i===chunks.length)c.close();else c.enqueue(chunks[i++]);},
  cancel(){cancelled++;}
 });
 return {req:{url:'https://local.test/api/saves/'+slot,method:body===undefined?'GET':'PUT',headers,body:stream},cancelled:()=>cancelled};
}
async function workerCases(src){
 const {worker,metrics}=workerHarness(src),rows=new Map(),db={prepare(sql){return {bind(...a){return {
  async first(){return rows.get(a[0]+':'+a[1]);},
  async run(){let changes=0;if(sql.startsWith('INSERT')){const k=a[0]+':'+a[1];if(!rows.has(k)){rows.set(k,{rev:1,data:a[2]});changes=1;}}
  else{const k=a[1]+':'+a[2],r=rows.get(k);if(r?.rev===a[3]){rows.set(k,{rev:r.rev+1,data:a[0]});changes=1;}}
  return {success:true,meta:{changes}};}
 };}};}};
 const out=[];
 async function call(account,slot,raw,options={}){
  const {req,cancelled}=request(account,slot,raw,options.splits,options.declared);
  const res=await worker.fetch(req,{SAVES:db});
  out.push({status:res.status,body:await res.json(),scope:res.headers.get('X-KM-Save-Account'),cancelled:cancelled()});
  return out.at(-1);
 }
 const a=hero(),b=hero('Çığ ⚡🙂',1235),rawA=stable(a),rawB=stable(b);
 const aa=bytes(payload(0,rawA,'create')),bb=bytes('\uFEFF'+payload(0,rawB,'create'));
 // Every byte is a separate stream chunk, including UTF-8/BOM sequences;
 // both requests overlap at read() and never share decoder state.
 const [first,second]=await Promise.all([
  call('A',0,aa,{splits:Array(aa.length).fill(1)}),
  call('B',0,bb,{splits:[1,0,1,...Array(bb.length-2).fill(1)]})
 ]);
 assert.equal(first.status,200);assert.equal(second.status,200);
 const onlyWrite={...a,lvl:5,maxFloor:10,nineSeals:['2','3','10'],inv:[{id:8,nineGrant:'1234/10'}],stash:[],eq:{}};
 const good=payload(1,stable(onlyWrite));
 assert.equal((await call('A',0,bytes(good),{splits:[3,5,11,0,17]})).status,200);
 assert.equal((await call('A',0,bytes(good))).status,200,'duplicate exact receipt');
 const invalidSeals={...onlyWrite,nineSeals:['2','10']}; // cannot remove earned seal
 assert.equal((await call('A',0,bytes(payload(2,stable(invalidSeals))))).status,409);
 for(const badBody of ['{','null','',payload(2,'{')]){
  assert.equal((await call('A',0,bytes(badBody),{splits:[0,1]})).status,400);
 }
 const malformed=bytes('{"rev":2,"data":"');
 const invalidUtf8=new Uint8Array(malformed.length+3);invalidUtf8.set(malformed);invalidUtf8.set([0xc3,0x28,0xff],malformed.length);
 assert.equal((await call('A',0,invalidUtf8,{splits:[malformed.length+1,1,1]})).status,400);
 const exact=payload(2,stable({...onlyWrite,xp:5}));
 const exactBody=bytes(exact+' '.repeat(limit-bytes(exact).length));
 assert.equal(exactBody.length,limit);
 assert.equal((await call('A',0,exactBody,{splits:[1,64000,64000,64000]})).status,200);
 const tooLarge=new Uint8Array(limit+1);tooLarge.set(exactBody);tooLarge[limit]=32;
 assert.equal((await call('A',0,tooLarge,{splits:[limit,1]})).status,400);
 assert.equal((await call('A',0,bytes(payload(3,stable(onlyWrite))),{declared:limit+1})).status,400);
 assert.deepEqual((await call('A',0)).body,{rev:3,data:stable({...onlyWrite,xp:5})});
 assert.deepEqual((await call('B',0)).body,{rev:1,data:rawB});
 assert.equal((await call('A',0,bytes(payload(3,null,'delete')))).status,200);
 assert.equal((await call('A',0,bytes(payload(3,null,'delete')))).status,200);
 assert.deepEqual((await call('A',0)).body,{rev:4,data:null});
 // Result order of interleaved A/B stream can differ; their byte-identical
 // snapshots and statuses are compared independently.
 return {out:out.slice(2),first:[first,second],rows:[...rows].sort(),metrics};
}
async function sealCases(src){
 const {seals,metrics}=workerHarness(src);
 const keys=Array.from({length:249},(_,i)=>String(i+2));
 let probes=0;
 const observed=new Proxy(keys,{get(t,k,r){if(typeof k==='string'&&/^\d+$/.test(k))probes++;return Reflect.get(t,k,r);}});
 const gear=keys.map((k,i)=>({id:i,nineGrant:'1234/'+k}));
 const ungranted=Array.from({length:1400},(_,i)=>({id:i+1000}));
 const next={...hero(),maxFloor:250,nineSeals:observed,inv:gear.slice(0,125),stash:[...gear.slice(125),...ungranted],eq:{rin:{id:999}}};
 assert.equal(seals({nineSeals:keys},next),true);
 const measure={membershipIndexReads:probes,flattenReferences:metrics.flattenReferences};
 const plain={...next,nineSeals:keys};
 const variants=[
  [null,{...hero(),nineSeals:null}],[{nineSeals:keys},{...plain,nineSeals:keys.slice(1)}],
  [null,{...plain,nineSeals:[...keys,'2']}],[null,{...plain,nineSeals:['001']}],
  [null,{...plain,nineSeals:['251']}],[null,{...plain,maxFloor:3}],
  [null,{...plain,inv:[{nineGrant:'1234/999'}]}],
  [null,{...plain,eq:{dupe:{nineGrant:'1234/2'}}}],
  [null,{...plain,stash:[{nineGrant:9}]}],[null,{...plain,stash:null}],
  [null,{...plain,inv:null}],[{nineSeals:{}},plain],
  [null,{...plain,inv:[{nineGrant:'other/unknown'}],stash:[]}],
  [null,{...plain,inv:[null,0,false,''],stash:[],eq:{x:{nineGrant:'x'.repeat(65)}}}],
  [null,{...plain,nineSeals:['2'],inv:[{nineGrant:'1234/2'}],stash:[],eq:{}}],
  [null,{...plain,nineSeals:['2'],inv:[{nineGrant:'1234/2'}],stash:[],eq:{x:{nineGrant:'1234/2'}}}],
  [null,{...hero(),nineSeals:[],inv:null}], [null,{...plain,createdAt:null,inv:[{nineGrant:'0/2'}],stash:[],eq:{}}]
 ];
 const answers=variants.map(([o,n])=>seals(o,n));
 assert.deepEqual(answers,[true,false,false,false,false,false,false,false,false,false,false,false,true,false,true,false,true,true]);
 return {measure,answers};
}
async function canonicalCases(src){
 const metrics={parse:0,number:0,put:0,read:0,writes:0};
 const fakeJSON={parse(s,...a){if(typeof s==='string'&&s.includes('"cls"'))metrics.parse++;return JSON.parse(s,...a);},stringify:JSON.stringify};
 const fakeNumber=new Proxy(Number,{apply(t,thisArg,args){metrics.number++;return Reflect.apply(t,thisArg,args);}});
 const source=src.replace("import {createAccountSaves} from './client.mjs';",
  "const {createAccountSaves,document,window,crypto,navigator,location,fetch,addEventListener,setInterval,JSON,Number}=env;");
 const module=Object.getPrototypeOf(async function(){}).constructor('env',source);
 const digest=await crypto.subtle.digest('SHA-256',bytes('pilot'));
 const raw=(i,xp=0,t=0)=>stable({...hero('Hero '+i,1234+i),xp,_t:t,inv:Array.from({length:120},(_,j)=>({name:'Test'+j,pad:'x'.repeat(70)}))});
 const remote=Array.from({length:16},(_,i)=>i===15?{rev:0,data:null}:{rev:1,data:raw(i)});
 let local=remote[0].data,play=false,selected=0,cards=[],archives=0,toast,confirms=[],deletes=0,created=0,enterCount=0;
 let copies=new Map(),listeners={},ticks={};
 const buttons=Array.from({length:16},(_,i)=>({dataset:{sl:'d'+i},hidden:false,disabled:false})).concat(Array.from({length:16},(_,i)=>({dataset:{sl:'n'+i},hidden:false,disabled:false})));
 const bSlots={insertAdjacentElement(_,p){toast=p;},addEventListener(n,fn){listeners['slot-'+n]=fn;}},bNew={};
 const doc={hidden:false,createElement:()=>({setAttribute(){}}),querySelector:s=>s==='#bSlots'?bSlots:s==='#bNew'?bNew:null,
  querySelectorAll:s=>s==='#slotO [data-sl]'?buttons:s==='#bSlots,#bNew'?[bSlots,bNew]:[],addEventListener:(n,fn)=>listeners[n]=fn,documentElement:{lang:'tr'}};
 const win={confirm:msg=>{confirms.push(msg);return true;},__kmVerifiedSaveScope:Buffer.from(digest).toString('hex'),
  __kmCloudRecovery145:{put(k,v){metrics.put++;copies.set(k,v);},remove:k=>copies.delete(k),pending:()=>copies.size},
  __kmCloudSaveGame:{catalog:v=>cards=v,inPlay:()=>play,enter(i,r){enterCount++;play=true;selected=i;local=r.data;return true;},
   working:()=>local,baseline:()=>local,playingId:()=>selected,selected:()=>selected,archive:()=>archives++,
   beginCreate:i=>{selected=i;return true;},draft:i=>({data:raw(i),p:{}})}};
 const cloud={accountId:'pilot',async load(i){metrics.read++;return {...remote[i]};},
  async push(i,rev,data){metrics.writes++;assert.equal(remote[i].rev,rev);remote[i]={rev:rev+1,data};return {...remote[i]};},
  async deleteSlot(i,rev,data){deletes++;assert.deepEqual(remote[i],{rev,data});remote[i]={rev:rev+1,data:null};return {...remote[i]};},
  async createSlot(i,rev,data){created++;assert.equal(remote[i].rev,rev);remote[i]={rev:rev+1,data};return {...remote[i]};}};
 const net={onLine:true};const sleep=()=>new Promise(r=>setImmediate(r));
 await module({createAccountSaves:async()=>cloud,document:doc,window:win,crypto,navigator:net,
  location:{replace(){throw Error('unexpected logout');}},fetch:async()=>Response.json({accountId:'pilot'}),
  addEventListener:(n,fn)=>listeners[n]=fn,setInterval:(fn,n)=>ticks[n]=fn,JSON:fakeJSON,Number:fakeNumber});
 const snap=()=>({cards:normalize(cards),buttonStates:buttons.map(b=>[!!b.hidden,!!b.disabled]),newDisabled:!!bNew.disabled});
 const first=snap();assert.equal(first.cards.length,16);
 const afterCatalog=metrics.parse;
 for(let i=0;i<20;i++)listeners['slot-click']();
 const rerenderParses=metrics.parse-afterCatalog;
 assert.deepEqual(snap(),first);
 // Make an invalid/replaced catalog record. A new load must never inherit the
 // old object's validation, nor expose an unverified slot.
 remote[14]={rev:2,data:'{"cls":"cadi","lvl":0}'};
 await listeners.online();await sleep();
 assert.ok(!cards.some(([i])=>i===14));assert.ok(buttons[14].disabled);
 remote[14]={rev:3,data:raw(14,44)};
 await listeners.online();await sleep();assert.ok(cards.some(([i])=>i===14));assert.equal(buttons[14].disabled,false);
 // Replace bytes on the *same* object passed through catalog fixture: a
 // validity memo must key by record+raw, not only record identity.
 const row=cards.find(([i])=>i===13)[1],prior=row.data;
 row.data='{"cls":"cadi","lvl":0}';listeners['slot-click']();assert.ok(buttons[13].disabled);
 row.data=prior;listeners['slot-click']();assert.equal(buttons[13].disabled,false);
 // An unverified delete cannot target the slot selected before a remote change.
 listeners['ash-cloud-intent145']({detail:{kind:'d13'}});await sleep();
 assert.equal(deletes,1);assert.equal(archives,0);assert.equal(created,0);
 listeners['ash-cloud-intent145']({detail:{id:'bCont'}});await sleep();assert.equal(enterCount,1);
 // Prior to genuine progress only _t changes: no checkpoint.
 local=raw(0,0,11);listeners['ash-cloud-working145']();
 assert.equal(win.__kmCloudCheckpoint145(),false);assert.equal(copies.size,0);
 const before={...metrics};
 for(let i=1;i<=90;i++){local=raw(0,i,11+i);listeners['ash-cloud-working145']();}
 ticks[15000]();await sleep();assert.equal(remote[0].data,local);assert.equal(remote[0].rev,2);
 const work={parse:metrics.parse-before.parse,number:metrics.number-before.number,put:metrics.put-before.put,writes:metrics.writes-before.writes};
 const exact={last:remote[0],copies:[...copies.values()],valid:win.__kmCloudCheckpoint145(),toast:toast.textContent,
  cards:snap(),confirms,deleteCount:deletes};
 return {rerenderParses,work,exact};
}

const workerA=await workerCases(oldSource('saves.mjs')),workerB=await workerCases(freshSource('saves.mjs'));
for(const k of ['out','first','rows'])assert.deepEqual(workerB[k],workerA[k]);
assert.ok(workerA.metrics.bodyBufferBytes>0&&workerB.metrics.bodyBufferBytes===0);
const sealA=await sealCases(oldSource('saves.mjs')),sealB=await sealCases(freshSource('saves.mjs'));
assert.deepEqual(sealB.answers,sealA.answers);
assert.ok(sealA.measure.membershipIndexReads>60000&&sealB.measure.membershipIndexReads<2000);
assert.ok(sealA.measure.flattenReferences>1000&&sealB.measure.flattenReferences===0);
const canA=await canonicalCases(oldSource('gameplay-save-canonical.mjs')),canB=await canonicalCases(freshSource('gameplay-save-canonical.mjs'));
assert.deepEqual(canB.exact,canA.exact);assert.equal(canB.work.put,canA.work.put);assert.equal(canB.work.writes,1);
assert.ok(canA.rerenderParses>200&&canB.rerenderParses===0);
assert.ok(canB.work.number<canA.work.number);
console.log('P45-05: exact Worker status, account scope, revision, UTF-8 raw bytes, receipt/tombstones; '+workerA.out.length+' sequential and 2 concurrent streamed requests.');
console.log('Worker explicit byte buffers:',workerA.metrics.bodyBufferBytes,'→',workerB.metrics.bodyBufferBytes,'bytes;',workerA.metrics.bodyBufferAllocations,'→',workerB.metrics.bodyBufferAllocations,'allocations.');
console.log('Seal membership index probes:',sealA.measure.membershipIndexReads,'→',sealB.measure.membershipIndexReads,'; whole-inventory temporary references:',sealA.measure.flattenReferences,'→',sealB.measure.flattenReferences,'; '+sealA.answers.length+' malformed/legacy A/B cases.');
console.log('Canonical 20 rerenders full-save parses:',canA.rerenderParses,'→',canB.rerenderParses,'; 90 working events Number coercions:',canA.work.number,'→',canB.work.number,'; full-save parses:',canA.work.parse,'→',canB.work.parse,'; synchronous drafts and exact final CAS unchanged.');

// Optional real Chromium DOM/event test; no network is allowed except intercepted fixture URLs.
if(process.argv.includes('--browser')){
 const {createRequire}=await import('node:module');
 const {chromium}=createRequire(import.meta.url)('playwright');
 const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||process.env.CHROME_PATH||undefined,args:['--no-sandbox']});
 const digest=Buffer.from(await crypto.subtle.digest('SHA-256',bytes('pilot'))).toString('hex');
 const html=`<!doctype html><button id=bSlots>slots</button><button id=bNew>new</button><div id=slotO>${Array.from({length:16},(_,i)=>`<button data-sl=d${i}>delete</button><button data-sl=n${i}>new</button>`).join('')}</div>
 <script>
 const metrics=window.metrics={parse:0,number:0,put:0,writes:0,read:0};
 const parse=JSON.parse,stringify=JSON.stringify;
 JSON.parse=function(raw,...a){if(typeof raw==='string'&&raw.includes('"cls"'))metrics.parse++;return parse.call(JSON,raw,...a)};
 window.Number=new Proxy(Number,{apply(t,x,a){metrics.number++;return Reflect.apply(t,x,a);}});
 const raw=(i,xp=0,t=0)=>stringify({cls:'sovalye',lvl:1,name:'Hero '+i,createdAt:1234+i,xp,maxFloor:1,_t:t,inv:Array.from({length:120},(_,j)=>({name:'Test'+j,pad:'x'.repeat(70)})),stash:[],eq:{}});
 const remote=Array.from({length:16},(_,i)=>i===15?{rev:0,data:null}:{rev:1,data:raw(i)});
 let local=remote[0].data,play=false,cards=[],copies=new Map();
 window.__kmVerifiedSaveScope='${digest}';
 window.__kmCloudRecovery145={put(k,v){metrics.put++;copies.set(k,v)},remove:k=>copies.delete(k),pending:()=>copies.size};
 window.__kmCloudSaveGame={catalog:v=>cards=v,inPlay:()=>play,enter(i,r){play=true;local=r.data;return true},working:()=>local,baseline:()=>local,playingId:()=>0,selected:()=>0};
 window.cloud={accountId:'pilot',async load(i){metrics.read++;return {...remote[i]}},async push(i,r,data){metrics.writes++;if(remote[i].rev!==r)throw Error('CAS');remote[i]={rev:r+1,data};return {...remote[i]}}};
 const ticks={};window.setInterval=(fn,ms)=>ticks[ms]=fn;
 const settle=()=>new Promise(r=>setTimeout(r,0));
 const status=()=>document.querySelector('#ashCloud145Status').textContent;
 const snap=()=>({cards,buttons:[...document.querySelectorAll('[data-sl]')].map(b=>[b.hidden,b.disabled]),newDisabled:document.querySelector('#bNew').disabled});
 </script><script type=module>import '/gameplay-save-canonical.mjs';window.ready=true;</script>`;
 const origin='http://127.0.0.1:35817';
 async function browserCase(src){
  const ctx=await browser.newContext({viewport:{width:851,height:393},isMobile:true,hasTouch:true});
  const page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  await page.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.origin!==origin)return route.abort();
   if(u.pathname==='/')return route.fulfill({contentType:'text/html',body:html});
   if(u.pathname==='/client.mjs')return route.fulfill({contentType:'application/javascript',body:'export const createAccountSaves=async()=>window.cloud;'});
   if(u.pathname==='/gameplay-save-canonical.mjs')return route.fulfill({contentType:'application/javascript',body:src});
   if(u.pathname==='/api/account')return route.fulfill({contentType:'application/json',body:'{"accountId":"pilot"}'});
   return route.fulfill({status:404,body:''});
  });
  try{
   await page.goto(origin);await page.waitForFunction(()=>window.ready);
   const result=await page.evaluate(async()=>{
    const waitFor=async(f)=>{for(let i=0;i<100;i++){if(f())return;await new Promise(r=>setTimeout(r,20));}throw Error('fixture wait timed out');};
    const title=snap(),p=metrics.parse;
    for(let i=0;i<20;i++)document.querySelector('#bSlots').click();
    const rerender=metrics.parse-p;
    // New server object invalid, then recovered, plus same object changed bytes.
    remote[14]={rev:2,data:'{"cls":"cadi","lvl":0}'};
    window.dispatchEvent(new Event('online'));await waitFor(()=>document.querySelector('[data-sl=d14]').disabled);
    remote[14]={rev:3,data:raw(14,44)};
    window.dispatchEvent(new Event('online'));await waitFor(()=>!document.querySelector('[data-sl=d14]').disabled);
    const row=cards.find(([i])=>i===13)[1],prev=row.data;
    row.data='{"cls":"cadi","lvl":0}';document.querySelector('#bSlots').click();
    if(!document.querySelector('[data-sl=d13]').disabled)throw Error('stale object cache');
    row.data=prev;document.querySelector('#bSlots').click();
    if(document.querySelector('[data-sl=d13]').disabled)throw Error('recovery from changed bytes');
    document.dispatchEvent(new CustomEvent('ash-cloud-intent145',{detail:{id:'bCont'}}));await settle();await settle();
    if(!play)throw Error('entry failed');
    local=raw(0,0,11);document.dispatchEvent(new Event('ash-cloud-working145'));
    if(window.__kmCloudCheckpoint145()||copies.size)throw Error('startup checkpoint');
    const before={...metrics};
    for(let i=1;i<=90;i++){local=raw(0,i,11+i);document.dispatchEvent(new Event('ash-cloud-working145'));}
    ticks[15000]();await settle();await settle();
    return {rerender,work:{parse:metrics.parse-before.parse,number:metrics.number-before.number,put:metrics.put-before.put,writes:metrics.writes-before.writes},
     exact:{title,latest:snap(),local,row:remote[0],drafts:[...copies.values()],valid:window.__kmCloudCheckpoint145(),status:status()}};
   });
   assert.deepEqual(errors,[]);return result;
  }finally{await ctx.close();}
 }
 try{
  const a=await browserCase(oldSource('gameplay-save-canonical.mjs')),b=await browserCase(freshSource('gameplay-save-canonical.mjs'));
  assert.deepEqual(a.exact,b.exact);assert.equal(b.work.writes,1);assert.equal(a.work.put,b.work.put);
  assert.ok(a.rerender>200&&b.rerender===0);assert.ok(a.work.number>b.work.number);
  console.log('Real Chromium mobile viewport canonical A/B: full-save parses for 20 DOM clicks',a.rerender,'→',b.rerender,'; 90 event number coercions',a.work.number,'→',b.work.number,'; writes/drafts/state exact, no page errors.');
 }finally{await browser.close();}
}
