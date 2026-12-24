/* Native Chromium Brorest open roster, inbound row and exact town gear wire. No real service. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),A=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),p='ops/cloudflare/account/brorest-game.js',base=process.env.P45_BROREST_BASE||'a5c50aeddca8cf3f1e1c171bc726585519ccce93';
const old=cp.execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8'}),next=fs.readFileSync(path.join(root,p),'utf8');
const expose=src=>src.replace(/}\s*$/,'window.qa={redraw,setRow,receive,send,roster,get pending(){return pending},get socket(){return socket}};}');
async function run(b,src){const page=await b.newPage();let errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route('**/*',r=>r.request().url().startsWith('https://brorest.test/')?r.fulfill({body:'<meta name="km-release" content="rel">',contentType:'text/html'}):r.abort());await page.goto('https://brorest.test/');
 await page.evaluate(()=>{
  let now=1000,lang='tr',frames=[],wire=[];const rawNow=performance.now.bind(performance);Object.defineProperty(performance,'now',{value:()=>now});
  window.requestAnimationFrame=f=>{frames.push(f);return frames.length};window.setInterval=()=>1;window.clearInterval=()=>{};window.setTimeout=()=>1;
  window.WebSocket=class extends EventTarget{constructor(){super();this.readyState=1;this.bufferedAmount=0}send(s){wire.push(s)}close(){this.readyState=3;this.dispatchEvent(new Event('close'))}};
  Object.assign(window,{CLASSES:{sovalye:{n:'Şövalye'},cadi:{n:'Cadı'}},T16:(a,b)=>lang==='tr'?a:b,MODE:'play', P:{name:'Oyuncu',cls:'sovalye',lvl:4,x:5,z:5,hp:100,eq:{},rig:{yaw:{rotation:{y:0}},root:{position:{y:0}}}},Z:{kind:'town'},ST:{maxHp:100},SET:{},NET:{remote:{},peers:[],pid:0},XTICK:[],AshSync:{within:d=>d<100,source:()=>({mt:[1,2,3]}),localFx(){}},netLook:()=>({wm:'sword'}),zoneKey:()=> 'town',hubOpen26(){},bcast(){},netPS(){},brorestDrop(){},brorestReceive(){},brorestRender(){}});
  const nat={sort:Array.prototype.sort,reduce:Array.prototype.reduce,slice:String.prototype.slice,integer:Number.isInteger,json:JSON.stringify,values:Map.prototype.values};let c;
  window.__q={set now(v){now=v},get now(){return now},set lang(v){lang=v},wire,flush(){for(const f of frames.splice(0))f(now)},nativeJSON:nat.json,rawNow,
   instrument(){c={sort:0,reduce:0,slice:0,integer:0,json:0,values:0};Array.prototype.sort=function(...a){if(this.length&&this[0]?.zone)c.sort++;return nat.sort.apply(this,a)};Array.prototype.reduce=function(...a){if(this.length===7&&this[0]==='armor'&&this[6]==='amulet')c.reduce++;return nat.reduce.apply(this,a)};String.prototype.slice=function(...a){if(a[0]===0&&a[1]===64)c.slice++;return nat.slice.apply(this,a)};Number.isInteger=v=>{c.integer++;return nat.integer(v)};JSON.stringify=(...a)=>{if(Array.isArray(a[0])&&a[0].length===3&&typeof a[0][0]==='boolean')c.json++;return nat.json(...a)};Map.prototype.values=function(){if(window.qa&&this===qa.roster)c.values++;return nat.values.call(this)};},
   stop(){Array.prototype.sort=nat.sort;Array.prototype.reduce=nat.reduce;String.prototype.slice=nat.slice;Number.isInteger=nat.integer;JSON.stringify=nat.json;Map.prototype.values=nat.values;return {...c}}};
 });await page.addScriptTag({content:expose(src)});
 const r=await page.evaluate(()=>{
  const id=n=>n.toString(16).padStart(8,'0')+'-0000-0000-0000-000000000000';
  const rows=Array.from({length:40},(_,k)=>({i:id(k+2),n:['Ömer ','Çağ','Işık ','İsa '][k%4]+k,c:k%2?'cadi':'sovalye',l:k+1,zone:['town','instance','menu'][k%3]}));
  const receive=m=>qa.receive({currentTarget:qa.pending||qa.socket,data:__q.nativeJSON(m)}),snapshot=L=>receive({k:'snapshot',i:id(1),rows:L,poses:[]});snapshot(rows);__q.flush();document.getElementById('kmBrorestToggle').click();
  const list=document.getElementById('kmBrorestPlayers'),search=list.querySelector('input'),scope=list.querySelector('select');
  const visible=()=>document.getElementById('kmBrorestRoster').outerHTML;
  __q.instrument();for(let i=0;i<100;i++)qa.redraw();const open=__q.stop(),html=[visible()];
  const poll=()=>{qa.redraw();html.push(visible())};
  for(const q of ['','omer','cadı','ışık','NO MATCH','']){search.value=q;poll();scope.value='town';poll();scope.value='all';poll()}
  const next={...rows[3],zone:'town',n:'Şule',l:9};receive({k:'person',q:next});poll();receive({k:'gone',i:rows[5].i});poll();
  P.lvl=5;poll();P.name='Başka';poll();__q.lang='en';CLASSES.cadi.n='Witch';CLASSES.sovalye.n='Knight';poll();search.value='witch';poll();
  // A class label may change under a same-language dictionary; filter must not be stale.
  CLASSES.cadi.n='Warden';poll();search.value='';poll();SET.detailedHUDAsh=true;Z.kind='dungeon';poll();MODE='title';poll();MODE='play';Z.kind='town';poll();
  snapshot(rows.slice(0,3));poll();snapshot(rows.slice(0,3));poll();snapshot([]);poll();
  snapshot(rows);__q.flush();__q.instrument();let results=[];for(let i=0;i<400;i++)results.push(qa.setRow(rows[i%40]));const incoming=__q.stop();const malformed={...rows[0],n:'x'.repeat(100),c:'constructor',l:1000};results.push(qa.setRow(malformed),qa.setRow(malformed));const roster=Array.from(qa.roster.entries());
  __q.wire.length=0;__q.instrument();for(let i=0;i<128;i++){if(i%20===0)receive({k:"person",q:rows[1]});P.eq={};for(const [n,k] of ['armor','helm','gloves','boots','weapon','belt','amulet'].entries())if(i&(1<<n))P.eq[k]={il:i%4===1?1:2,rar:0};P.x+=.1;__q.now+=150;qa.send()}const gear=__q.stop(),wire=__q.wire.slice();
  // Raw warmed native JS/DOM stable draws: no instrumentation and no GPU claims.
  const times={},time=__q.rawNow;search.value='';scope.value='all';for(const n of [0,3,12,40]){snapshot(rows.slice(0,n));qa.redraw();for(let i=0;i<200;i++)qa.redraw();let a=[];for(let j=0;j<5;j++){const t=time();for(let i=0;i<1000;i++)qa.redraw();a.push(time()-t)}times[n]=a;}
  const rowTimes={};for(const n of [3,40]){snapshot(rows.slice(0,n));for(let i=0;i<5000;i++)qa.setRow(rows[i%n]);const a=[];for(let j=0;j<7;j++){const t=time();for(let i=0;i<30000;i++)qa.setRow(rows[i%n]);a.push(time()-t)}rowTimes[n]=a;}
  return{open,incoming,gear,html,roster,results,wire,times,rowTimes};
 });A.deepEqual(errors,[]);await page.close();return r;}
