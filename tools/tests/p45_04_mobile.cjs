/* Real Chromium DOM events, deterministic controlled timers and renderer API counters. */
const A=require('node:assert/strict'),fs=require('node:fs'),cp=require('node:child_process'),{chromium}=require('playwright');
const paths=['src/js/cekirdek/69_fps.js','src/js/x/474_android_netlik.js'],base='b512585f8d8863bfd924a645886d96d63821fcc1';
const old=paths.map(p=>cp.execFileSync('git',['show',base+':'+p],{encoding:'utf8'})),fresh=paths.map(p=>fs.readFileSync(p,'utf8'));
(async()=>{const b=await chromium.launch({executablePath:process.env.KM_CHROMIUM,args:['--no-sandbox']});try{
async function run(src){const p=await b.newPage({viewport:{width:851,height:393},isMobile:true,hasTouch:true});
return await p.evaluate(src=>{let now=100,seq=0,raf=new Map(),timers=new Map(),intervals=[],writes=0,resizes=0,releases=0,reads=0,pr=0;
const requestAnimationFrame=f=>{raf.set(++seq,f);return seq},cancelAnimationFrame=id=>raf.delete(id),setTimeout=(f,t)=>{timers.set(++seq,{f,t});return seq},clearTimeout=id=>timers.delete(id),setInterval=(f,t)=>intervals.push({f,t});
const performance={now:()=>now},documentHidden={value:false};Object.defineProperty(document,'hidden',{configurable:true,get:()=>documentHidden.value});
let innerWidth=851,innerHeight=393; // counted through getters on controlled global object instead of lexicals
const SET={bat:false,lang:'tr'},NET={on:false},wake10={native:false};let MODE='play',composer=null,last=0,renderSafe03=false,HIGH=false,MID=true,TV10=false,autoMobile03=true,devicePixelRatio=2;
let loop=()=>{},drsTick=()=>{},render=()=>{},updatePad=()=>{},resize=()=>resizes++,resetTransient9=()=>releases++,on138=()=>true,netOn31=()=>true;
const renderer={domElement:document.createElement('canvas'),setPixelRatio(v){pr=v;writes++},setSize(){},getPixelRatio(){return pr}};
document.body.append(renderer.domElement);const autoAndroid132=()=>true,mode132=()=> 'oto',HZ64={low:0};
const runRaf=()=>{const q=[...raf.values()];raf.clear();for(const f of q)f(now)},runTimers=t=>{for(const [id,q] of [...timers])if(q.t===t){timers.delete(id);q.f()}},event=k=>window.dispatchEvent(new Event(k)),show=hidden=>{documentHidden.value=hidden;document.dispatchEvent(new Event('visibilitychange'))};
return eval(src.join('\n')+`\n(()=>{const result={};writes=resizes=0;for(let i=0;i<20;i++)event('resize');result.resizeQueued=timers.size;runTimers(60);result.resizeWrites=writes;
writes=resizes=0;for(let i=0;i<20;i++)visBack10();result.resumeQueued=raf.size;runRaf();result.resumeWrites=writes;result.resumeLayouts=resizes;
writes=resizes=0;event('resize');visBack10();queueQuality69();runTimers(60);runRaf();result.overlapWrites=writes;writes=resizes=0;event('resize');visBack10();queueQuality69();show(true);runTimers(60);runRaf();result.hiddenWrites=writes;result.hiddenLayouts=resizes;show(false);runRaf();result.recoveredRatio=pr;
const cv=renderer.domElement;const loss=()=>cv.dispatchEvent(new Event('webglcontextlost',{cancelable:true})),restore=()=>cv.dispatchEvent(new Event('webglcontextrestored'));loss();const retry=GFX69.retry;const stale=timers.get(GFX69.timer).f;restore();runRaf();loss();stale();result.retiredRetryVisible=!retry.hidden;result.activeRetryHidden=GFX69.retry.hidden;restore();runRaf();writes=0;restore();runRaf();result.duplicateRestoreWrites=writes;
const dprOriginal=dpr474;let stepCalls=0;dpr474=function(){stepCalls++;return dprOriginal.apply(this,arguments)};AND474.step=0;AND474.bad=1;innerWidth=320;innerHeight=220;devicePixelRatio=1;const change=tick474(10000,30,60);result.identicalNoStep=[change,AND474.step];result.stepCalls=stepCalls;
AND474.step=2;AND474.bad=1;AND474.good=0;AND474.hold=0;FGOV.ema=25;FGOV.grace=0;now=15000;innerWidth=851;innerHeight=393;devicePixelRatio=3;wake10.native=true;intervals[1].f();result.pauseStep=AND474.step;result.pauseBad=AND474.bad;
wake10.native=false;const samples=[];for(const w of [320,851,1180])for(const h of [220,393,820])for(const d of [1,2,3])for(const goal of [60,90,120]){innerWidth=w;innerHeight=h;devicePixelRatio=d;Object.assign(AND474,{step:2,bad:0,good:0,hold:0,wait:12000,up:0});FGOV.lv=0;for(let j=0;j<100;j++){const t=20000+j*400,f=j<10?goal*.7:j<90?goal+1:goal*.7;samples.push([tick474(t,f,goal),AND474.step,AND474.bad,AND474.good,AND474.hold,AND474.up,AND474.wait,dpr474(AND474.step,w,h,d)])}}result.trace=samples;return result})()`);
},src).finally(()=>p.close())}
const a=await run(old),c=await run(fresh);A.deepEqual(a.trace,c.trace);const traceCount=a.trace.length;delete a.trace;delete c.trace;console.log(JSON.stringify({old:a,new:c,exactQualityDecisions:traceCount},null,2));A.deepEqual([a.resizeQueued,c.resizeQueued,a.resizeWrites,c.resizeWrites],[20,1,20,1]);A.deepEqual([a.resumeQueued,c.resumeQueued,a.resumeLayouts,c.resumeLayouts],[20,1,20,1]);A.deepEqual(c.hiddenWrites,0);A.ok(a.hiddenWrites>0);A.deepEqual(c.hiddenLayouts,0);A.equal(a.recoveredRatio,c.recoveredRatio);A.equal(a.retiredRetryVisible,true);A.equal(c.retiredRetryVisible,false);A.equal(c.activeRetryHidden,true);A.equal(a.duplicateRestoreWrites,1);A.equal(c.duplicateRestoreWrites,0);A.deepEqual(a.identicalNoStep,c.identicalNoStep);A.ok(a.stepCalls>c.stepCalls);A.equal(a.pauseStep,3);A.equal(a.pauseBad,0);A.equal(c.pauseBad,0);A.deepEqual([a.overlapWrites,c.overlapWrites],[3,1]);A.equal(c.pauseStep,2);console.log('P45-04 MOBILE native DOM A/B PASS');
if(process.env.P45_MOBILE_FULL==='1'){
 const baseHTML=cp.execFileSync('git',['show',base+':index.html'],{encoding:'utf8',maxBuffer:32*1024*1024}),nextHTML=fs.readFileSync('index.html','utf8');
 async function actual(html){const marker=html.lastIndexOf('})();');html=html.slice(0,marker)+'window.mobileQA=s=>eval(s);'+html.slice(marker);
 const c=await b.newContext({viewport:{width:851,height:393},isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36',serviceWorkers:'block'});
 try{await c.route('**/*',r=>r.request().url()==='http://127.0.0.1:37291/'?r.fulfill({body:html,contentType:'text/html'}):r.abort());await c.routeWebSocket('**/*',()=>{});
 const p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.addInitScript("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));const r=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:r(cb);");
 await p.goto('http://127.0.0.1:37291/',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForFunction(()=>typeof mobileQA==='function');const ev=s=>p.evaluate(s=>mobileQA(s),s);
 await ev("MODE='play';P=newPlayer('sovalye','QA');P.x=3;P.z=3;1");await p.waitForTimeout(800);
 const before=await ev("(()=>{fgApply();return {ratio:renderer.getPixelRatio(),w:renderer.domElement.width,h:renderer.domElement.height,state:[P.x,P.z,P.hp,P.mp,P.gold,FGOV.lv,AND474.step]}})()");
 await ev("window.calls04=0;const orig04=fgApply;fgApply=function(){calls04++;return orig04.apply(this,arguments)};for(let i=0;i<20;i++)visBack10();1");await p.waitForTimeout(250);
 const resume=await ev("(()=>({calls:calls04,ratio:renderer.getPixelRatio(),w:renderer.domElement.width,h:renderer.domElement.height,state:[P.x,P.z,P.hp,P.mp,P.gold,FGOV.lv,AND474.step]}))()");
 const has=await ev("window.lose04=renderer.getContext().getExtension('WEBGL_lose_context');!!lose04");A.ok(has);await ev("lose04.loseContext();1");await p.waitForFunction(()=>mobileQA('GFX69.lost'));await ev("lose04.restoreContext();1");await p.waitForFunction(()=>mobileQA('!GFX69.lost'),{},{timeout:20000});await p.waitForTimeout(300);
 const after=await ev("(()=>({ratio:renderer.getPixelRatio(),w:renderer.domElement.width,h:renderer.domElement.height,state:[P.x,P.z,P.hp,P.mp,P.gold,FGOV.lv,AND474.step],panel:!!document.querySelector('#gfxRepair69')}))()");
 A.deepEqual(errs,[]);return {before,resume,after};
 }finally{await c.close()}}
 const oldGame=await actual(baseHTML),newGame=await actual(nextHTML);console.log(JSON.stringify({oldGame,newGame},null,2));
 const strip=x=>{const {calls,...data}=x;return data};A.deepEqual(oldGame.before,newGame.before);A.deepEqual(strip(oldGame.resume),strip(newGame.resume));A.deepEqual(oldGame.after,newGame.after);A.equal(newGame.after.panel,false);A.ok(oldGame.resume.calls>newGame.resume.calls);console.log('Real full-game native WebGL loss/restore A/B PASS');
}

}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
