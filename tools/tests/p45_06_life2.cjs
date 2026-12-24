/* Actual 61_v15 title/disabled-achievement section; DOM, timers, local game. */
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),A=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),file='src/js/paket/61_v15.js',base='68351ef218465d3f5251c1ee5ff489553d7b07dc';
const old=process.env.P45_BASE61?fs.readFileSync(process.env.P45_BASE61,'utf8'):cp.execFileSync('git',['show',base+':'+file],{cwd:root,encoding:'utf8'}),next=fs.readFileSync(path.join(root,file),'utf8'),slice=s=>s.slice(s.indexOf('const ACH5=['),s.indexOf('/* ---------- 13) Günlük Mühür'));
const setup='<style>.ttl5{display:block;font:italic 700 10px serif;color:#ffd070}</style><div id="pTx"><b id="lvN"></b><small id="lvC"></small><small id="lvS"></small><div id="pXp"><i></i></div></div>';
function controlled61(code,scenario){
 let now=0,serial=0,emCreates=0,textWrites=0,saves=0,renders=0,sounds=0,seasonReads=0;
 const XP={},STY5={best:4},esc=s=>String(s),save=()=>saves++,renderPanel=()=>renders++,sfx=()=>sounds++,S1=()=>{seasonReads++;return {kr:0};};
 let P={title5:null,ach5:{d:{ilk:1},c:{}},gold:900,lvl:50,kills:2500,maxFloor:40};
 const create=document.createElement.bind(document);document.createElement=(tag,...a)=>{if(tag==='em')emCreates++;return create(tag,...a);};
 const desc=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');
 Object.defineProperty(Node.prototype,'textContent',{configurable:true,enumerable:desc.enumerable,get:desc.get,set(v){if(this.classList?.contains('ttl5'))textWrites++;desc.set.call(this,v);}});
 const Q=new Map(),made={},fired={};function add(f,ms,repeat){const id=++serial,key=(repeat?'interval:':'timeout:')+ms;made[key]=(made[key]||0)+1;Q.set(id,{f,ms,at:now+ms,repeat,key});return id;}
 const setInterval=(f,ms)=>add(f,ms,true),setTimeout=(f,ms)=>add(f,ms,false);
 function to(t){if(t<now)throw Error('clock reversal');for(;;){let id,job;for(const [i,o]of Q)if(o.at<=t&&(!job||o.at<job.at||o.at===job.at&&i<id)){id=i;job=o;}if(!job)break;now=job.at;if(job.repeat)job.at+=job.ms;else Q.delete(id);fired[job.key]=(fired[job.key]||0)+1;job.f();}now=t;}
 eval(code);
 const title=()=>[...document.querySelectorAll('.ttl5')].map(e=>({text:e.textContent,tag:e.tagName,style:getComputedStyle(e).display,host:e.parentNode.id,prev:e.previousElementSibling?.id||null}));
 const stats=()=>({title:title(),emCreates,textWrites,saves,renders,sounds,seasonReads,gold:P?.gold,achievement:P?JSON.stringify(P.ach5):null,made:{...made},fired:{...fired}});
 if(scenario==='idle'){delete P.ach5;const before=JSON.stringify(P);to(60000);return {before,after:JSON.stringify(P),...stats()};}
 if(scenario==='leak'){P.title5='First title';to(1000);const first=stats();to(60000);return {first,end:stats()};}
 if(scenario==='steady'){
  // Isolate repeated textContent writes even if old code is given one existing
  // matching node; the real sibling-leak scenario is tested independently.
  const t=create('em');t.className='ttl5';t.textContent='« First title »';document.getElementById('lvC').append(t);P.title5='First title';to(1000);
  const before=stats();to(61000);const after=stats();return {writes:after.textWrites-before.textWrites,creates:after.emCreates-before.emCreates,title:after.title};
 }
 if(scenario==='switch'){P.title5='One';to(2000);const a=title();P.title5='Two';to(3000);const changed=title();P.title5=null;to(4000);const cleared=title();
  P={title5:'Other hero',gold:42,ach5:{d:{},c:{}}};to(5000);const switched=title();P=null;to(6000);const noHero=title();
  P={title5:'Return',gold:99};to(7000);return {a,changed,cleared,switched,noHero,returned:title()};}
 if(scenario==='host'){P.title5='One';to(2000);const original=document.getElementById('pTx');original.querySelector('#lvC').remove();
  const h=create('div');h.id='newOwner';h.innerHTML='<b></b><small id="lvC"></small><small id="lvS2"></small>';document.body.append(h);to(3000);const changed=title();h.querySelector('#lvC').remove();to(4000);return {changed,absent:title()};}
 if(scenario==='repair'){P.title5='Valid';const h=document.getElementById('pTx');for(let i=0;i<5;i++){const e=create('em');e.className='ttl5';e.textContent='stale '+i;h.append(e);}to(1000);return title();}
 if(scenario==='manual'){const panel=create('div');const html=XP.ach5.html();panel.innerHTML=html;document.body.append(panel);XP.ach5.bind(panel);
  const button=panel.querySelector('[data-ttl]');const initial={html,selectable:button.dataset.ttl,gold:P.gold,ach:JSON.stringify(P.ach5)};
  button.click();to(1000);const selected={value:P.title5,title:title(),gold:P.gold,ach:JSON.stringify(P.ach5)};
  button.click();to(2000);const cleared={value:P.title5,title:title(),gold:P.gold,ach:JSON.stringify(P.ach5)};return {initial,selected,cleared,saves,renders,seasonReads,sounds};}
 throw Error(scenario);
}
async function native61(code){
 let P={title5:'Native title',gold:20,ach5:{d:{},c:{}}},XP={},save=()=>{},renderPanel=()=>{},sfx=()=>{},S1=()=>({}),STY5={best:4},esc=String;
 const hits={};const setInterval=(fn,ms)=>window.setInterval(()=>{hits[ms]=(hits[ms]||0)+1;fn();},ms);
 eval(code);const wait=ms=>new Promise(r=>window.setTimeout(r,ms)),count=()=>document.querySelectorAll('#pTx .ttl5').length;
 await wait(4300);const before={title:count(),active:hits[1000]||0,dead:hits[2000]||0};P.title5=null;await wait(1200);return {before,cleared:count(),gold:P.gold,ach:P.ach5};
}
async function full61(browser,htmlPath){
 const dir=path.dirname(htmlPath),ctx=await browser.newContext({viewport:{width:1152,height:752},serviceWorkers:'block'});
 try{
  await ctx.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!=='http://title-game.test')return r.abort();
   if(u.pathname==='/index.html')return r.fulfill({path:htmlPath,contentType:'text/html'});
   const rel=decodeURIComponent(u.pathname.slice(1));if(!rel.startsWith('assets/')||/\.(mp3|ogg|wav|m4a)$/i.test(rel))return r.abort();
   const f=path.resolve(dir,rel);if(!f.startsWith(path.join(dir,'assets')+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.abort();return r.fulfill({path:f});});
  await ctx.routeWebSocket('**/*',()=>{});
  const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.addInitScript("localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,startLoad473:false,tut25:false,k21cin:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb)");
  await p.goto('http://title-game.test/index.html',{waitUntil:'domcontentloaded',timeout:140000});await p.waitForFunction(()=>typeof __ev==='function');
  const ev=s=>p.evaluate(s=>__ev(s),s);
  await ev("SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;intro27Start=d=>{d?.();return true};renderer.compile=()=>{};render=()=>{};startGame(newPlayer('sovalye','Local title QA',0),true);1");
  await p.waitForFunction(()=>__ev("MODE==='play'&&Z===TOWN&&!!P?.rig"),{},{timeout:120000});
  await ev("for(const id of OV_IDS)document.querySelector(id)?.classList.add('hide');document.querySelector('#hud')?.classList.remove('hide');P.title5='Local First QA';hud(.016);1");
  const read=()=>ev("(()=>{const l=[...document.querySelectorAll('#pTx .ttl5')];return {count:l.length,labels:l.map(e=>e.textContent),first:l.length?{text:l[0].textContent,tag:l[0].tagName,css:l[0].className,display:getComputedStyle(l[0]).display,fontStyle:getComputedStyle(l[0]).fontStyle,color:getComputedStyle(l[0]).color,prev:l[0].previousElementSibling?.id}:null,gold:P.gold,ach:JSON.stringify(P.ach5||null),player:P.cls};})()");
  await p.waitForTimeout(2400);const first=await read();
  await ev("P.title5='Local Second QA';hud(.016);1");await p.waitForTimeout(1200);const changed=await read();
  await ev("P.title5=null;hud(.016);1");await p.waitForTimeout(1200);const cleared=await read();
  await ev("P=newPlayer('cadi','Local second hero QA',0);P.title5='Local Other Hero';1");await p.waitForTimeout(1200);const switched=await read();
  A.ok(first.first);A.equal(first.first.text,'« Local First QA »');A.equal(first.first.prev,'lvC');A.equal(first.first.tag,'EM');A.equal(first.first.css,'ttl5');A.equal(changed.first.text,'« Local Second QA »');A.equal(switched.first.text,'« Local Other Hero »');A.equal(first.gold,changed.gold);A.equal(first.gold,cleared.gold);A.equal(first.ach,changed.ach);A.equal(first.ach,cleared.ach);A.equal(switched.player,'cadi');A.deepEqual(errors,[]);
  return {first,changed,cleared,switched,errors};
 }finally{await ctx.close();}
}
(async()=>{const chrome=process.env.KM_CHROMIUM;if(!chrome)throw Error('KM_CHROMIUM required');const b=await chromium.launch({executablePath:chrome,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const proof={};for(const scenario of ['idle','leak','steady','switch','host','repair','manual']){proof[scenario]=[];for(const code of[old,next]){const p=await b.newPage();try{await p.setContent(setup);proof[scenario].push(await p.evaluate(({fn,code,scenario})=>(new Function('return ('+fn+')'))()(code,scenario),{fn:controlled61.toString(),code:slice(code),scenario}));}finally{await p.close();}}}
 let [a,c]=proof.idle;A.equal(a.fired['interval:2000'],30);A.equal(c.fired['interval:2000']||0,0);A.equal(a.fired['timeout:1000'],1);A.equal(c.fired['timeout:1000']||0,0);A.equal(a.fired['interval:1000'],c.fired['interval:1000']);A.equal(a.after,a.before);A.equal(c.after,c.before);A.equal(a.after,c.after);A.equal(c.saves,0);A.equal(c.seasonReads,0);A.equal(c.sounds,0);
 [a,c]=proof.leak;A.deepEqual(a.first.title,c.first.title);A.equal(a.end.title.length,60);A.equal(c.end.title.length,1);A.equal(a.end.emCreates,60);A.equal(c.end.emCreates,1);A.equal(a.end.textWrites,60);A.equal(c.end.textWrites,1);A.deepEqual(c.end.title,c.first.title);
 [a,c]=proof.steady;A.equal(a.writes,60);A.equal(c.writes,0);A.equal(a.creates,0);A.equal(c.creates,0);A.equal(a.title[0].text,c.title[0].text);
 [a,c]=proof.switch;A.ok(a.cleared.length>0);A.equal(c.cleared.length,0);A.equal(c.noHero.length,0);A.equal(c.changed.length,1);A.equal(c.changed[0].text,'« Two »');A.equal(c.switched.length,1);A.equal(c.switched[0].text,'« Other hero »');A.equal(c.returned.length,1);A.equal(c.returned[0].text,'« Return »');
 [a,c]=proof.host;A.ok(a.changed.some(x=>x.host==='pTx'));A.equal(c.changed.length,1);A.equal(c.changed[0].host,'newOwner');A.equal(c.absent.length,0);
 [a,c]=proof.repair;A.equal(a.length,6);A.equal(c.length,1);A.equal(c[0].text,'« Valid »');A.equal(c[0].prev,'lvC');
 [a,c]=proof.manual;A.deepEqual(a.initial,c.initial);A.deepEqual(a.selected,c.selected);const {title:at,...ar}=a.cleared,{title:ct,...cr}=c.cleared;A.deepEqual(ar,cr);A.ok(at.length>0);A.equal(ct.length,0);for(const key of['saves','renders','seasonReads','sounds'])A.equal(a[key],c[key]);A.equal(c.saves,2);A.equal(c.renders,2);
 console.log('real Chromium DOM title A/B',JSON.stringify(proof));
 const native=[];for(const code of[old,next]){const p=await b.newPage();try{await p.setContent(setup);native.push(await p.evaluate(native61,slice(code)));}finally{await p.close();}}A.ok(native[0].before.title>=3);A.equal(native[1].before.title,1);A.ok(native[0].before.dead>=1);A.equal(native[1].before.dead,0);A.equal(native[1].cleared,0);A.deepEqual(native[0].ach,native[1].ach);A.equal(native[0].gold,native[1].gold);console.log('native title timers',JSON.stringify(native));
 if(process.env.P45_BASE_HTML61&&process.env.P45_NEXT_HTML61){const a=await full61(b,path.resolve(process.env.P45_BASE_HTML61)),c=await full61(b,path.resolve(process.env.P45_NEXT_HTML61));A.ok(a.first.count>=2);A.equal(c.first.count,1);A.deepEqual(a.first.first,c.first.first);A.deepEqual(a.changed.first,c.changed.first);A.ok(a.cleared.count>0);A.equal(c.cleared.count,0);A.equal(c.switched.count,1);A.deepEqual(a.switched.first,c.switched.first);A.equal(a.switched.gold,c.switched.gold);A.equal(a.switched.ach,c.switched.ach);console.log('full emitted title verification',JSON.stringify({base:a,candidate:c}));}
 }finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1});
