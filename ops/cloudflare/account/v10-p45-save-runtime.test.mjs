import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const base=process.env.P45_BASE||'4a0cb231';
const root=execFileSync('git',['rev-parse','--show-toplevel'],{encoding:'utf8'}).trim();
const read=(name,old)=>old?execFileSync('git',['show',base+':ops/cloudflare/account/'+name],{cwd:root,encoding:'utf8'}):fs.readFileSync(new URL('./'+name,import.meta.url),'utf8');
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox']});
const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('pilot'))),x=>x.toString(16).padStart(2,'0')).join('');
const pageHtml=`<!doctype html><meta name="km-beta-save-scope" content="${digest}"><meta name="km-beta-save-mode" content="cloud">
<button id=bSlots>slots</button><button id=bNew>new</button><div id=slotO><button data-sl=d0>delete</button><button data-sl=n0>new0</button><button data-sl=n1>new1</button></div>
<script>
const metrics=window.metrics={parse:0,stringify:0,put:0,get:0,fetch:0};
const originalParse=JSON.parse,originalStringify=JSON.stringify;
JSON.parse=function(raw){if(typeof raw==='string'&&raw.includes('"cls"'))metrics.parse++;return originalParse.apply(this,arguments)};
JSON.stringify=function(value){if(value&&typeof value==='object'&&value.cls)metrics.stringify++;return originalStringify.apply(this,arguments)};
const nativeSet=Storage.prototype.setItem,nativeGet=Storage.prototype.getItem;
let failDraft=false;
Storage.prototype.setItem=function(k,v){if(k.includes('km-cloud145-recovery:')){metrics.put++;if(failDraft)throw new DOMException('quota','QuotaExceededError')}return nativeSet.apply(this,arguments)};
Storage.prototype.getItem=function(k){metrics.get++;return nativeGet.apply(this,arguments)};
const raw=(xp,t=1)=>originalStringify({cls:'sovalye',lvl:1,name:'Test',xp,_t:t,inv:Array.from({length:140},(_,i)=>({name:'Test'+i,stats:[i,2,3,4]})),stash:[],eq:{}});
let remote={rev:1,data:raw(0)},local=remote.data,play=false,selected=0,cards=[],archives=0,enters=0,creates=0,deletes=0,loadGate=null,fetchGate=null,confirm=true,account='pilot';
window.__kmCloudSaveGame={catalog:v=>{cards=v},inPlay:()=>play,enter(i){enters++;play=true;selected=i;local=remote.data;return true},working:()=>local,baseline:()=>local,playingId:()=>selected,selected:()=>selected,beginCreate:i=>{selected=i;return true},draft:()=>({data:raw(0),p:{}}),archive:()=>archives++};
window.cloud={accountId:'pilot',load:async i=>{if(loadGate)await loadGate;if(i===0)return {...remote};if(i===1)return {rev:1,data:raw(99)};return {rev:0,data:null}},push:async(i,rev,data)=>{if(rev!==remote.rev)throw Object.assign(Error(),{status:409});remote={rev:rev+1,data};return {...remote}},createSlot:async(i,rev,data)=>{creates++;remote={rev:rev+1,data};return {...remote}},deleteSlot:async(i,rev,data)=>{deletes++;remote={rev:rev+1,data:null};return {...remote}}};
window.confirm=()=>confirm;
window.fetch=async()=>{metrics.fetch++;if(fetchGate)await fetchGate;return {ok:true,status:200,json:async()=>({accountId:account})}};
const ticks={};window.setInterval=(f,n)=>{ticks[n]=f};
const settle=()=>new Promise(r=>setTimeout(r,0));
const intent=(id,kind)=>document.dispatchEvent(new CustomEvent('ash-cloud-intent145',{detail:{id,kind}}));
const working=()=>document.dispatchEvent(new Event('ash-cloud-working145'));
const status=()=>document.querySelector('#ashCloud145Status').textContent;
</script><script src="/save-scope.js"></script><script type=module>
import '/gameplay-save-canonical.mjs';window.ready=true;
</script>`;
async function fixture(old){
 const context=await browser.newContext();
 const page=await context.newPage();
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.route('http://127.0.0.1:35817/**',async route=>{
  const name=new URL(route.request().url()).pathname.slice(1);
  if(!name)return route.fulfill({contentType:'text/html',body:pageHtml});
  if(name==='client.mjs')return route.fulfill({contentType:'application/javascript',body:'export const createAccountSaves=async()=>window.cloud;'});
  if(name==='save-scope.js'||name==='gameplay-save-canonical.mjs')return route.fulfill({contentType:'application/javascript',body:read(name,old)});
  return route.fulfill({status:404,body:''});
 });
 await page.goto('http://127.0.0.1:35817/');await page.waitForFunction(()=>window.ready);
 return {context,page,errors};
}
try{
 const results=[];
 for(const old of [true,false]){
  const {context,page,errors}=await fixture(old);
  const result=await page.evaluate(async()=>{
   intent('bCont');await settle();
   local=raw(1,5);
   let start={...metrics};const times=[];
   for(let i=0;i<60;i++){const t=performance.now();working();times.push(performance.now()-t);}
   ticks[15000]();await settle();
   const count={parse:metrics.parse-start.parse,stringify:metrics.stringify-start.stringify,put:metrics.put-start.put};
   const exact={server:remote.data,rev:remote.rev,working:local,checkpoint:window.__kmCloudCheckpoint145(),drafts:window.__kmCloudRecovery145.pending()};
   for(let i=0;i<120;i++)localStorage.setItem('settings'+i,'v'+i);
   start={...metrics};const keys=Object.keys(localStorage).sort();const descriptors=Object.getOwnPropertyDescriptors(localStorage);
   const get=metrics.get-start.get;
   const key='km-cloud145-recovery:0:11111111-1111-1111-1111-111111111111';window.__kmCloudRecovery145.put(key,'test');
   const pending=window.__kmCloudRecovery145.pending();
   return {count,exact,get,keys,descriptors,pending,median:times.sort((a,b)=>a-b)[30]};
  });
  assert.deepEqual(errors,[]);
  results.push(result);await context.close();
 }
 const [a,b]=results;
 for(const k of ['exact','keys','descriptors','pending'])assert.deepEqual(a[k],b[k]);
 assert.equal(b.count.put,1);
 assert.ok(b.count.parse<a.count.parse&&b.count.stringify<a.count.stringify&&b.get<a.get);
 console.log('A/B native Chromium browser exact server raw bytes, local raw bytes, rev, checkpoint, draft count, descriptors and keys equal; metrics:',JSON.stringify(results.map(({count,get,median})=>({count,get,median}))));
 const {context,page,errors}=await fixture(false);
 const reliability=await page.evaluate(async()=>{
  const checks=[];
  const wait=async()=>{await settle();await settle();};
  // Invalid intent must not select an unintended character.
  intent(undefined,'p00');intent(undefined,'nBAD');await wait();checks.push(enters===0&&selected===0);
  // Failed draft writes are retried; a confirmed exact write is deduplicated.
  intent('bCont');await wait();local=raw(1);failDraft=true;working();failDraft=false;working();
  checks.push(window.__kmCloudRecovery145.pending()===1);
  ticks[15000]();await wait();checks.push(remote.data===local&&window.__kmCloudRecovery145.pending()===0);
  play=false;remote={rev:3,data:null};intent(undefined,'d0');await wait();
  // Stale delete refreshes the exact card and re-enables a verified empty slot.
  checks.push(deletes===0&&!document.querySelector('[data-sl=n0]').disabled&&cards.find(x=>x[0]===0)?.[1].data===null);
  remote={rev:4,data:raw(4)};intent(undefined,'n0');intent('cGo');await wait();
  checks.push(creates===0&&document.querySelector('[data-sl=n0]').disabled&&cards.find(x=>x[0]===0)?.[1].data===remote.data);
  remote={rev:4,data:'{invalid'};intent('bCont');await wait();
  checks.push(!cards.some(x=>x[0]===0)&&document.querySelector('[data-sl=n0]').disabled&&status().includes('doğrulanamadı'));
  let release;fetchGate=new Promise(r=>release=r);const before=metrics.fetch;
  window.dispatchEvent(new Event('online'));document.dispatchEvent(new Event('visibilitychange'));window.dispatchEvent(new Event('online'));
  checks.push(metrics.fetch-before===1);fetchGate=null;release();await wait();
  // Verified catalog refresh reinstates the formerly uncertain slot.
  remote={rev:5,data:null};window.dispatchEvent(new Event('online'));await wait();
  checks.push(!document.querySelector('[data-sl=n0]').disabled&&cards.find(x=>x[0]===0)?.[1].data===null);
  let releaseLoad;loadGate=new Promise(r=>releaseLoad=r);window.dispatchEvent(new Event('online'));await wait();
  intent('bAcc');await wait();checks.push(archives===0);loadGate=null;releaseLoad();await wait();
  return checks;
 });
 assert.ok(reliability.every(Boolean),JSON.stringify(reliability));assert.deepEqual(errors,[]);
 await context.close();console.log('Candidate browser reliability:',reliability.length,'checks passed.');
 // A late resume response cannot update catalog state after the page is retired.
 const late=await fixture(false);
 const lateResult=await late.page.evaluate(async()=>{
  let release;fetchGate=new Promise(r=>release=r);
  window.dispatchEvent(new Event('online'));await settle();
  window.dispatchEvent(new Event('pagehide'));account='other';fetchGate=null;release();await settle();await settle();
  return cards.length===16&&metrics.fetch===1;
 });
 assert.equal(lateResult,true);assert.equal(late.page.url(),'http://127.0.0.1:35817/');assert.deepEqual(late.errors,[]);await late.context.close();
}finally{await browser.close();}
