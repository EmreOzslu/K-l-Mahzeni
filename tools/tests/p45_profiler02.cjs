/* P45-02-PROF: actual legacy modules in controlled runtime. No physical FPS claim. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.env.ASH_ROOT||path.resolve(__dirname,'../..');
const before=process.env.ASH_BASE;
const files=['src/js/cekirdek/99zzzzzzzzzzz_prf25.js','src/js/x/260_rota.js','src/js/x/581_mobil_olcum.js'];
function runtime(dir){
 const c=vm.createContext({console});vm.runInContext(`
 let now=100,clockReads=0,seq=0,timers=new Map(),sorts=0,filters=0,observer,shown=0,routeShows=0;
 const performance={now(){clockReads++;return now;}},setTimeout=(f,delay)=>{timers.set(++seq,{f,delay});return seq;},clearTimeout=i=>timers.delete(i),setInterval=setTimeout,clearInterval=clearTimeout;
 const events={},document={hidden:false,body:{},head:{appendChild(){}},createElement(){return{}},addEventListener(k,f){(events[k]||(events[k]=[])).push(f)}},location={search:''},navigator={userAgent:'TEST'},localStorage={getItem(){return null}},innerWidth=900,innerHeight=500,screen={width:900,height:500},devicePixelRatio=1;
 const MutationObserver=class{constructor(fn){this.fn=fn;this.records=[];this.disconnected=false;observer=this;}observe(){}takeRecords(){const a=this.records;this.records=[];return a;}disconnect(){this.disconnected=true;}};
 let MODE='play',P={},TOWN={kind:'town',enemies:[]},Z=TOWN,NET={on:false},XTICK=[],SET={},FGOV={lv:0,hz:60},scene={},IP153={big:false},ANDROID296=false,MOBILE=false;
 let renderer={render(){return 17;},getPixelRatio(){return 1;},info:{render:{calls:2,triangles:3}},domElement:{getBoundingClientRect(){return {width:900,height:500}}},getContext(){return {drawingBufferWidth:900,drawingBufferHeight:500,getContextAttributes(){return {antialias:true}}}}};
 const ENEMY={a:{},b:{}},spawnEnemy=(z,...args)=>z.enemies.push(args);let render=()=>8,switchZone=()=>{},enterFloor=()=>{Z={kind:'dungeon',enemies:[]}},goTown=()=>{Z=TOWN},mode132=()=>'',mode430=()=>'',auto474=()=>false;
 const ON={handlers:{},add(k,f){this.handlers[k]=f}},T16=(a,b)=>a,msg=()=>{},modal=()=>{shown++;},esc=s=>s;let setHTML=()=>'';
 const oldSort=Array.prototype.sort;Array.prototype.sort=function(){if(this.length>50)sorts++;return oldSort.apply(this,arguments);};
 const oldFilter=Array.prototype.filter;Array.prototype.filter=function(){if(this.length>50)filters++;return oldFilter.apply(this,arguments);};
 const runTimer=ms=>{let entry=[...timers].find(e=>e[1].delay===ms);if(!entry)return false;timers.delete(entry[0]);entry[1].f();return true};
 `,c);for(const f of files)vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),c,{filename:f});return s=>vm.runInContext(s,c);
}
const cv=runtime(root),av=before&&runtime(before);
const perf=e=>JSON.parse(e(`JSON.stringify((()=>{prfStart25(10);clockReads=0;for(let i=0;i<600;i++){now+=8+(i%19);prfFrame25();}const reads=clockReads;sorts=0;filters=0;const R=prfStop25();return {reads,sorts,filters,nfr:R.nfr,p50:R.p50,p95:R.p95,p99:R.p99,cadence:R.device580.cadence}})())`));
const result=perf(cv);assert.equal(result.reads,600);assert.equal(result.sorts,1);assert.equal(result.filters,1);if(av){const old=perf(av);assert.equal(old.reads,1199);assert.equal(old.sorts,4);assert.equal(old.filters,3);assert.deepEqual({...result,reads:old.reads,sorts:old.sorts,filters:old.filters},old);console.log('diagnostics exact percentile/cadence; clock reads',old.reads,'->',result.reads,'sample sorts',old.sorts,'->',result.sorts,'sample filters',old.filters,'->',result.filters);}
if(av){const oldDefect=runtime(before);assert.equal(oldDefect(`prfStart25(0.01);now+=20;prfFrame25();prfFrame25();prfFrame25();[...timers.values()].filter(x=>x.delay===0).length`),3);assert.equal(oldDefect(`observer.records=[{target:{id:'last',nodeType:1}}];!prfStop25().domTop.includes('#last×1')`),true);assert.equal(oldDefect(`rotaStart260();NET.on=true;ON.handlers.hurt()===0`),true);}
for(const invalid of [0,-1,NaN,Infinity,Number.MAX_VALUE])assert.equal(cv(`(()=>{prfStart25(${invalid});const d=PRF25.dur;prfStop25();return d===10000})()`),true);
assert.equal(cv(`prfStart25(0.01);now+=20;prfFrame25();prfFrame25();prfFrame25();[...timers.values()].filter(x=>x.delay===0).length`),1);
const stale=cv(`(()=>{const f=[...timers.values()].find(x=>x.delay===0).f;prfStop25();prfStart25(10);f();return PRF25.on})()`);assert.equal(stale,true);
assert.equal(cv(`observer.records=[{target:{id:'last',nodeType:1}}];const rr=prfStop25();rr.domTop.includes('#last×1')&&observer.disconnected&&PRF25.mo===null`),true);
assert.equal(cv(`rotaStart260()&&ROTA260.koru&&ON.handlers.hurt()===0`),true);
assert.equal(cv(`NET.on=true;ON.handlers.hurt()===undefined`),true);assert.equal(cv(`runTimer(3000);!ROTA260.on&&!ROTA260.koru&&ROTA260.timer===null`),true);
assert.equal(cv(`NET.on=false;rotaStart260();const staleTimer=timers.get(ROTA260.timer).f;rotaAbort260();rotaStart260();const nextTimer=ROTA260.timer;staleTimer();ROTA260.timer===nextTimer&&ROTA260.on`),true);
assert.equal(cv(`runTimer(3000);PRF25.on&&ROTA260.profile===PRF25.run`),true);
assert.equal(cv(`const previousShown=shown;document.hidden=true;events.visibilitychange.forEach(f=>f());!ROTA260.on&&!ROTA260.koru&&!PRF25.on&&shown===previousShown`),true);
assert.equal(cv(`document.hidden=false;rotaStart260();Z={kind:'outside'};ON.handlers.hurt()===undefined`),true);assert.equal(cv(`runTimer(3000);!ROTA260.on&&!ROTA260.koru`),true);
assert.equal(cv(`Z=TOWN;rotaStart260();P={};ON.handlers.hurt()===undefined`),true);assert.equal(cv(`runTimer(3000);!ROTA260.on&&!ROTA260.koru`),true);
assert.equal(cv(`Z=TOWN;rotaStart260();const beforeManual=shown;prfStart25(10);prfStop25();!ROTA260.on&&!ROTA260.koru&&shown===beforeManual+1`),true);
assert.equal(cv(`Z=TOWN;P.dead=true;!rotaStart260()&&!ROTA260.koru`),true);
assert.equal(cv(`P.dead=false;prfStart25(1000);for(let i=0;i<4100;i++){now++;prfFrame25();}const truncated=prfStop25();truncated.nfr===4099&&truncated.sampledFrames===4096`),true);
assert.equal(cv(`Z=TOWN;P={x:1,z:1};rotaStart260();runTimer(3000);prfStop25();runTimer(400);runTimer(6000);prfStop25();runTimer(400);runTimer(2500);prfStop25();runTimer(400);ROTA260.st.map(r=>r.stage).join(',')==='kale,zindan,savas'&&ROTA260.spawned===40&&Z===TOWN&&!ROTA260.on&&!ROTA260.koru&&ROTA260.timer===null`),true);
console.log('PASS: exact sample accounting, one guarded timeout, stale timer safety, pending mutation record, online/hidden/zone/player route cancellation, truncated count.');
