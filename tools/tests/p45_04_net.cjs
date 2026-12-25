const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process'),A=require('node:assert/strict');
const BASE='b512585f8d8863bfd924a645886d96d63821fcc1', paths=['86_net10','97_net10','99zzzzzzzzzz_net18'].map(x=>'src/js/ag/'+x+'.js');
const old=paths.map(p=>cp.execFileSync('git',['show',BASE+':'+p],{encoding:'utf8'})),next=paths.map(p=>fs.readFileSync(p,'utf8'));
const sel=(s,a,b)=>{let i=s.indexOf(a),j=s.indexOf(b,i);A.ok(i>=0&&j>i);return s.slice(i,j)};
const pack=s=>[sel(s[0],'{let arh10=null;','/* maç sonu özeti'),sel(s[0],'/* isim yanında bağlantı noktası */','/* ağ hataları'),sel(s[1],'p2pWire=function','{const _sp=sendP;'),sel(s[1],'mkPeer=function','/* --- PvP gecikme'),s[2]];
(async()=>{const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM,args:['--no-sandbox']});try{
const page=await browser.newPage();const result=await page.evaluate(([a,b])=>{
 const run=src=>{let zoneReads=0,findReads=0,arrays=0,mapAllocs=0,now=100,seq=0,timers=new Map(),tick=[],closed=0,peerGoneCalls=0;
 const NativeMap=Map;class CountMap extends NativeMap{constructor(...a){super(...a);mapAllocs++}}
 const fakePerformance={now:()=>now},setTimeout=(f,d)=>{timers.set(++seq,f);return seq},clearTimeout=id=>timers.delete(id);
 const peers=[1,2,3].map((pid)=>({get pid(){findReads++;return pid},ping:pid*70}));
 const NET={on:true,host:true,pid:0,remote:Object.fromEntries([1,2,3].map(i=>[i,{i,name:'P'+i,zk:'z',hp:.8,el:document.createElement('div')} ])),peers},P={name:'Host'},ARENA={round:2,score:{Host:1,P1:2}},Z={pvp:true,enemies:[]},esc=x=>x,$=s=>document.querySelector(s),zoneKey=()=>{zoneReads++;return 'z'},XTICK=tick;
 const OriginalValues=Object.values; const origFilter=Array.prototype.filter,origMap=Array.prototype.map;Object.values=function(...a){arrays++;return OriginalValues.apply(this,a)};Array.prototype.filter=function(...a){arrays++;return origFilter.apply(this,a)};Array.prototype.map=function(...a){arrays++;return origMap.apply(this,a)};
 try{eval(src[0]);eval(src[1]);for(let i=0;i<100;i++){tick[0]();tick[1]();}const arena={html:$('#arh10').innerHTML,pings:[...Object.keys(NET.remote)].map(k=>NET.remote[k].el.dataset.pq),zoneReads,findReads,arrays};$('#arh10').remove();
 let p2pWire,mkPeer,renderPanelIf=()=>{},peerGone=()=>peerGoneCalls++,pc=()=>({connectionState:'disconnected',close(){closed++;if(closed<4){this.connectionState='closed';this.onconnectionstatechange()}}});eval(src[2]);eval(src[3]);
 const p={};NET.peers.push(p);/* oyun yalnız oyundaki eşe bakar */const one=pc(),two=pc();p2pWire(p,one);one.onconnectionstatechange();const stale=timers.get(p.dcT10);p2pWire(p,two);two.onconnectionstatechange();const fresh=p.dcT10;one.connectionState='failed';one.onconnectionstatechange();const stalePreserves=timers.has(fresh)&&p.pc===two;stale();two.connectionState='failed';two.onconnectionstatechange();const closeOnce=closed===1&&p.pc===null&&p.p2pF10===1;
 const d=mkPeer(pc());d.pc.onconnectionstatechange();const f=timers.get(d.dcT10);d.pc=pc();f();const directSafe=peerGoneCalls===0;
 // Actual module: keep base receiver stubs inert, inject deterministic time, Map counter.
 const nrun=new Function('NET','P','Z','zoneKey','XTICK','performance','Map','return (()=>{let bcast=()=>{},snapPush=(r,m)=>r.buf.push({t:performance.now(),x:m.x,z:m.z,f:m.f}),snapAt=()=>null,netES=()=>{},puppetStep=()=>0,netHz10=()=>0,isP2P10=()=>false,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,angDiff=(a,b)=>a-b;'+src[4]+';return {snapPush,netES,dly18}})()');
 NET.host=false;Z.enemies=Array.from({length:12},(_,nid)=>({nid}));const n=nrun(NET,P,Z,zoneKey,XTICK,fakePerformance,CountMap);const m0=mapAllocs;
 for(let j=0;j<80;j++){now+=50;n.netES({z:'z',ts:j*50,e:Z.enemies.map(e=>[e.nid,j,2,0,1000,0,0,0,1,2])});}
 const maps=mapAllocs;const snapshots=JSON.stringify(Z.enemies);const r={buf:[]};n.snapPush(r,{ts:0,x:1,z:2,f:0});n.snapPush(r,{ts:Infinity,x:2,z:3,f:0});const playerSafe=r.v18===0&&Number.isFinite(r.buf.at(-1).t);n.netES({z:'z',ts:Infinity,e:[[0,1,1,0]]});const enemySafe=Number.isFinite(Z.enemies[0].nb18.at(-1).t)&&Number.isFinite(NET.es18.off18);
 const c={ia18:30,jit18:2};now=0;n.dly18(c);now=50;c.ia18=200;const delay=n.dly18(c);return{arena,maps,m0,snapshots,stalePreserves,closeOnce,directSafe,playerSafe,enemySafe,delay};
 }finally{Object.values=OriginalValues;Array.prototype.filter=origFilter;Array.prototype.map=origMap;document.body.innerHTML=''}
 };return [run(a),run(b)];},[pack(old),pack(next)]);
const [x,y]=result;A.equal(y.arena.html,x.arena.html);A.deepEqual(y.arena.pings,x.arena.pings);A.equal(y.snapshots,x.snapshots);A.ok(y.arena.zoneReads<x.arena.zoneReads&&y.arena.arrays<x.arena.arrays&&y.arena.findReads===x.arena.findReads);A.equal(x.maps,80);A.equal(y.maps,1);for(const k of ['stalePreserves','closeOnce','directSafe','playerSafe','enemySafe']){A.equal(x[k],false,k+' old');A.equal(y[k],true,k+' new')}A.ok(y.delay>x.delay);delete x.snapshots;delete y.snapshots;console.log(JSON.stringify({old:x,new:y},null,2));}finally{await browser.close()}})();