(async()=>{const b=await chromium.launch({executablePath:process.env.KM_CHROMIUM||undefined,args:['--no-sandbox']});try{const a=await run(b,old),c=await run(b,next);A.deepEqual(a.html,c.html);A.deepEqual(a.roster,c.roster);A.deepEqual(a.results,c.results);A.deepEqual(a.wire,c.wire);A.equal(a.open.sort,100);A.equal(c.open.sort,0);A.equal(a.open.json,100);A.equal(c.open.json,0);A.equal(a.incoming.slice,400);A.equal(c.incoming.slice,400);A.equal(a.gear.reduce,128);A.equal(c.gear.reduce,0);console.log(JSON.stringify({html:a.html.length,wire:a.wire.length,rows:a.roster.length,open:[a.open,c.open],incoming:[a.incoming,c.incoming],gear:[a.gear,c.gear],medianRaw:Object.fromEntries(Object.keys(a.times).map(k=>[k,[a.times[k].sort((a,b)=>a-b)[2],c.times[k].sort((a,b)=>a-b)[2]]])),rowMedianRaw:Object.fromEntries(Object.keys(a.rowTimes).map(k=>[k,[a.rowTimes[k].sort((a,b)=>a-b)[3],c.rowTimes[k].sort((a,b)=>a-b)[3]]]))}));}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
