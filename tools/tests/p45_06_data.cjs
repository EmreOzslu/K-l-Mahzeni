'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),cp=require('node:child_process');
const root=path.resolve(__dirname,'../..'),rel='src/js/x/959_gelisim_gunlugu.js',baseRoot=process.env.KM_DATA_BASE;
const baseline=baseRoot?fs.readFileSync(path.join(baseRoot,rel),'utf8'):
 cp.execFileSync('git',['show','68351ef218465d3f5251c1ee5ff489553d7b07dc:'+rel],{cwd:root,encoding:'utf8'});
const candidate=fs.readFileSync(path.join(root,rel),'utf8');
const read=p=>fs.readFileSync(path.join(baseRoot||root,p),'utf8');
const stat=read('src/js/arayuz/09_ui.js').match(/function statSnap\(\)[^\n]+/)[0];
function ctx(source,measure=true){
 const c=vm.createContext({console});
 vm.runInContext(`
 let P=null,MODE='play',PANEL=null,SAVEK='qa-slot',Z={kind:'town'};
 const EQS=['weapon','helm','armor','gloves','boots','belt','amulet','ring1','ring2'];
 const ST={maxHp:170,maxEs:25,maxMp:31,armor:18.3,eva:7.9,atkBase:11,spBase:15,aspd:1.3,cspd:1.2,inc:{phys:40,spell:80},more:{phys:1.1},res:{fire:17,cold:25,light:-4},move:1.15};
 let calls={stats:0,visits:0,filter:0,map:0,slice:0},clock=1798000000000;
 const mem=new Map(),localStorage={getItem:k=>mem.get(k)||null,setItem(k,v){mem.set(k,v)}};
 const q=[],queueMicrotask=f=>q.push(f),flush=()=>{while(q.length)q.shift()()};
 Date.now=()=>clock++;
 const hooks=[],ON={add(ev,fn,p,id){hooks.push({ev,fn,p,id})}},fire=ev=>hooks.filter(h=>h.ev===ev&&h.id==='gun959'+ev).forEach(h=>h.fn());
 const document={createElement:()=>({}),head:{append(){}},getElementById:()=>null},T16=(a,b)=>a;
 ${stat}
 const statNative=statSnap;statSnap=()=>{calls.stats++;return statNative()};
 const player=(createdAt=1797999999999)=>({createdAt,cls:'sovalye',lvl:16,maxFloor:11,tree:[],eq:Object.fromEntries(['weapon','armor','helm','gloves','boots'].map((sl,i)=>[sl,{id:9000+i,kind:'gear',name:'Kül '+sl,slot:sl,mods:[{k:'life',v:10},{k:'armor',v:2},{k:'res',v:4.25},{k:'fire',v:3}],up:1,q:2}]))});
 const watch=raw=>new Proxy(raw,{get(t,k,r){if(typeof k==='string'&&/^\\d+$/.test(k))calls.visits++;return Reflect.get(t,k,r)}});
 const reset=()=>{calls={stats:0,visits:0,filter:0,map:0,slice:0}};
 `,c);
 if(measure)vm.runInContext(`
 const F=Array.prototype.filter,M=Array.prototype.map,S=Array.prototype.slice;
 Array.prototype.filter=function(...a){calls.filter++;return F.apply(this,a)};
 Array.prototype.map=function(...a){calls.map++;return M.apply(this,a)};
 Array.prototype.slice=function(...a){calls.slice++;return S.apply(this,a)};
 `,c);
 vm.runInContext(read('src/js/x/958_ekipman_setleri.js')+'\n'+source+'\nflush()',c);
 return s=>vm.runInContext(s,c);
}
const old=ctx(baseline),fresh=ctx(candidate);
const both=s=>[old(s),fresh(s)];
function parity(s){const [a,b]=both('JSON.stringify('+s+')');assert.equal(a,b,s);return a;}
both('P=player();reset()');
parity('GUN959.make(P,1234)');
both(`P.eq.weapon.mods=[null,{k:'a',v:5},,{k:'bad',v:NaN},...Array.from({length:40},(_,i)=>({k:'long_field_name_'+i+'_'.repeat(35),v:i+.125})),{k:'not-in-cap',v:99}];P.eq.armor.tmp={k:'tmp',v:7};P.eq.armor.up=17;P.eq.armor.q='invalid'`);
parity('GUN959.make(P,1234)');assert.equal(fresh('GUN959.make(P,1234).gear.weapon.mods.length'),20);
both('P=player()');
const modMetrics=[];
for(const f of [old,fresh]){f('reset();for(let i=0;i<100;i++)GUN959.make(P,1234)');modMetrics.push(JSON.parse(f('JSON.stringify(calls)')))}
assert.equal(modMetrics[0].filter,500);assert.equal(modMetrics[0].map,500);assert.equal(modMetrics[0].slice,500);
assert.equal(modMetrics[1].filter,0);assert.equal(modMetrics[1].map,0);assert.equal(modMetrics[1].slice,0);
both(`for(let i=0;i<30;i++){P.lvl=16+i;GUN959.record()}SET958.secureWrite('diary',watch(GUN959.list()),P);reset()`);
const recordMetrics=[];
for(const f of [old,fresh]){
 const before=f("localStorage.getItem(SET958.storeKey('diary'))");
 f('for(let i=0;i<100;i++)GUN959.record()');
 assert.equal(f("localStorage.getItem(SET958.storeKey('diary'))"),before);
 recordMetrics.push(JSON.parse(f('JSON.stringify(calls)')));
}
assert.equal(recordMetrics[0].stats,100);assert.equal(recordMetrics[1].stats,0);
assert.equal(recordMetrics[0].visits,3000);assert.equal(recordMetrics[1].visits,100);
assert.equal(recordMetrics[1].filter,0);assert.equal(recordMetrics[1].map,0);assert.equal(recordMetrics[1].slice,0);
// Stat-only changes retain old entry; level, floor, gear and tree changes
// must capture the real current native statSnap without changing schema.
both('ST.maxHp=999;ST.res.fire=33;GUN959.record()');assert.equal(fresh('GUN959.list().at(-1).stats.maxHp'),170);
for(const change of ['P.lvl++','P.maxFloor++','P.eq.armor.mods[0].v=20','P.tree.push(17)']){
 both(change);parity('GUN959.record()');parity("localStorage.getItem(SET958.storeKey('diary'))");
 assert.equal(fresh('GUN959.list().at(-1).stats.maxHp'),999);
}
assert.equal(fresh('GUN959.list().length'),30);
both(`(()=>{const one=GUN959.make(P,123);const raw=Array.from({length:500},(_,i)=>i%3===0?null:{...one,t:i});delete raw[489];raw[499]={t:NaN};SET958.secureWrite('diary',watch(raw),P);reset()})()`);
parity('GUN959.list()');
const listMetrics=[old,fresh].map(f=>JSON.parse(f('JSON.stringify(calls)')));
assert(listMetrics[0].visits>490&&listMetrics[1].visits<50,listMetrics);
assert.equal(fresh('GUN959.list().length'),30);
assert.equal(fresh('GUN959.list()!==GUN959.list()&&GUN959.list()[0]===GUN959.list()[0]'),true,'public list fresh array/same row refs');
both('P.lvl++');parity('GUN959.record()');parity("localStorage.getItem(SET958.storeKey('diary'))");
for(const f of [old,fresh]){
 f(`P=player(1700000000001);let firstOwner=P;fire('kill');P=player(1700000000002);let secondOwner=P;fire('kill');fire('floor');flush()`);
 assert.equal(f('GUN959.list(firstOwner).length'),0);
}
assert.equal(old('GUN959.list(secondOwner).length'),0,'old misses new owner event');
assert.equal(fresh('GUN959.list(secondOwner).length'),1,'new owner gets exactly one record');
both("P.lvl++;fire('kill');fire('floor');fire('kill');flush()");
assert.equal(old('GUN959.list(secondOwner).length'),1);assert.equal(fresh('GUN959.list(secondOwner).length'),2);
console.log('journal host exact schema/bytes and stat/gear/level/floor/tree parity, malformed sparse last30, immutable owner switch',JSON.stringify({mods:modMetrics,unchanged:recordMetrics,list:listMetrics,owners:[0,1]}));
// Separate, uninstrumented arrays, no proxies, actual source stat math.
const times=[[],[]],bench=[ctx(baseline,false),ctx(candidate,false)];
for(const f of bench)f('P=player();for(let i=0;i<30;i++){P.lvl=i;GUN959.record()}for(let i=0;i<1000;i++)GUN959.record()');
for(let turn=0;turn<6;turn++)for(const i of turn%2?[1,0]:[0,1]){
 const t=process.hrtime.bigint();bench[i]('for(let i=0;i<3000;i++)GUN959.record()');times[i].push(Number(process.hrtime.bigint()-t)/1e6);
}
console.log('VM raw ms, six alternating 3000 unchanged record rounds (not FPS)',JSON.stringify(times));
async function native(){
 if(!process.env.KM_DATA_NATIVE)return;
 assert(baseRoot,'KM_DATA_BASE required');
 const {chromium}=require('playwright'),html=fs.readFileSync(path.join(baseRoot,'index.html'),'utf8');
 const emit=s=>s.replaceAll('catch(_){}','catch(_){self.KH&&KH(_)}');
 const oldSource=html.includes(baseline)?baseline:emit(baseline),newSource=oldSource===baseline?candidate:emit(candidate);
 assert.equal(html.split(oldSource).length,2,'exact built 959 anchor');
 const marker=html.lastIndexOf('})();');assert(marker>0);
 const h=html.slice(0,marker)+'\nwindow.qa959=s=>eval(s);\n'+html.slice(marker),variants=[h,h.replace(oldSource,newSource)];
 const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const results=[];
  for(let i=0;i<2;i++){
   const ctx=await browser.newContext({viewport:{width:1152,height:700},serviceWorkers:'block'});
   const url='http://127.0.0.1:37309/';
   await ctx.route('**/*',r=>r.request().url()===url?r.fulfill({body:variants[i],contentType:'text/html; charset=utf-8'}):r.abort());
   await ctx.routeWebSocket('**/*',s=>s.close());
   const pg=await ctx.newPage(),errors=[];pg.on('pageerror',e=>errors.push(String(e)));
   await pg.addInitScript("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));const r=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:r(cb);");
   await pg.goto(url,{waitUntil:'domcontentloaded',timeout:90000});await pg.waitForFunction("typeof qa959==='function'");
   const ev=s=>pg.evaluate(s=>qa959(s),s);
   const measured=await ev(`(()=>{
    // Actual player/statSnap, isolated synthetic character.
    MODE='play';P=newPlayer('sovalye','QA 959');Z=TOWN;PANEL=null;SEL=null;
    P.createdAt=1798000009590;P.lvl=16;P.maxFloor=11;P.tree=[];P.eq={};P.inv=[];
    const slots=['weapon','armor','helm','gloves','boots'];
    for(let n=0;n<slots.length;n++){const sl=slots[n];P.eq[sl]={id:95900+n,kind:'gear',slot:sl,name:'Fixture '+sl,base:'Fixture '+sl,rar:2,il:10,def:{armor:5},imp:{},mods:[{k:'life',v:5},{k:'armor',v:10}],q:0};}
    const D=Date.now;let t=1798000010000;Date.now=()=>t++;
    try{
     // Calculate actual native stats once; journal level progression still
     // records the live stat snapshot and is checked across both sources.
     calcStats();for(let n=0;n<30;n++){P.lvl=16+n;GUN959.record()}
     const key=SET958.storeKey('diary'),raw=localStorage.getItem(key),state=JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]])));
     let stats=0,visits=0;const snap=statSnap;
     statSnap=function(){stats++;return snap.apply(this,arguments)};
     const arr=new Proxy(GUN959.list(),{get(o,k,r){if(typeof k==='string'&&/^\\d+$/.test(k))visits++;return Reflect.get(o,k,r)}});
     SET958.secureWrite('diary',arr,P);visits=0;
     const start=performance.now();
     for(let n=0;n<100;n++)GUN959.record();
     const ms=performance.now()-start,unchangedVisits=visits;
     statSnap=snap;
     const parity=raw===localStorage.getItem(key)&&state===JSON.stringify(Object.fromEntries(PERSIST.map(k=>[k,P[k]])));
     P.lvl++;calcStats();const entry=GUN959.record(),actual=snap();
     return {stats,visits:unchangedVisits,ms,parity,raw,changedStats:entry.stats.maxHp===actual.maxHp&&entry.stats.armor===actual.armor,after:localStorage.getItem(key)};
    }finally{Date.now=D;}
   })()`);
   assert(measured.parity&&measured.changedStats);
   const owners=await ev(`(async()=>{
    const native=P,a={...native,createdAt:1798000009591},b={...native,createdAt:1798000009592},fn=ON._.kill.find(h=>h.id==='gun959kill').fn;
    P=a;fn();P=b;fn();fn();await Promise.resolve();
    const out=[GUN959.list(a).length,GUN959.list(b).length];P=native;return out;
   })()`);
   assert.deepEqual(errors,[]);results.push({...measured,owners});await ctx.close();
  }
  const [a,b]=results;
  assert.equal(a.raw,b.raw);assert.equal(a.after,b.after);
  assert.equal(a.stats,100);assert.equal(b.stats,0);
  assert.equal(a.visits,3000);assert.equal(b.visits,100);
  assert.deepEqual(a.owners,[0,0]);assert.deepEqual(b.owners,[0,1]);
  console.log('Chromium native statSnap/gear journal exact raw changed and unchanged, player state parity, owner switch; no actual user data',JSON.stringify(results.map(({raw,after,...x})=>x)));
 }finally{await browser.close()}
}
native().catch(e=>{console.error(e);process.exitCode=1});
