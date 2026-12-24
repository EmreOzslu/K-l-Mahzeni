'use strict';
/* Real Chromium Storage + native DOM; controlled game clock/idle queue.
   Production scheduler, legacy backup and 263 generation modules. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),cp=require('node:child_process');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),base='599174ffc434f3cf2d2e5abbb9e458c9422e48b7';
const paths=['src/js/cekirdek/70_perf.js','src/js/cekirdek/99i_safe10.js','src/js/x/263_kayit.js'];
function sources(old){
 const read=p=>old?cp.execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8'}):fs.readFileSync(path.join(root,p),'utf8');
 const perf=read(paths[0]);return perf.slice(perf.indexOf('const SV5='))+'\n'+read(paths[1])+'\n'+read(paths[2]);
}
const setup=`
const CLASSES={sovalye:{},cadi:{}},PERSIST=['name','cls','lvl','gold','inv','_t'];
let MODE='play',SAVEK='fixture_s0',P={name:'Kül',cls:'sovalye',lvl:23,gold:25,inv:[]},Z=null,clock=9000000000,serial=0;
const timers=new Map(),idles=new Map(),intervals=[],failSet=new Set(),failRemove=new Set(),badHydrate=new Set(),notes=[];
const native={get:Storage.prototype.getItem,set:Storage.prototype.setItem,remove:Storage.prototype.removeItem,parse:JSON.parse,stringify:JSON.stringify,filter:Array.prototype.filter};
let counts={};const reset=()=>{counts={parse:0,parseChars:0,stringify:0,stringifyChars:0,filter:0,filterItems:0,gets:0,sets:0,writeChars:0,removes:0,timers:0,idles:0,cancelTimer:0,cancelIdle:0};};reset();
const getRaw=k=>native.get.call(localStorage,k),setRaw=(k,v)=>native.set.call(localStorage,k,v);
Date.now=()=>clock;
setTimeout=(fn,ms)=>{counts.timers++;timers.set(++serial,{fn,ms});return serial;};
clearTimeout=id=>{if(timers.delete(id))counts.cancelTimer++;};
requestIdleCallback=(fn,opt)=>{counts.idles++;idles.set(++serial,{fn,opt});return serial;};
cancelIdleCallback=id=>{if(idles.delete(id))counts.cancelIdle++;};
setInterval=(fn,ms)=>{intervals.push({fn,ms});return ++serial;};
JSON.parse=function(s){counts.parse++;counts.parseChars+=String(s).length;return native.parse.apply(this,arguments);};
JSON.stringify=function(){counts.stringify++;const r=native.stringify.apply(this,arguments);counts.stringifyChars+=(r||'').length;return r;};
Array.prototype.filter=function(){counts.filter++;counts.filterItems+=this.length;return native.filter.apply(this,arguments);};
Storage.prototype.getItem=function(){counts.gets++;return native.get.apply(this,arguments);};
Storage.prototype.setItem=function(k,v){if(failSet.has(k))throw new DOMException('fixture quota','QuotaExceededError');counts.sets++;counts.writeChars+=String(v).length;return native.set.apply(this,arguments);};
Storage.prototype.removeItem=function(k){if(failRemove.has(k))throw new DOMException('fixture deny','SecurityError');counts.removes++;return native.remove.apply(this,arguments);};
function save(){if(MODE!=='play')return;try{const o={};for(const k of PERSIST)o[k]=P[k];o._t=Date.now();localStorage.setItem(SAVEK,JSON.stringify(o));}catch(e){}}
function loadSave(){try{const d=JSON.parse(localStorage.getItem(SAVEK)||'null');if(!d||!CLASSES[d.cls]||badHydrate.has(d.name))return null;return d;}catch(e){return null;}}
function setSlot(i){SAVEK='fixture_s'+i;}
function msg(s){notes.push(s);}function T16(a,b){return a;}
function setHTML(){return '';}function closePanel(){}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
let modalRoot=null,confirmed=0;
function modal(html,bind){modalRoot=document.createElement('div');modalRoot.innerHTML=html;bind(modalRoot);}
function modalClose(){modalRoot=null;}
confirm=()=>{confirmed++;return false;};
const raw=(over={})=>native.stringify({...P,_t:12345,...over});
const envelope=(s,at)=>{const d=native.parse(s);return native.stringify({at,m:{lvl:d.lvl,name:d.name.slice(0,24),cls:d.cls,inv:(d.inv||[]).filter(Boolean).length,t:d._t},raw:s});};
const tick=()=>{for(const v of intervals)v.fn();};
const drainTimers=()=>{for(const [id,v] of [...timers]){timers.delete(id);v.fn();}};
const drainIdle=()=>{for(const [id,v] of [...idles]){idles.delete(id);v.fn({didTimeout:false,timeRemaining:()=>50});}};
const snap=()=>{let r={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);r[k]=getRaw(k);}return r;};
const init=(size=140)=>{P.inv=Array.from({length:size},(_,i)=>({kind:'gear',name:'Kül-'+i,mods:[{id:'fire',v:i}],note:'a'.repeat(300)}));const s=raw();setRaw(SAVEK,s);setRaw(SAVEK+'_bak10',s);for(const g of ['a','b','c'])setRaw(SAVEK+'_y263'+g,envelope(s,clock-60000));reset();return s;};
`;
const cases={
 repeated:`init();for(let i=0;i<60;i++){clock+=180000;tick();}return {counts,snap:snap()};`,
 changed:`init();for(let i=0;i<60;i++){clock+=1000;setRaw(SAVEK,raw({gold:i}));tick();}return {counts,snap:snap()};`,
 huge:`const s=init(1000);for(let i=0;i<3;i++){clock+=1000;tick();}return {counts,snap:snap(),bounded:typeof saveMetaCache10==='undefined'||saveMetaCache10.raw===null,len:s.length};`,
 pending:`init(10);save();drainTimers();for(let i=0;i<20;i++)save();P.gold=77;drainIdle();drainTimers();drainIdle();return {counts,snap:snap(),dirty:SV5.d,pending:timers.size+idles.size};`,
 readFlush:`init(10);P.gold=51;save();drainTimers();const a=localStorage.getItem(SAVEK);drainIdle();return {counts,snap:snap(),val:native.parse(a).gold,pending:timers.size+idles.size};`,
 session:`init(1);P.gold=77;save();sessionStorage.setItem(SAVEK,'session');sessionStorage.getItem(SAVEK);sessionStorage.removeItem(SAVEK);const d=SV5.d,before=native.parse(getRaw(SAVEK)).gold;drainTimers();drainIdle();return {d,before,after:native.parse(getRaw(SAVEK)).gold};`,
 quota:`init(1);P.gold=99;save();failSet.add(SAVEK);try{localStorage.setItem(SAVEK,'other');}catch(e){}const d=SV5.d;failSet.clear();drainTimers();drainIdle();return {d,after:native.parse(getRaw(SAVEK)).gold};`,
 removeFail:`init(1);P.gold=99;save();failRemove.add(SAVEK);try{localStorage.removeItem(SAVEK);}catch(e){}const d=SV5.d;failRemove.clear();drainTimers();drainIdle();return {d,after:native.parse(getRaw(SAVEK)).gold};`,
 restoreGuard:`init(1);save();const old=getRaw(SAVEK);P.gold=123;window.__saveNow=()=>{};dispatchEvent(new Event('pagehide'));drainTimers();drainIdle();return {same:old===getRaw(SAVEK),pending:timers.size+idles.size};`,
 staleIdle:`init(1);P.gold=50;save();drainTimers();const stale=[...idles.values()][0].fn;localStorage.getItem(SAVEK);P.gold=88;save();stale();const before=native.parse(getRaw(SAVEK)).gold;drainTimers();drainIdle();return {before,after:native.parse(getRaw(SAVEK)).gold};`,
 slots:`const old=init(1);P.gold=70;save();setSlot(1);P.gold=8;setRaw(SAVEK,raw());drainTimers();drainIdle();return {s0:native.parse(getRaw('fixture_s0')).gold,s1:native.parse(getRaw('fixture_s1')).gold};`,
 healthy:`const healthy=init(140);setRaw(SAVEK+'_bak10',raw({lvl:20,inv:[]}));setRaw(SAVEK+'_y263a',envelope(raw({lvl:20,inv:[]}),clock));const d=loadSave();return {same:getRaw(SAVEK)===healthy,lvl:d?.lvl,inv:d?.inv.length};`,
 failedLegacy:`init(1);const bad=raw({name:'cannot hydrate'});badHydrate.add('cannot hydrate');setRaw(SAVEK,'broken');setRaw(SAVEK+'_bak10',bad);for(const g of ['a','b','c'])native.remove.call(localStorage,SAVEK+'_y263'+g);return {val:loadSave(),raw:getRaw(SAVEK),aside:getRaw(SAVEK+'_bozuk10')};`,
 failedGeneration:`init(1);native.remove.call(localStorage,SAVEK+'_bak10');const bad=raw({name:'cannot hydrate'});badHydrate.add('cannot hydrate');setRaw(SAVEK,'broken');for(const g of ['a','b','c'])setRaw(SAVEK+'_y263'+g,envelope(bad,clock));return {val:loadSave(),raw:getRaw(SAVEK),aside:getRaw(SAVEK+'_bozuk263')};`,
 nextGeneration:`init(1);native.remove.call(localStorage,SAVEK+'_bak10');const bad=raw({name:'cannot hydrate'});badHydrate.add('cannot hydrate');const good=raw({name:'sound',lvl:38});setRaw(SAVEK,'broken');setRaw(SAVEK+'_y263a',envelope(bad,clock));setRaw(SAVEK+'_y263b',envelope(good,clock));return {lvl:loadSave()?.lvl,same:getRaw(SAVEK)===good,aside:getRaw(SAVEK+'_bozuk263')};`,
 missing:`init(1);native.remove.call(localStorage,SAVEK);return {val:loadSave(),raw:getRaw(SAVEK)};`,
 staleSlot:`init(1);kytOpen263();setSlot(1);const click=modalRoot.querySelector('[data-k263="a"]');click.onclick();return {confirmed,untouched:getRaw(SAVEK)===null};`,
 staleBackup:`init(1);kytOpen263();setRaw(SAVEK+'_y263a',envelope(raw({gold:100}),clock));const click=modalRoot.querySelector('[data-k263="a"]');click.onclick();return {confirmed,untouched:native.parse(getRaw(SAVEK)).gold===25};`,
 invalidBackup:`const s=init(1);setRaw(SAVEK+'_y263a',native.stringify({raw:'broken',m:{name:'Kül',lvl:23,cls:'sovalye',inv:1},at:clock}));kytOpen263();modalRoot.querySelector('[data-k263="a"]').onclick();return {confirmed,untouched:getRaw(SAVEK)===s};`,
 malformedEnvelope:`const s=init(1);setRaw(SAVEK+'_y263a',native.stringify({raw:s,m:{name:5,lvl:'<img src=x>',cls:'oops',inv:-1},at:'oops'}));const r=kytGet263('a');return {name:r?.m.name,lvl:r?.m.lvl,at:Number.isFinite(r?.at),same:r?.raw===s};`,
 invalidPromotion:`const good=init(1);setRaw(SAVEK+'_y263a',native.stringify({raw:'broken',m:{name:'Kül',lvl:23,cls:'sovalye',inv:1},at:0}));native.remove.call(localStorage,SAVEK+'_y263b');kytTick263();return {b:getRaw(SAVEK+'_y263b'),same:native.parse(getRaw(SAVEK+'_y263a')).raw===good};`,
 prototypeClass:`init(1);setRaw(SAVEK,raw({cls:'constructor'}));native.remove.call(localStorage,SAVEK+'_bak10');intervals[0].fn();return {bak:getRaw(SAVEK+'_bak10')};`,
 suspicious:`init(10);const a=getRaw(SAVEK+'_y263a'),b=getRaw(SAVEK+'_y263b'),c=getRaw(SAVEK+'_y263c');setRaw(SAVEK,raw({lvl:19,inv:[]}));kytTick263();return {same:[a,b,c].every((s,i)=>s===getRaw(SAVEK+'_y263'+['a','b','c'][i]))};`
};
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const results={};
 async function run(label,old){
  const context=await browser.newContext();const page=await context.newPage();
  await page.route('http://p45-save.invalid/**',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html><head></head><body></body></html>'}));
  await page.goto('http://p45-save.invalid/');let result;
  try{result=await page.evaluate(code=>new Function(code)(),setup+'\n'+sources(old)+'\n'+cases[label]);}
  finally{await context.close();}
  return result;
 }
 try{
  for(const label of ['repeated','changed','huge','pending','readFlush']){
   const [old,now]=[await run(label,true),await run(label,false)];
   assert.deepEqual(now.snap,old.snap,label+' byte-exact');results[label]={old:old.counts,new:now.counts};
   if(label==='repeated'){assert.ok(now.counts.parse<old.counts.parse);assert.ok(now.counts.sets<old.counts.sets);}
   if(label==='changed')assert.ok(now.counts.filterItems<old.counts.filterItems);
   if(label==='huge')assert.ok(now.bounded&&now.len>262144);
   if(label==='pending'){assert.ok(now.counts.timers<old.counts.timers);assert.ok(now.counts.idles<old.counts.idles);assert.equal(now.pending,0);}
   if(label==='readFlush'){assert.equal(now.val,51);assert.equal(now.counts.cancelIdle,1);assert.equal(now.pending,0);}
  }
  const checks={
   session:{d:1,before:25,after:77},quota:{d:1,after:99},removeFail:{d:1,after:99},restoreGuard:{same:true,pending:0},staleIdle:{before:50,after:88},
   slots:{s0:70,s1:8},healthy:{same:true,lvl:23,inv:140},failedLegacy:{val:null,raw:'broken',aside:'broken'},
   failedGeneration:{val:null,raw:'broken',aside:'broken'},nextGeneration:{lvl:38,same:true,aside:'broken'},missing:{val:null,raw:null},
   staleSlot:{confirmed:0,untouched:true},staleBackup:{confirmed:0,untouched:true},invalidBackup:{confirmed:0,untouched:true},
   malformedEnvelope:{name:'Kül',lvl:23,at:true,same:true},invalidPromotion:{b:null,same:true},prototypeClass:{bak:null},suspicious:{same:true}
  };
  for(const [label,expected] of Object.entries(checks)){const now=await run(label,false);assert.deepEqual(now,expected,label);results[label]='PASS';}
  for(const label of ['session','quota','removeFail','restoreGuard','staleIdle','failedLegacy','failedGeneration','staleSlot','staleBackup','invalidBackup','malformedEnvelope','invalidPromotion','prototypeClass']){
   const old=await run(label,true);assert.notDeepEqual(old,checks[label],label+' baseline bug must reproduce');results[label]={old,new:checks[label]};
  }
  if(process.env.P45_GAME){
   let html=fs.readFileSync(process.env.P45_GAME,'utf8');const pos=html.lastIndexOf('})();');assert.ok(pos>0);
   html=html.slice(0,pos)+'window.__p45SaveQA=s=>eval(s);'+html.slice(pos);
   const context=await browser.newContext({viewport:{width:851,height:393},isMobile:true,hasTouch:true,serviceWorkers:'block'});
   const page=await context.newPage(),url='http://p45-game.invalid/?lang=tr',errors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   await context.route('**/*',r=>r.request().url()===url?r.fulfill({contentType:'text/html; charset=utf-8',body:html}):r.abort());
   await context.routeWebSocket('**/*',()=>{});
   await page.addInitScript(()=>{localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);});
   await page.goto(url,{waitUntil:'domcontentloaded',timeout:65000});await page.waitForFunction("typeof __p45SaveQA==='function'",{timeout:35000});
   const full=await page.evaluate(s=>__p45SaveQA(s),`(()=>{
    setSlot(0);P=newPlayer('sovalye','Kül');P.lvl=23;P.gold=143;P.inv=[];for(let i=0;i<8;i++)P.inv.push(makeGear(1,0,'boots'));MODE='play';
    window.__saveNow();const raw=localStorage.getItem(SAVEK),data=JSON.parse(raw),key=SAVEK;
    kytTick263();const A=kytGet263('a');const exact=A?.raw===raw;
    MODE='title';localStorage.setItem(key+'_bak10',JSON.stringify({...data,lvl:20,inv:[]}));
    const healthy=loadSave();const untouched=localStorage.getItem(key)===raw;
    localStorage.removeItem(key+'_bak10');localStorage.setItem(key,'{broken');const bad=JSON.stringify({...data,charms:{}}),stamp=Date.now();
    localStorage.setItem(key+'_y263a',JSON.stringify({at:stamp,m:A.m,raw:bad}));localStorage.setItem(key+'_y263b',JSON.stringify({at:stamp,m:A.m,raw}));
    const restored=loadSave();
    return {exact,untouched,healthy:[healthy?.lvl,healthy?.inv?.length],restored:[restored?.lvl,restored?.inv?.length],rawExact:localStorage.getItem(key)===raw,aside:localStorage.getItem(key+'_bozuk263')};
   })()`);
   assert.deepEqual(full,{exact:true,untouched:true,healthy:[23,8],restored:[23,8],rawExact:true,aside:'{broken'});
   assert.deepEqual(errors,[]);results.fullGame=full;await context.close();
  }
  console.log(JSON.stringify(results,null,2));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
