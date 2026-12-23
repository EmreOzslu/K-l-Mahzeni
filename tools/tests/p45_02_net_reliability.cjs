/* Native Chromium DOM+storage, deterministic transport/timers; no live broker/Firestore. */
const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process'),{chromium}=require('playwright'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),base=process.env.P45_NET_BASE||'599174ffc434f3cf2d2e5abbb9e458c9422e48b7',paths=['src/js/ag/12c_party.js','src/js/ag/81_online.js'];
const old=paths.map(p=>execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8'})).join('\n'),next=paths.map(p=>fs.readFileSync(path.join(root,p),'utf8')).join('\n');
async function main(){
 const browser=await chromium.launch({headless:true,...(process.env.CHROME?{executablePath:process.env.CHROME}:{}),args:['--no-sandbox']});
 try{
  async function run(source,candidate){
   const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route('http://p45-net.test/**',r=>r.fulfill({status:200,contentType:'text/html',body:'<body><div id="hud"></div></body>'}));await page.goto('http://p45-net.test/');
   const out=await page.evaluate(async ({source,candidate})=>{
    // Script installs the actual production functions, no rewritten candidate logic.
    let clock=1e6, wall=1779000000000, tid=0;
    Math.random=()=>.123456;Date.now=()=>wall;Object.defineProperty(performance,'now',{value:()=>clock,configurable:true});const timers=new Map(),intervals=new Map();
    window.setInterval=(fn,ms)=>{intervals.set(ms,fn);return ++tid};
    window.setTimeout=(fn,ms)=>{const id=++tid;timers.set(id,{fn,ms});if(ms===300){queueMicrotask(()=>{if(timers.delete(id)){clock+=300;if(window.onDelay)window.onDelay();fn();}});}return id};
    window.clearTimeout=id=>timers.delete(id);
    Object.assign(window,{NET:{on:true,host:true,pid:0,peers:[],remote:{},code:'TEST1',room:'TEST',pings:{}},P:{name:'Knight',x:0,z:0,lvl:5,cls:'knight'},ACC:{uid:'me',user:'Player'},FB5:{projectId:'fixture'},SET:{},Z:{floor:2},MODE:'play',MQ:{},CLASSES:{knight:{rc:'#ddd',n:'Knight'}},EMBLEM:{knight:'<path d="M0 0"/>'},ACTS:[{n:'Act'}],padGet:()=>null,netHTML:()=>'',togglePanel:()=>{},roomLost:()=>{},accPut:()=>{},renderPanelIf:()=>{},accOn:()=>!!ACC.uid,accReady:()=>true,accTok:async()=>'fixture-token',zoneKey:()=> 'town',floorAct:()=>0,floorFF:x=>x,partyN:()=>NET.peers.length+1,isP2P10:p=>!!p?.p2p,esc:x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),sfx:()=>{},rumble:()=>{},msg:()=>{},llPush:m=>notes.push(m),bcast:m=>wire.push(JSON.parse(JSON.stringify(m))),sendP:(p,m)=>wire.push(JSON.parse(JSON.stringify(m))),enterFloor:(...x)=>moves.push(x),goTown:()=>moves.push(['town']),arenaStart:()=>{},mqSub:()=>{},roomTopic:x=>x,netLeave:()=>{NET.on=false;NET.host=false;NET.code='';NET.room='';NET.peers=[];},roomJoin:async code=>{NET.on=true;NET.host=false;NET.code=code;NET.room=code.slice(0,4);NET.peers=[{pid:0,open:false}];return code;},$:s=>document.querySelector(s)});
    const wire=[],notes=[],moves=[],fetches=[];window.fetch=async (url,opt)=>{fetches.push({url,opt});return {ok:true,json:async()=>[]}};
    window.eval(source+'\nwindow.rm9State=RM9; window.partyTime=()=>PF_T;');
    const R=window.rm9State,result={};const check=(v,m)=>{if(!v)throw Error(m)};
    const a={pid:1,open:true,ping:51,p2p:true},b={pid:2,open:true,ping:152,p2p:false},c={pid:3,open:true,ping:253,p2p:true};NET.peers=[a,b,c];
    NET.remote={1:{i:1,name:'A',cls:'knight',hp:.8,alive:true,zk:'town',x:1,z:1,lvl:5},2:{i:2,name:'B',cls:'knight',hp:.4,alive:true,zk:'f1:a',x:2,z:2,lvl:6},3:{i:3,name:'C',cls:'knight',hp:1,alive:true,zk:'town',x:3,z:3,lvl:7}};
    let finds=0,remoteKeyArrays=0,adds=0,removes=0,rcAllCalls=0,textWrites=0,parses=0,reads=0;const f=Array.prototype.find,k=Object.keys,add=DOMTokenList.prototype.add,remove=DOMTokenList.prototype.remove,txt=Object.getOwnPropertyDescriptor(Node.prototype,'textContent'),json=JSON.parse,get=Storage.prototype.getItem;
    Array.prototype.find=function(...args){if(this===NET.peers)finds++;return f.apply(this,args)};
    Object.keys=function(x){if(x===NET.remote)remoteKeyArrays++;return k(x)};
    DOMTokenList.prototype.add=function(...args){if(this===document.querySelector('#pfrm')?.classList)adds++;return add.apply(this,args)};
    DOMTokenList.prototype.remove=function(...args){if(this===document.querySelector('#pfrm')?.classList)removes++;return remove.apply(this,args)};
    Object.defineProperty(Node.prototype,'textContent',{...txt,set(v){if(this.matches?.('#rcV .rcw>span'))textWrites++;return txt.set.call(this,v)}});
    JSON.parse=function(s,...args){if(typeof s==='string'&&s.includes('"code":"TEST1"')&&s.includes('"host"'))parses++;return json.call(this,s,...args)};
    Storage.prototype.getItem=function(key){if(key==='km_room9')reads++;return get.call(this,key)};
    const oldRC=rcAll;window.rcAll=function(){rcAllCalls++;return oldRC()};
    // Same game-state presentation through 600 actual DOM calls; wrapper's PF_T cadence retained.
    const html=[],refresh=[];for(let i=0;i<600;i++){partyFrames(1/60);if(partyTime()===.25)refresh.push(i);if(i===199)NET.remote[2].hp=.45;html.push(document.querySelector('#pfrm').innerHTML);}
    NET.on=false;for(let i=0;i<120;i++)partyFrames(1/60);check(document.querySelector('#pfrm').classList.contains('hide'),'party hide');
    result.party={finds,remoteKeyArrays,adds,removes,html,refresh};
    NET.on=true;NET.host=true;NET.rc={id:22,f:2,seed:17,kind:'fl',by:0,ok:{0:1},no:{},t:20,t0:clock,lead:'Knight'};rcCheck();
    result.vote={rcAllCalls,wire:JSON.stringify(wire),html:document.querySelector('#rcV').innerHTML};wire.length=0;
    const subs=[];for(let i=0;i<38;i++){rcTick(.5);subs.push(document.querySelector('#rcV .rcw>span').textContent);}
    result.countdown={textWrites,subs};
    NET.rc=null;rcStart(3,99);const invite=wire.find(x=>x.k==='rc');check(invite,'invite');wire.length=0;
    rcRecv(a,{k:'rcr',id:invite.id,i:1,ok:1});rcRecv(b,{k:'rcr',id:invite.id,i:2,ok:1});rcRecv(c,{k:'rcr',id:invite.id,i:3,ok:1});check(JSON.stringify(moves)==='[[3,99]]','normal full vote');
    result.completeWire=JSON.stringify(wire);
    // Native raw storage same valid bytes and cache invalidation.
    NET.code='TEST1';rm9Set(false);const expected=localStorage.getItem('km_room9');parses=reads=0;const readsOut=[];
    for(let i=0;i<100;i++)readsOut.push(JSON.stringify(rm9Get()));result.storage={parses,reads,expected,readsOut};
    // 5 sec idle callback used in normal play/menu while connected.
    reads=0;for(let i=0;i<100;i++)intervals.get(5000)();result.idleReads=reads;
    // Forced refresh calls before first response, same query and results.
    const pending=[];fetches.length=0;window.fetch=(url,opt)=>{fetches.push({url,opt});return new Promise(res=>pending.push(res));};
    const queries=[];for(let i=0;i<10;i++){R.listT=0;queries.push(rm9List());}await Promise.resolve();await Promise.resolve();
    const field={document:{fields:{code:{stringValue:'OTHR1'},uid:{stringValue:'other'},n:{stringValue:'Other'},l:{integerValue:'6'}}}};
    for(const res of pending)res({ok:true,json:async()=>[field]});const lists=await Promise.all(queries);result.list={count:fetches.length,request:fetches[0],lists:JSON.stringify(lists)};
    if(candidate){
      // Duplicate invite does not reset countdown, consent or toast; malformed quorum is ignored.
      NET.host=false;NET.pid=1;NET.peers=[{pid:0,open:true}];rcRecv(NET.peers[0],invite);NET.rc.t=9;NET.rc.ok[1]=1;rcRecv(NET.peers[0],invite);check(NET.rc.t===9&&NET.rc.ok[1]===1,'duplicate vote reset');
      rcRecv(NET.peers[0],{k:'rcs',id:invite.id,ok:null});rcRecv(NET.peers[0],{k:'rcs',id:invite.id,ok:[2,'3',-1,4,'__proto__']});check(NET.rc.ok[2]===1&&NET.rc.ok[3]===undefined&&NET.rc.ok[-1]===undefined&&NET.rc.ok[4]===undefined,'malformed quorum');
      NET.host=true;NET.peers=[a,b,c];NET.rc=null;rcStart(4,44);const vid=NET.rc.id;rcRecv(a,{k:'rcr',id:vid,i:2,ok:1});rcRecv({pid:2,open:true},{k:'rcr',id:vid,i:2,ok:1});rcRecv(b,{k:'rcr',id:vid,i:2,ok:'1'});check(!NET.rc.ok[2],'spoof or invalid consent');rcRecv(b,{k:'rcr',id:vid,i:2,ok:1});check(NET.rc.ok[2]===1,'valid consent');
      localStorage.setItem('km_room9','{"code":7,"host":true,"t":1779000000000}');check(rm9Get()===null,'malformed room');
      localStorage.setItem('km_room9',expected);const copy=rm9Get();copy.t=0;check(rm9Get().t===wall,'returned copy mutation');wall+=10800001;check(rm9Get()===null,'expiry despite cached raw');wall-=10800001;localStorage.setItem('km_room9','{"code":"NEWC2","host":true,"t":1779000000000}');check(rm9Get().code==='NEWC2','external write');rm9Schedule(1000);const scheduled=R.timer;rm9Clear();check(!timers.has(scheduled)&&R.timer===0&&rm9Get()===null,'clear timer and session');const reconnect=window.rm9Reconnect;let migrationCalls=0;window.rm9Reconnect=()=>{migrationCalls++};rm9Schedule(1100);const migTimer=R.timer;timers.get(migTimer).fn();check(migrationCalls===1&&R.timer===0,'timer clears even when reconnect wrapper returns early');window.rm9Reconnect=reconnect;
      // Old user list completion cannot overwrite new user's room list or panel.
      R.listT=0;pending.length=0;const p1=rm9List();await Promise.resolve();await Promise.resolve();ACC.uid='second';const p2=rm9List();await Promise.resolve();await Promise.resolve();
      check(pending.length===2,'separate account query');pending[1]({ok:true,json:async()=>[{document:{fields:{code:{stringValue:'NEWC2'},uid:{stringValue:'third'},n:{stringValue:'New'}}}}]});await p2;pending[0]({ok:true,json:async()=>[field]});await p1;check(R.lastList[0].code==='NEWC2'&&netHTML().includes('NEWC2')&&!netHTML().includes('OTHR1'),'cross account cache');
      ACC.uid='';await rm9List();check(R.lastList.length===0&&!netHTML().includes('NEWC2'),'signout clear');ACC.uid='me';window.fetch=async()=>({ok:true,json:async()=>[null,{},field,{document:{fields:{code:{stringValue:'BADR1'},uid:{stringValue:'evil'},l:{stringValue:'<img>'}}}}]});R.listT=0;await rm9List();check(R.lastList.length===1&&R.lastList[0].code==='OTHR1'&&!netHTML().includes('<img>'),'malformed directory row excluded');
      window.fetch=async (url,opt)=>{fetches.push({url,opt});return {ok:false,json:async()=>[]}};R.listT=0;await rm9List();check(R.listT===0,'failed response retry');
      window.fetch=async(url,opt)=>{fetches.push({url,opt});return {ok:true,json:async()=>[]}};fetches.length=0;NET.on=true;NET.host=false;NET.code='TEST1';await rm9Unpub();check(fetches.length===0,'guest cannot delete host listing');
      let tokenDone;window.accTok=()=>new Promise(res=>tokenDone=res);NET.host=true;NET.peers=[a];const del=rm9Unpub();netLeave();NET.code='NEWC2';tokenDone('fixture-token');await del;check(fetches.length===1&&fetches[0].url.endsWith('/TEST1'),'delete original room only');
      fetches.length=0;NET.on=true;NET.host=true;NET.code='TEST1';NET.peers=[a];const pub=rm9Pub();netLeave();NET.on=true;NET.host=true;NET.code='NEWC2';NET.peers=[b];tokenDone('fixture-token');await pub;check(fetches.length===0,'stale publish skipped');window.accTok=async()=>'fixture-token';await rm9Pub();check(fetches.length===1&&fetches[0].url.endsWith('/NEWC2')&&JSON.parse(fetches[0].opt.body).fields.code.stringValue==='NEWC2','valid pub same code');
      // Reconnect retries no longer reset before a guest actually gets an open host.
      NET.on=false;NET.host=false;NET.code='TEST1';NET.room='';rm9Set(false);R.retry=0;R.userLeave=false;notes.length=0;await rm9Reconnect();NET.on=false;await rm9Reconnect();check(R.retry===2&&notes.some(n=>n.includes('(2/14)')),'retry progress');check(R.busy===0,'retry finally clears busy');
      NET.on=false;window.onDelay=()=>{R.userLeave=true;rm9Clear();netLeave()};const before=notes.length;await rm9Reconnect();check(R.busy===0&&R.timer===0&&notes.length===before,'cancel in flight');
      result.reliability='duplicate vote, malformed quorum, spoof vote, malformed room, cache raw invalidation/expiry, clear timer, account isolation, failed query, guest delete, stale pub/delete, retry progression/cancel';
    }
    return result;
   },{source,candidate});checkErrors();await page.close();return out;function checkErrors(){assert.deepEqual(errors,[])}
  }
  const a=await run(old,false),b=await run(next,true);
  for(const [x,y] of [[a.party.html,b.party.html],[a.party.refresh,b.party.refresh],[a.vote.wire,b.vote.wire],[a.vote.html,b.vote.html],[a.countdown.subs,b.countdown.subs],[a.completeWire,b.completeWire],[a.storage.expected,b.storage.expected],[a.storage.readsOut,b.storage.readsOut],[a.list.request,b.list.request],[a.list.lists,b.list.lists]])assert.deepEqual(x,y);
  const pairs={partyKeys:[a.party.remoteKeyArrays,b.party.remoteKeyArrays],partyClassWrites:[a.party.adds+a.party.removes,b.party.adds+b.party.removes],peerFinds:[a.party.finds,b.party.finds],voteRoster:[a.vote.rcAllCalls,b.vote.rcAllCalls],countdownText:[a.countdown.textWrites,b.countdown.textWrites],storageParses:[a.storage.parses,b.storage.parses],idleStorageReads:[a.idleReads,b.idleReads],forcedListRequests:[a.list.count,b.list.count]};
  for(const [name,[x,y]] of Object.entries(pairs))assert(x>y,name+': '+x+' -> '+y);
  console.log(JSON.stringify({pairs,exactPartyFrames:a.party.html.length,exactRefreshes:a.party.refresh.length,exactValidVote:true,exactRawStorage:true,exactQuery:true,reliability:b.reliability},null,2));
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exit(1)});
