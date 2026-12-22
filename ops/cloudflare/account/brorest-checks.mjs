import assert from 'node:assert/strict';
import {BrorestPresence,cleanPresence} from './brorest.mjs';
const pose=Array.from({length:120},(_,i)=>i%4===3?2047:0);
const knight={zone:'town',n:'Kül Şövalyesi',c:'sovalye',l:16,x:4,z:8,f:1,pose,lk:{wm:'sword',col:92},a:'swing'};
const witch={...knight,n:'Fırtına Cadısı',c:'cadi',x:5,lk:{wm:'staff'},a:'cast'};
const make=(id,key)=>({a:{id,key,last:0,seq:0,zone:'menu',exp:120000}, received:[],
 deserializeAttachment(){return this.a&&structuredClone(this.a);},serializeAttachment(x){this.a=structuredClone(x);},send(x){this.received.push(JSON.parse(x));}});
const a=make('a','account-a'),b=make('b','account-b'),c=make('c','account-c');
const room=new BrorestPresence({getWebSockets:()=>[a,b,c]});
const systemNow=Date.now;let clock=1000;Date.now=()=>clock;
const send=(ws,data)=>{clock+=130;room.webSocketMessage(ws,JSON.stringify(data));};
try{
 send(a,knight);send(b,witch);send(a,{...knight,x:4.8});
 assert.equal(a.received.find(m=>m.k==='pose'&&m.q.i==='b').q.a,'cast');
 assert.equal(b.received.find(m=>m.k==='pose'&&m.q.i==='a').q.x,4.8);
 assert.deepEqual(b.received.find(m=>m.k==='pose').q.pose,pose);
 assert.equal(c.received.some(m=>m.k==='pose'),false);
 assert.ok(c.received.some(m=>m.k==='person'&&m.q.n===witch.n));
 assert.equal(JSON.stringify(c.received).includes('account-'),false);
 assert.equal(JSON.stringify(c.received).includes('"x"'),false);
 send(b,{...witch,zone:'instance'});
 assert.equal(a.received.at(-1).q.zone,'instance');
 assert.equal(Object.hasOwn(a.received.at(-1).q,'x'),false);
 room.webSocketClose(b);
 assert.deepEqual(a.received.at(-1),{k:'gone',i:'b'});
 clock+=12100;room.snapshot(c,c.a);
 assert.equal(c.received.at(-1).rows.length,0);
 const invalid=cleanPresence({...knight,pose:[...pose,9000],c:'cadi',lk:{wm:'staff',col:55,secret:'hidden'}});
 assert.equal(Object.hasOwn(invalid,'pose'),false);
 assert.deepEqual(invalid.lk,{col:55,wm:'staff'});
 assert.equal(cleanPresence({...knight,zone:'other'}),undefined);
 assert.equal(cleanPresence({...knight,x:Infinity}),undefined);
 assert.equal(cleanPresence({...knight,n:' x\u202ey '}).n,'xy');
 console.log('Brorest: 15 checks passed (two-way Knight/Witch, roster, disconnect, expiry, zone and payload isolation)');
}finally{Date.now=systemNow;}
