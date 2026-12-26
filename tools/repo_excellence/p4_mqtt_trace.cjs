'use strict';
// Local deterministic replay for actual MQTT framing parser. No sockets are
// opened and no untrusted trace can execute JS or choose a URL.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../../src/js/ag/12b_room.js'),'utf8');
const boundary=source.indexOf('const RCH=');
if(boundary<0)throw Error('MQTT source boundary changed');
const parserSource=source.slice(0,boundary)+'\n;globalThis.fixture={MQ,mqParse,mqPkt};';
function fixture(){
 const packets=[],acks=[];
 const context={URLSearchParams,location:{search:''},TextEncoder,TextDecoder,Uint8Array,Set,console:{error(){},warn(){},log(){}},NET:{on:false},setTimeout(){throw Error('Unexpected timer');},clearTimeout(){},setInterval(){throw Error('Unexpected timer');},clearInterval(){},WebSocket:class{constructor(){throw Error('Unexpected network');}}};
 vm.createContext(context);vm.runInContext(parserSource,context,{timeout:1000});
 const {MQ,mqParse,mqPkt}=context.fixture;
 MQ.ws={readyState:1,send:b=>acks.push(Array.from(b))};MQ.ok=true;
 MQ.onmsg=(topic,payload)=>packets.push([topic,payload]);
 return {MQ,parse:b=>mqParse(Uint8Array.from(b)),packet:(h,body)=>Array.from(mqPkt(h,Uint8Array.from(body))),packets,acks};
}
function replay(chunks){
 const f=fixture();
 let rejectedAt=null;
 for(let i=0;i<chunks.length;i++)if(!f.parse(chunks[i])){rejectedAt=i;break;}
 return {rejectedAt,packets:f.packets,acks:f.acks,remainder:f.MQ.rb?.length||0};
}
function validTrace(trace){
 if(!trace||trace.schema!==1||!Number.isSafeInteger(trace.seed)||trace.seed<0||trace.seed>0xffffffff||
    !Array.isArray(trace.chunks)||trace.chunks.length<1||trace.chunks.length>1024||trace.expected!=='parser_rejected'||
    Object.keys(trace).sort().join(',')!=='chunks,expected,schema,seed')throw Error('Invalid trace envelope');
 let bytes=0;
 const chunks=trace.chunks.map(hex=>{
  if(typeof hex!=='string'||!hex.length||hex.length%2||!/^[a-f0-9]+$/.test(hex))throw Error('Invalid trace chunk');
  bytes+=hex.length/2;if(bytes>65536)throw Error('Trace exceeds byte budget');
  return [...Buffer.from(hex,'hex')];
 });
 return chunks;
}
function trace(seed,chunks){const out={schema:1,seed,expected:'parser_rejected',chunks:chunks.map(b=>Buffer.from(b).toString('hex'))};validTrace(out);return out;}
function reduceRejected(chunks){
 if(replay(chunks).rejectedAt===null)throw Error('Input does not reproduce controlled parser rejection');
 let kept=chunks.map(b=>Array.from(b)),calls=1;
 const fails=x=>{calls++;return x.length>0&&replay(x).rejectedAt!==null;};
 // Greedy deterministic 1-minimal reducer: first drop irrelevant full
 // chunks, then bytes, preserving the exact observable parser-false signal.
 let changed=true;
 while(changed){changed=false;
  for(let i=0;i<kept.length;i++){
   const candidate=kept.filter((_,j)=>i!==j);
   if(fails(candidate)){kept=candidate;changed=true;break;}
  }
  if(changed)continue;
  outer:for(let i=0;i<kept.length;i++)for(let j=0;j<kept[i].length;j++){
   const candidate=kept.map((b,k)=>k===i?b.filter((_,n)=>n!==j):b).filter(b=>b.length);
   if(fails(candidate)){kept=candidate;changed=true;break outer;}
  }
 }
 return {chunks:kept,calls};
}
function length(n){const bytes=[];do{let part=n%128;n=Math.floor(n/128);if(n)part|=128;bytes.push(part);}while(n);return bytes;}
function frame(header,body){return [header,...length(body.length),...body];}
function publication(topic,payload,qos=0,id=1){
 const t=[...Buffer.from(topic,'utf8')],p=[...Buffer.from(payload,'utf8')];
 return frame(qos?0x32:0x30,[t.length>>8,t.length&255,...t,...(qos?[id>>8,id&255]:[]),...p]);
}
function main(argv){
 if(argv.length!==2||!['--fixture','--replay'].includes(argv[0]))throw Error('Use --fixture FILE or --replay FILE');
 const file=argv[1];
 if(argv[0]==='--fixture'){
  const input=[publication('fixture/a','ok'),[0x30,128],[128,128,128],publication('fixture/b','ignored')];
  const reduced=reduceRejected(input),result=trace(314159,reduced.chunks);
  fs.writeFileSync(file,JSON.stringify(result,null,2)+'\n',{flag:'wx',mode:0o600});
  console.log(JSON.stringify({fixture:result,calls:reduced.calls,bytesBefore:input.flat().length,bytesAfter:reduced.chunks.flat().length}));
 }else{
  const fd=fs.openSync(file,'r');let raw=Buffer.alloc(131073),n=0;
  try{while(n<raw.length){const got=fs.readSync(fd,raw,n,raw.length-n,null);if(!got)break;n+=got;}}finally{fs.closeSync(fd);}
  if(n===raw.length)throw Error('Trace too large');
  const text=raw.subarray(0,n).toString('utf8');
  const input=JSON.parse(text);
  // The restricted schema has no whitespace-bearing values. This comparison
  // rejects duplicate keys and escaped/noncanonical keys, not just bad hex.
  if(text.replace(/\s/g,'')!==JSON.stringify(input))throw Error('Noncanonical or duplicate trace key');
  const result=replay(validTrace(input));
  if(result.rejectedAt===null)throw Error('Expected parser rejection not reproduced');
  console.log(JSON.stringify({seed:input.seed,rejectedAt:result.rejectedAt,packets:result.packets.length}));
 }
}
module.exports={fixture,replay,trace,validTrace,reduceRejected,frame,publication};
if(require.main===module){try{main(process.argv.slice(2));}catch(e){console.error(e.message);process.exitCode=1;}}
