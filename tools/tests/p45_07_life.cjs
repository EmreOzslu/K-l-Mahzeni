/* Exact source snippets, actual Chromium DOM/CSSOM and controlled scheduler. */
const fs=require('fs'),path=require('path'),cp=require('child_process'),A=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),base='a5c50aeddca8cf3f1e1c171bc726585519ccce93',files=['95_studyo','128_ilkadim','699_panel_sira'];
const sources=files.map(n=>{const f='src/js/x/'+n+'.js';return [process.env.P45_BASE_LIFE?fs.readFileSync(path.join(process.env.P45_BASE_LIFE,f),'utf8'):cp.execFileSync('git',['show',base+':'+f],{cwd:root,encoding:'utf8'}),fs.readFileSync(path.join(root,f),'utf8')]});
function fixture(codes){
 let now=0,serial=0,hidden=false,away=false,fires={},MODE='play',TOWN={inter:[{kind:'wp',x:10,z:10}]},Z=TOWN,P={maxFloor:1,x:0,z:0},BOON_OPEN=true;
 Object.defineProperty(document,'hidden',{configurable:true,get:()=>hidden});
 const Q=new Map(),add=(f,ms,repeat)=>{const id=++serial;Q.set(id,{f,ms,at:now+ms,repeat});return id;},setTimeout=(f,ms)=>add(f,ms,false),setInterval=(f,ms)=>add(f,ms,true),clearTimeout=id=>Q.delete(id),clearInterval=clearTimeout;
 function to(t){for(;;){let id,j;for(const [i,o]of Q)if(o.at<=t&&(!j||o.at<j.at||o.at===j.at&&i<id)){id=i;j=o;}if(!j)break;now=j.at;if(j.repeat)j.at+=j.ms;else Q.delete(id);fires[j.ms]=(fires[j.ms]||0)+1;j.f();}now=t;}
 let msg=()=>{},wellNear21=()=>false,T16=(a,b)=>b;
 eval(codes[1]);eval(codes[2]);to(800);
 const phase=()=>({marker:document.body.classList.contains('ilk128'),label:document.querySelector('.lbl').classList.contains('h128'),boon:document.body.classList.contains('sira699'),hint:document.querySelector('#ilk128')?.textContent,counts:{400:fires[400]||0,250:fires[250]||0}});
 const initial=phase();document.querySelector('#ilk128').style.display='none';to(1200);const invisible=phase();document.querySelector('#ilk128').style.display='block';to(1600);const restored=phase();TOWN.inter=[];to(2000);const missing=phase();TOWN.inter=[{kind:'wp',x:20,z:10}];to(2400);const newWell=phase();
 P.maxFloor=2;BOON_OPEN=false;to(2800);const inactive=phase();
 hidden=true;document.dispatchEvent(new Event('visibilitychange'));const before=phase();to(62800);const after=phase();
 hidden=false;document.dispatchEvent(new Event('visibilitychange'));P.maxFloor=1;BOON_OPEN=true;to(63200);const resumed=phase();
 dispatchEvent(new Event('pagehide'));const beforePage=phase();to(73200);const afterPage=phase();dispatchEvent(new Event('pageshow'));to(73600);const pageResume=phase();
 return {initial,invisible,restored,missing,newWell,inactive,before,after,resumed,beforePage,afterPage,pageResume};
}
function studio(code) {
 let now=0,seq=0,hidden=false,opens=0,focuses=0;
 Object.defineProperty(document,'hidden',{configurable:true,get:()=>hidden});
 const tasks=new Map(),setTimeout=(fn,ms)=>{const id=++seq;tasks.set(id,{fn,time:now+ms});return id;},clearTimeout=id=>tasks.delete(id);
 function to(t){for(;;){let id,o;for(const [i,x]of tasks)if(x.time<=t&&(!o||x.time<o.time)){id=i;o=x;}if(!o)break;now=o.time;tasks.delete(id);o.fn();}now=t;}
 const DV95={dev:true,open:true,ui:document.querySelector('#studio'),raf:1,pinC:'k',hud:true,showSafe:true,safe:{t:2,r:3,b:4,l:5}},
 DVS95={pins:[{sx:.3,sy:.2,c:'k'}]},zoneTag95=()=>{return 'kasaba'},helpers95=()=>{},cancelAnimationFrame=()=>{},save95=()=>{},render95=()=>{},msg95=()=>{},PIN95={k:['Red']};
 let toggle95=()=>{opens++;DV95.open=!DV95.open;};
 const src=code.slice(code.indexOf('function corner95()'),code.indexOf('function toggle95()'))+code.slice(code.indexOf('function close95()'),code.indexOf('function msg95('))+code.slice(code.indexOf('function addPin95('),code.indexOf('/* ---- seed ve görünüş'))+(code.includes('function style95(')?code.slice(code.indexOf('function style95('),code.indexOf('function tick95(')):'')+code.slice(code.indexOf('function safe95('),code.indexOf('function safeBad95('));
 // Execute exact functions and test in the same lexical eval scope.
 return eval(src+`
 const cap=document.querySelector('#dv76c'),L=document.querySelector('#dv76pins'),sf=document.querySelector('#dv76sf');
 pins95();const pinsBefore=L.innerHTML;close95();const captureAfter=cap.style.display;
 DV95.open=true;pins95();const pinsAfter=L.innerHTML;DV95.open=false;
 corner95();const down=(c,id)=>c.dispatchEvent(new PointerEvent('pointerdown',{pointerId:id})),up=(c,id)=>c.dispatchEvent(new PointerEvent('pointerup',{pointerId:id}));
 let c=document.getElementById('dv76k');down(c,1);to(100);down(c,2);up(c,2);to(480);const multi=opens;up(c,1);to(1000);
 down(c,3);DV95.dev=false;corner95();to(1600);const removed=opens-multi;
 DV95.dev=true;corner95();c=document.getElementById('dv76k');down(c,4);hidden=true;document.dispatchEvent(new Event('visibilitychange'));to(2200);hidden=false;const hiddenHold=opens-multi-removed;
 DV95.open=true;const target=document.querySelector('[data-pn="1"]');target.addEventListener('focus',()=>focuses++);addPin95({sx:.1,sy:.1});close95();to(2300);
 const names=['display','top','right','bottom','left'],counts={};const realStyle=sf.style;Object.defineProperty(sf,'style',{get:()=>new Proxy(realStyle,{get(t,k){return t[k];},set(t,k,v){counts[k]=(counts[k]||0)+1;t[k]=v;return true;}})});
 for(let i=0;i<60;i++)safe95();const styles=names.map(k=>sf.style[k]);return {pinsBefore,pinsAfter,captureAfter,multi,removed,hiddenHold,focuses,counts,styles};
 `.replace('return {pinsBefore','({pinsBefore').replace('counts,styles};','counts,styles});'));
}
async function full(b,html,i){
 const dir=path.dirname(html),ctx=await b.newContext({viewport:{width:1152,height:752},serviceWorkers:'block'});try{
 await ctx.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!=='http://life-game.test')return r.abort();if(u.pathname==='/index.html')return r.fulfill({path:html,contentType:'text/html'});const rel=decodeURIComponent(u.pathname.slice(1));if(!rel.startsWith('assets/')||/\.(mp3|ogg|wav|m4a)$/i.test(rel))return r.abort();const f=path.resolve(dir,rel);if(!f.startsWith(path.join(dir,'assets')+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.abort();return r.fulfill({path:f});});await ctx.routeWebSocket('**/*',()=>{});
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.addInitScript("localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,startLoad473:false,tut25:false,k21cin:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb)");
 await p.goto('http://life-game.test/index.html',{waitUntil:'domcontentloaded',timeout:140000});await p.waitForFunction(()=>typeof __ev==='function');const ev=s=>p.evaluate(s=>__ev(s),s);
 await ev("SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;intro27Start=d=>{d?.();return true};renderer.compile=()=>{};render=()=>{};startGame(newPlayer('sovalye','Local studio QA',0),true);1");
 await p.waitForFunction(()=>__ev("MODE==='play'&&Z===TOWN&&!!P?.rig"),{},{timeout:120000});
 await ev("for(const id of OV_IDS)document.querySelector(id)?.classList.add('hide');document.querySelector('#hud')?.classList.remove('hide');P.hp=Math.min(60,ST.maxHp);DVS95.pins=[{sx:.3,sy:.2,c:'k',bolge:zoneTag95(),not:'QA',t:0}];devSet95(true);1");
 const read=()=>ev("({open:DV95.open,cap:getComputedStyle(document.getElementById('dv76c')).display,pins:document.querySelectorAll('#dv76pins .dvp').length,pinText:document.querySelector('#dv76pins')?.textContent,hit:document.elementFromPoint(innerWidth/2,innerHeight/2)?.id,hero:[P.cls,P.gold,P.lvl,P.hp,P.x,P.z]})");
 await p.keyboard.press('F8');await p.waitForTimeout(240);const on=await read();await p.keyboard.press('F8');await p.waitForTimeout(200);const off=await read();await p.keyboard.press('F8');await p.waitForTimeout(240);const again=await read();await p.keyboard.press('F8');await p.waitForTimeout(200);
 // Native first pointer hold canceled by explicit disabling of corner before 480ms.
 await p.mouse.move(10,10);await p.mouse.down();await p.waitForTimeout(80);await ev("devSet95(false);1");await p.waitForTimeout(520);await p.mouse.up();const disabled=await read();
 // Genuine game modal and x699 polling. Preserve active cadence, then close.
 await ev("if(DV95.open)close95();BOON_OPEN=true;document.getElementById('boonO').classList.remove('hide');modal('<div class=rcw>QA panel</div>');1");await p.waitForTimeout(300);const modal=await ev("document.body.classList.contains('sira699')"),boonCss=await ev("getComputedStyle(document.getElementById('boonO')).visibility");await ev("BOON_OPEN=false;modalClose();1");await p.waitForTimeout(300);const unmodal=await ev("document.body.classList.contains('sira699')"),unboon=await ev("getComputedStyle(document.getElementById('boonO')).visibility");await ev("document.getElementById('boonO').classList.add('hide');1");
 console.log('FULL_PART',JSON.stringify({on,off,again,disabled,modal,boonCss,unmodal,unboon,errors}));A.equal(on.open,true);A.equal(on.cap,'block');A.equal(on.pins,1);A.equal(on.pinText,'1');A.equal(off.open,false);A.equal(again.open,true);A.equal(modal,!!i);A.equal(boonCss,i?'hidden':'visible');A.equal(unmodal,false);A.equal(unboon,'visible');A.deepEqual(on.hero,off.hero);A.deepEqual(on.hero,again.hero);A.deepEqual(errors,[]);return {on,off,again,disabled,modal,boonCss,unmodal,unboon,errors};
 }finally{await ctx.close();}
}
(async()=>{const b=await chromium.launch({executablePath:process.env.KM_CHROMIUM,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{const results=[];for(let i=0;i<2;i++){const ctx=await b.newContext();try{const p=await ctx.newPage();await p.route('http://life.test/',r=>r.fulfill({contentType:'text/html',body:'<style>#ilk128{position:absolute;left:10px;top:10px;width:140px;height:40px}.lbl{position:absolute;left:20px;top:20px;width:40px;height:20px}.modal{width:100px;height:100px}</style><div id="labels"><div class="lbl"></div></div><div id="otherModal" class="modal"></div>'}));await p.goto('http://life.test/');const f=await p.evaluate(fixture,sources.map(s=>s[i]));await p.setContent('<div id="studio"><input data-pn="1"></div><div id="dv76c" style="display:block"></div><div id="dv76pins"></div><div id="dv76hl"></div><div id="dv76sf"></div>');const s=await p.evaluate(studio,sources[0][i]);results.push({f,s});}finally{await ctx.close();}}
 console.log(JSON.stringify(results));const [a,c]=results;A.deepEqual(a.f.initial,c.f.initial);A.equal(a.f.invisible.label,true);A.equal(c.f.invisible.label,false);A.equal(c.f.restored.label,true);A.equal(c.f.missing.label,false);A.match(c.f.newWell.hint,/22 m/);A.equal(c.f.inactive.label,false);for(const k of [400,250]){A.ok(a.f.after.counts[k]>a.f.before.counts[k]);A.equal(c.f.after.counts[k],c.f.before.counts[k]);A.equal(c.f.afterPage.counts[k],c.f.beforePage.counts[k]);A.ok(c.f.pageResume.counts[k]>c.f.afterPage.counts[k]);}
 A.equal(a.s.captureAfter,'block');A.equal(c.s.captureAfter,'none');A.equal(c.s.pinsAfter,c.s.pinsBefore);A.notEqual(a.s.pinsAfter,a.s.pinsBefore);A.equal(c.s.multi,1);A.equal(c.s.removed,0);A.equal(c.s.hiddenHold,0);A.equal(c.s.focuses,0);A.deepEqual(a.s.styles,c.s.styles);A.ok(Object.values(c.s.counts).reduce((x,y)=>x+y,0)<Object.values(a.s.counts).reduce((x,y)=>x+y,0));
 console.log('PASS exact DOM/hidden scheduler/Studio lifecycle');
 if(process.env.P45_BASE_HTML_LIFE&&process.env.P45_NEXT_HTML_LIFE){const a=await full(b,process.env.P45_BASE_HTML_LIFE,0),c=await full(b,process.env.P45_NEXT_HTML_LIFE,1);console.log('FULL',JSON.stringify({a,c}));A.equal(a.off.cap,'block');A.equal(c.off.cap,'none');A.equal(c.again.pins,1);A.equal(a.again.pins,0);A.equal(c.disabled.open,false);A.deepEqual(a.on.hero,c.on.hero);A.equal(a.on.hit,c.on.hit);console.log('PASS full emitted F8/real pointer/modal');}

}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1});
