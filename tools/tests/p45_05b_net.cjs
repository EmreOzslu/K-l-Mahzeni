/* Native Chromium source A/B with deterministic time and serialized local packets.
   No live peer, account or server; counts are operations/identities, not device FPS. */
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),A=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),base=process.env.P45_NET_BASE||'0ede517a443accd5f76739258ee82e80fb9ff080';
const paths=['12_net','12c_party','97_net10','99zzzzzzzzzz_net18'].map(x=>'src/js/ag/'+x+'.js');
const old=paths.map(p=>cp.execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8'})),next=paths.map(p=>fs.readFileSync(path.join(root,p),'utf8'));
const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);A.ok(i>=0&&j>i,a);return s.slice(i,j)};
function pack(src){return [
 cut(src[0],'function peerGone(','function netLeave('),
 cut(src[0],'const ACTC=','/* ---- remote skills: cosmetic replay ---- */'),
 cut(src[0],'function netTick(','/* ---- panel ---- */'),
 cut(src[1],'const IDELAY=','/* ---- parti çerçeveleri'),
 cut(src[2],'{const _sp=snapPush;','/* --- P2P:'),
 src[3]
].join('\n');}
(async()=>{const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||undefined,args:['--no-sandbox']});try{
 const page=await browser.newPage();const result=await page.evaluate(([base,candidate])=>{
  const run=src=>{
   let now=1000, mapCount=0,setCount=0,roundCount=0,idReads=0,packetArrays=0,peerArrays=0,api,hook=null,peerHook=null,trackHerm=false;
   const map0=Map,set0=Set,origMap=Array.prototype.map,origSlice=Array.prototype.slice,tagPacket=Symbol('packet'),tagPeer=Symbol('peer');
   class CountMap extends map0{constructor(...a){super(...a);mapCount++}}
   class CountSet extends set0{constructor(...a){super(...a);setCount++}}
   const math=Object.create(Math);math.round=x=>{roundCount++;return Math.round(x)};
   const env={NET:{host:false,on:true,remote:{},peers:[],pid:0,tps:Infinity,tsnap:Infinity},P:{x:0,z:0},Z:{kind:'dungeon',enemies:[]},Map:CountMap,Set:CountSet,Math:math,performance:{now:()=>now},aggro:e=>{emits.push(['aggro',e.nid]);if(hook)hook(e);},killEnemy:e=>{e.dead=.001;emits.push(['kill',e.nid]);},bcast:(m,u)=>wire.push([JSON.stringify(m),!!u]),msg:s=>emits.push(['msg',s]),dropRemote:k=>{delete env.NET.remote[k];emits.push(['drop',+k]);if(peerHook)peerHook();},result:s=>{if(trackHerm&&s)hermIdentities.add(s);return s;}};
   const emits=[],wire=[],hermIdentities=new set0(),bufferIdentities=new set0(),state=[],peers=a=>{a[tagPeer]=true;return a;};
   Array.prototype.map=function(...args){if(this[tagPacket])packetArrays++;return origMap.apply(this,args)};
   Array.prototype.slice=function(...args){if(this[tagPeer])peerArrays++;return origSlice.apply(this,args)};
   const exactState=()=>JSON.stringify({z:env.Z.enemies,clock:env.NET.es18});
   const mkEnemy=(nid)=>({nid,x:nid%10-4,z:nid%7-3,face:(nid*.37)%6,hp:100,max:100,dead:0,act:null,actT:0,actDur:.6,bar:{visible:true},rig:{root:{visible:true}}});
   function mkPacket(rows,ts){for(const a of rows){const id=a[0];Object.defineProperty(a,'0',{enumerable:true,configurable:true,get(){idReads++;return id}})}rows[tagPacket]=true;return{z:'zone',e:rows,ts};}
   function rows(t,ids){return ids.map(i=>[i,Math.round((i%10-4+t*.02)*10),i%7-3,Math.round(((i*.37)%6)*100),Math.max(100,1000-t*(i%5)),i%7,60,i===6&&t===6?1:0,((t+i)%9)-4,(i%5)-2]);}
   try{
    // The source segments are the actual production functions and actual wrappers.
    const construct=new Function('env',`const NET=env.NET,P=env.P,Z=env.Z,Map=env.Map,Set=env.Set,Math=env.Math,performance=env.performance;
     const zoneKey=()=> 'zone',aggro=env.aggro,killEnemy=env.killEnemy,dropRemote=env.dropRemote,msg=env.msg,renderPanelIf=()=>{},bcast0=env.bcast;
     let bcast=bcast0,clamp=(v,a,b)=>Math.max(a,Math.min(v,b)),lerp=(a,b,t)=>a+(b-a)*t,angDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
     const partyFrames=()=>{},updateRemotes=()=>{},rcTick=()=>{},pingTick=()=>{},isP2P10=p=>!!p.p2p,XTICK=[];
     let netHz10=()=>50;
     ${src}
     const h=herm18;herm18=function(){return env.result(h.apply(this,arguments));};
     return{netES,netSnap,netTick,puppetStep,snapPush,snapAt,herm18:h};`);
    api=construct(env);
    env.Z.enemies=Array.from({length:67},(_,i)=>mkEnemy(i));const ids=env.Z.enemies.map(e=>e.nid);
    // Repeated real guest snapshots; unknown and repeated IDs, old and new wire rows,
    // omitted near enemy, host and wrong-zone packet rejection.
    for(let t=0;t<96;t++){
     now+=50;let rr=rows(t,ids.filter(i=>i!==0));if(t===8)rr.push(...rows(t,[12,999]));
     if(t===12)rr=rr.map(a=>a.slice(0,8)); // legacy wire precision
     api.netES(mkPacket(rr,t*50));
     for(const e of env.Z.enemies)for(const v of e.nb18||[])bufferIdentities.add(v);
     state.push(exactState());
    }
    const regular={maps:mapCount,sets:setCount,packetArrays,idReads,bufferObjects:bufferIdentities.size,final:exactState(),states:state,events:JSON.stringify(emits)};
    const before=exactState();api.netES({z:'other',e:[]});env.NET.host=true;api.netES({z:'zone',e:[]});env.NET.host=false;if(exactState()!==before)throw Error('wrong-zone/host changed state');
    // A malformed snapshot throws, then subsequent valid source packet must not see
    // any stale index or seen membership. A synchronous nested kill/aggro hook
    // verifies the receive-only scratch is reentrant.
    env.Z.enemies=[mkEnemy(5),mkEnemy(7)];env.NET.es18=null;emits.length=0;
    try{api.netES({z:'zone',e:[[5,1,1,0,800,0,60,0],null]});}catch(_){}
    let didNest=false;hook=e=>{if(!didNest&&e.nid===5){didNest=true;api.netES(mkPacket(rows(2,[7]),200));}};
    api.netES(mkPacket([[5,1,2,0,800,0,60,0]],300));hook=null;const reentrant={final:exactState(),events:JSON.stringify(emits),didNest};
    // Host snapshot wire and rounding count. Preserve exact JSON packet (including
    // negative values, legacy tenth/centimetre fields, death and visibility).
    env.NET.host=true;env.NET.remote={1:{zk:'zone',x:25,z:20},2:{zk:'other',x:70,z:70},3:{zk:'zone',x:-24,z:-19}};
    env.Z.enemies=Array.from({length:67},(_,i)=>({...mkEnemy(i),x:(i-30)*1.451,z:(i%12-6)*1.505,face:(i-50)*.9,dead:i%13===0?.5:i%19===0?.7:0,act:i%3?'swing':null}));
    roundCount=0;wire.length=0;api.netSnap();const host={wire:wire[0],rounds:roundCount,rows:JSON.parse(wire[0][0]).e.length};
    // Per-frame transport: actual peerGone and callbacks. The original input
    // array can be modified by a callback; only the peers present at the first
    // timeout may be visited, in original order.
    env.NET.host=false;env.NET.remote={};env.NET.tsnap=Infinity;env.NET.tps=Infinity;now=1000;
    let a={pid:1,mq:1,open:true,last:now},b={pid:2,mq:1,open:true,last:now},c={pid:3,mq:1,open:true,last:now};
    env.NET.peers=peers([a,b,c]);peerArrays=0;emits.length=0;
    for(let i=0;i<240;i++){now+=16;api.netTick(1/60)}
    const activePeerCopies=peerArrays;
    now=20000;a.last=0;b.last=now;c.last=0;const list=env.NET.peers;env.NET.remote={1:{via:a,t:now},3:{via:c,t:now}};peerHook=()=>{list.push({pid:99,mq:1,open:true,last:0});peerHook=null;};
    api.netTick(1/60);const timeout={events:JSON.stringify(emits),peers:env.NET.peers.map(q=>q.pid),extra:list.at(-1).pid,activePeerCopies,totalPeerCopies:peerArrays};
    // Exact Hermite vectors and actual guest enemy motion over 96 frames.
    env.NET.host=false;env.NET.es18={ia18:50,jit18:8};env.NET.remote={};now=5000;
    const samples=[{t:4800,x:1.3,z:-.4,f:3.1},{t:4870,x:2.1,z:-.8,f:-3.1},{t:4930,x:3,z:-.7,f:2.9},{t:4990,x:3.4,z:.2,f:-2.95}];
    const direct=[4700,4800,4850,4900,4960,4990,5040,5500].map(t=>api.herm18(samples,t,.2));if(new set0(direct).size!==direct.length)throw Error('direct Hermite outputs alias');
    env.Z.enemies=Array.from({length:67},(_,i)=>({...mkEnemy(i),nb18:samples.map(q=>({...q,x:q.x+i*.13,z:q.z-i*.1})),act:'swing',actT:0}));
    trackHerm=true;const speeds=[];for(let t=0;t<96;t++){now+=1000/60;for(const e of env.Z.enemies)speeds.push(api.puppetStep(e,1/60));}trackHerm=false;
    const interp={direct,final:exactState(),speeds,objects:hermIdentities.size};
    // Fill exactly twelve valid player entries; chronological overflow must
    // still evict the oldest. A stale timestamp within the same position range
    // must be rejected without shortening the accepted history.
    const r={buf:[]};let accepted=[];now=10000;
    for(let i=0;i<13;i++){now+=50;api.snapPush(r,{x:i*.2,z:0,f:.01*i,ts:i*50});accepted.push(JSON.stringify(r.buf));}
    const full=JSON.stringify(r.buf);now+=10;api.snapPush(r,{x:2.41,z:0,f:0,ts:500});const stale={before:full,after:JSON.stringify(r.buf),retained:r.buf.length,accepted};
    const legacy={buf:[]};for(let i=0;i<24;i++){now+=20;api.snapPush(legacy,{x:i*.1,z:1,f:0});}
    if(legacy.buf.length!==12)throw Error('legacy cap');
    stale.legacy=JSON.stringify(legacy.buf);return{regular,reentrant,host,timeout,interp,stale};
   }finally{Array.prototype.map=origMap;Array.prototype.slice=origSlice;}
  };return[run(base),run(candidate)];
 },[pack(old),pack(next)]);
 await page.close();const [a,b]=result;
 for(const k of ['final','states','events'])A.equal(JSON.stringify(a.regular[k]),JSON.stringify(b.regular[k]),'guest '+k);
 A.deepEqual(a.reentrant,b.reentrant);A.equal(b.reentrant.didNest,true);
 A.deepEqual(a.host.wire,b.host.wire);A.equal(a.host.rows,b.host.rows);A.equal(a.host.rounds-b.host.rounds,2*a.host.rows);
 for(const k of ['events','peers','extra'])A.deepEqual(a.timeout[k],b.timeout[k]);A.equal(a.timeout.activePeerCopies,240);A.equal(b.timeout.activePeerCopies,0);A.equal(a.timeout.totalPeerCopies,241);A.equal(b.timeout.totalPeerCopies,1);
 for(const k of ['direct','final','speeds'])A.deepEqual(a.interp[k],b.interp[k]);
 A.equal(a.interp.objects,96*67);A.equal(b.interp.objects,1);
 A.ok(a.regular.maps>b.regular.maps);A.ok(a.regular.sets>b.regular.sets);A.equal(a.regular.packetArrays,96);A.equal(b.regular.packetArrays,0);A.ok(a.regular.idReads>b.regular.idReads);
 A.ok(a.regular.bufferObjects>b.regular.bufferObjects);
 A.deepEqual(a.stale.accepted,b.stale.accepted);A.deepEqual(a.stale.legacy,b.stale.legacy);A.equal(a.stale.retained,11);A.equal(b.stale.retained,12);A.equal(b.stale.before,b.stale.after);
 console.log(JSON.stringify({packetReceiver:{maps:[a.regular.maps,b.regular.maps],sets:[a.regular.sets,b.regular.sets],tempArrays:[a.regular.packetArrays,b.regular.packetArrays],idReads:[a.regular.idReads,b.regular.idReads],exactStateSteps:96,reentrant:true},buffer:{objects:[a.regular.bufferObjects,b.regular.bufferObjects],exactValues:true},wire:{rounds:[a.host.rounds,b.host.rounds],rows:a.host.rows,exact:true},peers:{normalCopies:[a.timeout.activePeerCopies,b.timeout.activePeerCopies],copiesIncludingTimeout:[a.timeout.totalPeerCopies,b.timeout.totalPeerCopies],exactOrder:true},hermite:{objects:[a.interp.objects,b.interp.objects],frames:96,enemies:67,exact:true},stalePlayer:{retained:[a.stale.retained,b.stale.retained],acceptedAndLegacyExact:true}},null,2));
 }finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
