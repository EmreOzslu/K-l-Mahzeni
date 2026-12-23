#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),cp=require('node:child_process');
const {performance}=require('node:perf_hooks');
const base=process.env.KM_NET_BASE||'4a0cb231';
const file=(n,old=false)=>old?cp.execFileSync('git',['show',base+':src/js/ag/'+n],{encoding:'utf8'}):fs.readFileSync('src/js/ag/'+n,'utf8');
const take=(s,a,b)=>s.slice(s.indexOf('function '+a+'('),s.indexOf('function '+b+'('));
const src=(old)=>{let s=file('12_net.js',old);return s.match(/^function bcast.*$/m)[0]+'\n'+take(s,'netSnap','netOnSpawn')+take(s,'netTick','netHTML').split('/* ---- panel')[0];};
const env=old=>{let c={P:{x:7,z:-4,face:.8,hp:99,eq:{},name:'Fixture',lvl:12,cls:'cadi'},Z:{kind:'dungeon',enemies:[]},ST:{maxHp:110},ACTC:[null,'cast'],NET:{peers:[],on:true,host:false,pid:1,tps:0,tsnap:0,remote:{}},JSONcalls:0,eqCalls:0,pkt:[],performance:{now:()=>10000},zoneKey:()=> 'z',sendP:(p,s,u)=>{c.pkt.push([p.id,s,u])},partyFrames(){},updateRemotes(){},rcTick(){},pingTick(){},netHz10:()=>66,eqSig:()=>{c.eqCalls++;return 'cadi|9|a2'},netLook:()=>({wm:'wand'}),clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),dropRemote(){},peerGone(){},JSON:{stringify(v){c.JSONcalls++;return JSON.stringify(v)}}};vm.createContext(c);vm.runInContext(src(old),c);return c};
const a=env(true),b=env(false);
const large={k:'es',e:Array.from({length:100},(_,i)=>[i,1,2,3,4,5,6,0,2,0])};
for(const c of [a,b]){c.NET.peers=[{open:false}];for(let i=0;i<1000;i++)c.bcast(large,true);assert.equal(c.pkt.length,0)}
assert.equal(a.JSONcalls,1000);assert.equal(b.JSONcalls,0);
for(const c of [a,b]){c.NET.peers=[{open:true,id:1},{open:true,id:2},{open:false,id:3}];c.bcast(large,true,c.NET.peers[0]);c.netTick(.016)}
assert.deepEqual(a.pkt,b.pkt);assert.equal(a.eqCalls,2);assert.equal(b.eqCalls,1);
let seed=19;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const enemies=Array.from({length:1000},(_,i)=>({nid:i%13?i:null,x:rnd()*250-125,z:rnd()*250-125,face:rnd()*6,hp:rnd()*200-1,max:200,act:i%3?'cast':null,dead:i%11===0?1:i%7===0?.5:0}));enemies.push({nid:12345,x:37,z:-4,face:0,hp:1,max:1},{nid:23456,x:36.999,z:-4,face:0,hp:1,max:1});
for(const c of [a,b]){c.Z.enemies=enemies;c.NET.remote={2:{zk:'z',x:50,z:-45},3:{zk:'other',x:100,z:100},4:{zk:'z',x:-50,z:50}};c.pkt=[];c.NET.peers=[{open:true,id:1}];c.netSnap()}
assert.deepEqual(a.pkt,b.pkt);const snap=JSON.parse(a.pkt[0][1]);assert(snap.e.some(x=>x[0]===23456));assert(!snap.e.some(x=>x[0]===12345));
function median(vals){return vals.sort((a,b)=>a-b)[Math.floor(vals.length/2)]}
for(const c of [a,b]){c.bcast=m=>{c.last=m};for(let i=0;i<20;i++)c.netSnap();}
const times=[[],[]];for(let r=0;r<5;r++)for(const [i,c] of (r%2?[[1,b],[0,a]]:[[0,a],[1,b]])){const t=performance.now();for(let j=0;j<100;j++)c.netSnap();times[i].push(performance.now()-t);}
console.log('AB',JSON.stringify({emptyBroadcastSerialize:[1000,0],poseEquipmentReads:[2,1],snapshotEnemies:enemies.length,snapshotTuples:snap.e.length,exactWire:true,snapshotClosureAllocationsPerSnapshot:[enemies.filter(e=>e.nid!=null&&!(e.dead>.6)).length,0],snapshotMedian100ms:times.map(median)}));
class Socket{static list=[];constructor(){this.readyState=0;this.sent=[];Socket.list.push(this)}send(x){this.sent.push(Array.from(x))}close(){this.readyState=3;this.onclose?.()}open(){this.readyState=1;this.onopen?.()}msg(bytes){this.onmessage?.({data:Uint8Array.from(bytes).buffer})}}
let lost=0;
const c={URLSearchParams,location:{search:''},TextEncoder,TextDecoder,Uint8Array,Set,WebSocket:Socket,NET:{on:true,room:'QAAA'},roomLost(){lost++},setTimeout,clearTimeout,setInterval,clearInterval,console};vm.createContext(c);
vm.runInContext(file('12b_room.js').split("const RCH=")[0]+';globalThis.qa={MQ,mqParse,mqConnectOne,mqClose,mqPkt};',c);
const {MQ,mqParse,mqConnectOne,mqClose,mqPkt}=c.qa,enc=new TextEncoder(),pub=(topic,payload,h=0x30,id=[])=>mqPkt(h,Uint8Array.from([0,topic.length,...enc.encode(topic),...id,...enc.encode(payload)]));
(async()=>{
 let p=mqConnectOne('fake1'),w=Socket.list.at(-1);w.open();w.msg([0x20,2,0]);assert.equal(MQ.ok,false);w.msg([0]);await p;assert(MQ.ok);
 let msgs=[];MQ.onmsg=(...args)=>msgs.push(args);
 const oldVM={URLSearchParams,location:{search:''},TextEncoder,TextDecoder,Uint8Array,Set,WebSocket:Socket,NET:{},setTimeout,clearTimeout,setInterval,clearInterval,console};vm.createContext(oldVM);vm.runInContext(file('12b_room.js',true).split('const RCH=')[0]+';globalThis.qa={MQ,mqParse};',oldVM);
 const prior=[];oldVM.qa.MQ.onmsg=(...args)=>prior.push(args);oldVM.qa.mqParse(Uint8Array.from([0x20,2,0,0]));
 const payload='Ç'.repeat(700000),big=pub('large',payload),tail=pub('ok','end');
 for(const chunk of [big.slice(0,3),big.slice(3,123456),Uint8Array.from([...big.slice(123456),...tail])]){w.msg(chunk);oldVM.qa.mqParse(chunk);}
 assert.deepEqual(msgs,prior);assert.equal(msgs[0][1],payload);assert.equal(msgs[1][1],'end');msgs=[];
 console.log('Legacy valid MQTT parity: exact UTF-8 payload',enc.encode(payload).length,'bytes + next packet; fragmented/coalesced.');

 const first=pub('abc','x'.repeat(200)),valid=pub('ok','fine');
 w.msg(first.slice(0,2));w.msg(first.slice(2,17));w.msg([...first.slice(17),...valid]);assert.deepEqual(msgs,[['abc','x'.repeat(200)],['ok','fine']]);
 msgs=[];w.msg([0x30,1,0,...pub('ok','fine'),0x30,4,0,10,97,98,...valid,0x36,4,0,2,97,98,...valid]);assert.deepEqual(msgs,[['ok','fine'],['ok','fine'],['ok','fine']]);
 w.msg(pub('q','1',0x32,[0,42]));assert.deepEqual(w.sent.at(-1),[64,2,0,42]);assert.deepEqual(msgs.at(-1),['q','1']);
 w.msg([0x30,128,128,128,128]);assert.equal(MQ.ws,null);assert.equal(MQ.rb,null);assert.equal(lost,1);
 p=mqConnectOne('badconn');w=Socket.list.at(-1);w.open();w.msg([0x20,2,0,5]);await assert.rejects(p,/geçersiz/);assert.equal(MQ.ok,false);
 p=mqConnectOne('closed');w=Socket.list.at(-1);w.open();w.close();await assert.rejects(p,/kapandı/);
 let old=mqConnectOne('stale'),stale=Socket.list.at(-1);old.catch(()=>{});let fresh=mqConnectOne('fresh'),live=Socket.list.at(-1);await assert.rejects(old,/iptal/);stale.open();stale.msg([0x20,2,0,0]);assert.equal(MQ.ws,live);assert.equal(MQ.ok,false);live.open();live.msg([0x20,2,0,0]);await fresh;assert(MQ.ok);
 live.msg([0x30,128]);assert(MQ.rb);mqClose();assert.equal(MQ.rb,null);assert.equal(MQ.ok,false);
 p=mqConnectOne('cancel');w=Socket.list.at(-1);mqClose();await assert.rejects(p,/iptal/);assert.equal(MQ.ws,null);
 assert.equal(mqParse(Uint8Array.from([0x30,129,128,128,1])),false);
 console.log('MQTT 11 fixtures passed: coalescing, fragmented length/payload/ack, malformed topics and QoS, PUBACK, malformed length, rejected CONNACK, pre-ack close, superseded attempt, buffer cleanup, cancellation, packet bound.');
})().catch(e=>{console.error(e);process.exitCode=1});
