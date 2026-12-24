/* Native Chromium, actual 733 gate + reaction and 764 payload factory.
   Deterministic host fixtures only; no reward, user account or real network. */
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),A=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),base=process.env.P45_NET_BASE||'0ede517a443accd5f76739258ee82e80fb9ff080',p='src/js/x/733_saglam_parti.js',q='src/js/x/764_tepkime.js';
const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);A.ok(i>=0&&j>i,a);return s.slice(i,j)};
const old=cp.execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8'}),next=fs.readFileSync(path.join(root,p),'utf8'),react=fs.readFileSync(path.join(root,q),'utf8');
const pack=s=>cut(s,'   function gateState(','   function syncPool(')+'\n'+cut(s,s.includes('   function reactionRowsEqual(')?'   function reactionRowsEqual(':'   function syncReaction(','   function receiveReaction(');
const payloadFactory=cut(react,' function partyReaction(',' function partyReactionValid(');
(async()=>{const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||undefined,args:['--no-sandbox']});try{
 const page=await browser.newPage(),r=await page.evaluate(([base,candidate,payloadFactory])=>{
  const run=src=>{
   const wire=[],stateObjects=new Set();let sign=0,guardReads=0,trackState=true,extra=null;
   const lord={x:12,z:13,L:{c:0x7fe0aa},dead:false,doorIt:{x:16,z:17,hidden:true,used:false}};
   const z={kind:'dungeon',floor:2,seed:4242,exitIt:{hidden:true},lord,inter:[{kind:'gchest',x:18,z:19,used:false,hidden:false}],enemies:Array.from({length:67},(_,i)=>({get guard(){guardReads++;return i===66},x:i,z:i%4,dead:false,hidden:false,gone:false})),tepL:[],brk:[{kind:'testi764',dead:true,x:1,z:2,k:'su'},{kind:'testi764',dead:false,x:3,z:4,k:'yag'}]};
   const NET={on:true,host:true,peers:[{id:1,open:true},{id:2,open:true}]},P={dead:false,hp:123,gold:17};
   const S={z,m:{},L:Array.from({length:24},(_,i)=>({x:i*.7,z:i%4,r:1.7,k:i%2,tohum:i/25,omur:1e9,yan:0,buz:0,zt:0,bt:0,yv:0,sv:0,bv:0,gor:1})),bu:[{x:3,z:4,r:1.5,t:1.2}]};
   const json={stringify(v){sign++;return JSON.stringify(v)}};
   const env={NET,P,S,z,JSON:json,zoneKey:z=>'f'+z.floor+':'+z.seed,bcast:m=>wire.push(['b',JSON.stringify(m)]),sendP:(p,m)=>wire.push(['p',p.id,JSON.stringify(m)]),
    extra:d=>extra?extra(d):d,track:o=>{if(trackState&&o)stateObjects.add(o);return o;}};
   const make=new Function('env',`const NET=env.NET,P=env.P,S=env.S,JSON=env.JSON,MAX=34,zoneKey=z=>env.zoneKey(z||Z),bcast=env.bcast,sendP=env.sendP;
    let Z=env.z,sig='',seq=0,packet=null,reactionZone=null,reactionSeq=0,reactionSig='',reactionPacket=null;
    ${payloadFactory}
    const TEP764={partyReaction(z){return env.extra(partyReaction(z))}};
    ${src}
    const g=gateState;gateState=function(){return env.track(g.apply(this,arguments));};
    return{syncGate,syncReaction,setZone(z){Z=z;},reset(){sig='';packet=null;reactionZone=null;reactionSig='';reactionPacket=null;}};`);
   const api=make(env),peer=NET.peers[0];
   // Chest wins while hidden exit is gated; scan through 67 enemies would be wasted.
   for(let i=0;i<120;i++)api.syncGate();
   const gate={polls:120,signatureCalls:sign,stateObjects:stateObjects.size,guardReads,wire:wire.slice()};
   if(wire.length!==1||JSON.parse(wire[0][1]).phase!=='chest')throw Error('chest priority');
   trackState=false;
   // Every actual state transition, late rejoin and unchanged state: packet
   // sequence, content and send-vs-broadcast must match before/after.
   api.syncGate(peer);z.inter[0].used=true;api.syncGate();api.syncGate(peer);
   z.enemies[66].dead=true;api.syncGate();api.syncGate();z.exitIt.hidden=false;api.syncGate();
   lord.doorIt.hidden=false;api.syncGate();P.dead=true;api.syncGate();P.dead=false;api.syncGate();
   lord.L.c=NaN;api.syncGate();api.syncGate(peer);lord.L.c=0x7fe0aa;api.syncGate();
   lord.dead=true;api.syncGate();api.syncGate(peer);api.syncGate();
   NET.host=false;api.syncGate();NET.host=true;NET.on=false;api.syncGate();NET.on=true;
   lord.dead=false;api.syncGate();api.reset();api.syncGate();const gateWire=JSON.stringify(wire);wire.length=0;
   // Real 764 factory produces its usual ordered primitive pools/dead/steam tuples.
   sign=0;for(let i=0;i<100;i++){if(i===17)S.L[5].buz=4.5;if(i===62)S.bu[0].t=.8;api.syncReaction(i===30||i===89?peer:undefined);}
   const reaction={polls:100,signatureCalls:sign,wire:wire.slice(),pools:S.L.length};
   if(wire.filter(v=>v[0]==='b').length!==3||wire.filter(v=>v[0]==='p').length!==2)throw Error('reaction delta/late peer');
   // Invalid values and shape fallback preserve the previous JSON behaviour,
   // including an extra property arriving and then disappearing.
   S.L[0].yan=NaN;api.syncReaction();api.syncReaction(peer);S.L[0].yan=0;api.syncReaction();
   extra=d=>({...d,extra:{x:1}});api.syncReaction();api.syncReaction(peer);extra=null;api.syncReaction();
   // Same seed/key, NEW local zone object must still broadcast even if tuples
   // match. No host transfer/reward or guest mutation occurs in this fixture.
   let z2={...z};S.z=z2;api.setZone(z2);api.syncReaction();api.syncReaction(peer);
   NET.peers.forEach(p=>p.open=false);api.syncReaction();NET.peers.forEach(p=>p.open=true);
   NET.host=false;api.syncReaction();NET.host=true;api.reset();api.syncReaction();
   return {gate,gateWire,reaction,allReactionWire:JSON.stringify(wire),player:JSON.stringify(P),keys:JSON.stringify(S.L)};
  };return [run(base),run(candidate)];
 },[pack(old),pack(next),payloadFactory]);
 const [a,b]=r;A.deepEqual(a.gate.wire,b.gate.wire);A.equal(a.gateWire,b.gateWire);A.deepEqual(a.reaction.wire,b.reaction.wire);A.equal(a.allReactionWire,b.allReactionWire);A.equal(a.player,b.player);A.equal(a.keys,b.keys);
 A.equal(a.gate.signatureCalls,120);A.equal(b.gate.signatureCalls,1);A.equal(a.gate.stateObjects,120);A.equal(b.gate.stateObjects,2);A.equal(a.gate.guardReads,120*67);A.equal(b.gate.guardReads,0);
 A.equal(a.reaction.signatureCalls,100);A.equal(b.reaction.signatureCalls,3);
 console.log(JSON.stringify({gate:{polls:120,signatureCalls:[a.gate.signatureCalls,b.gate.signatureCalls],resultObjects:[a.gate.stateObjects,b.gate.stateObjects],guardReads:[a.gate.guardReads,b.gate.guardReads],exactWire:true},reaction:{polls:100,pools:a.reaction.pools,signatureCalls:[a.reaction.signatureCalls,b.reaction.signatureCalls],exactWire:true},preserved:'late peer, every gate phase, host death, reset, no-peer/guest, new zone identity, malformed shape fallback'},null,2));
 if(process.env.P45_BENCH==='1'){
  // Optional relative timing without instrumented getters/counters or retained
  // result objects, warm caches and alternating A/B order. Not a device FPS.
  const timings=await page.evaluate(([a,c,factory])=>{
   const build=s=>{
    const NET={on:true,host:true,peers:[{open:true}]},P={dead:false},z={kind:'dungeon',floor:2,seed:4242,lord:{x:12,z:13,L:{c:42}},exitIt:{hidden:true},inter:[{kind:'gchest',x:18,z:19,used:false,hidden:false}],enemies:Array.from({length:67},(_,i)=>({guard:i===66,dead:false})),tepL:[],brk:[{kind:'testi764',dead:true,x:1,z:2,k:'su'}]},S={z,m:{},L:Array.from({length:24},(_,i)=>({x:i*.7,z:i%4,r:1.7,k:i%2,tohum:i/25,omur:1e9,yan:0,buz:0,zt:0,bt:0,yv:0,sv:0,bv:0,gor:1})),bu:[{x:3,z:4,r:1.5,t:1.2}]};
    return new Function('NET','P','Z','S',`let sig='',seq=0,packet=null,reactionZone=null,reactionSeq=0,reactionSig='',reactionPacket=null;const MAX=34,zoneKey=()=> 'f2:4242',bcast=()=>{},sendP=()=>{};
     ${factory}\nconst TEP764={partyReaction};${s}\nreturn{syncGate,syncReaction};`)(NET,P,z,S);
   };
   const x=build(a),y=build(c),out={};
   for(const k of ['syncGate','syncReaction']){
    const n=20000;for(let i=0;i<n;i++){x[k]();y[k]();}
    const times=[[],[]];for(let j=0;j<12;j++)for(const idx of j%2?[1,0]:[0,1]){const f=[x,y][idx][k],t=performance.now();for(let i=0;i<n;i++)f();times[idx].push(performance.now()-t);}
    const medians=times.map(v=>{const q=v.slice().sort((a,b)=>a-b);return (q[5]+q[6])/2;});out[k]={polls:n,times,medians};
   }return out;
  },[pack(old),pack(next),payloadFactory]);
  console.log('TIMING_SOFTWARE_ONLY '+JSON.stringify(timings));
 }
 }finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
