/* Brorest private-beta client A/B: native Chromium DOM and fake local socket.
   The actual netPS receive source is installed before the private wrapper.
   No live broker, account, credentials, actual user records or FPS claim. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),A=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),base=process.env.P45_BROREST_BASE||'68351ef218465d3f5251c1ee5ff489553d7b07dc',p='ops/cloudflare/account/brorest-game.js',net='src/js/ag/12_net.js';
const old=cp.execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8'}),next=fs.readFileSync(path.join(root,p),'utf8'),n=fs.readFileSync(path.join(root,net),'utf8');
const i=n.indexOf('function netPS('),j=n.indexOf('function netBuildRemote(',i);A.ok(i>=0&&j>i);
const realPS=n.slice(i,j);
function expose(src){return src.replace(/}\s*$/, 'window.qa={send,paint,usePose,partyHas,receive,avatars,roster,get pending(){return pending},get socket(){return socket}};}');}
async function run(browser,src){
 const page=await browser.newPage();const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',r=>r.request().url().startsWith('https://brorest.test/')?r.fulfill({body:'<meta name="km-release" content="rel"><div id="labels"></div>',contentType:'text/html'}):r.abort());
 await page.goto('https://brorest.test/');
 await page.evaluate(()=>{
  let clock=1000,frames=[],wire=[],sockets=[],counts={values:0,keys:0,ids:0,vis:0,display:0,hypot:0,json:0,fx:0,renders:0};
  const v=Object.values,k=Object.keys,m=Math.hypot,j=JSON.stringify,nativeJSON=j.bind(JSON);
  Object.defineProperty(performance,'now',{value:()=>clock});
  window.requestAnimationFrame=f=>{frames.push(f);return frames.length};window.setInterval=()=>1;window.clearInterval=()=>{};window.setTimeout=()=>1;
  Object.values=o=>{if(window.qa&&(o===qa.avatars||o===NET.remote))counts.values++;return v(o);};
  Object.keys=o=>{if(window.qa&&o===qa.avatars)counts.keys++;return k(o);};
  Math.hypot=(...a)=>{counts.hypot++;return m(...a)};
  JSON.stringify=(...a)=>{counts.json++;return j(...a)};
  window.WebSocket=class extends EventTarget{
   constructor(){super();this.readyState=1;this.bufferedAmount=0;sockets.push(this)}
   send(s){wire.push(s)}
   close(){this.readyState=3;this.dispatchEvent(new Event('close'))}
  };
  Object.assign(window,{CLASSES:{sovalye:{n:'Knight'},cadi:{n:'Witch'}},T16:(a,b)=>a,MODE:'play',
   P:{name:'Hero',cls:'sovalye',lvl:4,x:0,z:0,hp:100,face:0,eq:{},rig:{yaw:{rotation:{y:0}},root:{position:{y:0}}}},Z:{kind:'town'},ST:{maxHp:100},SET:{},NET:{remote:{},peers:[],pid:0},XTICK:[],
   AshSync:{within:(d,visible)=>d<=(visible?55:45),source:()=>({mt:[1,2,3]}),localFx(){counts.fx++}},
   netLook:()=>({wm:'sword'}),zoneKey:()=> 'town',hubOpen26(){},bcast(){},brorestDrop:(id,a)=>delete a[id],
   brorestReceive:(p,m,a)=>{a[m.i]={i:m.i,x:m.x,z:m.z,tx:m.x,tz:m.z,t:clock,s:m.s,rig:{root:{visible:true}}}},
   brorestRender(dt,a){counts.renders++;for(const k in a){if(a[k].rig?.root)a[k].rig.root.visible=true;}},
   LBL:document.getElementById('labels'),esc:s=>String(s),renderPanelIf(){},snapPush(r,m){r.buf=r.buf||[];r.buf.push([m.x,m.z]);},netBuildRemote(r){if(!r.rig)r.rig={root:{parent:{},visible:true}};}
  });
  const id=n=>n.toString(16).padStart(8,'0')+'-0000-0000-0000-000000000000';
  function avatar(i,x=2,z=2,t=clock,root=true){return {i,x,z,tx:x,tz:z,t,s:1,rig:root?{root:{visible:true}}:{}};}
  // Keep real DOM style assignment, count attempted property writes with a
  // tiny forwarding fixture for the external label (native CSSStyleDeclaration).
  function peer(i,bri,t=clock,root=true,parent=true){
   let vis=true,bid=bri;const el=document.createElement('div');document.body.append(el);el.style.display='block';
   const o={i,zk:'town',t,el:{style:{get display(){return el.style.display},set display(v){counts.display++;el.style.display=v;}}},rig:root?{root:{parent:parent?{}:null,get visible(){return vis},set visible(v){counts.vis++;vis=v;}}}:{}};
   Object.defineProperty(o,'brorestId',{enumerable:true,get(){counts.ids++;return bid},set(v){bid=v;}});
   return o;
  }
  window.__q={set now(v){clock=v;},get now(){return clock},wire,sockets,frames,id,avatar,peer,nativeJSON,
   reset(){for(const k in counts)counts[k]=0;},
   take(){return {...counts}},clearAvatars(){for(const k in qa.avatars)delete qa.avatars[k];},
   flush(){for(const f of frames.splice(0))f(clock);}};
 });
 await page.addScriptTag({content:realPS});
 await page.addScriptTag({content:expose(src)});
 const out=await page.evaluate(()=>{
  const {id,avatar,peer,nativeJSON}=__q;
  const snapshot=(rows=[])=>qa.receive({currentTarget:qa.pending||qa.socket,data:nativeJSON({k:'snapshot',i:id(1),rows,poses:[]})});
  snapshot();__q.flush();
  // Paint: 18 simultaneous avatar candidates, 3 party entries, a stale
  // matching peer triggers duplicate-hide but must not evict the town avatar.
  for(let i=0;i<18;i++)qa.avatars[id(i+100)]=avatar(id(i+100),i*.4,2);
  NET.remote={1:peer(1,id(600)),2:peer(2,id(103),__q.now-2001),3:peer(3,id(700),__q.now,false)};
  __q.reset();for(let i=0;i<120;i++){__q.now+=16;XTICK[0](1/60);qa.paint(1/60)}
  const frame={counts:__q.take(),keys:Object.getOwnPropertyNames(qa.avatars),remote:[NET.remote[2].rig.root.visible,NET.remote[2].el.style.display],fx:__q.take().fx};
  // Empty and lone-avatar paths must avoid unnecessary indexing and keep direct checks.
  __q.clearAvatars();NET.remote={1:peer(1,id(601)),2:peer(2,id(602)),3:peer(3,id(603))};
  __q.reset();for(let i=0;i<30;i++)qa.paint(1/60);const empty={counts:__q.take(),keys:Object.getOwnPropertyNames(qa.avatars)};
  qa.avatars[id(105)]=avatar(id(105));__q.reset();for(let i=0;i<30;i++)qa.paint(1/60);const lone={counts:__q.take(),keys:Object.getOwnPropertyNames(qa.avatars)};
  // Duplicate ID, exact freshness edge, missing parent and replaced roster.
  const checks=[];
  function paintIDs(){qa.paint(1/60);return Object.getOwnPropertyNames(qa.avatars).sort()}
  __q.clearAvatars();qa.avatars[id(200)]=avatar(id(200));qa.avatars[id(201)]=avatar(id(201));qa.avatars[id(202)]=avatar(id(202));
  NET.remote={1:peer(1,id(200),__q.now-2000),2:peer(2,id(200),__q.now-1999),3:peer(3,id(201),__q.now-2000),4:peer(4,id(202),__q.now,true,false)};
  checks.push(paintIDs());if(qa.avatars[id(200)]||!qa.avatars[id(201)]||!qa.avatars[id(202)])throw Error('duplicate / boundary');
  NET.remote={1:peer(1,id(201),__q.now-1999)};checks.push(paintIDs());if(qa.avatars[id(201)])throw Error('stale index after roster replacement');
  // Fill the 18-person cap; two attempts: one replaces the same farthest
  // avatar, one is refused. Same keys and positions, one less hypot each.
  __q.clearAvatars();NET.remote={};
  for(let i=0;i<18;i++)qa.avatars[id(i+300)]=avatar(id(i+300),10+((i*13)%18),1);
  __q.reset();qa.usePose({i:id(999),x:.1,z:1,c:'sovalye',zone:'town',release:'rel',s:2});
  qa.usePose({i:id(998),x:44,z:0,c:'sovalye',zone:'town',release:'rel',s:2});
  const cap={counts:__q.take(),keys:Object.getOwnPropertyNames(qa.avatars),state:Object.getOwnPropertyNames(qa.avatars).map(k=>[k,qa.avatars[k].x,qa.avatars[k].z])};
  // All state changes and send cadence are real client logic. Compare
  // serialized instance/menu packets after suppressing redundant stringify.
  __q.clearAvatars();__q.now+=100; snapshot();__q.flush();const w0=__q.wire.length;
  Z.kind='dungeon';MODE='play';__q.reset();
  for(let i=0;i<10;i++){__q.now+=400;P.lvl=10+i;qa.send();}
  MODE='title';__q.now+=400;qa.send();
  __q.now+=2601;qa.send();
  const nonTown={counts:__q.take(),wire:__q.wire.slice(w0)};
  // Unusual non-primitive name preserves the base serialization path rather
  // than reusing a first toJSON result. Synthetic only, not a user record.
  snapshot();MODE='play';Z.kind='dungeon';__q.now+=400;
  let calls=0;P.name={toJSON(){return 'fixture-'+(++calls)}};const w1=__q.wire.length;qa.send();const odd={calls,wire:__q.wire.slice(w1)};
  // Actual underlying netPS accepts ordered/restarted/legacy data, rejects
  // stale and equal sequences and self. The wrapper must respect those.
  P.name='Hero';Z.kind='town';NET.remote={};const receive=(s,bri,x=1,i=1)=>netPS({}, {i,s,x,z:1,f:0,h:1,n:'Remote',l:4,c:'sovalye',q:'a',zk:'town',bri});
  receive(100,id(800));receive(101,id(801),2);
  receive(100,id(899),99);const stale=[NET.remote[1].s,NET.remote[1].tx,NET.remote[1].brorestId];
  receive(101,id(898),99);const equal=[NET.remote[1].s,NET.remote[1].tx,NET.remote[1].brorestId];
  receive(102,id(802),3);receive(9000,id(803),4);receive(1,id(804),5);
  const restarted=[NET.remote[1].s,NET.remote[1].tx,NET.remote[1].brorestId];
  receive(null,id(805),6);const legacy=[NET.remote[1].s,NET.remote[1].tx,NET.remote[1].brorestId];
  NET.remote[0]={brorestId:id(806)};receive(7,id(897),10,0);const self=NET.remote[0].brorestId;
  // Incomplete scene root should not abort paint and prevent valid later
  // peers from being hidden. The underlying old partyHas already treats
  // missing roots safely; this is the separate suppression loop.
  __q.clearAvatars();NET.remote={1:peer(1,id(500),__q.now-2000),2:peer(2,id(501),__q.now-2000)};
  qa.avatars[id(500)]=avatar(id(500),2,2,__q.now,false);qa.avatars[id(501)]=avatar(id(501));
  let rootError=false;try{qa.paint(1/60)}catch(e){rootError=true;}
  const incomplete={error:rootError,following:[NET.remote[2].rig.root.visible,NET.remote[2].el.style.display],keys:Object.getOwnPropertyNames(qa.avatars)};
  return{frame,empty,lone,checks,cap,nonTown,odd,stale,equal,restarted,legacy,self,incomplete};
 });
 await page.close();A.deepEqual(errors,[]);return out;
}
// Native raw paint+local-FX timing without getter or allocation probes.
// Two identical pages, warm, alternate A/B then B/A; no scene render, no physical FPS.
async function timingPage(browser,src){
 const page=await browser.newPage();await page.route('**/*',r=>r.request().url().startsWith('https://brorest.test/')?r.fulfill({body:'<meta name="km-release" content="rel">',contentType:'text/html'}):r.abort());await page.goto('https://brorest.test/');
 await page.evaluate(()=>{
  let clock=1000,frames=[];const realNow=performance.now.bind(performance);
  Object.defineProperty(performance,'now',{value:()=>clock});window.requestAnimationFrame=f=>{frames.push(f);return frames.length};window.setInterval=()=>1;window.clearInterval=()=>{};
  window.WebSocket=class extends EventTarget{constructor(){super();this.readyState=1;this.bufferedAmount=0;}send(){}close(){this.readyState=3;this.dispatchEvent(new Event('close'))}};
  Object.assign(window,{CLASSES:{sovalye:{n:'Knight'}},T16:(a,b)=>a,MODE:'play',P:{name:'Hero',cls:'sovalye',lvl:4,x:0,z:0,hp:100,face:0,eq:{},rig:{yaw:{rotation:{y:0}},root:{position:{y:0}}}},Z:{kind:'town'},ST:{maxHp:100},SET:{},NET:{remote:{},peers:[],pid:0},XTICK:[],AshSync:{within:(d,v)=>d<=(v?55:45),source:()=>({mt:[1,2,3]}),localFx(){}},netLook:()=>({}),zoneKey:()=> 'town',hubOpen26(){},bcast(){},netPS(){},brorestDrop:(id,a)=>delete a[id],brorestReceive(){},brorestRender(){}});
  const id=n=>n.toString(16).padStart(8,'0')+'-0000-0000-0000-000000000000';
  window.__benchInit=(na,np)=>{for(const k in qa.avatars)delete qa.avatars[k];NET.remote={};for(let i=0;i<na;i++)qa.avatars[id(i+100)]={i:id(i+100),x:i*.4,z:2,tx:i*.4,tz:2,t:clock,s:1,rig:{root:{visible:true}}};for(let i=0;i<np;i++)NET.remote[i+1]={i:i+1,brorestId:id(i+600),zk:'town',t:clock,rig:{root:{visible:true,parent:{}}}};};
  window.__benchTime=n=>{const start=realNow();for(let i=0;i<n;i++){XTICK[0](1/60);qa.paint(1/60);}return realNow()-start;};
  window.__benchConnect=()=>{qa.receive({currentTarget:qa.pending,data:JSON.stringify({k:'snapshot',i:id(1),rows:[],poses:[]})});for(const f of frames.splice(0))f(clock);};
 });
 await page.addScriptTag({content:expose(src)});await page.evaluate(()=>__benchConnect());return page;
}
async function benchmark(browser){
 const pages=[await timingPage(browser,old),await timingPage(browser,next)],out={};
 try{for(const [label,na,np] of [['empty',0,0],['lone',1,1],['small',3,1],['normal',8,2],['full',18,3]]){
  for(const p of pages){await p.evaluate(([a,b])=>__benchInit(a,b),[na,np]);await p.evaluate(()=>__benchTime(10000));}
  const samples=[[],[]],n=20000;
  for(let i=0;i<12;i++)for(const idx of i%2?[1,0]:[0,1])samples[idx].push(await pages[idx].evaluate(n=>__benchTime(n),n));
  out[label]={avatars:na,peers:np,ticks:n,samples,medians:samples.map(s=>{const a=s.slice().sort((a,b)=>a-b);return(a[5]+a[6])/2;})};
 }return out;}finally{for(const p of pages)await p.close();}
}
(async()=>{const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||undefined,args:['--no-sandbox']});try{
 const a=await run(browser,old),b=await run(browser,next);
 for(const k of ['keys','remote','fx'])A.deepEqual(a.frame[k],b.frame[k]);
 A.deepEqual(a.checks,b.checks);A.deepEqual(a.empty.keys,b.empty.keys);A.deepEqual(a.lone.keys,b.lone.keys);A.equal(a.empty.counts.ids,b.empty.counts.ids);A.equal(a.lone.counts.ids,b.lone.counts.ids);
 A.deepEqual(a.cap.keys,b.cap.keys);A.deepEqual(a.cap.state,b.cap.state);
 A.deepEqual(a.nonTown.wire,b.nonTown.wire);A.deepEqual(a.odd,b.odd);
 A.deepEqual(a.restarted,b.restarted);A.deepEqual(a.legacy,b.legacy);
 A.equal(a.frame.counts.values,240);A.equal(b.frame.counts.values,0);
 A.equal(a.frame.counts.keys,120);A.equal(b.frame.counts.keys,0);
 A.ok(a.frame.counts.ids>b.frame.counts.ids);A.equal(a.frame.counts.vis,120);A.equal(b.frame.counts.vis,1);A.equal(a.frame.counts.display,120);A.equal(b.frame.counts.display,1);
 A.equal(a.cap.counts.hypot-b.cap.counts.hypot,2);
 A.equal(a.nonTown.counts.json-b.nonTown.counts.json,a.nonTown.wire.length);
 const id=n=>n.toString(16).padStart(8,'0')+'-0000-0000-0000-000000000000';
 A.deepEqual(a.stale,[101,2,id(899)]);A.deepEqual(b.stale,[101,2,id(801)]);A.deepEqual(a.equal,[101,2,id(898)]);A.deepEqual(b.equal,[101,2,id(801)]);
 A.equal(a.self,id(897));A.equal(b.self,id(806));
 A.equal(a.incomplete.error,true);A.equal(b.incomplete.error,false);A.deepEqual(b.incomplete.following,[false,'none']);A.deepEqual(a.incomplete.keys,b.incomplete.keys);
 console.log(JSON.stringify({frame:{ticks:120,objectValues:[a.frame.counts.values,b.frame.counts.values],avatarKeys:[a.frame.counts.keys,b.frame.counts.keys],partyIDReads:[a.frame.counts.ids,b.frame.counts.ids],rigVisibleWrites:[a.frame.counts.vis,b.frame.counts.vis],domDisplayWrites:[a.frame.counts.display,b.frame.counts.display],fx:[a.frame.fx,b.frame.fx],exact:true,emptyPartyReads:[a.empty.counts.ids,b.empty.counts.ids],lonePartyReads:[a.lone.counts.ids,b.lone.counts.ids]},cap:{hypots:[a.cap.counts.hypot,b.cap.counts.hypot],exactEvictions:true},nonTown:{signatureAndWireJSON:[a.nonTown.counts.json,b.nonTown.counts.json],wirePackets:b.nonTown.wire.length,exact:true},quality:{stale:[a.stale,b.stale],equal:[a.equal,b.equal],restartExact:true,legacyExact:true,self:[a.self,b.self],incompleteRoot:[a.incomplete,b.incomplete],duplicateAndBoundaryExact:true}},null,2));
 if(process.env.P45_BENCH==='1')console.log('TIMING_SOFTWARE_ONLY '+JSON.stringify(await benchmark(browser)));
 }finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
