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
let mode='', catalog, toast, confirmDelete=false, confirmations=[], deletes=0, creates=0, selected=0;
const neighbor={rev:1,data:slot(99)};
const buttons=['d0','d1','n0','n2'].map(sl=>({dataset:{sl},hidden:false,disabled:false}));
const listeners={},ticks={},copies=new Map();
const loc={replace(){throw Error('unexpected logout');}};
const doc={hidden:false,createElement:()=>({setAttribute(){}}),querySelector:s=>s==='#bSlots'?{insertAdjacentElement(_,p){toast=p;},addEventListener(){}}:null,
querySelectorAll:s=>s==='#slotO [data-sl]'?buttons:[],addEventListener:(n,fn)=>listeners[n]=fn};
const win={confirm:message=>{confirmations.push(message);return confirmDelete;},__kmVerifiedSaveScope:[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join(''),
 __kmCloudRecovery145:{put:(k,v)=>copies.set(k,v),remove:k=>copies.delete(k),pending:()=>copies.size},
 __kmCloudSaveGame:{catalog:v=>catalog=v,inPlay:()=>inPlay,enter(){inPlay=true;local=remote.data;return true;},working:()=>local,baseline:()=>local,playingId:()=>0,selected:()=>selected,beginCreate:i=>{selected=i;return true;},draft:i=>({p:{name:'Yeni'},data:JSON.stringify({cls:'cadi',name:'Yeni',lvl:1,xp:0,maxFloor:1,createdAt:2345,inv:[],stash:[],eq:{}})})}};
const net={onLine:true};
const cloud={accountId:'pilot',load:async i=>i===0?{...remote}:i===1?{...neighbor}:{rev:0,data:null},push:async(i,rev,data)=>{
  writes++;assert.equal(i,0);if(remote.rev!==rev)throw Object.assign(Error('conflict'),{status:409});
  if(mode==='invalid')throw Object.assign(Error('invalid save'),{status:400});
  if(mode==='defer')await new Promise(r=>pendingResolve=r);
  remote={rev:rev+1,data};
  if(mode==='lost')throw Error('ack lost');
  return {...remote};
},deleteSlot:async(i,rev,data)=>{
 deletes++;assert.equal(i,0);assert.deepEqual(remote,{rev,data});
 remote={rev:rev+1,data:null};if(mode==='delete-lost')throw Error('ACK lost');
 return {...remote};
},createSlot:async(i,rev,data)=>{
 creates++;assert.equal(i,0);assert.equal(remote.rev,rev);assert.equal(remote.data,null);
 remote={rev:rev+1,data};return {...remote};
}};
await module({createAccountSaves:async()=>cloud,document:doc,window:win,crypto:globalThis.crypto,navigator:net,location:loc,
 fetch:async()=>Response.json({accountId:'pilot'}),addEventListener:(n,fn)=>listeners[n]=fn,setInterval:(fn,n)=>ticks[n]=fn});
const settle=()=>new Promise(r=>setImmediate(r));
const work=x=>{local=x;listeners['ash-cloud-working145']();};
const flush=async()=>{ticks[15000]();await settle();};
const read=()=>toast.textContent;
assert.deepEqual(catalog[0],[0,{rev:1,data:slot(0)}]);
listeners['ash-cloud-intent145']({detail:{id:'bCont'}});await settle();assert.equal(inPlay,true);assert.equal(win.__kmCloudCheckpoint145(),false);
work(slot(1,10));assert.match(read(),/bekliyor/);assert.equal(copies.size,1);assert.equal(win.__kmCloudCheckpoint145(),true);
await flush();assert.match(read(),/kaydedildi/);assert.equal(copies.size,0);assert.equal(remote.rev,2);
net.onLine=false;work(slot(2));listeners.offline();await flush();assert.match(read(),/İnternet yok/);assert.equal(writes,1);assert.equal(remote.data,slot(1,10));
net.onLine=true;await listeners.online();await settle();assert.match(read(),/kaydedildi/);assert.equal(remote.data,slot(2));
mode='defer';work(slot(3));await flush();work(slot(4));mode='';pendingResolve();await settle();assert.match(read(),/bekliyor/);assert.equal(remote.data,slot(3));assert.equal([...copies.values()][0],slot(4));
await flush();assert.equal(remote.data,slot(4));assert.match(read(),/kaydedildi/);
mode='lost';work(slot(5));await flush();assert.match(read(),/bağlantısı/);mode='';await flush();assert.match(read(),/kaydedildi/);assert.equal(copies.size,0);assert.equal(remote.data,slot(5));
mode='invalid';work(slot(6));await flush();assert.match(read(),/doğrulanamadı/);const invalidWrites=writes;await flush();assert.equal(writes,invalidWrites);assert.equal(remote.data,slot(5));
mode='';work(slot(7));await flush();assert.equal(remote.data,slot(7));
remote={rev:remote.rev+1,data:slot(20)};work(slot(8));await flush();assert.match(read(),/başka bir yerde/);const count=writes;
work(slot(9));await flush();assert.equal(writes,count);assert.equal(remote.data,slot(20));assert.equal([...copies.values()][0],slot(9));assert.equal(win.__kmCloudCheckpoint145(),false);assert.match(read(),/başka bir yerde/);
console.log('Canonical cloud: catalog, pending, acknowledged, offline, resumed, newer draft during ACK, lost ACK and stale two-client revision passed (local transport fixture).');

// Return to title, load real catalog, cancel and confirm the exact visible card.
inPlay=false;await listeners.online();await settle();
assert.equal(buttons[0].hidden,false);assert.equal(buttons[1].hidden,false);
listeners['ash-cloud-intent145']({detail:{kind:'d0'}});await settle();
assert.equal(deletes,0);assert.match(read(),/silinmedi/);assert.match(confirmations[0],/yuva 1/);
confirmDelete=true;
remote={rev:remote.rev+1,data:slot(21)};
listeners['ash-cloud-intent145']({detail:{kind:'d0'}});await settle();
assert.equal(deletes,0);assert.match(read(),/değişti/);assert.equal(remote.data,slot(21));
// Lost response is reconciled by read-only exact immediate tombstone ACK.
mode='delete-lost';const beforeDelete=remote.rev;
listeners['ash-cloud-intent145']({detail:{kind:'d0'}});await settle();
assert.equal(deletes,1);assert.deepEqual(remote,{rev:beforeDelete+1,data:null});
assert.match(read(),/silindi/);assert.equal(buttons[0].hidden,true);
assert.equal(neighbor.data,slot(99));assert.equal(buttons[1].hidden,false);
// Reuse requires fresh draft and nonzero tombstone revision.
mode='';listeners['ash-cloud-intent145']({detail:{kind:'n0'}});await settle();
listeners['ash-cloud-intent145']({detail:{id:'cGo'}});await settle();
assert.equal(creates,1);assert.equal(remote.rev,beforeDelete+2);
assert.equal(JSON.parse(remote.data).name,'Yeni');assert.equal(inPlay,true);
assert.equal(neighbor.data,slot(99));
console.log('Canonical delete UI: cancel, exact-prompt stale guard, lost ACK read-only reconciliation, neighbor isolation, tombstone reuse passed.');

// The module pagehide callback runs before the client callback in the browser.
// Preserve the already-evaluated gate while turning off further async work.
assert.equal(win.__kmCloudCheckpoint145(),false);
local=JSON.stringify({...JSON.parse(remote.data),xp:1});listeners['ash-cloud-working145']();
assert.equal(win.__kmCloudCheckpoint145(),true);
listeners.pagehide();assert.equal(win.__kmCloudCheckpoint145(),true);
console.log('Canonical pagehide listener order retains genuine checkpoint permission after marking the module inactive.');

// Deferred x297 loading/ship opening: creator preview is never the live owner.
// Cancel a first queued entry, then accept and activate a second native entry.
{
 const e={},during={},map2=new Map(),raw=slot(0,100);
 let state='idle',live=false,base=null,work2=JSON.stringify({cls:'cadi',lvl:99,xp:500}),server={rev:8,data:raw},sent=0,enters=0;
 const doc2={hidden:false,createElement:()=>({setAttribute(){}}),querySelector:s=>s==='#bSlots'?{insertAdjacentElement(){},addEventListener(){}}:null,querySelectorAll:()=>[],addEventListener:(n,fn)=>e[n]=fn};
 const win2={__kmVerifiedSaveScope:win.__kmVerifiedSaveScope,__kmCloudRecovery145:{put:(k,v)=>map2.set(k,v),remove:k=>map2.delete(k),pending:()=>map2.size},
  __kmCloudSaveGame:{catalog(){},inPlay:()=>live,enter(){enters++;state='starting';return true;},startState:()=>state,playingId:()=>live?0:null,selected:()=>0,working:()=>work2,baseline:()=>base}};
 const cloud2={accountId:'pilot',load:async i=>i===0?{...server}:{rev:0,data:null},push:async (i,rev,data)=>{sent++;assert.equal(i,0);assert.equal(rev,server.rev);server={rev:rev+1,data};return {...server};}};
 await module({createAccountSaves:async()=>cloud2,document:doc2,window:win2,crypto:globalThis.crypto,navigator:{onLine:true},location:loc,fetch:async()=>Response.json({accountId:'pilot'}),addEventListener:(n,fn)=>e[n]=fn,setInterval:(fn,n)=>during[n]=fn});
 e['ash-cloud-intent145']({detail:{id:'bCont'}});await settle();assert.equal(enters,1);assert.equal(live,false);
 e['ash-cloud-working145']();e['ash-cloud-advance145']();during[15000]();await settle();
 assert.equal(sent,0);assert.equal(map2.size,0);assert.equal(win2.__kmCloudCheckpoint145(),false);
 // A failed loader retires without creating a gameplay session or blocking another entry.
 state='idle';during[900]();await settle();
 e['ash-cloud-intent145']({detail:{id:'bCont'}});await settle();assert.equal(enters,2);
 // The actual native P is now live and supplies a normalization-only baseline.
 live=true;state='play';base=JSON.stringify({cls:'sovalye',lvl:1,xp:0,defaults:{safe:1}});
 work2=JSON.stringify({...JSON.parse(base),_t:104});
 e['ash-cloud-started145']();e['ash-cloud-working145']();during[15000]();await settle();
 assert.equal(sent,0);assert.equal(map2.size,0);assert.equal(win2.__kmCloudCheckpoint145(),false);
 work2=JSON.stringify({...JSON.parse(base),xp:1,_t:105});e['ash-cloud-working145']();during[15000]();await settle();
 assert.equal(sent,1);assert.deepEqual(server,{rev:9,data:work2});assert.equal(map2.size,0);assert.equal(win2.__kmCloudCheckpoint145(),true);
 console.log('Deferred start fixture: canceled loader, no creator/intro/autonormalization writes, second actual native owner activates, meaningful progression syncs exact rev and data.');
}
