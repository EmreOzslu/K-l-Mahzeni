/* Actual source fixtures: delayed socket close, browser lifecycle, bounded sign-in and serial warmup. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const root=path.resolve(__dirname,'../..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),account='ops/cloudflare/account/';
class Node{
 constructor(tag){this.tag=tag;this.children=[];this.style={};this.dataset={};this.hidden=false;this.handlers={};this.attrs={};this.value='';this.textContent='';}
 setAttribute(k,v){this.attrs[k]=String(v);} getAttribute(k){return Object.hasOwn(this.attrs,k)?this.attrs[k]:null;} append(...c){this.children.push(...c);}
 addEventListener(k,f){(this.handlers[k]??=[]).push(f);} fire(k,obj={}){for(const f of this.handlers[k]||[])f(obj);}
 replaceChildren(...c){this.children=c.flatMap(x=>x.tag==='fragment'?x.children:[x]);} get options(){return this.children;}
 contains(e){return this===e||this.children.some(c=>c.contains(e));} focus(){this.focused=true;}
}
function social(){
 class Ws{static items=[];constructor(){this.readyState=1;this.bufferedAmount=0;this.events={};this.sent=[];Ws.items.push(this);}
  addEventListener(k,f){this.events[k]=f;} send(s){this.sent.push(JSON.parse(s));}
  receive(m){this.events.message({currentTarget:this,data:JSON.stringify(m)});}
  close(code,reason){this.readyState=2;this.pendingClose={code,reason};} finishClose(){this.readyState=3;this.events.close?.(this.pendingClose||{});}}
 const doc=new Node('document'),win=new Node('window');doc.body=new Node('body');doc.body.classList={contains:()=>false};
 doc.createElement=x=>new Node(x);doc.createElementNS=(_,x)=>new Node(x);doc.createDocumentFragment=()=>new Node('fragment');
 doc.querySelector=()=>({content:'a'.repeat(40)});doc.hidden=false;
 const nav={onLine:true},intervals=new Map();let id=0,frames=[],now=100;
 const flush=()=>{for(const f of frames.splice(0))f();},locate=(n,key)=>n.id===key?n:n.children.map(x=>locate(x,key)).find(Boolean),str=n=>[n.textContent,...n.children.flatMap(str)];
 const g={network:{remote:{},peers:[]},c:{sovalye:{n:'Ash Knight'},cadi:{n:'Storm Witch'},avci:{n:'Shadow Hunter'},rahip:{n:'Blood Priest'}},s:{maxHp:100},look(){return{};},source(){return {mt:[0,0,0,.2,0]};},
  get time(){return now;},raf:f=>{frames.push(f);return frames.length;},interval:f=>{intervals.set(++id,f);return id;},clear:i=>intervals.delete(i)};
 new Function('document','window','navigator','WebSocket','g',
  'const URL=class{constructor(){this.protocol="https:";}},location={href:"https://game.test/"},performance={now:()=>g.time},requestAnimationFrame=g.raf,setInterval=g.interval,clearInterval=g.clear,T16=(a,b)=>b;\n'+
  'let MODE="play",P={x:1,z:2,cls:"sovalye",name:"Test",lvl:4},Z={kind:"dungeon"};const NET=g.network,CLASSES=g.c,ST=g.s,XTICK=[],AshSync={source:g.source,within:()=>true,localFx(){}},zoneKey=()=>Z.kind,netLook=g.look,brorestDrop=(i,a)=>delete a[i],brorestReceive=()=>{},brorestRender=()=>{},hubOpen26=()=>{};let bcast=()=>{},netPS=()=>{};\n'+read(account+'brorest-game.js'))(doc,win,nav,Ws,g);
 const me='00000000-0000-4000-a000-000000000000',a={i:'00000000-0000-4000-a000-000000000001',zone:'town',n:'Dorn',c:'avci',l:9},b={i:'00000000-0000-4000-a000-000000000002',zone:'town',n:'Kara',c:'rahip',l:9};
 const snapshot=s=>s.receive({k:'snapshot',i:me,rows:[a,b],poses:[]}),badge=locate(doc.body,'kmBrorestToggle'),list=locate(doc.body,'kmBrorestPlayers'),search=list.children[2].children[0],results=list.children[4];
 const ws=Ws.items[0];snapshot(ws);flush();badge.fire('click');assert(str(results).some(s=>s.startsWith('Ash Knight')));assert(str(results).some(s=>s.startsWith('Shadow Hunter')));search.value='hunter';search.fire('input');flush();assert(str(results).includes('Dorn'));assert(!str(results).includes('Kara'));search.value='blood priest';search.fire('input');flush();assert(str(results).includes('Kara'));search.value='';console.log('PASS localized actual class names searchable even four playable classes');
 win.fire('pagehide');assert.equal(intervals.size,0);assert.equal(ws.readyState,2);
 win.fire('pageshow',{persisted:true});assert.equal(Ws.items.length,2);const resumed=Ws.items[1];snapshot(resumed);flush();assert.match(badge.attrs['aria-label'],/3 online/);ws.finishClose();flush();assert.match(badge.attrs['aria-label'],/3 online/);console.log('PASS bfcache immediately reconnects, old delayed close cannot clobber verified socket');
 win.fire('pageshow',{persisted:true});win.fire('pageshow',{persisted:true});assert.equal(intervals.size,1);assert.equal(Ws.items.length,2);console.log('PASS repeated pageshow has one send interval and one socket');
 nav.onLine=false;win.fire('offline');flush();assert.match(badge.attrs['aria-label'],/Offline/);nav.onLine=true;win.fire('online');assert.equal(Ws.items.length,3);const returned=Ws.items[2];snapshot(returned);flush();resumed.finishClose();flush();assert.match(badge.attrs['aria-label'],/3 online/);console.log('PASS transient offline→online before socket close, fresh snapshot wins');
}
async function http(){
 const src=read(account+'signin.mjs'),code=src.slice(src.indexOf('async function json('),src.indexOf('\nconst post='));
 let cancel,cleared=false;
 const ctx=vm.createContext({AbortController,setTimeout:f=>{cancel=f;return 1;},clearTimeout:()=>{cleared=true;},fetch:async(_url,{signal})=>({ok:true,json:()=>new Promise((_,reject)=>{signal.addEventListener('abort',()=>reject(Error('timeout')));})})});
 const json=vm.runInContext(code+'\njson',ctx),p=json('/api/account');await new Promise(r=>setImmediate(r));assert.equal(cleared,false);cancel();await assert.rejects(p,/yanıt gecikti/);assert.equal(cleared,true);console.log('PASS timeout covers response body, not only headers');
 for(const malformed of [null,[],false]){ctx.fetch=async()=>({ok:true,json:async()=>malformed});await assert.rejects(json('/api/account'),/geçerli yanıt/);}
 ctx.fetch=async()=>({ok:true,json:async()=>{throw Error('broken');}});await assert.rejects(json('/api/account'),/geçerli yanıt/);
 ctx.fetch=async()=>({ok:false,status:401,json:async()=>{throw Error('broken');}});await assert.rejects(json('/api/account'),e=>e.http===401);console.log('PASS malformed success is visible failure; malformed 401 still remains unauthorized');
}
async function loader(){
 let frames=[],micro=[],timers=new Map(),id=0,now=100,active=0,maxActive=0,calls=0,commits=0,resolve=[],damage=0;
 const e=()=>({hidden:true,textContent:'',style:{removeProperty(){},setProperty(){}},setAttribute(){},focus(){},dataset:{}});
 const status={textContent:''},node=()=>{const cc=Array.from({length:5},e);cc[4].lastElementChild=e();return {...e(),lastElementChild:{children:cc},querySelector:()=>status};};
 const doc={hidden:false,createElement:node,body:{append(){}},querySelector:()=>null,addEventListener(k,f){if(k==='visibilitychange')this.vis=f;}};
 const ctx=vm.createContext({console,document:doc,MODE:'play',P:{x:0,z:0},Z:{kind:'town'},DZ:{floor:1},NET:{on:false},TOWN:null,GFX69:{lost:false},FGOV:{grace:0},SET:{},last:0,ACTS:[{n:'Crypt'}],FLOORS_PER_ACT:50,MAXFLOOR:50,SLOT:0,INP:{},IBUF:{i:9},K21:{go:0,cinOn:false,cx:0,cz:0,cage:{},desc:null},T16:a=>a,landscapeBlock87:()=>false,clamp:(x,a,b)=>Math.max(a,Math.min(x,b)),floorAct:()=>0,floorFF:f=>f,Image:class{},IN27:{on:false},PRO10:{on:false},SHIP176:{active:false},loop(){},enemyHitPlayer(){damage++;},pwarp(fn){fn();},goTown(){},returnToDungeon(){},enterFloor(){commits++;},releaseGfx69(){},performance:{now:()=>now},addEventListener(){},msg(){},render(){},queueMicrotask:x=>micro.push(x),requestAnimationFrame:x=>frames.push(x),setTimeout:(x,n)=>{timers.set(++id,{x,at:now+n});return id;},clearTimeout:i=>timers.delete(i)});
 ctx.TOWN=ctx.Z;vm.runInContext(read('src/js/x/297_yukleme.js'),ctx);const prep={metin(){},bitti(){},dokun(){},isle(q,valid){calls++;active++;maxActive=Math.max(active,maxActive);return new Promise(r=>resolve.push(()=>{active--;r(valid());}));}};
 ctx.prep=prep;vm.runInContext('HAZIR297.kur(prep)',ctx);
 const ticks=async(n=12)=>{for(let i=0;i<n;i++){now+=16;for(const f of frames.splice(0))f(now);for(const [key,t] of timers)if(t.at<=now){timers.delete(key);t.x();}await new Promise(r=>setImmediate(r));}};
 ctx.enterFloor(1);for(const f of micro.splice(0))f();await ticks();assert.equal(calls,1);assert.equal(commits,1);
 doc.hidden=true;doc.vis();doc.hidden=false;doc.vis();await ticks();assert.equal(calls,1);ctx.enemyHitPlayer();assert.equal(damage,0);
 resolve.shift()();await ticks();assert.equal(calls,2);assert.equal(maxActive,1);assert.equal(commits,1);resolve.shift()();await ticks(180);ctx.enemyHitPlayer();assert.equal(damage,1);
 ctx.enterFloor(2);for(const f of micro.splice(0))f();await ticks();assert.equal(calls,3);assert.equal(commits,2);
 ctx.GFX69.lost=true;ctx.loop(now);ctx.GFX69.lost=false;ctx.enterFloor(3);for(const f of micro.splice(0))f();await ticks();assert.equal(commits,2);assert.equal(calls,3);
 resolve.shift()();await ticks();assert.equal(commits,3);assert.equal(calls,4);assert.equal(maxActive,1);resolve.shift()();await ticks(180);
 console.log('PASS visible resume/new zone waits for prior warmup cleanup, max concurrent warmup=1, transition commits once and normal input/damage after cover');
}
async function browser(){
 if(!process.argv.includes('--browser'))return;
 const {chromium}=require('playwright'),exe=process.env.KM_CHROMIUM||'/usr/bin/chromium';
 const browser=await chromium.launch({executablePath:exe,args:['--no-sandbox']});
 try{
  const context=await browser.newContext({viewport:{width:851,height:393}});const page=await context.newPage();let mode='sdk-fail',visits=0,post=0;
  await page.route('**/*',async route=>{const r=route.request(),u=new URL(r.url());if(r.method()!=='GET')post++;
   if(u.hostname==='www.gstatic.com'){
    if(mode==='sdk-fail')return route.abort();
    if(mode==='sdk-hang')await new Promise(r=>setTimeout(r,500));
    const body=u.pathname.endsWith('firebase-app.js')?'export const initializeApp=()=>({})':'export const inMemoryPersistence={},browserPopupRedirectResolver={};export const initializeAuth=()=>({})';
    return route.fulfill({contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'},body});
   }
   if(u.pathname==='/signin.html'||u.pathname==='/yonetim'){visits++;return route.fulfill({contentType:'text/html',body:read(account+'signin.html')});}
   if(u.pathname==='/signin.mjs')return route.fulfill({contentType:'text/javascript',body:read(account+'signin.mjs')});
   if(u.pathname==='/signin.css'){let css='[hidden]{display:none!important}';try{css=read(account+'signin.css');}catch{}return route.fulfill({contentType:'text/css',body:css});}
   if(u.pathname==='/api/account')return route.fulfill({status:mode==='account-bad'?200:mode==='owner-down'?503:401,contentType:'application/json',body:mode==='account-bad'?'{}':'{"error":"unavailable"}'});
   if(u.pathname==='/api/auth/config')return route.fulfill({contentType:'application/json',body:JSON.stringify({googleEnabled:mode!=='disabled',apiKey:'test'})});
   return route.fulfill({status:404,body:''});
  });
  await page.goto('http://127.0.0.1:8765/signin.html?apply=google');await page.locator('#authRetry').waitFor();assert.match(await page.locator('#status').innerText(),/yüklenemedi/);assert.equal(await page.locator('#google-wait').isVisible(),false);assert.equal(await page.locator('#google').isVisible(),false);
  mode='ready';await page.locator('#authRetry').click();await page.locator('#google').waitFor();assert.match(page.url(),/apply=google/);assert.equal(await page.locator('#google').innerText(),'Google ile erişim iste');assert.equal(await page.locator('#authRetry').isVisible(),false);assert.ok(visits>=2);console.log('PASS actual browser SDK error supplies retry; reload preserves apply query and successful Google-ready UI');
  mode='disabled';await page.goto('http://127.0.0.1:8765/signin.html');await page.locator('#authRetry').waitFor();assert.match(await page.locator('#status').innerText(),/kullanılamıyor/);assert.equal(await page.locator('#google').isVisible(),false);
  mode='account-bad';await page.goto('http://127.0.0.1:8765/signin.html');await page.locator('#google').waitFor();assert.match(await page.locator('#status').innerText(),/doğrulanamadı/);assert.match(page.url(),/signin.html/);
  mode='owner-down';await page.goto('http://127.0.0.1:8765/yonetim');await page.locator('#authRetry').waitFor();assert.equal(await page.locator('#signin').isVisible(),false);assert.equal(await page.locator('#session').isVisible(),false);assert.equal(post,0);console.log('PASS actual browser disabled auth, malformed account and owner outage without false login/owner UI or account writes');
  await page.addInitScript(()=>{const native=window.setTimeout;window.setTimeout=(fn,ms,...args)=>native(fn,ms===18000?150:ms,...args);});
  mode='sdk-hang';await page.goto('http://127.0.0.1:8765/signin.html');await page.locator('#authRetry').waitFor();await page.waitForTimeout(550);assert.equal(await page.locator('#google').isVisible(),false);assert.equal(await page.locator('#authRetry').isVisible(),true);console.log('PASS browser SDK timeout exposes retry; late CDN completion cannot initialize stale login');
 }finally{await browser.close();}
}
(async()=>{social();await http();await loader();await browser();})().catch(e=>{console.error(e);process.exitCode=1;});
