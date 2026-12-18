import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {once} from 'node:events';
import vm from 'node:vm';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {createSavesWorker} from './saves.mjs';
import {createAccountSaves} from './client.mjs';
import {BrorestPresence} from './brorest.mjs';
import {nineFresh,descentSync} from './descent-nine.mjs';

function sandbox(){
 const db=new DatabaseSync(':memory:');
 db.exec('CREATE TABLE save_slots(account_id TEXT,slot INTEGER,rev INTEGER,data TEXT,updated_at INTEGER,PRIMARY KEY(account_id,slot))');
 const env={SAVES:{prepare(sql){
  const stmt=db.prepare(sql);
  return {bind(...args){return {first:async()=>stmt.get(...args),run:async()=>({success:true,meta:stmt.run(...args)})};}};
 }}};
 const worker=createSavesWorker(async()=>({sub:'demo'})),origin='https://local.test';
 const fetchFn=(path,init={})=>worker.fetch(new Request(origin+path,{...init,headers:{origin,...init.headers}}),env);
 const put=(rev,d,account='demo')=>fetchFn('/api/saves/1',{method:'PUT',headers:{'content-type':'application/json','x-km-save-account':account},body:JSON.stringify({rev,data:JSON.stringify(d)})});
 return {put,fetchFn,read:()=>fetchFn('/api/saves/1').then(r=>r.json()),db};
}
const first={cls:'cadi',lvl:2,maxFloor:2,createdAt:400,name:'Ash',inv:[],stash:[]};
const won={...first,nineSeals:['2'],inv:[{id:33,nineGrant:'400/2'}]};
test('SQLite: duplicate transactions, lost ACK, slot isolation, stale tab and double reward',async t=>{
 const {db,put,read}=sandbox();t.after(()=>db.close());
 assert.equal((await put(0,first)).status,200);
 const results=await Promise.all([put(1,won),put(1,won)]);
 for(const res of results)assert.deepEqual(await res.json(),{rev:2});
 assert.equal((await put(1,won)).status,200);
 assert.equal((await put(1,{...won,gold:7})).status,409);
 assert.equal((await put(2,won,'other')).status,409);
 assert.equal((await put(2,first)).status,409);
 assert.equal((await put(2,{...won,stash:won.inv})).status,409);
 assert.deepEqual(await read(),{rev:2,data:JSON.stringify(won)});
});
test('two racing saves cannot both replace revision one',async t=>{
 const {db,put,read}=sandbox();t.after(()=>db.close());
 await put(0,first);
 const res=await Promise.all([put(1,won),put(1,{...first,gold:3})]);
 assert.deepEqual(res.map(r=>r.status).sort(),[200,409]);assert.equal((await read()).rev,2);
});
test('page exit transmits final snapshot, back-forward cache and stale client cannot overwrite',async t=>{
 const {db,put,read,fetchFn}=sandbox();const original=globalThis.window;t.after(()=>{db.close();globalThis.window=original;});
 await put(0,first);
 let leave,playing=false,out,latest=won;
 globalThis.window={__kmCloudSaveGame:{playingId:()=>1,working:()=>JSON.stringify(latest),inPlay:()=>playing},addEventListener(k,cb){if(k==='pagehide')leave=cb;}};
 const cloud=await createAccountSaves({storage:{},keyForSlot:String,fetchFn:(p,i)=>i.keepalive?(out=fetchFn(p,i)):fetchFn(p,i)});
 await cloud.load(1);playing=true;leave({persisted:true});assert.equal(out,undefined);
 leave({persisted:false});assert.equal((await out).status,200);
 await cloud.load(1);latest={...won,gold:90};leave({persisted:false});assert.equal((await out).status,409);
 assert.deepEqual(await read(),{rev:2,data:JSON.stringify(won)});
});
test('temporary disconnect keeps roster identity for grace period and not beyond',()=>{
 const retained={key:'secret',id:'A',zone:'town',state:{n:'Ada',c:'cadi',l:3}};
 const ws={deserializeAttachment:()=>({id:'B',zone:'menu',last:Date.now(),exp:Date.now()+20000}),send(s){this.msg=JSON.parse(s);}};
 const room=new BrorestPresence({getWebSockets:()=>[ws]});
 room.retained.set('secret',{state:retained,left:Date.now()});
 room.snapshot(ws,ws.deserializeAttachment());assert.equal(ws.msg.rows[0].i,'A');assert.ok(!JSON.stringify(ws.msg).includes('secret'));
 room.prune(Date.now()+6600);assert.deepEqual(ws.msg,{k:'gone',i:'A'});
});
// Set ASH_WS_MODULE to ws or Playwright's utilsBundle.js. Sockets are real;
// the Worker binding and transport routing are local fixtures.
const html=process.env.ASH_DESCENT_HTML;
const transport=process.env.ASH_WS_MODULE;
test('loopback: two WebSockets, town, instance, reordered HP, duplicate damage, confirmed death and reconnect',
 {skip:!transport||!html,timeout:8000},async t=>{
 const mod=createRequire(import.meta.url)(transport),Server=mod.wsServer||mod.WebSocketServer;
 const server=new Server({host:'127.0.0.1',port:0});await once(server,'listening');
 const peers=[],clients=[],log=[[],[]],state=new Map();
 t.after(()=>{for(const ws of peers)ws.terminate();server.close();});
 const room=new BrorestPresence({getWebSockets:()=>peers});
 server.on('connection',(ws,req)=>{
  const i=Number(req.url.slice(1));peers[i]=ws;
  ws.serializeAttachment=a=>state.set(ws,structuredClone(a));
  ws.deserializeAttachment=()=>structuredClone(state.get(ws));
  const prior=room.retained.get('key'+(i%2))?.state;
  room.retained.delete('key'+(i%2));
  ws.serializeAttachment(prior||{id:'p'+i,key:'key'+i,last:Date.now(),seq:0,zone:'menu',exp:Date.now()+30000});
  ws.on('message',buf=>{
   const m=JSON.parse(buf.toString());
   if(m.zone)room.webSocketMessage(ws,buf.toString());
   else peers[1-i].send(buf.toString());
  });
  ws.on('close',()=>room.webSocketClose(ws,1006));
 });
 const connect=async i=>{
  const c=clients[i]=new WebSocket('ws://127.0.0.1:'+server.address().port+'/'+i);
  c.onmessage=ev=>log[i].push(JSON.parse(ev.data));await once(c,'open');return c;
 };
 const until=async fn=>{for(let i=0;i<200;i++){if(fn())return;await new Promise(r=>setTimeout(r,8));}assert.fail('missing message');};
 const a=await connect(0),b=await connect(1);
 const send=(ws,m)=>ws.send(JSON.stringify(m));
 const hero={zone:'town',x:2,z:2,f:0,l:5,n:'Ash',c:'sovalye'};
 send(a,hero);send(b,{...hero,c:'cadi',n:'Frost'});await until(()=>log[0].some(m=>m.k==='pose')||log[1].some(m=>m.k==='pose'));
 await new Promise(r=>setTimeout(r,100));send(a,hero);send(b,{...hero,c:'cadi',n:'Frost'});
 await until(()=>log.every(rows=>rows.some(m=>m.k==='pose')));
 await new Promise(r=>setTimeout(r,100));for(const c of clients)send(c,{...hero,zone:'instance'});
 await until(()=>log.every(rows=>rows.some(m=>m.k==='person'&&m.q.zone==='instance')));
 const source=fs.readFileSync(html,'utf8');
 const code=source.slice(source.indexOf('function netRecv(p,m){'),source.indexOf('/* ---- player avatars ----'))+
 '\n'+source.slice(source.indexOf('function netES(m){'),source.indexOf('function puppetStep(e,dt)'));
 const sessions=clients.map((web,i)=>{
  const peer={},enemy={nid:9,hp:100,max:100,x:1,z:1},s={NET:{host:i===0,peers:[peer]},Z:{id:1,kind:'dungeon',enemies:[enemy]},ACTC:[null],
   P:{x:1,z:1},performance,rcRecv:()=>false,zoneKey:()=> 'f3:7',aggro(){},nineFresh,descentSync,kills:0,
   killEnemy(e){e.dead=1;e.hp=0;s.kills++;}};
  vm.runInNewContext(code,s);web.onmessage=ev=>s.netRecv(peer,JSON.parse(ev.data));return s;
 });
 const [host,guest]=sessions;
 const dmg={k:'dm',m:0,n:9,z:'f3:7',v:40,nine:1};
 send(b,dmg);send(b,dmg);
 const snap={k:'es',z:'f3:7',nine:2,e:[[9,10,10,0,600,0,0,0]]};
 send(a,snap);send(a,{...snap,nine:1,e:[[9,10,10,0,200,0,0,0]]});
 await until(()=>guest.Z.enemies[0].hp===60&&host.Z.enemies[0].hp===60);
 send(b,{...dmg,nine:2,v:60});await until(()=>host.kills===1);
 for(let i=0;i<2;i++)send(a,{k:'nineFall',n:9,z:'f3:7'});
 await until(()=>guest.kills===1);assert.equal(host.Z.enemies[0].hp,guest.Z.enemies[0].hp);
 b.close();await until(()=>room.retained.has('key1'));
 await connect(1);assert.equal(peers.at(-1).deserializeAttachment().id,'p1');
 assert.equal(host.kills,1);assert.equal(guest.kills,1);
});

test('offline exit retries the exact save once on relaunch and respects newer cloud revisions',async t=>{
 const {db,put,read,fetchFn}=sandbox(),old=globalThis.window;
 t.after(()=>{db.close();globalThis.window=old;});
 await put(0,first);let exit,playing=false,data=won;
 const map=new Map(),storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
 globalThis.window={__kmCloudSaveGame:{playingId:()=>1,inPlay:()=>playing,working:()=>JSON.stringify(data)},addEventListener(k,cb){if(k==='pagehide')exit=cb;}};
 const start=()=>createAccountSaves({keyForSlot:String,storage,fetchFn:(p,i)=>i.keepalive?Promise.reject(Error('offline')):fetchFn(p,i)});
 let api=await start();await api.load(1);playing=true;exit({persisted:false});playing=false;
 api=await start();assert.equal((await api.load(1)).rev,2);assert.deepEqual(JSON.parse((await read()).data),won);
 assert.equal((await api.load(1)).rev,2);
 playing=true;data={...won,gold:101};exit({persisted:false});playing=false;
 await put(2,{...won,gold:300});api=await start();assert.equal(JSON.parse((await api.load(1)).data).gold,300);
});
