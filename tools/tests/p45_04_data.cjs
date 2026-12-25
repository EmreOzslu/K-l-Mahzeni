/* Browser-native DOM and exact original/new atlas module; synthetic deterministic inventory. */
const fs=require('node:fs'),cp=require('node:child_process'),A=require('node:assert/strict'),{chromium}=require('playwright');
const file='src/js/x/787_combat_atlas.js',base='b512585f8d8863bfd924a645886d96d63821fcc1';
const sources=[cp.execFileSync('git',['show',base+':'+file],{encoding:'utf8'}),fs.readFileSync(file,'utf8')];
(async()=>{const b=await chromium.launch({executablePath:process.env.KM_CHROMIUM,args:['--no-sandbox','--disable-dev-shm-usage']});
try{const run=async src=>{const p=await b.newPage({viewport:{width:1000,height:700}});await p.setContent('<div id="panel"><div id="pBody"></div></div>');
const out=await p.evaluate(src=>{const ctr={bag:0,req:0,load:0,skill:0};const n=24;
const SKILLS={},SKLIST=[],CLASSES={sovalye:{res:'Rage',sk:SKLIST}},SUPP={},SET={atlas787:true},saveSet=()=>{};/* 1076'dan beri atlas kapalı başlar; eski sürümle karşılaştırma açık hâldedir */const kinds=['melee','area','projectile','attack','spell'];
for(let i=0;i<n;i++){const k='s'+i;SKLIST.push(k);const x={lvl:i<20?1:100,a:'arc',tags:[kinds[i%5],kinds[(i+1)%5]],el:i%2?'fire':'phys',n:k,d:'Data',cost:2,cd:1,pk:{phys:7}};Object.defineProperty(SKILLS,k,{enumerable:true,get(){ctr.skill++;return x;}});}
SKLIST.push('s0','unknown');for(let i=0;i<6;i++){const req=i===5?[]:[kinds[i%5],kinds[(i+1)%5]];SUPP['g'+i]={get req(){ctr.req++;return req;}};}
const inv=Array.from({length:144},(_,i)=>({get kind(){ctr.bag++;return i<120?'support':'gear';},sk:'g'+(i%6)}));const load=new Proxy(['s0','s4','s0','s23',null],{get(t,k){if(/^\d+$/.test(String(k)))ctr.load++;return Reflect.get(t,k);}});
let P={lvl:30,cls:'sovalye',load,inv},ST={bloodMagic:false},PANEL='skills',SKSEL=1;const ELC={},ICON={empty:''},T16=(a,b)=>a;
let skillInst=k=>({cost:2,pk:{phys:7}}),task;function queueMicrotask(f){task=f;}let renderPanel=()=>{document.getElementById('pBody').innerHTML='<div class="sk5"><div class="ld5"></div></div>';skillInst('s0');};
const atlas=eval(src+'\nATLAS787'); task();
const snap=()=>JSON.stringify(atlas.entries(new Map()).map(x=>[x.k,x.slot,x.ok,x.role,x.supports]));
let expected=snap();const reset=()=>Object.keys(ctr).forEach(k=>ctr[k]=0);reset();snap();const single={...ctr};reset();renderPanel();const mount={...ctr},html=document.getElementById('pBody').innerHTML;
const filter=document.querySelector('[data-filter787="element"]');reset();filter.value='fire';filter.dispatchEvent(new Event('change',{bubbles:true}));const change={...ctr},filtered=document.getElementById('pBody').innerHTML;
const oldRoot=document.querySelector('.atlas787'),oldButton=oldRoot.querySelector('.pick787'),oldFilter=filter;let nativeClicks=0;
P={...P,load:P.load.slice(),inv:[...P.inv]};renderPanel();const target=document.createElement('div');target.className='skg';target.innerHTML='<button data-pick="s1"></button>';document.getElementById('pBody').append(target);target.firstChild.onclick=()=>nativeClicks++;
oldFilter.value='phys';oldFilter.dispatchEvent(new Event('change',{bubbles:true}));oldButton?.click();renderPanel();const currentFilter=document.querySelector('[data-filter787="element"]').value;
P.inv.push({kind:'support',sk:'constructor'});let malformed;try{malformed=atlas.entries(new Map()).length;}catch(e){malformed='throw';}
P.inv.pop();SUPP.bad={req:null};P.inv.push({kind:'support',sk:'bad'});let badReq;try{badReq=atlas.entries(new Map()).length;}catch(e){badReq='throw';}P.inv.pop();
P.load=null;let badLoad;try{badLoad=atlas.entries(new Map()).every(x=>x.slot===-1);}catch(e){badLoad='throw';}
P.cls='constructor';let badClass;try{badClass=atlas.entries(new Map()).length;}catch(e){badClass='throw';}
return {expected,single,mount,change,html,filtered,currentFilter,nativeClicks,malformed,badReq,badLoad,badClass};
},src);await p.close();return out;};const [old,now]=await Promise.all(sources.map(run));
A.equal(old.expected,now.expected);A.equal(old.html,now.html);A.equal(old.filtered,now.filtered);
A(old.single.bag>now.single.bag*10);A(old.single.req>now.single.req*4);A(old.single.load>now.single.load*4);A(old.mount.bag>now.mount.bag*20);A(old.change.bag>now.change.bag*10);A(old.mount.req>now.mount.req*10);A(old.mount.load>now.mount.load*4);
A.equal(old.malformed,'throw');A.equal(now.malformed,24);A.equal(old.badReq,'throw');A.equal(now.badReq,24);A.equal(old.badLoad,'throw');A.equal(now.badLoad,true);
A.equal(now.currentFilter,'all');A.equal(now.nativeClicks,0);A.equal(now.badClass,0);
console.log(JSON.stringify({single:[old.single,now.single],mount:[old.mount,now.mount],filter:[old.change,now.change],quality:{prototypeSupport:[old.malformed,now.malformed],badReq:[old.badReq,now.badReq],badLoad:[old.badLoad,now.badLoad],detachedFilter:[old.currentFilter,now.currentFilter],detachedClick:[old.nativeClicks,now.nativeClicks]},exactHTML:true,exactRows:true},null,2));
// Full actual generated game entry, isolated transport and synthetic character fixtures.
const root=process.env.KM_DATA_BASE;/* klasör verilmezse taban sürüm git'ten */
const baseHtml=root?fs.readFileSync(root+'/index.html','utf8'):cp.execFileSync('git',['show',base+':index.html'],{encoding:'utf8',maxBuffer:1e8}),oldSource=sources[0].trim();A.equal(baseHtml.split(oldSource).length,2);
const results=[];
for(const src of sources){const html=baseHtml.replace(oldSource,src.trim()),url='http://data04.test/?lang=tr';
 for(const [cls,w,h,mob] of [['sovalye',1152,700,false],['cadi',851,393,true]]){
  const ctx=await b.newContext({viewport:{width:w,height:h},isMobile:mob,hasTouch:mob,serviceWorkers:'block'});
  await ctx.route('**/*',r=>r.request().url()===url?r.fulfill({body:html,contentType:'text/html; charset=utf-8'}):r.abort());await ctx.routeWebSocket('**/*',()=>{});
  const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.addInitScript(`localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,atlas787:${!mob}}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);let seed=9981;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);Date.now=()=>1730000000000;`);
  await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});await page.waitForFunction("typeof __ev==='function'");
  const action=`(()=>{for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7,#dly5,#s1intro,#kmnew'))if(e.id!=='panel')e.style.setProperty('display','none','important');MODE='play';P=newPlayer('${cls}','QA Data');P.lvl=30;P.inv=[];Z=TOWN;PANEL=null;calcStats();openPanel('skills');if(!document.querySelector('.atlas787'))throw Error('no actual atlas');return true;})()`;
  A(await page.evaluate(s=>__ev(s),action));const rootLoc=page.locator('.atlas787');await rootLoc.waitFor();
  const before=await page.evaluate(()=>__ev("JSON.stringify({load:P.load,inv:P.inv,eq:P.eq,lvl:P.lvl,gold:P.gold})"));
  const first=await rootLoc.evaluate(e=>e.outerHTML);await page.locator('[data-filter787="element"]').selectOption('cold',{force:true});const filtered=await rootLoc.evaluate(e=>e.outerHTML);
  const after=await page.evaluate(()=>__ev("JSON.stringify({load:P.load,inv:P.inv,eq:P.eq,lvl:P.lvl,gold:P.gold})"));
  A.equal(before,after);A.deepEqual(errors,[]);results.push({cls,first,filtered,before});await ctx.close();
 }}
for(let i=0;i<2;i++){A.equal(results[i].first,results[i+2].first);A.equal(results[i].filtered,results[i+2].filtered);A.equal(results[i].before,results[i+2].before);}
console.log('native full entry: knight desktop, witch mobile, exact atlas before/filtered HTML and no player changes, zero pageerrors');
}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
