'use strict';
const {test}=require('node:test'),a=require('node:assert/strict');
const {fixture,replay,trace,validTrace,reduceRejected,frame,publication}=require('./p4_mqtt_trace.cjs');
function rng(seed){let n=seed>>>0;return k=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return Math.floor(n/4294967296*k);};}
test('R200/155: 32 deterministic fragmented/coalesced MQTT streams retain UTF-8 and QoS1 receipts',()=>{
 let total=0,fragments=0,receipts=0,bytes=0;
 const sizes=[0,1,5,31,119,125,126,127,128,254,511,1024,16380,16384];
 for(let seed=0;seed<32;seed++){
  const rand=rng(seed),f=fixture(),wire=[],expected=[],acks=[];
  for(let i=0;i<20;i++){
   const topic='fixture/'+seed+'/'+i+'/ç𐐀',payload=['a','ç','漢','🌙','x\u0000'][rand(5)].repeat(sizes[rand(sizes.length)]),qos=rand(2),id=1+rand(65535);
   const enc=publication(topic,payload,qos,id);
   // Independent MQTT serializer oracle compared against production packet builder.
   const t=[...Buffer.from(topic,'utf8')],p=[...Buffer.from(payload,'utf8')];
   a.deepEqual(f.packet(qos?0x32:0x30,[t.length>>8,t.length&255,...t,...(qos?[id>>8,id&255]:[]),...p]),enc);
   wire.push(Buffer.from(enc));expected.push([topic,payload]);if(qos)acks.push([0x40,2,id>>8,id&255]);
  }
  const all=Buffer.concat(wire);
  let offset=0;while(offset<all.length){
   const n=[1,2,3,7,31,128,1024,4096][rand(8)];
   a.equal(f.parse(all.subarray(offset,offset+n)),true,'seed '+seed);
   fragments++;offset+=n;
  }
  a.equal(f.MQ.rb,null);a.deepEqual(f.packets,expected,'seed '+seed);a.deepEqual(f.acks,acks,'seed '+seed);
  total+=expected.length;receipts+=acks.length;bytes+=all.length;
 }
 console.log(JSON.stringify({seeds:32,packets:total,fragmentCalls:fragments,qos1Receipts:receipts,wireBytes:bytes}));
});
test('R200/155: malformed complete packets do not poison the next validated packet',()=>{
 const f=fixture(),good=publication('ok','value');
 const invalid=[frame(0x30,[0,20,65]),frame(0x36,[0,1,97,65]),frame(0x32,[0,1,97,0,0,65])];
 a.equal(f.parse(invalid.flatMap(x=>[...x,...good])),true);
 a.deepEqual(f.packets,[['ok','value'],['ok','value'],['ok','value']]);a.deepEqual(f.acks,[]);
 const oversized=[0x30,0x81,0x80,0x80,0x01];a.equal(f.parse(oversized),false);
});
test('R200/90/100: smallest reproducible controlled MQTT reject fixture is deterministic and 1-minimal',()=>{
 const original=[publication('fixture/a','ok'),[0x30,128],[128,128,128],publication('fixture/b','ignored')];
 const r=reduceRejected(original),again=reduceRejected(original);
 a.deepEqual(r,again);a.equal(r.chunks.flat().length,5);
 a.notEqual(replay(r.chunks).rejectedAt,null);
 for(let i=0;i<r.chunks.length;i++)for(let j=0;j<r.chunks[i].length;j++){
  const candidate=r.chunks.map((x,k)=>k===i?x.filter((_,n)=>n!==j):x).filter(x=>x.length);
  a.equal(replay(candidate).rejectedAt,null,'Every remaining byte is necessary for reject signal');
 }
 const t=trace(314159,r.chunks);a.deepEqual(validTrace(t),r.chunks);
 for(const bad of [{...t,source:'eval'},{...t,seed:-1},{...t,chunks:['ffx']},{...t,chunks:['a']},{...t,chunks:['00'.repeat(65537)]}])a.throws(()=>validTrace(bad));
 console.log(JSON.stringify({bytesBefore:original.flat().length,bytesAfter:r.chunks.flat().length,oracleCalls:r.calls,fixture:t}));
});
