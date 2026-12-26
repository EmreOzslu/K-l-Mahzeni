// R200/150–152: actual Brorest Durable Object on pinned local Miniflare,
// three fabricated clients, real WebSocket transport. No live auth/party
// gameplay, player data, external broker, or browser/physical device.
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {join,isAbsolute} from 'node:path';
import vm from 'node:vm';
const deps=process.env.KM_D1_DEPS;
assert(deps&&isAbsolute(deps),'KM_D1_DEPS must be isolated pinned d1-dev install');
const require=createRequire(join(deps,'package.json'));
assert.equal(require('miniflare/package.json').version,'5.20261208.1');
const {Miniflare,convertV4MiniflareOptions}=require('miniflare');
const read=p=>readFileSync(new URL('../../ops/cloudflare/account/'+p,import.meta.url),'utf8');
const releaseA='a'.repeat(40),releaseB='b'.repeat(40),roomURL='https://synthetic.invalid/brorest';
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function until(fn,label,ms=4000){
 const start=Date.now();
 do{const value=fn();if(value)return value;await wait(10);}while(Date.now()-start<ms);
 throw Error('Timed out: '+label);
}
const town=(n,x,release=releaseA)=>({zone:'town',c:'sovalye',n,l:16,x,z:4,f:.1,release,pose:Array.from({length:16},(_,i)=>i%4===3?2047:0),mt:[1,2,.4,.34,1]});
const message=(c,predicate,from=0)=>until(()=>c.messages.slice(from).find(predicate),'message '+c.key);
function clientVM(release){
 const source=read('brorest-game.js'),start=source.indexOf(' function usePose(q){'),end=source.indexOf(' function receive(e){',start);
 assert(start>=0&&end>start);
 const sync=vm.runInNewContext(read('online-sync.js')+'\nAshSync');
 const applied=[],removed=[], avatars=Object.create(null),party=new Set();
 const state={release,avatars,CLASSES:{sovalye:{},cadi:{}},myId:'00000000-0000-4000-8000-000000000001',
  P:{x:0,z:4},town:()=>true,ident:q=>typeof q==='string'&&/^[a-f0-9-]{36}$/.test(q),
  partyHas:i=>party.has(i),AshSync:sync,avatarLimit:()=>Object.keys(avatars).length>=18,
  remove(i){removed.push(i);delete avatars[i];},
  brorestReceive(_,q,out){applied.push(JSON.parse(JSON.stringify(q)));out[q.i]=JSON.parse(JSON.stringify(q));}};
 const accept=vm.runInNewContext(source.slice(start,end)+'\nusePose',state);
 return {accept,applied,removed,avatars,party};
}
test('real local Brorest WebSockets: same release, mixed release guard, private zone, bad packet, stable reconnect, explicit leave commit',async()=>{
 const mf=new Miniflare(convertV4MiniflareOptions({
  modules:[
   {type:'ESModule',path:'fixture.mjs',contents:"export {BrorestPresence} from './brorest.mjs'; export default {fetch(req,env){return env.ROOM.get(env.ROOM.idFromName('synthetic-fixture')).fetch(req);}};"},
   {type:'ESModule',path:'brorest.mjs',contents:read('brorest.mjs')},
  ],compatibilityDate:'2026-12-14',durableObjects:{ROOM:'BrorestPresence'},durableObjectsPersist:false,
  port:0,outboundService:()=>new Response('network disabled',{status:503}),
 }));
 const clients=[];
 const connect=async key=>{
  const r=await mf.dispatchFetch(roomURL,{headers:{Upgrade:'websocket','x-brorest-private-id':key,'x-brorest-lease':String(Date.now()+120000)}});
  assert.equal(r.status,101);const ws=r.webSocket;assert(ws);
  const c={key,ws,messages:[],closed:[]};clients.push(c);
  ws.addEventListener('message',ev=>{c.messages.push(JSON.parse(ev.data));});
  ws.addEventListener('close',ev=>{c.closed.push({code:ev.code,reason:ev.reason});});
  ws.accept();
  const first=await message(c,m=>m.k==='snapshot');
  c.id=first.i;assert.match(c.id,/^[a-f0-9-]{36}$/);
  return c;
 };
 const send=async (client,payload)=>{await wait(90);client.ws.send(typeof payload==='string'?payload:JSON.stringify(payload));};
 try{
  const noAuth=await mf.dispatchFetch(roomURL,{headers:{Upgrade:'websocket'}});assert.equal(noAuth.status,403);
  const expired=await mf.dispatchFetch(roomURL,{headers:{Upgrade:'websocket','x-brorest-private-id':'expired','x-brorest-lease':'1'}});assert.equal(expired.status,403);
  let a=await connect('qa-a');const b=await connect('qa-b'),old=await connect('qa-old');
  assert.equal(new Set([a.id,b.id,old.id]).size,3);
  await send(a,town('A',1));await message(b,m=>m.k==='person'&&m.q.i===a.id&&m.q.zone==='town');
  await send(b,town('B',3));const fromA=await message(a,m=>m.k==='pose'&&m.q.i===b.id);
  const currentClient=clientVM(releaseA);currentClient.accept(fromA.q);assert.equal(currentClient.applied.length,1);
  assert.equal(currentClient.applied[0].release,releaseA);
  currentClient.accept(fromA.q);currentClient.accept({...fromA.q,s:fromA.q.s-1,x:99});
  assert.equal(currentClient.applied.length,1,'stale/duplicate pose not applied');
  const oldStart=a.messages.length;
  await send(old,town('Old',4,releaseB));
  const mixed=await message(a,m=>m.k==='pose'&&m.q.i===old.id,oldStart);
  assert.equal(mixed.q.release,releaseB);currentClient.accept(mixed.q);
  assert.equal(currentClient.applied.length,1,'other release must not create a current-client avatar');
  assert(!currentClient.avatars[old.id]);
  // A legacy packet missing release remains visible as roster, but clients
  // with a concrete release ID cannot apply its transform.
  const legacyStart=a.messages.length,legacy=town('Legacy',4);delete legacy.release;
  await send(old,legacy);const missing=await message(a,m=>m.k==='pose'&&m.q.i===old.id,legacyStart);
  assert.equal(missing.q.release,'');currentClient.accept(missing.q);assert.equal(currentClient.applied.length,1);
  const currentStart=b.messages.length;
  await send(a,town('A',2));let latest=await message(b,m=>m.k==='pose'&&m.q.i===a.id,currentStart);
  const previousSeq=latest.q.s,malformedFrom=b.messages.length;
  await send(a,'{');await send(a,'x'.repeat(5521));await send(a,{...town('A',2),x:9999});
  await send(a,town('A',2.5));
  latest=await message(b,m=>m.k==='pose'&&m.q.i===a.id&&m.q.x===2.5,malformedFrom);
  assert.equal(latest.q.s,previousSeq+1,'malformed+oversized packets must not advance server sequence');
  const privacyStart=a.messages.length;
  await send(b,{...town('B',3),zone:'instance',secret:'not-public'});
  const privateRow=await message(a,m=>m.k==='person'&&m.q.i===b.id&&m.q.zone==='instance',privacyStart);
  for(const key of ['x','z','pose','mt','secret','release','key'])assert(!Object.hasOwn(privateRow.q,key),key);
  const serverId=a.id,oldSocket=a,replaceFrom=old.messages.length;
  a=await connect('qa-a');assert.equal(a.id,serverId);
  await until(()=>oldSocket.closed.length>0,'superseded socket closed');
  assert.equal(oldSocket.closed[0].reason,'replaced');
  await send(a,town('A',3.5));await message(old,m=>m.k==='pose'&&m.q.i===serverId&&m.q.x===3.5,replaceFrom);
  assert.equal(old.messages.slice(replaceFrom).some(m=>m.k==='gone'&&m.i===serverId),false,'replacement is not explicit leave');
  const staleId=a.id,disconnected=a;
  a.ws.close(1000,'stale');
  // The actual DO may retain the identity without acknowledging the
  // WebSocket close handshake to this Miniflare client. Measure that
  // separately instead of claiming a fully acknowledged close.
  await wait(250);
  const staleCloseAck=disconnected.closed.length>0;
  a=await connect('qa-a');assert.equal(a.id,staleId,'retained identity survives transient stale reconnect');
  const goneFrom=a.messages.length;b.ws.close(1000,'left');
  await message(a,m=>m.k==='gone'&&m.i===b.id,goneFrom);
  for(const c of clients)assert(!JSON.stringify(c.messages).includes('qa-'),'private fixture keys leaked');
  console.log(JSON.stringify({localSockets:clients.length,uniquePlayers:3,sameReleasePose:true,mixedReleaseApplied:false,legacyPoseApplied:false,staleSequenceRejected:true,malformedRejected:3,stableReplacement:true,staleReconnect:true,staleCloseAck,explicitLeave:true,instanceCoordinatesLeaked:false}));
 }finally{
  for(const c of clients)try{if(c.ws.readyState<2)c.ws.close(1000,'left');}catch{}
  await mf.dispose();
 }
});

