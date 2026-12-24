/* Native Chromium DOM and packet bytes, locally controlled RTC promises only. */
const fs=require('fs'),cp=require('child_process'),A=require('assert/strict'),{chromium}=require('playwright'),path=require('path');
const root=path.resolve(__dirname,'../..'),base=process.env.P45_NET_BASE||'a5c50aeddca8cf3f1e1c171bc726585519ccce93';
const names=['src/js/ag/12b_room.js','src/js/ag/12c_party.js','src/js/oynanis/99zzzzzzzzzzz_rk18.js','src/js/ag/97_net10.js'];
const both=[names.map(n=>cp.execFileSync('git',['show',base+':'+n],{cwd:root,encoding:'utf8'})),names.map(n=>fs.readFileSync(path.join(root,n),'utf8'))];
const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);A.ok(i>=0&&j>i,a);return s.slice(i,j)};
const packs=both.map(([room,party,rank,lateRTC])=>[room,cut(party,'let PF_T=','/* ---- harita işaretleri'),cut(rank,'const RK18=','/* ---- CSS ---- */').replace('function remDp18(r){','function remDp18(r){rankCounter();')+cut(rank,rank.includes('{const _pf=partyFrames,')?'{const _pf=partyFrames,':'{const _pf=partyFrames;','/* ---- (18) paylaşım'),cut(lateRTC,'p2pWire=function','{const _sp=sendP;')]);
(async()=>{const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||undefined,args:['--no-sandbox']});try{
 const page=await browser.newPage();const results=await page.evaluate(async packs=>{
  async function run([room,party,rank,lateRTC]){
   let lengths=0,alloc=0,encoded=0,wire=[],marks=[],timers=[],now=1000,rankReads=0,htmlWrites=0,rankWrites=0;
   const root=document.createElement('div');root.id='hud';document.body.append(root);
   const lookup=s=>document.querySelector(s),native=Uint8Array;
   class CountArray extends native{constructor(...a){super(...a);alloc++;}}
   class Enc extends TextEncoder{encode(s){encoded++;return super.encode(s)}}
   class WS{constructor(){this.readyState=1}send(x){wire.push(Array.from(x))}close(){this.readyState=3}}
   const peer={cid:'x',pid:1,open:true,last:0,pc:null,mq:1};
   const state={marks,NET:{on:true,host:true,room:'TEST',peers:[peer],remote:{},pid:0},P:{name:'S',x:0,z:0},NETUI:{},window:{},location:{search:''},TextEncoder:Enc,TextDecoder,Uint8Array:CountArray,WebSocket:WS,performance:{now:()=>now},CLASSES:{cadi:{rc:'#abc'},sovalye:{rc:'#def'}},EMBLEM:{cadi:'<circle/>',sovalye:'<path/>'},$:lookup,zoneKey:()=> 'f12:a',esc:s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),isP2P10:p=>!!p?.p2p,PERSIST:[],dpX17:()=>({all:20}),rankCounter:()=>rankReads++,msg:s=>marks.push(['message',s]),renderPanelIf:s=>marks.push(['panel',s]),netRecv:(p,m)=>marks.push(['receive',m]),onPeerOpen:()=>{},netLeave:()=>marks.push(['leave']),roomLost:()=>{},ICE:[],
    setInterval:fn=>{timers.push(fn);return timers.length},clearInterval:()=>{},clearTimeout:()=>{},setTimeout:fn=>{timers.push(fn);return timers.length},waitIce:()=>Promise.resolve()};
   // Exercise real P2P function bodies. Override only network I/O and clocks.
   let pcs=[],rejectOffer=false;
   class PC{constructor(){this.localDescription={sdp:'sdp'+pcs.length};this.id=pcs.length;pcs.push(this);this.offer=new Promise((res,rej)=>{this.resolve=res;this.reject=rej;});}createDataChannel(label){return {label,readyState:'open'}}createOffer(){return this.offer}createAnswer(){return Promise.resolve({})}setLocalDescription(){return Promise.resolve()}setRemoteDescription(){return Promise.resolve()}close(){}}
   state.window.RTCPeerConnection=PC;
   const names=Object.keys(state);const api=Function(...names,'let NETUIx;'+room.replace('function mqLen(n){','function mqLen(n){countLen();')+'\n'+party+'\n'+rank+'\n'+lateRTC+'\nreturn {MQ,mqPkt,mqPub,p2pDC,p2pWire,p2pOffer,p2pRecv,partyFrames,roomJoin,setJoin:()=>{mqConnect=async()=>0;mqPub=(t,s)=>marks.push(["pub",t,s]);}};')(...Object.values(state));
   // The Native source sees this counter as a global; reset before each fixture.
   globalThis.countLen=()=>lengths++;api.MQ.ws=new WS;api.MQ.ok=true;
   for(const n of [0,1,125,126,127,128,16383,16384])api.MQ.ws.send(api.mqPkt(0x10,new native(n)));
   const generic={lengths,alloc};lengths=alloc=0;for(const n of [0,1,123,124,125,126,127,128,16380,16383,16384])api.mqPub('ç/𐐀',n%2?'ç'.repeat(n):'A'.repeat(n));
   const pub={lengths,alloc,encoded},bytes=wire.slice();wire=[];
   // Real DOM: identical serialized HUD and rank labels at every step including rebuild.
   const d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML'),insert=Element.prototype.insertAdjacentHTML;
   Object.defineProperty(Element.prototype,'innerHTML',{...d,set(v){if(this.id==='pfrm')htmlWrites++;return d.set.call(this,v)}});
   Element.prototype.insertAdjacentHTML=function(...args){if(this.className==='pfi')rankWrites++;return insert.apply(this,args)};
   const mk=(i)=>({i,cls:i%2?'cadi':'sovalye',name:'Gezgin '+i,lvl:8,alive:true,hp:.9,x:i,z:0,zk:'f12:a',dp18:[300+i*100,55+i,0,0]});
   state.NET.remote={1:mk(1),2:mk(2),3:mk(3),4:mk(4)};state.NET.peers=[peer,{pid:2,open:true,ping:220},{pid:3,open:true,ping:85,p2p:true}];const html=[];
   try{for(let i=0;i<120;i++){if(i===40)state.NET.remote[2].dp18=[1500,71,3,2];if(i===60)delete state.NET.remote[1].dp18;if(i===80)state.NET.remote[3].hp=.6;if(i===90){lookup('#pfrm').remove();}if(i===100){state.NET.remote={};}if(i===112){state.NET.remote={1:mk(1),2:mk(2),3:mk(3)};}api.partyFrames(.25);const el=lookup('#pfrm');html.push(el?el.outerHTML:'');}}finally{Object.defineProperty(Element.prototype,'innerHTML',d);Element.prototype.insertAdjacentHTML=insert;}
   const hud={rankReads,htmlWrites,rankWrites};root.remove();
   // Old channel event after new channel/pc, old SDP after a successor, old rejected offer cannot erase successor.
   const rel={label:'rel'},rel2={label:'rel'},pc1={};state.NET.remote={};state.NET.peers=[peer];peer.pc=pc1;api.p2pDC(peer,rel);peer.pc={};api.p2pDC(peer,rel2);
   marks.length=0;rel.onopen();rel.onmessage({data:'{"k":"old"}'});rel2.onopen();rel2.onmessage({data:'{"k":"new"}'});const channel=marks.slice();
   peer.pc=null;const first=api.p2pOffer(peer),old=pcs.at(-1);peer.pc=null;const next=api.p2pOffer(peer),newer=pcs.at(-1);old.resolve({});await first;newer.resolve({});await next;const staleOffer=wire.slice();wire=[];
   peer.pc=null;const f=api.p2pOffer(peer),bad=pcs.at(-1);peer.pc=null;const live=api.p2pOffer(peer),good=pcs.at(-1);bad.reject(Error('retired'));await f;const currentKept=peer.pc===good;good.resolve({});await live;
   // Retired accepted ICE channel must not replace a subsequent direct channel.
   peer.pc=null;await api.p2pRecv(peer,{t:'o',s:'offer'});const ans=pcs.at(-1);peer.pc={};const nrel={label:'rel'};api.p2pDC(peer,nrel);ans.ondatachannel({channel:{label:'rel'}});const answerKept=peer.rel===nrel;
   // Exercise actual late 97_net10 override: replaced PC close does not clear the successor;
   // an active disconnect still waits 4 seconds and falls back to relay. Detached PC events do not announce.
   const oldPC={connectionState:'connected',close(){}},newPC={connectionState:'connected',close(){}};api.p2pWire(peer,oldPC);api.p2pWire(peer,newPC);
   oldPC.connectionState='failed';oldPC.onconnectionstatechange();const existingGuard=peer.pc===newPC;
   newPC.connectionState='disconnected';newPC.onconnectionstatechange();const grace=peer.pc===newPC&&!!peer.dcT10;timers.at(-1)();const fallback=peer.pc===null&&peer.p2p===false;
   const detached={connectionState:'connected',close(){}};api.p2pWire(peer,detached);state.NET.peers=[];marks.length=0;detached.onconnectionstatechange();const detachedNotice=marks.length;
   api.setJoin();state.NET.on=false;await api.roomJoin('ABCD1');const tick=timers.at(-1);state.NET.on=true;state.NET.room='NEW1';state.NET.peers=[{pid:0,open:false}];marks.length=0;for(let i=0;i<12;i++)tick();const oldTimer=marks.slice();
   delete globalThis.countLen;return {generic,pub,bytes,hud,html,channel,staleOffer,currentKept,answerKept,oldTimer,existingGuard,grace,fallback,detachedNotice};
  }
  return [await run(packs[0]),await run(packs[1])];
 },packs);
 const [a,b]=results;A.deepEqual(a.bytes,b.bytes);A.deepEqual(a.html,b.html);A.equal(a.generic.lengths,16);A.equal(b.generic.lengths,8);A.ok(a.pub.alloc>b.pub.alloc);A.ok(a.hud.rankWrites>b.hud.rankWrites);A.ok(a.hud.htmlWrites>b.hud.htmlWrites);A.ok(a.hud.rankReads>b.hud.rankReads);A.equal(b.channel.filter(x=>x[0]==='receive').length,1);A.equal(a.channel.filter(x=>x[0]==='receive').length,2);A.equal(b.staleOffer.length,1);A.equal(a.staleOffer.length,2);A.equal(a.currentKept,false);A.equal(b.currentKept,true);A.equal(a.answerKept,false);A.equal(b.answerKept,true);A.ok(a.oldTimer.length);A.equal(b.oldTimer.length,0);A.ok(a.existingGuard&&b.existingGuard&&a.grace&&b.grace&&a.fallback&&b.fallback);A.equal(a.detachedNotice,1);A.equal(b.detachedNotice,0);
 console.log(JSON.stringify({exactWire:a.bytes.length,exactHUD:a.html.length,generic:[a.generic,b.generic],pub:[a.pub,b.pub],hud:[a.hud,b.hud],staleData:[a.channel,b.channel],staleOffer:[a.staleOffer.length,b.staleOffer.length],currentKept:[a.currentKept,b.currentKept],answerKept:[a.answerKept,b.answerKept],staleTimer:[a.oldTimer.length,b.oldTimer.length],existingPCGuard:[a.existingGuard,b.existingGuard],disconnectGrace:[a.grace,b.grace],relayFallback:[a.fallback,b.fallback],detachedNotice:[a.detachedNotice,b.detachedNotice]}));
 }finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
