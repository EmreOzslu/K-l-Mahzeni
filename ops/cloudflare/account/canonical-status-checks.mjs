import fs from 'node:fs';
import assert from 'node:assert/strict';
const source=fs.readFileSync(new URL('./gameplay-save-canonical.mjs',import.meta.url),'utf8').replace(
 "import {createAccountSaves} from './client.mjs';",
 "const {createAccountSaves,document,window,crypto,navigator,location,fetch,addEventListener,setInterval}=env;"
);
const module=Object.getPrototypeOf(async function(){}).constructor('env',source);
const slot=(xp,t=0)=>JSON.stringify({cls:'sovalye',lvl:1,xp,_t:t});
const digest=await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode('pilot'));
let remote={rev:1,data:slot(0)}, local=remote.data, inPlay=false, writes=0, pendingResolve;
let mode='', catalog, toast;
const listeners={},ticks={},copies=new Map();
const loc={replace(){throw Error('unexpected logout');}};
const doc={hidden:false,createElement:()=>({setAttribute(){}}),querySelector:s=>s==='#bSlots'?{insertAdjacentElement(_,p){toast=p;},addEventListener(){}}:null,
querySelectorAll:()=>[],addEventListener:(n,fn)=>listeners[n]=fn};
const win={__kmVerifiedSaveScope:[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join(''),
 __kmCloudRecovery145:{put:(k,v)=>copies.set(k,v),remove:k=>copies.delete(k),pending:()=>copies.size},
 __kmCloudSaveGame:{catalog:v=>catalog=v,inPlay:()=>inPlay,enter(){inPlay=true;local=remote.data;return true;},working:()=>local,baseline:()=>local,playingId:()=>0,selected:()=>0}};
const net={onLine:true};
const cloud={accountId:'pilot',load:async i=>i===0?{...remote}:{rev:0,data:null},push:async(i,rev,data)=>{
  writes++;assert.equal(i,0);if(remote.rev!==rev)throw Object.assign(Error('conflict'),{status:409});
  if(mode==='defer')await new Promise(r=>pendingResolve=r);
  remote={rev:rev+1,data};
  if(mode==='lost')throw Error('ack lost');
  return {...remote};
}};
await module({createAccountSaves:async()=>cloud,document:doc,window:win,crypto:globalThis.crypto,navigator:net,location:loc,
 fetch:async()=>Response.json({accountId:'pilot'}),addEventListener:(n,fn)=>listeners[n]=fn,setInterval:(fn,n)=>ticks[n]=fn});
const settle=()=>new Promise(r=>setImmediate(r));
const work=x=>{local=x;listeners['ash-cloud-working145']();};
const flush=async()=>{ticks[15000]();await settle();};
const read=()=>toast.textContent;
assert.deepEqual(catalog[0],[0,{rev:1,data:slot(0)}]);
listeners['ash-cloud-intent145']({detail:{id:'bCont'}});await settle();assert.equal(inPlay,true);
work(slot(1,10));assert.match(read(),/bekliyor/);assert.equal(copies.size,1);
await flush();assert.match(read(),/kaydedildi/);assert.equal(copies.size,0);assert.equal(remote.rev,2);
net.onLine=false;work(slot(2));listeners.offline();await flush();assert.match(read(),/İnternet yok/);assert.equal(writes,1);assert.equal(remote.data,slot(1,10));
net.onLine=true;await listeners.online();await settle();assert.match(read(),/kaydedildi/);assert.equal(remote.data,slot(2));
mode='defer';work(slot(3));await flush();work(slot(4));mode='';pendingResolve();await settle();assert.match(read(),/bekliyor/);assert.equal(remote.data,slot(3));assert.equal([...copies.values()][0],slot(4));
await flush();assert.equal(remote.data,slot(4));assert.match(read(),/kaydedildi/);
mode='lost';work(slot(5));await flush();assert.match(read(),/bağlantısı/);mode='';await flush();assert.match(read(),/kaydedildi/);assert.equal(copies.size,0);assert.equal(remote.data,slot(5));
remote={rev:remote.rev+1,data:slot(20)};work(slot(6));await flush();assert.match(read(),/başka bir yerde/);const count=writes;
work(slot(7));await flush();assert.equal(writes,count);assert.equal(remote.data,slot(20));assert.equal([...copies.values()][0],slot(7));assert.match(read(),/başka bir yerde/);
console.log('Canonical cloud: catalog, pending, acknowledged, offline, resumed, newer draft during ACK, lost ACK and stale two-client revision passed (local transport fixture).');
