/* Existing tutorial input wrapper A/B: actual DOM, controllable frame/idle clock,
   native Gamepad API (empty profile), separate synthetic Y-edge fixture. */
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),A=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),file='src/js/x/131_odak.js',base='68351ef218465d3f5251c1ee5ff489553d7b07dc';
const old=process.env.P45_BASE131?fs.readFileSync(process.env.P45_BASE131,'utf8'):cp.execFileSync('git',['show',base+':'+file],{cwd:root,encoding:'utf8'}),next=fs.readFileSync(path.join(root,file),'utf8'),slice=s=>s.slice(s.indexOf('/* ---- rehber kartları'));
function fixture131(code,scenario){
 let now=0,serial=0,hidden=false,clocks=0,extraPoll=0,underlying=0,schedules=0,scheduledIdle=0,scheduledTimeout=0,cancels=0,layouts=0,ids=0,skip=0,sounds=0,near=false,dialog=false,pressed=false;
 const win=window,document=win.document,fetchId=document.getElementById.bind(document);
 Object.defineProperty(document,'hidden',{get:()=>hidden,configurable:true});document.getElementById=id=>{ids++;return fetchId(id);};
 const addEventListener=win.addEventListener.bind(win),performance={now:()=>{clocks++;return now;}},XTICK=[],OG131={dev:'kb'},REH96={on:false,el:null},PAD={prev:[]};let MODE='play',PANEL=null;
 let pad=null;
 const PG131=()=>{extraPoll++;return pad;},dlgCtx131=()=>dialog,nearestInter=()=>near,sfx=()=>sounds++,dev131=()=>OG131.dev;
 let dev131set=d=>{OG131.dev=d;},updatePad=()=>{underlying++;PAD.prev[12]=!!pad?.buttons[12]?.pressed;return 'base';};
 const Q=new Map(),retired=[];
 const add=(fn,kind,timeout)=>{const id=++serial;schedules++;if(kind==='idle')scheduledIdle++;else scheduledTimeout++;Q.set(id,{fn,kind,timeout});return id;};
 const clear=id=>{const j=Q.get(id);if(j){cancels++;retired.push(j.fn);Q.delete(id);}};
 let requestIdleCallback=scenario==='fallback'?undefined:(f,o)=>add(f,'idle',o.timeout);
 let cancelIdleCallback=scenario==='noCancel'?undefined:clear;
 const setTimeout=(f,ms)=>add(f,'timeout',ms),clearTimeout=clear;
 const mod=eval(code+'\n({tick:XTICK[0],update:()=>updatePad(.016),device:d=>dev131set(d),kart131,kartGec131,kartIp131})');
 function run(){const jobs=[...Q];Q.clear();for(const[,j]of jobs)j.fn();}
 function card(kind='reh96',nested=false){
  const host=nested?document.createElement('div'):document.body;if(nested)document.body.append(host);
  const k=document.createElement('div');k.id=kind;k.innerHTML=kind==='reh96'?'<button data-reh96x>Skip</button>':'<button data-tx25>Skip</button>';host.appendChild(k);
  const actual=k.getClientRects.bind(k);k.getClientRects=()=>{layouts++;return actual();};
  k.querySelector('button').onclick=()=>{skip++;k.hidden=true;if(kind==='reh96')REH96.on=false;else k.remove();};
  if(kind==='reh96'){REH96.on=true;REH96.el=k;}return k;
 }
 function setPad(value){pressed=value;pad={buttons:Array.from({length:18},(_,i)=>({pressed:i===12&&pressed,value:i===12&&pressed?1:0}))};}
 function show(v){hidden=!v;document.dispatchEvent(new Event('visibilitychange'));}
 function hidePage(){win.dispatchEvent(new Event('pagehide'));}function showPage(){const e=new Event('pageshow');Object.defineProperty(e,'persisted',{value:true});win.dispatchEvent(e);}
 const stats=()=>({clocks,extraPoll,underlying,schedules,scheduledIdle,scheduledTimeout,cancels,layouts,ids,skip,sounds,pending:Q.size,prev:!!PAD.prev[12]});
 const text=k=>k.querySelector('.og131k')?.textContent||'';
 if(scenario==='noCard'){for(let i=1;i<=600;i++){now=i*1000/60;mod.tick();mod.update();run();}return stats();}
 if(scenario==='pending'){const k=card();now=400;mod.tick();const a=stats();for(let i=1;i<=100;i++){now=400+i*2;mod.tick();}const b=stats();run();return {reads:b.clocks-a.clocks,additional:b.schedules-a.schedules,text:text(k),stats:stats()};}
 if(scenario==='cadence'){const k=card();const trace=[];for(const t of[100,399,400,401,799,800,801,1199,1200]){now=t;mod.tick();trace.push([t,stats().pending,text(k)]);run();}k.querySelector('.og131k').remove();now=1599;mod.tick();trace.push([1599,stats().pending,text(k)]);run();now=1600;mod.tick();trace.push([1600,stats().pending,text(k)]);run();mod.device('pad');const padText=text(k);mod.device('ptr');return {trace,padText,ptrText:text(k),s:stats()};}
 if(scenario==='edge'){
  setPad(false);mod.update();const k=card();const before=stats();setPad(true);mod.update();const first=stats();setPad(true);mod.update();const held=stats();
  setPad(false);mod.update();const k2=card('tut25',true);setPad(true);mod.update();const second=stats();setPad(false);mod.update();
  const k3=card('tut25');near=true;setPad(true);mod.update();const nearState=stats();setPad(false);mod.update();near=false;dialog=true;setPad(true);mod.update();const dlg=stats();setPad(false);mod.update();dialog=false;PANEL='inv';setPad(true);mod.update();const panel=stats();setPad(false);mod.update();PANEL=null;setPad(true);mod.update();const end=stats();
  return {firstLayout:first.layouts-before.layouts,firstSkip:first.skip-before.skip,heldSkip:held.skip,secondSkip:second.skip,nearSkip:nearState.skip,dlgSkip:dlg.skip,panelSkip:panel.skip,endSkip:end.skip,sounds:end.sounds,endPrev:end.prev,underlying:end.underlying};
 }
 if(['hidden','fallback','noCancel','bfcache'].includes(scenario)){
  const k=card();now=400;mod.tick();const queued=stats();if(scenario==='bfcache')hidePage();else show(false);const parked=stats();run();for(const f of retired)f();const during=text(k),duringStats=stats();
  now=800;if(scenario==='bfcache')showPage();else show(true);mod.tick();run();return {scheduled:queued.schedules,pendingParked:parked.pending,hiddenText:during,hiddenLayouts:duringStats.layouts,afterText:text(k),afterSchedules:stats().schedules,cancels:stats().cancels,idle:stats().scheduledIdle,timeout:stats().scheduledTimeout};
 }
 throw Error(scenario);
}
function nativeBench131(codes){
 // User's physical controllers are not required; the API is real and returns
 // the browser's own empty gamepad list. Lower wrapper performs one native read.
 const get=navigator.getGamepads?.bind(navigator);if(!get)throw Error('Native Gamepad API unavailable');
 function rig(code){let extra=0,lower=0;const XTICK=[],OG131={dev:'kb'},REH96={on:false},PAD={prev:[]};let MODE='play',PANEL=null,updatePad=()=>{lower++;get();return 1;},dev131set=()=>{};
  const PG131=()=>{extra++;const l=get();for(const g of l)if(g&&g.connected)return g;return null;};
  const dlgCtx131=()=>false,nearestInter=()=>null,dev131=()=>OG131.dev,sfx=()=>{};
  const m=eval(code+'\n({update:()=>updatePad(.016)})');return {go:n=>{const t=performance.now();for(let i=0;i<n;i++)m.update();return performance.now()-t;},stats:()=>({extra,lower})};
 }
 const [a,c]=codes.map(rig);a.go(1000);c.go(1000);const aa=[],cc=[];
 for(let i=0;i<11;i++){if(i&1){cc.push(c.go(10000));aa.push(a.go(10000));}else{aa.push(a.go(10000));cc.push(c.go(10000));}}
 const med=l=>[...l].sort((x,y)=>x-y)[Math.floor(l.length/2)];
 return {base:a.stats(),candidate:c.stats(),baseMs:aa,candidateMs:cc,median:[med(aa),med(cc)]};
}
async function full131(browser,htmlPath){
 const dir=path.dirname(htmlPath),ctx=await browser.newContext({viewport:{width:1152,height:752},serviceWorkers:'block'});
 try{
  await ctx.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!=='http://tutorial-game.test')return r.abort();
   if(u.pathname==='/index.html')return r.fulfill({path:htmlPath,contentType:'text/html'});
   const rel=decodeURIComponent(u.pathname.slice(1));if(!rel.startsWith('assets/')||/\.(mp3|ogg|wav|m4a)$/i.test(rel))return r.abort();
   const f=path.resolve(dir,rel);if(!f.startsWith(path.join(dir,'assets')+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.abort();return r.fulfill({path:f});});
  await ctx.routeWebSocket('**/*',()=>{});
  const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.addInitScript("localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,startLoad473:false,tut25:false,k21cin:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb)");
  await p.goto('http://tutorial-game.test/index.html',{waitUntil:'domcontentloaded',timeout:140000});await p.waitForFunction(()=>typeof __ev==='function');
  const ev=s=>p.evaluate(s=>__ev(s),s);
  await ev("SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;intro27Start=d=>{d?.();return true};renderer.compile=()=>{};render=()=>{};startGame(newPlayer('sovalye','Local QA',0),true);1");
  await p.waitForFunction(()=>__ev("MODE==='play'&&Z===TOWN&&!!P?.rig"),{},{timeout:120000});
  const setup="document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew,#w4intro,#atl7,#shipIntro176,#cin27,#gate27').forEach(x=>x.remove());for(const id of OV_IDS)document.querySelector(id)?.classList.add('hide');try{modalClose()}catch(e){}PANEL=null;BOON_OPEN=false;MODE='play';DLG.on=false;IN27.on=false;PRO10.on=false;PRO10.intro=false;SET.tut25=true;P.maxFloor=1;P.reh96=0;P.lvl=1;P.kills=0;P.dead=false;rehTick96();1";
  await ev(setup);
  const ready=await ev("({on:REH96.on,owner:P===REH96.owner,card:!!kart131(),key:REH96.key})");A.ok(ready.on&&ready.owner&&ready.card,JSON.stringify(ready));
  // The existing scheduler decorates an already-visible real card with no mode/key change.
  await ev("dev131set('kb');kartIp131();1");
  const card=await p.locator('#reh96').innerText(),kb=await ev("REH96.el.querySelector('.og131k')?.textContent");A.equal(kb,'Esc');
  await p.keyboard.press('Escape');const ended=await ev("({reh:P.reh96,on:REH96.on,hidden:REH96.el.hidden})");A.deepEqual(ended,{reh:1,on:false,hidden:true});
  // Real application gamepad mapping/underlying controls, synthetic browser API fixture.
  const startPad=await ev("(()=>{window.qaPad131={connected:true,mapping:'standard',index:0,id:'local fixture',axes:[0,0,0,0],buttons:Array.from({length:18},()=>({pressed:false,value:0}))};navigator.getGamepads=()=>[qaPad131];PAD.idx=-1;PAD.id=null;PAD.resume=false;PAD.prev=[];PAD.active=false;P.x=-1000;P.z=-1000;P.reh96=0;rehTick96();updatePad(.016);return {card:!!kart131(),near:!!nearestInter()};})()");A.deepEqual(startPad,{card:true,near:false});
  const input=pressed=>ev("qaPad131.buttons[12].pressed="+pressed+";qaPad131.buttons[12].value="+(pressed?1:0)+";updatePad(.016);({reh:P.reh96,on:REH96.on,hidden:REH96.el.hidden,prev:!!PAD.prev[12]})");
  const first=await input(true);A.deepEqual(first,{...ended,prev:true});
  await ev("P.reh96=0;rehTick96();1");const held=await input(true);A.deepEqual(held,{reh:0,on:true,hidden:false,prev:true});
  const released=await input(false);A.deepEqual(released,{...held,prev:false});const again=await input(true);A.deepEqual(again,first);
  await input(false);
  // The real nearest-interaction priority remains ahead of tutorial skip.
  const near=await ev("(()=>{const w=Z.wellEntry21;P.x=w.x;P.z=w.z;P.reh96=0;rehTick96();return {card:!!kart131(),near:!!nearestInter()};})()");A.deepEqual(near,{card:true,near:true});
  const atWell=await input(true);A.equal(atWell.reh,0);A.equal(atWell.on,true);await input(false);
  await ev("if(PANEL)closePanel();try{modalClose()}catch(e){}PANEL=null;BOON_OPEN=false;DLG.on=false;for(const id of OV_IDS)document.querySelector(id)?.classList.add('hide');document.querySelectorAll('.modal,#gate27').forEach(x=>x.remove());P.x=-1000;P.z=-1000;rehTick96();1");
  const reopen=await ev("({card:!!kart131(),near:!!nearestInter(),panel:PANEL||null})");A.deepEqual(reopen,{card:true,near:false,panel:null});await input(false);const final=await input(true);A.deepEqual(final,first);
  A.deepEqual(errors,[]);return {ready,card,kb,ended,startPad,first,held,released,again,near,atWell,reopen,final,errors};
 }finally{await ctx.close();}
}
async function run(){
 const chrome=process.env.KM_CHROMIUM;if(!chrome)throw Error('KM_CHROMIUM required');
 const b=await chromium.launch({executablePath:chrome,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const proof={};for(const s of ['noCard','pending','cadence','edge','hidden','fallback','noCancel','bfcache']){proof[s]=[];for(const text of[old,next]){const p=await b.newPage();try{await p.setContent('<style>[hidden]{display:none!important}</style>');proof[s].push(await p.evaluate(({fn,code,scenario})=>(new Function('return ('+fn+')'))()(code,scenario),{fn:fixture131.toString(),code:slice(text),scenario:s}));}finally{await p.close();}}}
 let [a,c]=proof.noCard;A.equal(a.extraPoll,600);A.equal(c.extraPoll,0);A.equal(a.underlying,c.underlying);A.ok(a.schedules>=24);A.equal(c.schedules,0);A.equal(a.layouts,0);A.equal(c.layouts,0);
 [a,c]=proof.pending;A.equal(a.reads,100);A.equal(c.reads,0);A.equal(a.additional,c.additional);A.equal(a.text,c.text);
 A.deepEqual(proof.cadence[0].trace,proof.cadence[1].trace);A.equal(proof.cadence[1].padText,'▲');A.equal(proof.cadence[1].ptrText,'');A.equal(proof.cadence[0].s.schedules,proof.cadence[1].s.schedules);
 [a,c]=proof.edge;A.equal(a.firstLayout,2);A.equal(c.firstLayout,1);const {firstLayout:al,...ae}=a,{firstLayout:cl,...ce}=c;A.deepEqual(ae,ce);A.deepEqual([c.firstSkip,c.heldSkip,c.secondSkip,c.nearSkip,c.dlgSkip,c.panelSkip,c.endSkip],[1,1,2,2,2,2,3]);
 for(const s of ['hidden','fallback','noCancel','bfcache']){[a,c]=proof[s];A.equal(a.scheduled,1);A.equal(c.scheduled,1);A.equal(a.hiddenText,'Esc');A.equal(c.hiddenText,'');A.equal(c.hiddenLayouts,0);A.equal(a.afterText,'Esc');A.equal(c.afterText,'Esc');A.equal(c.afterSchedules,2);}
 console.log('actual Chromium DOM tutorial A/B',JSON.stringify(proof));
 const p=await b.newPage();try{await p.route('http://127.0.0.1:8361/',r=>r.fulfill({body:'<html></html>',contentType:'text/html'}));await p.goto('http://127.0.0.1:8361/');const native=await p.evaluate(nativeBench131,[slice(old),slice(next)]);A.equal(native.base.extra,111000);A.equal(native.candidate.extra,0);A.equal(native.base.lower,native.candidate.lower);console.log('native Gamepad API empty browser benchmark',JSON.stringify(native));}finally{await p.close();}
 if(process.env.P45_BASE_HTML131&&process.env.P45_NEXT_HTML131){const a=await full131(b,path.resolve(process.env.P45_BASE_HTML131)),c=await full131(b,path.resolve(process.env.P45_NEXT_HTML131));A.deepEqual(a,c);console.log('full native tutorial entry and keyboard/controller A/B (synthetic pad)',JSON.stringify({base:a,candidate:c}));}
 }finally{await b.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1});
