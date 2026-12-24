/* Production 68_guard prefix: real Chromium DOM and controlled/native clocks.
   Portal and tier code deliberately not modified/exercised by this fixture. */
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),A=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),file='src/js/cekirdek/68_guard.js',base='0ede517a443accd5f76739258ee82e80fb9ff080';
const old=process.env.P45_BASE68?fs.readFileSync(process.env.P45_BASE68,'utf8'):cp.execFileSync('git',['show',base+':'+file],{cwd:root,encoding:'utf8'}),fresh=fs.readFileSync(path.join(root,file),'utf8'),prefix=s=>s.slice(0,s.indexOf('/* 2) Kat'));
const setup='<style>.hide{display:none}.gwait button{filter:brightness(.75)}</style>'+['boonO','rcO','panel','deadO','sfres','s1intro','dly5','kmnew','w4intro','createO'].map(id=>'<div id="'+id+'"'+(id==='panel'?'':' class="hide"')+'><button>ok</button></div>').join('')+'<div class="modal hide" id="modalKnown"><button>known</button></div>';
async function controlled(code,scenario){
 let now=0,serial=0,hidden=false,styles=0,intervals=0,writes=0,clicks=0;
 const Q=new Map(),performance={now:()=>now},getComputedStyle=el=>{styles++;return window.getComputedStyle(el);};
 Object.defineProperty(document,'hidden',{get:()=>hidden,configurable:true});
 const add=(fn,ms,repeat)=>{let id=++serial;Q.set(id,{fn,ms,at:now+ms,repeat});return id;};
 const setTimeout=(fn,ms)=>add(fn,ms,false),clearTimeout=id=>Q.delete(id),setInterval=(fn,ms)=>add(fn,ms,true),clearInterval=id=>Q.delete(id);
 function to(t){if(t<now)throw Error('clock reversal');for(;;){let id,job;for(const [i,o]of Q)if(o.at<=t&&(!job||o.at<job.at||o.at===job.at&&i<id)){id=i;job=o;}if(!job)break;now=job.at;if(job.repeat){intervals++;job.at+=job.ms;}else Q.delete(id);job.fn();}now=t;}
 function visibility(v){hidden=!v;document.dispatchEvent(new Event('visibilitychange'));}
 function pageHide(){window.dispatchEvent(new Event('pagehide'));}
 function pageShow(){const e=new Event('pageshow');Object.defineProperty(e,'persisted',{value:true});window.dispatchEvent(e);}
 const m=eval(code+'\n({GST,GSHOW,gList,gScan,gBlocked,clear:()=>{gKir=false;}})');
 const w=m.GST.set.bind(m.GST);m.GST.set=(...a)=>{writes++;return w(...a);};
 const panel=document.getElementById('panel'),button=panel.querySelector('button'),known=document.querySelector('#modalKnown'),kbutton=known.querySelector('button');button.addEventListener('click',()=>clicks++);kbutton.addEventListener('click',()=>clicks++);
 const stats=()=>({styles,intervals,writes,clicks,pending:[...Q.values()].filter(o=>o.repeat).length}),state=el=>[m.GST.get(el),m.GSHOW.get(el)||0,el.classList.contains('gwait'),m.gBlocked(el.querySelector('button'))];
 if(scenario==='normal'){to(99);const before=stats();to(100);const initial=state(panel);button.click();to(649);const late=state(panel);button.click();to(650);const end=state(panel);button.click();to(1100);await Promise.resolve();return {before,initial,late,end,clicks,scans:styles};}
 if(scenario==='writes'){to(100);to(650);const n=m.gList().length,before=stats();for(let i=0;i<120;i++)m.gScan();const after=stats();return {n,writes:after.writes-before.writes,styles:after.styles-before.styles,state:state(panel)};}
 if(scenario==='hidden'){to(100);to(650);await Promise.resolve();const before=stats();visibility(false);to(60650);const bg=stats();visibility(true);const active=stats();button.click();return {intervals:bg.intervals-before.intervals,styles:bg.styles-before.styles,pending:bg.pending,resumePending:active.pending,clicks};}
 if(scenario==='bfcache'){to(100);to(650);pageHide();const before=stats();to(10650);const bg=stats();pageShow();pageShow();const active=stats();return {intervals:bg.intervals-before.intervals,styles:bg.styles-before.styles,pending:bg.pending,resumePending:active.pending};}
 if(scenario==='reopen'){to(100);to(250);panel.classList.add('hide');m.gScan();to(300);panel.classList.remove('hide');m.gScan();const start=state(panel);to(650);const afterFirst=state(panel);button.click();to(849);const late=state(panel);button.click();to(850);const end=state(panel);button.click();return {start,afterFirst,late,end,clicks};}
 if(scenario==='first'){
  to(100);to(650);await Promise.resolve();m.clear();
  const el=document.createElement('div');el.className='modal';el.innerHTML='<button>new</button>';document.body.append(el);const b=el.firstChild;b.addEventListener('click',()=>clicks++);
  // Same turn, before MutationObserver: the first click should create AND use the marker.
  b.click();const freshClick=clicks,first=state(el);to(1200);b.click();const freshAfter=clicks-freshClick;
  // A previously closed modal with a stale old timestamp also opens synchronously.
  known.classList.remove('hide');m.gScan();to(1750);known.classList.add('hide');m.gScan();to(1800);m.clear();known.classList.remove('hide');const before=clicks;kbutton.click();const reopenClick=clicks-before;const knownState=state(known);to(2350);const c0=clicks;kbutton.click();
  const reopenAfter=clicks-c0;to(3000);const c1=clicks;kbutton.click();return {freshClick,first,freshAfter,reopenClick,knownState,reopenAfter,eventualAfter:clicks-c1};
 }
 if(scenario==='resumeNew'){to(100);to(650);await Promise.resolve();visibility(false);to(750);known.classList.remove('hide');await Promise.resolve();to(5000);visibility(true);const before=clicks;kbutton.click();const immediate=clicks-before,s=state(known);to(5550);const c0=clicks;kbutton.click();return {immediate,state:s,after:clicks-c0};}
 throw Error(scenario);
}
async function native(code,scenario){
 let hidden=false,callbacks=0,styles=0;
 Object.defineProperty(document,'hidden',{get:()=>hidden,configurable:true});
 const getComputedStyle=el=>{styles++;return window.getComputedStyle(el);},setInterval=(f,ms)=>window.setInterval(()=>{if(ms===100)callbacks++;f();},ms),clearInterval=window.clearInterval.bind(window);
 const m=eval(code+'\n({GSHOW,gScan,gBlocked})'),sleep=ms=>new Promise(r=>window.setTimeout(r,ms)),panel=document.getElementById('panel');
 if(scenario==='background'){await sleep(650);hidden=true;document.dispatchEvent(new Event('visibilitychange'));const b={callbacks,styles};await sleep(1250);const d={callbacks:callbacks-b.callbacks,styles:styles-b.styles};hidden=false;document.dispatchEvent(new Event('visibilitychange'));await sleep(250);return d;}
 if(scenario==='keyboard'){const wrap=document.createElement('div');wrap.id='invFilters14';wrap.className='on';wrap.innerHTML='<button data-bf="2">Filter</button>';panel.append(wrap);const b=wrap.firstChild;window.qa68={count:0,m,b};b.addEventListener('click',()=>qa68.count++);m.gScan();b.focus();return {guard:m.gBlocked(b),focused:document.activeElement===b};}
 throw Error(scenario);
}
async function run(){
 const chrome=process.env.KM_CHROMIUM;if(!chrome)throw Error('KM_CHROMIUM required for real DOM guard proof');
 const b=await chromium.launch({executablePath:chrome,args:['--no-sandbox']});try{
  const evaluate=async(fn,scenario)=>{const out=[];for(const text of [old,fresh]){const p=await b.newPage();try{await p.setContent(setup);out.push(await p.evaluate(({fn,code,scenario})=>(new Function('return ('+fn+')'))()(code,scenario),{fn:fn.toString(),code:prefix(text),scenario}));}finally{await p.close();}}return out;};
  const proof={};for(const s of ['normal','writes','hidden','bfcache','reopen','first','resumeNew'])proof[s]=await evaluate(controlled,s);
  A.deepEqual(proof.normal[0],proof.normal[1]);const n=proof.normal[1];A.equal(n.initial[1],100);A.equal(n.late[3],true);A.equal(n.end[3],false);A.equal(n.clicks,1);
  let [a,c]=proof.writes;A.equal(a.writes,a.n*120);A.equal(c.writes,0);A.equal(c.styles,a.styles);A.deepEqual(a.state,c.state);
  [a,c]=proof.hidden;A.equal(a.intervals,600);A.equal(c.intervals,0);A.ok(a.styles>0);A.equal(c.styles,0);A.equal(c.pending,0);A.equal(c.resumePending,1);A.equal(a.clicks,c.clicks);A.equal(c.clicks,1);
  [a,c]=proof.bfcache;A.equal(a.intervals,100);A.equal(c.intervals,0);A.equal(c.styles,0);A.equal(c.resumePending,1);
  [a,c]=proof.reopen;A.deepEqual(a.start,c.start);A.equal(a.afterFirst[2],false);A.equal(c.afterFirst[2],true);A.equal(a.afterFirst[3],true);A.equal(c.afterFirst[3],true);A.equal(c.late[2],true);A.deepEqual(a.end,c.end);A.equal(a.clicks,c.clicks);A.equal(c.clicks,1);
  [a,c]=proof.first;A.equal(a.freshClick,1);A.equal(c.freshClick,0);A.equal(a.freshAfter,1);A.equal(c.freshAfter,1);A.equal(a.reopenClick,1);A.equal(c.reopenClick,0);A.equal(a.reopenAfter,0);A.equal(c.reopenAfter,1);A.equal(a.eventualAfter,1);A.equal(c.eventualAfter,1);
  [a,c]=proof.resumeNew;A.equal(a.immediate,1);A.equal(c.immediate,0);A.equal(c.state[3],true);A.equal(a.after,c.after);A.equal(c.after,1);
  console.log('real Chromium DOM controlled guard A/B',JSON.stringify(proof));
  const bg=await evaluate(native,'background');A.ok(bg[0].callbacks>=8);A.ok(bg[0].styles>0);A.equal(bg[1].callbacks,0);A.equal(bg[1].styles,0);console.log('native browser hidden timers',JSON.stringify({base:bg[0],candidate:bg[1]}));
  const keys=[];for(const text of [old,fresh]){const p=await b.newPage();try{await p.setContent(setup);const init=await p.evaluate(({fn,code})=>(new Function('return ('+fn+')'))()(code,'keyboard'),{fn:native.toString(),code:prefix(text)});A.ok(init.guard);A.ok(init.focused);await p.keyboard.press('Enter');const r=await p.evaluate(()=>({clicks:qa68.count,focused:document.activeElement===qa68.b,guard:qa68.m.gBlocked(qa68.b)}));A.equal(r.clicks,1);A.ok(r.focused);keys.push(r);}finally{await p.close();}}console.log('trusted keyboard inventory filter while guarded',JSON.stringify(keys));
 }finally{await b.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1});