test('actual Brorest client receive: pending snapshot promotion, ignores late old socket and malformed/overlarge messages',()=>{
 const source=read('brorest-game.js'),start=source.indexOf(' function receive(e){'),end=source.indexOf(' function clear(){',start);
 assert(start>=0&&end>start);
 const client=clientVM(releaseA),id='00000000-0000-4000-8000-000000000001',peer='00000000-0000-4000-8000-000000000002';
 const old={readyState:1,closed:[],close(code,reason){this.closed.push([code,reason]);this.readyState=3;}},pending={readyState:1};
 let draws=0,now=5000;
 const context={socket:old,pending,pendingAt:4800,prev:'prior',sentZone:'town',last:20,renew:0,heard:0,myId:'',connected:false,ghostUntil:1000,delay:16000,next:42000,
  roster:new Map(),rosterRev:0,performance:{now:()=>now},ident:q=>typeof q==='string'&&/^[a-f0-9-]{36}$/.test(q),
  validZone:q=>['town','menu','instance'].includes(q),remove:i=>{delete client.avatars[i];},setRow(q){this;context.roster.set(q.i,JSON.parse(JSON.stringify(q)));return true;},usePose:client.accept,queueDraw(){draws++;}};
 const receive=vm.runInNewContext(source.slice(start,end)+'\nreceive',context);
 const row={i:peer,zone:'town',c:'sovalye',n:'Synthetic',l:16};
 const pose={...town('Synthetic',3),i:peer,s:1};
 const event=(socket,body)=>receive({currentTarget:socket,data:typeof body==='string'?body:JSON.stringify(body)});
 event(pending,{k:'pose',q:pose});assert.equal(client.applied.length,0);
 event(pending,{k:'snapshot',i:id,rows:new Array(101).fill(row),poses:[pose]});assert.equal(context.socket,old);
 event(pending,{k:'snapshot',i:id,rows:[row],poses:[pose]});
 assert.equal(context.socket,pending);assert.equal(context.pending,null);assert.equal(context.connected,true);
 assert.equal(context.heard,now);assert.equal(client.applied.length,1);assert.deepEqual(old.closed,[[1000,'renew']]);
 assert.equal(context.ghostUntil,0);assert.equal(context.delay,800);assert.equal(context.next,0);
 now+=1;event(old,{k:'gone',i:peer});event(old,{k:'snapshot',i:id,rows:[],poses:[]});event(pending,'{');event(pending,'x'.repeat(150001));
 assert.equal(context.heard,5000);assert(context.roster.has(peer));assert(client.avatars[peer]);
 event(pending,{k:'pose',q:{...pose,s:2,x:4}});assert.equal(client.applied.length,2);
 assert.equal(client.avatars[peer].x,4);
 event(pending,{k:'pose',q:pose});assert.equal(client.applied.length,2);
 event(pending,{k:'snapshot',i:id,rows:[],poses:[]});assert(!context.roster.has(peer));assert(!client.avatars[peer]);
 assert(draws>=2);
 console.log('Client receive: pending-only promotion, 4 rejected stale/invalid messages, ordered pose and snapshot removal passed');
});
