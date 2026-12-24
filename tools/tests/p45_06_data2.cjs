'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),cp=require('node:child_process');
const root=path.resolve(__dirname,'../..'),rel='src/js/x/958_ekipman_setleri.js',baseRoot=process.env.KM_DATA_BASE;
const baseline=baseRoot?fs.readFileSync(path.join(baseRoot,rel),'utf8'):cp.execFileSync('git',['show','68351ef218465d3f5251c1ee5ff489553d7b07dc:'+rel],{cwd:root,encoding:'utf8'});
const candidate=fs.readFileSync(path.join(root,rel),'utf8');
const fixture=`(()=>{
 const keys=['weapon','helm','armor','gloves','boots','belt','amulet','ring1','ring2'];
 const slot=k=>k.startsWith('ring')?'ring':k;
 const gear=(id,k,more={})=>({id,kind:'gear',slot:slot(k),name:'Fixture '+id,...more});
 function make(size=48,n=9){
  const p={cls:'sovalye',inv:[],eq:{}},preset={items:{}};
  for(let i=0;i<keys.length;i++)p.eq[keys[i]]=gear(100+i,keys[i]);
  for(let i=0;i<size;i++)p.inv.push(i>=size-4?{id:1000+i,kind:'charm',slot:'charm'}:gear(1000+i,keys[i%keys.length]));
  for(let i=0;i<Math.min(7,n);i++)preset.items[keys[i]]=1000+i;
  if(n>=8){preset.items.ring1=108;if(n>=9)preset.items.ring2=107;}
  return {p,preset,max:48};
 }
 const signature=r=>!r.ok?r:{ok:true,steps:r.steps.map(s=>[s.op,s.sl,s.it.id]),eq:Object.fromEntries(Object.keys(r.eq).map(k=>[k,r.eq[k].id])),inv:r.inv.map(it=>it?.id??null),count:r.count};
 function verify(p,preset,max){
  const raw=JSON.stringify(p),refs=[...p.inv,...Object.values(p.eq)],r=SET958.plan(p,preset,max);
  if(JSON.stringify(p)!==raw)throw Error('plan mutated player');
  if(r.ok){
   for(const x of [...r.inv,...Object.values(r.eq),...r.steps.map(s=>s.it)])if(!refs.includes(x))throw Error('identity changed');
  }
  return signature(r);
 }
 function ringFixture(size=48,max=48){
  const f=make(size,0);f.preset.items={ring1:108,ring2:107};f.max=max;return f;
 }
 function randomCases(){
  let seed=13041;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  const out=[];
  for(let i=0;i<800;i++){
   const f=make(12+Math.floor(rnd()*50),1+Math.floor(rnd()*9)),{p,preset}=f;
   f.max=10+Math.floor(rnd()*55);
   if(i%7===0)p.inv.push(p.eq.weapon); // same-reference duplicate across inventory/equip
   if(i%11===0)p.inv.push({...p.inv[0]}); // distinct duplicate
   if(i%13===0)p.inv[0].unid=true;
   if(i%17===0)p.inv[0].cls='cadi';
   if(i%19===0)p.inv[0].slot='armor';
   if(i%23===0)preset.items.weapon=99999;
   if(i%29===0)preset.items.armor=preset.items.weapon;
   if(i%31===0){p.inv[0].id=String(p.inv[0].id);preset.items.weapon=String(1000)}
   if(i%37===0){p.inv[0].id=0;preset.items.weapon=-0}
   if(i%41===0){preset.items.weapon=NaN;preset.items.helm=[]}
   if(i%43===0){p.inv[0]=null;delete p.inv[4];}
   if(i%47===0)p.eq.ring2=p.eq.ring1;
   out.push(verify(p,preset,f.max));
  }
  // Original early failure priority: missing/invalid earlier IDs must
  // win over a later duplicate preset. Numeric vs string remains strict.
  const f=make();
  f.preset.items={weapon:99999,helm:1001,armor:1001};out.push(verify(f.p,f.preset,80));
  f.preset.items={weapon:1001,helm:1001};out.push(verify(f.p,f.preset,80));
  const g=make();g.p.inv.push(g.p.eq.ring1);out.push(verify(g.p,{items:{ring2:107}},80));
  out.push(verify(g.p,{items:{weapon:'1000'}},80));
  for(const max of [44,45,46,48,50]){const q=ringFixture(48,max);out.push(verify(q.p,q.preset,q.max));}
  return out;
 }
 return {make,verify,ringFixture,randomCases};
})()`;
function context(source,measure=true){
 const c=vm.createContext({console});
 vm.runInContext(`
 let MODE='play',PANEL='inv',P=null,Z={kind:'town'},SAVEK='test-slot',INV_MAX=48;
 const EQS=['weapon','helm','armor','gloves','boots','belt','amulet','ring1','ring2'];
 let reads={id:0,kind:0,values:0,valuesRows:0};
 const reset=()=>{reads={id:0,kind:0,values:0,valuesRows:0}};
 const document={head:{append(){}},createElement(){return{}},getElementById(){return null}},queueMicrotask=()=>{},MutationObserver=function(){},T16=(a,b)=>a;
 const memory=new Map(),localStorage={getItem:k=>memory.get(k)||null,setItem(k,v){memory.set(k,v)}};
 `+source+'\nconst QA='+fixture,c);
 if(measure)vm.runInContext(`
 const V=Object.values;Object.values=function(...a){const r=V.apply(this,a);reads.values++;reads.valuesRows+=r.length;return r;};
 function watch(f){
  const seen=new Map(),wrap=x=>{
   if(!x)return x;if(!seen.has(x))seen.set(x,new Proxy(x,{get(t,k,r){if(k==='id')reads.id++;if(k==='kind')reads.kind++;return Reflect.get(t,k,r)}}));return seen.get(x);
  };
  return {p:{...f.p,inv:f.p.inv.map(wrap),eq:Object.fromEntries(Object.keys(f.p.eq).map(k=>[k,wrap(f.p.eq[k])]))},preset:f.preset,max:f.max};
 }
 `,c);
 return s=>vm.runInContext(s,c);
}
const A=context(baseline),B=context(candidate);
assert.equal(A('JSON.stringify(QA.randomCases())'),B('JSON.stringify(QA.randomCases())'));
const errors=JSON.parse(A('JSON.stringify(QA.randomCases().slice(-9))'));
assert.equal(errors[0].why,'missing');assert.equal(errors[1].why,'invalid');assert.equal(errors[2].why,'ambiguous');assert.equal(errors[3].why,'missing');
const metrics={};
for(const [name,expr] of [['broad','QA.make(48,9)'],['narrow','QA.make(48,1)'],['rings','QA.ringFixture(48,48)']]){
 const f=[A,B].map(E=>E(`(()=>{const f=watch(${expr});reset();let ok=0;for(let i=0;i<100;i++){const r=SET958.plan(f.p,f.preset,f.max);if(r.ok)ok++}return JSON.stringify({ok,...reads})})()`)).map(JSON.parse);
 assert.equal(f[0].ok,100);assert.equal(f[1].ok,100);metrics[name]=f;
}
assert(metrics.broad[0].id>50000&&metrics.broad[1].id<7000,metrics.broad);
assert(metrics.broad[0].values>0&&metrics.broad[1].values===0,metrics.broad);
assert(metrics.rings[0].kind>9000&&metrics.rings[1].kind<6000,metrics.rings);
console.log('actual source host 809 dry-run cases exact order/errors/object references and unchanged player, 100 plan operation counts',JSON.stringify(metrics));
const runTiming=n=>{
 const ff=[context(baseline,false),context(candidate,false)];
 for(const e of ff)e(`let f=QA.make(48,${n});for(let i=0;i<1000;i++)SET958.plan(f.p,f.preset,f.max)`);
 const raw=[[],[]];for(let k=0;k<6;k++)for(const i of k%2?[1,0]:[0,1]){
  const t=process.hrtime.bigint();ff[i]('for(let i=0;i<3000;i++)SET958.plan(f.p,f.preset,f.max)');raw[i].push(Number(process.hrtime.bigint()-t)/1e6);
 }
 return raw;
};
console.log('VM ms six alternating 3000 actual plans (not FPS)',JSON.stringify({narrow:runTiming(1),medium:runTiming(4),wide:runTiming(7),broad:runTiming(9)}));
async function native(){
 if(!process.env.KM_DATA_NATIVE)return;
 assert(baseRoot,'KM_DATA_BASE required');
 const {chromium}=require('playwright'),html=fs.readFileSync(path.join(baseRoot,'index.html'),'utf8');
 const emit=s=>s.replace(/catch\((\w+)\)\{\}/g,'catch($1){self.KH&&KH($1)}');
 const src=html.includes(baseline)?baseline:emit(baseline),next=src===baseline?candidate:emit(candidate);
 assert.equal(html.split(src).length,2);
 const marker=html.lastIndexOf('})();');assert(marker>0);
 const h=html.slice(0,marker)+'\nwindow.qaPlan958=s=>eval(s);\n'+html.slice(marker),variants=[h,h.replace(src,next)];
 const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const result=[];
  for(let i=0;i<2;i++){
   const ctx=await browser.newContext({viewport:{width:1152,height:700},serviceWorkers:'block'});
   const url='http://127.0.0.1:37310/';
   await ctx.route('**/*',r=>r.request().url()===url?r.fulfill({body:variants[i],contentType:'text/html; charset=utf-8'}):r.abort());
   await ctx.routeWebSocket('**/*',s=>s.close());
   const pg=await ctx.newPage(),errors=[];pg.on('pageerror',e=>errors.push(String(e)));
   await pg.addInitScript("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));const r=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:r(cb);");
   await pg.goto(url,{waitUntil:'domcontentloaded',timeout:90000});await pg.waitForFunction("typeof qaPlan958==='function'");
   const v=await pg.evaluate(s=>qaPlan958(s),`(()=>{
    const QA=${fixture},cases=JSON.stringify(QA.randomCases()),f=QA.make(),ring=QA.ringFixture();
    let reads={id:0,kind:0,values:0,valuesRows:0};
    const watch=f=>{
     const seen=new Map(),wrap=x=>{if(!x)return x;if(!seen.has(x))seen.set(x,new Proxy(x,{get(t,k,r){if(k==='id')reads.id++;if(k==='kind')reads.kind++;return Reflect.get(t,k,r)}}));return seen.get(x)};
     return {p:{...f.p,inv:f.p.inv.map(wrap),eq:Object.fromEntries(Object.keys(f.p.eq).map(k=>[k,wrap(f.p.eq[k])]))},preset:f.preset,max:f.max};
    };
    const V=Object.values;Object.values=function(...a){const r=V.apply(this,a);reads.values++;reads.valuesRows+=r.length;return r};
    const counts=[];
    try{for(const x of [f,ring]){const q=watch(x);reads={id:0,kind:0,values:0,valuesRows:0};
     for(let n=0;n<100;n++){if(!SET958.plan(q.p,q.preset,q.max).ok)throw Error('fixture not approved')}
     counts.push({...reads});
    }}finally{Object.values=V;}
    const tm=[];
    for(const n of [1,4,9]){const x=QA.make(48,n);for(let j=0;j<200;j++)SET958.plan(x.p,x.preset,x.max);const start=performance.now();
     for(let j=0;j<3000;j++)SET958.plan(x.p,x.preset,x.max);tm.push(performance.now()-start);
    }
    return {cases,counts,tm};
   })()`);
   assert.deepEqual(errors,[]);result.push(v);await ctx.close();
  }
  assert.equal(result[0].cases,result[1].cases);
  const a=result[0].counts,b=result[1].counts;
  assert(a[0].id>50000&&b[0].id<7000&&a[0].values>0&&b[0].values===0,a);
  assert(a[1].kind>9000&&b[1].kind<6000);
  console.log('Chromium actual emitted 958 809 dry-run cases byte/state/order/reference parity, 0 pageerror, 100 plan operations and 3000 local plan ms',JSON.stringify(result.map(({cases,...x})=>x)));
 }finally{await browser.close()}
}
native().catch(e=>{console.error(e);process.exitCode=1});
