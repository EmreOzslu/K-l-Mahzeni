/* P45-05B: actual x153 source, deterministic clocks and native Chromium events/timers. */
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),A=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),file='src/js/x/153_ipad.js',base='0ede517a443accd5f76739258ee82e80fb9ff080';
const baseline=process.env.P45_BASE153?fs.readFileSync(process.env.P45_BASE153,'utf8'):cp.execFileSync('git',['show',base+':'+file],{cwd:root,encoding:'utf8'}),next=fs.readFileSync(path.join(root,file),'utf8');

function controlled153(code){
 function rig(){
  let clock=0,serial=0,reads=0,hidden=false,resizeCalls=0,sceneCalls=0,fgCalls=0,prCalls=0,drsCalls=0;
  const made={},fired={},Q=new Map(),key=(kind,ms)=>kind+':'+ms;
  const browser=typeof globalThis.document!=='undefined',document=browser?globalThis.document.implementation.createHTMLDocument('local fixture'):new EventTarget(),win=new EventTarget(),dom=browser?document.createElement('canvas'):new EventTarget();
  Object.defineProperty(document,'hidden',{get:()=>hidden,configurable:true});const addEventListener=win.addEventListener.bind(win),screen={width:1194,height:834},MOBILE=false;
  const performance={now(){reads++;return clock;}},W2DR={f:.9,base:1.5,low:0,hi:0},NET31={cap:1.4,good:10},FGOV={lv:1},DRS={pr:1.2},composer=null,innerWidth=1194,innerHeight=834;
  const scene={traverse(){sceneCalls++;}},renderer={domElement:dom,setPixelRatio(){prCalls++;},setSize(){}};
  const fgApply=()=>fgCalls++,resize=()=>resizeCalls++;
  let drsTick=raw=>{drsCalls++;return raw*2;};
  function add(fn,ms,kind){const id=++serial,k=key(kind,ms);made[k]=(made[k]||0)+1;Q.set(id,{fn,ms,at:clock+ms,kind,k});return id;}
  const setTimeout=(fn,ms)=>add(fn,ms,'timeout'),clearTimeout=id=>Q.delete(id),setInterval=(fn,ms)=>add(fn,ms,'interval'),clearInterval=id=>Q.delete(id);
  function to(t){if(t<clock)throw Error('clock reversal');for(;;){let id,job;for(const [i,o] of Q)if(o.at<=t&&(!job||o.at<job.at||o.at===job.at&&i<id)){job=o;id=i;}if(!job)break;clock=job.at;if(job.kind==='interval')job.at+=job.ms;else Q.delete(id);fired[job.k]=(fired[job.k]||0)+1;job.fn();}clock=t;}
  function show(v){hidden=!v;document.dispatchEvent(new Event('visibilitychange'));}
  function pageshow(){const e=new Event('pageshow');Object.defineProperty(e,'persisted',{value:true});win.dispatchEvent(e);}
  const loss=()=>dom.dispatchEvent(new Event('webglcontextlost',{cancelable:true})),restore=()=>dom.dispatchEvent(new Event('webglcontextrestored'));
  const mod=eval(code+'\n({IP153,TEX153,back153,drsTick})');
  const state=()=>[W2DR.f,NET31.cap,FGOV.lv,DRS.pr],dirt=()=>{W2DR.f=.6;NET31.cap=.7;FGOV.lv=5;DRS.pr=.6;};
  const stats=()=>({reads,made:{...made},fired:{...fired},resizeCalls,sceneCalls,fgCalls,prCalls,drsCalls,hold:mod.IP153.hold,snap:mod.IP153.snap?Object.assign({},mod.IP153.snap):null,pending:Q.size});
  return {to,show,pageshow,loss,restore,hidePage:()=>win.dispatchEvent(new Event('pagehide')),mod,state,dirt,stats,drs(x){return mod.drsTick(x);},W2DR,forceStale(f){f();},getTimer(id){return Q.get(id)?.fn;}};
 }
 const count=(o,k)=>o[k]||0,init=[.9,1.4,1,1.2],dirty=[.6,.7,5,.6];
 const idle=rig(),v=[];let before=idle.stats();for(let i=0;i<600;i++)v.push(idle.drs(i%13===0?.6:.02)||0);let after=idle.stats();idle.to(60000);
 const idleOut={callbackCount:count(idle.stats().fired,'interval:250'),frameClockReads:after.reads-before.reads,forward:after.drsCalls,trace:v.reduce((a,b)=>a+b,0),pending:idle.stats().pending};
 const burst=rig();burst.to(100);burst.show(false);burst.dirt();burst.to(200);burst.show(true);for(let i=0;i<19;i++)burst.pageshow();const burstOut={scheduled:count(burst.stats().made,'timeout:8000'),deadline:burst.stats().hold};
 burst.to(500);burst.pageshow();burst.to(8200);const beforeDeadline=burst.state();burst.to(8500);const restored=burst.state(),late=burst.stats();burst.to(68500);
 const normalOut={beforeDeadline,restored,fg:late.fgCalls,render:late.prCalls,resize:late.resizeCalls,scene:late.sceneCalls,snap:late.snap,pollsAfterHold:count(burst.stats().fired,'interval:250')-count(late.fired,'interval:250'),pending:burst.stats().pending};
 const hide=rig();hide.to(100);hide.show(false);hide.dirt();hide.to(200);hide.show(true);hide.to(300);hide.show(false);hide.to(9000);const hiddenStats=hide.stats();hide.to(9001);hide.show(true);hide.to(17001);const hiddenOut={hiddenTextureCallbacks:count(hiddenStats.fired,'timeout:500')+count(hiddenStats.fired,'timeout:4000'),hiddenScene: hiddenStats.sceneCalls,hiddenResize:hiddenStats.resizeCalls,hiddenSnap:!!hiddenStats.snap,restored:hide.state(),writes:hide.stats().fgCalls,hold:hide.stats().hold};
 const lost=rig();lost.to(100);lost.show(false);lost.dirt();lost.to(200);lost.show(true);lost.to(300);lost.loss();lost.to(9000);const invalid=lost.stats();lost.restore();lost.to(17000);
 const lostOut={invalidScene:invalid.sceneCalls,invalidResize:invalid.resizeCalls,invalidFg:invalid.fgCalls,invalidRenderer:invalid.prCalls,invalidSnap:!!invalid.snap,end:lost.state(),endFg:lost.stats().fgCalls};
 const dup=rig();dup.to(100);dup.show(false);dup.dirt();dup.to(105);dup.hidePage();dup.to(200);dup.show(true);dup.to(8200);const duplicateOut={restored:dup.state(),fg:dup.stats().fgCalls};
 const hiddenRestore=rig();hiddenRestore.to(100);hiddenRestore.show(false);hiddenRestore.loss();hiddenRestore.dirt();hiddenRestore.to(200);hiddenRestore.restore();hiddenRestore.to(9000);const hd=hiddenRestore.stats();hiddenRestore.show(true);hiddenRestore.to(17000);const hiddenRestoreOut={hiddenTimers:count(hd.made,'timeout:8000'),hiddenSnap:!!hd.snap,end:hiddenRestore.state()};
 return {idleOut,burstOut,normalOut,hiddenOut,lostOut,duplicateOut,hiddenRestoreOut,init,dirty};
}
function verify(a,b){
 A.equal(a.idleOut.callbackCount,240);A.equal(b.idleOut.callbackCount,0);
 A.equal(a.idleOut.frameClockReads,600);A.equal(b.idleOut.frameClockReads,0);
 A.equal(a.idleOut.forward,b.idleOut.forward);A.equal(a.idleOut.trace,b.idleOut.trace);
 A.equal(a.burstOut.scheduled,20);A.equal(b.burstOut.scheduled,1);A.equal(a.burstOut.deadline,b.burstOut.deadline);
 A.deepEqual(a.normalOut.beforeDeadline,a.dirty);A.deepEqual(b.normalOut.beforeDeadline,b.dirty);
 for(const k of ['restored','fg','render','resize','scene','snap'])A.deepEqual(a.normalOut[k],b.normalOut[k],k);
 A.deepEqual(b.normalOut.restored,b.init);A.equal(a.normalOut.pollsAfterHold,240);A.equal(b.normalOut.pollsAfterHold,0);
 A.equal(a.hiddenOut.hiddenTextureCallbacks,2);A.equal(b.hiddenOut.hiddenTextureCallbacks,0);
 A.equal(a.hiddenOut.hiddenScene,0);A.equal(b.hiddenOut.hiddenScene,0);A.equal(b.hiddenOut.hiddenResize,0);
 A.equal(a.hiddenOut.hiddenSnap,false);A.equal(b.hiddenOut.hiddenSnap,true);A.deepEqual(a.hiddenOut.restored,a.dirty);A.deepEqual(b.hiddenOut.restored,b.init);
 A.ok(a.lostOut.invalidScene>0);A.ok(a.lostOut.invalidResize>0);A.ok(a.lostOut.invalidFg>0);A.ok(a.lostOut.invalidRenderer>0);
 A.equal(b.lostOut.invalidScene,0);A.equal(b.lostOut.invalidResize,0);A.equal(b.lostOut.invalidFg,0);A.equal(b.lostOut.invalidRenderer,0);A.equal(b.lostOut.invalidSnap,true);A.deepEqual(b.lostOut.end,b.init);A.equal(b.lostOut.endFg,1);
 A.deepEqual(a.duplicateOut.restored,a.dirty);A.deepEqual(b.duplicateOut.restored,b.init);
 A.equal(a.hiddenRestoreOut.hiddenTimers,1);A.equal(b.hiddenRestoreOut.hiddenTimers,0);A.equal(a.hiddenRestoreOut.hiddenSnap,false);A.equal(b.hiddenRestoreOut.hiddenSnap,true);A.deepEqual(b.hiddenRestoreOut.end,b.init);
}
async function native153(code){
 let hidden=false,callbacks=0,restoreScheduled=0;
 const document=globalThis.document.implementation.createHTMLDocument('native timers'),win=new EventTarget(),can=document.createElement('canvas');
 Object.defineProperty(document,'hidden',{get:()=>hidden,configurable:true});
 const addEventListener=win.addEventListener.bind(win),screen={width:1194,height:834},MOBILE=false;
 const performance=globalThis.performance,W2DR={f:.9,base:1.5,low:0,hi:0},NET31={cap:1.4},FGOV={lv:1},DRS={pr:1.2},composer=null,innerWidth=1194,innerHeight=834;
 const scene={traverse(){}},renderer={domElement:can,setPixelRatio(){},setSize(){}},fgApply=()=>{},resize=()=>{};let drsTick=()=>{};
 const setTimeout=(f,ms)=>{if(ms===8000)restoreScheduled++;return globalThis.setTimeout(f,ms);},clearTimeout=globalThis.clearTimeout.bind(globalThis),setInterval=(f,ms)=>globalThis.setInterval(()=>{if(ms===250)callbacks++;f();},ms),clearInterval=globalThis.clearInterval.bind(globalThis);
 const mod=eval(code+'\n({IP153,back153})'),sleep=ms=>new Promise(r=>globalThis.setTimeout(r,ms));
 await sleep(1100);const idle=callbacks;for(let i=0;i<20;i++){const e=new Event('pageshow');Object.defineProperty(e,'persisted',{value:true});win.dispatchEvent(e);}
 await sleep(650);const active=callbacks-idle;hidden=true;document.dispatchEvent(new Event('visibilitychange'));const start=callbacks;await sleep(1100);return {idle,active,hidden:callbacks-start,restoreScheduled,hold:mod.IP153.hold};
}
// Optional actual emitted game A/B, local iPad browser profile and real GL extension.
async function full153(browser,htmlPath){
 const dir=path.dirname(htmlPath),ctx=await browser.newContext({viewport:{width:1194,height:834},isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (iPad; CPU OS 18_5 like Mac OS X) AppleWebKit/605.1.15 Version/18.5 Mobile/15E148 Safari/604.1',serviceWorkers:'block'});
 try{
  await ctx.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!=='http://life-game.test')return r.abort();
   if(u.pathname==='/index.html')return r.fulfill({path:htmlPath,contentType:'text/html'});
   const rel=decodeURIComponent(u.pathname.slice(1));if(!rel.startsWith('assets/')||/\.(mp3|ogg|wav|m4a)$/i.test(rel))return r.abort();
   const f=path.resolve(dir,rel);if(!f.startsWith(path.join(dir,'assets')+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.abort();return r.fulfill({path:f});});
  await ctx.routeWebSocket('**/*',()=>{});
  const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.addInitScript("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb)");
  await p.goto('http://life-game.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>typeof __ev==='function');
  const ev=s=>p.evaluate(s=>__ev(s),s);
  await ev("MODE='play';P=newPlayer('sovalye','Local lifecycle QA');P.x=3;P.z=3;window.m53={n:0};const f53=fixTex153;fixTex153=function(){m53.n++;return f53.apply(this,arguments);};1");
  const before=await ev("[P.x,P.z,P.hp,P.mp,P.gold]");
  const ext=await ev("(()=>{window.lose53=renderer.getContext().getExtension('WEBGL_lose_context');if(!lose53)return false;Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'));lose53.loseContext();return true;})()");A.ok(ext);
  await p.waitForFunction(()=>__ev('GFX69.lost'),{},{timeout:15000});await p.waitForTimeout(4300);
  const whileLost=await ev("({fix:m53.n,held:!!IP153.snap,lost:GFX69.lost})");A.equal(whileLost.lost,true);
  await ev("lose53.restoreContext();1");await p.waitForFunction(()=>__ev('!GFX69.lost'),{},{timeout:20000});await p.waitForTimeout(8300);
  const after=await ev("(()=>({state:[P.x,P.z,P.hp,P.mp,P.gold],fix:m53.n,held:!!IP153.snap,hold:IP153.hold,gl:renderer.getContext().getError(),repairPanel:!!document.querySelector('#gfxRepair69')}))()");
  A.deepEqual(after.state,before);A.equal(after.held,false);A.equal(after.hold,0);A.equal(after.gl,0);A.equal(after.repairPanel,false);A.deepEqual(errors,[]);
  return {before,whileLost,after,errors};
 }finally{await ctx.close();}
}
(async()=>{const a=controlled153(baseline),c=controlled153(next);verify(a,c);console.log('controlled actual x153 source',JSON.stringify({base:a,candidate:c}));
 if(process.env.KM_CHROMIUM){const {chromium}=require('playwright'),b=await chromium.launch({executablePath:process.env.KM_CHROMIUM,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{const p=await b.newPage(),q=await b.newPage();const a=await p.evaluate(controlled153,baseline),c=await q.evaluate(controlled153,next);verify(a,c);console.log('native Chromium DOM controlled timing PASS');
 const old=await p.evaluate(native153,baseline),fresh=await q.evaluate(native153,next);A.ok(old.idle>=3);A.equal(fresh.idle,0);A.ok(old.active>=2&&fresh.active>=2);A.ok(old.hidden>=3);A.equal(fresh.hidden,0);A.equal(old.restoreScheduled,20);A.equal(fresh.restoreScheduled,1);console.log('native browser timers',JSON.stringify({base:old,candidate:fresh}));
 if(process.env.P45_BASE_HTML153&&process.env.P45_NEXT_HTML153){const a=await full153(b,path.resolve(process.env.P45_BASE_HTML153)),c=await full153(b,path.resolve(process.env.P45_NEXT_HTML153));A.equal(a.whileLost.fix,2);A.equal(c.whileLost.fix,0);A.equal(a.after.fix-a.whileLost.fix,2);A.equal(c.after.fix-c.whileLost.fix,2);console.log('actual emitted iPad game GL recovery LOCAL',JSON.stringify({base:a,candidate:c}));}
 }finally{await b.close();}}
})().catch(e=>{console.error(e);process.exitCode=1});
