/* P45-06 DOT: exact legacy seal and local privacy-report export A/B.
 * No account, network, real record, server rules or device FPS assertions. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'../..'),base=process.env.P45_BASE||'68351ef218465d3f5251c1ee5ff489553d7b07dc';
const old=p=>execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8'});
const current=p=>fs.readFileSync(path.join(root,p),'utf8');
const sealPath='src/js/x/735_kayit_guvenligi.js',reportPath='src/js/x/1050_cihaz_raporu.js';
const native=execFileSync('git',['show','HEAD:src/js/cekirdek/10_main.js'],{cwd:root,encoding:'utf8'});
const nativeSave=native.split('\n').find(l=>l.startsWith('function save(){')),persist=native.split('\n').find(l=>l.startsWith('const PERSIST='));
assert(nativeSave&&persist);
function fixture(source){
 const store=new Map(),c=vm.createContext({Date:class extends Date{static now(){return 1760000000000}},
  localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v))},
  T16:(a,b)=>a,acik710:()=>true,MODE:'play',SAVEK:'fixture-slot',SAVE_EPOCH:'e20261213',location:{search:''},ACC:{},
  accLogout:()=>{},accLogin:()=>{},NSLOT:16,MAXFLOOR:250,TIERS:Array(4),INV_MAX:160,CLASSES:{sovalye:{},cadi:{}},
  clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),weekNo:()=>7,setTimeout:()=>1,msg:()=>{},P:null,performance});
 vm.runInContext(persist+'\n'+current('src/js/x/730_sonsuz_inis.js').split('\n').find(l=>l.startsWith("PERSIST.push('son730')"))+'\n'+nativeSave+'\nfunction loadSave(){try{return JSON.parse(localStorage.getItem(SAVEK)||"null");}catch{return null;}}\n'+source,c);
 const run=s=>vm.runInContext(s,c);
 return {run,store,c};
}
const make=(n=140)=>({cls:'sovalye',name:'Kül 🙂',lvl:42,xp:13829.8,gold:123456,maxFloor:89,floor:89,acts:2,tier:3,v:5,v6:1,treePts:10,
 inv:Array.from({length:n},(_,i)=>({kind:'gear',slot:'weapon',base:i%4?'Kül🌙':'𐐷',uid:'i'+i,rar:i%7,il:i%250,q:85,iid:'item'+i,mods:[{k:'phys',v:10},{k:'ice',v:2}],name:'Fixture '+i})),
 eq:Object.fromEntries(['weapon','helm','armor','belt','gloves','boots','ring','amulet'].map((k,i)=>[k,{kind:'gear',slot:k,base:k,uid:'eq'+i,rar:3,il:50,q:90,mods:[{k:'phys',v:1}],name:k}])),
 stash:[null,{kind:'junk'}],son730:{b:{y:7,d:12}},karantina735:[]});
const a=fixture(old(sealPath)),b=fixture(current(sealPath));
const expr=x=>'JSON.parse('+JSON.stringify(JSON.stringify(x))+')';
const seal=(ctx,p)=>ctx.run('DOGRU735.ozet('+expr(p)+')');
const equal=(p)=>assert.equal(seal(a,p),seal(b,p));
for(let n of [0,1,50,140,250])equal(make(n));
for(const p of [
 {},{cls:null,lvl:null,xp:null,gold:null,inv:null,eq:null,stash:null},{cls:'constructor',lvl:'5',xp:'bad',gold:'3.4',inv:[null,false,true,0,'a',{},[1]],eq:'text',stash:'legacy'},
 {...make(5),name:'<test>',cls:'𐐷\uD800',gold:-1.6,xp:Infinity},
 {...make(3),inv:[],eq:{'z|,':null,'a𐐷':{rar:0,uid:'\uDFFF',mods:[]}},stash:{length:'legacy'}},
 {...make(2),inv:[{uid:'x|,=漢',rar:0,il:0,mods:[]}],son730:{b:{y:'|',d:',',x:null}}},
 {...make(1),inv:[{rar:0,il:0,uid:0,base:'a',mods:null}],stash:[],eq:[null]},
 JSON.parse('{"cls":"sovalye","inv":[],"eq":{"__proto__":{"rar":5}},"stash":[]}')
])equal(p);
// Malformed legacy values and UTF-16 units preserve old behavior. Custom
// arrays deliberately take legacy code to avoid changing species/map rules.
for(const e of [
 '({inv:{length:1}})','({inv:5})','({inv:[] ,eq:null})',
 '({inv:[,null,,{uid:"x",mods:[]}],eq:{"x":null},stash:[,]})',
 '(()=>{const inv=[1,2];inv.map=()=>["old-map"];return {inv,eq:{}}})()',
 '(()=>{class Legacy extends Array{};return {inv:new Legacy(1,2),eq:{}}})()',
 '({cls:Symbol("x"),inv:[],eq:{}})','({gold:NaN,xp:Infinity,inv:[],eq:{}})'
]){
 const call=c=>{try{return ['ok',c.run('DOGRU735.ozet('+e+')')];}catch(err){return ['error',err.name];}};
 assert.deepEqual(call(b),call(a),e);
}
let rng=42;const rand=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/2**32);
for(let j=0;j<200;j++){const p=make(Math.floor(rand()*180));p.gold=rand()*1e12;p.xp=rand()*1e15;p.tier=Math.floor(rand()*4);p.inv.forEach((i,n)=>{if(n%7===0)i.uid=['ÿ','🌩','汉','a|,','\uD800','\uDFFF'][j%6]+n;if(rand()<.03)i.mods=[];});equal(p);}
const row={n:'Kül𐐷',c:'sovalye',l:42,w:7,d:10,k:'',y:0,h:'old'};
for(const r of [row,{...row,n:'x|,=\uD800'},JSON.parse('{"x":"ß","__proto__":{"u":1},"h":"old"}'),{...row,arr:[1,null,'x'],obj:{a:3}},{}]){
 for(const k of ['sonsuz','hiz3','hafta','☀']){
  let sa=a.run('DOGRU735.imzala('+JSON.stringify(k)+','+expr(r)+').h'),sb=b.run('DOGRU735.imzala('+JSON.stringify(k)+','+expr(r)+').h');
  assert.equal(sb,sa);
 }
}
for(const s of ['','ASCII','Kül🌩','\uD800x\uDFFF','汉\u0000\uFFFF'])assert.equal(a.run('DOGRU735.fnv('+JSON.stringify(s)+')'),b.run('DOGRU735.fnv('+JSON.stringify(s)+')'));
// Old stored seal must load cleanly, and actual native save() must persist the
// exact same bytes after the x735 getter computes the seal at write time.
const hero=make(110);hero.mz735=seal(a,hero);
for(const c of [a,b]){
 c.store.set('fixture-slot',JSON.stringify(hero));
 assert.equal(c.run('loadSave().kirli735||0'),0);
 c.run('P=loadSave();P.gold+=1;P.lvl+=1;save()');
 assert.equal(c.run('loadSave().kirli735||0'),0);
}
assert.equal(a.store.get('fixture-slot'),b.store.get('fixture-slot'));
const tampered={...hero,gold:hero.gold+100};
for(const c of [a,b]){c.store.set('fixture-slot',JSON.stringify(tampered));assert.equal(c.run('loadSave().kirli735'),1);}
console.log('x735: 200 randomized + 13 legacy/UTF-16 cases, old stored seal accepted, tamper still marked, actual native save bytes and new seal exact.');
function measure(source){
 const c=fixture(source);
 c.run('globalThis.p='+expr(make(140))+';globalThis.r='+expr(row)+';globalThis.m={mapped:0,joinedUnits:0};const om=Array.prototype.map,oj=Array.prototype.join;Array.prototype.map=function(...a){const x=om.apply(this,a);m.mapped+=x.length;return x;};Array.prototype.join=function(...a){const x=oj.apply(this,a);m.joinedUnits+=x.length;return x;};');
 const snap=()=>JSON.parse(c.run('JSON.stringify(m)'));
 c.run('for(let i=0;i<100;i++){p.gold++;DOGRU735.ozet(p);}');
 const save=snap();c.run('m.mapped=0;m.joinedUnits=0;for(let i=0;i<100;i++){r.d=i;DOGRU735.imzala("sonsuz",r);}');
 return {save,rows:snap()};
}
const mA=measure(old(sealPath)),mB=measure(current(sealPath));
assert.equal(mB.save.mapped,0);assert.equal(mB.rows.mapped,0);
assert.ok(mB.save.joinedUnits<mA.save.joinedUnits/5);assert.equal(mB.rows.joinedUnits,0);
console.log('100 native seal computations mapped refs / joined UTF-16 units:',mA.save,'→',mB.save,'; 100 leaderboard signatures:',mA.rows,'→',mB.rows);
// Timing is a bounded host microbenchmark, not device FPS. Alternate order.
const times=[[],[]],bench=[fixture(old(sealPath)),fixture(current(sealPath))];
for(const c of bench)c.run('globalThis.p='+expr(make(140))+';for(let i=0;i<200;i++)DOGRU735.ozet(p)');
for(let j=0;j<8;j++)for(const k of j%2?[1,0]:[0,1])times[k].push(bench[k].run('(()=>{const t=performance.now();for(let i=0;i<300;i++){p.gold++;DOGRU735.ozet(p)}return (performance.now()-t)/300})()'));
console.log('Host alternating seal median ms/call (not FPS):',times.map(t=>+t.sort((a,b)=>a-b)[4].toFixed(4)));

if(!process.argv.includes('--browser'))process.exit(0);
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
 async function reportCase(source){
  const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.route('**/*',r=>r.abort()); // local setContent only; no actual network or share
  const pre=`<div id=panel></div><script>
   const M=window.M={files:[],canShare:[],shared:[],downloads:[],made:[],revoked:[],copy:[]};
   const NativeFile=File;window.File=new Proxy(NativeFile,{construct(t,a,n){const f=Reflect.construct(t,a,n);M.files.push(f);return f;}});
   const create=URL.createObjectURL.bind(URL),revoke=URL.revokeObjectURL.bind(URL);
   URL.createObjectURL=f=>{const u=create(f);M.made.push([u,f]);return u;};URL.revokeObjectURL=u=>{M.revoked.push(u);revoke(u);};
   let failClick=false,failShare=false;HTMLAnchorElement.prototype.click=function(){if(failClick)throw Error('fixture click');M.downloads.push([this.download,this.href]);};
   Object.defineProperty(navigator,'canShare',{configurable:true,value:x=>{M.canShare.push(...x.files);return true;}});
   Object.defineProperty(navigator,'share',{configurable:true,value:async x=>{if(failShare)throw new DOMException('cancel','AbortError');M.shared.push(...x.files);}});
   Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('fixture clipboard')}}});
   const timer=new Map();let seq=100,clock=0;const realSet=setTimeout.bind(window),realClear=clearTimeout.bind(window);
   window.setTimeout=(f,n,...args)=>n===15000||n===10000?(timer.set(++seq,{f,n,args}),seq):realSet(f,n,...args);
   window.clearTimeout=i=>{if(!timer.delete(i))realClear(i);};window.setInterval=(f,n)=>(timer.set(++seq,{f,n,args:[]}),seq);window.clearInterval=i=>timer.delete(i);
   Object.defineProperty(performance,'now',{configurable:true,value:()=>clock});
   const fire=n=>{for(const [id,t] of [...timer])if(t.n===n){timer.delete(id);t.f(...t.args);}};
   let MODE='play',P={dead:false},Z={kind:'town'},PANEL='set',BOON_OPEN=false,SET={q:'low'};
   const T16=(a,b)=>a;let setHTML=()=>'',openPanel=k=>{PANEL=k;},renderPanel=()=>{document.querySelector('#panel').innerHTML=setHTML();};
   const closePanel=()=>{PANEL=null;};let frameCount=60;
   window.KO632={on:false,run:0,start(){this.on=true;this.run++;return true;},stop(){this.on=false;return {surum:'b1',toplamCizimKaresi:frameCount,asamalar:[{aralik:{n:60,mean:20}}]};}};
   <\/script><script>`;
  await page.setContent(pre+source+`\n renderPanel();<\/script>`);
  const result=await page.evaluate(async()=>{
   const start=()=>{PANEL='set';renderPanel();document.querySelector('#cihazStart1050').click();clock+=15000;fire(15000);};
   const btn=t=>[...document.querySelectorAll('#cihazCard1050 button')].find(b=>b.textContent===t);
   const settle=()=>new Promise(r=>setTimeout(r,0));
   start();if(KO632.on)throw Error('sampler not released');
   btn('JSON indir').click();btn('JSON indir').click();
   btn('Paylaş…').click();await settle();
   failShare=true;btn('Paylaş…').click();await settle();if(document.querySelector('#cihazCard1050 textarea'))throw Error('cancel should not open fallback');
   // Successful downloads keep independent object URLs until the existing timer.
   const successUrls=M.made.slice();fire(10000);
   const successRevoked=successUrls.every(([url])=>M.revoked.includes(url));
   failClick=true;btn('JSON indir').click();
   const fallback=document.querySelector('#cihazCard1050 textarea')?.value;
   const leakedAfterFailure=M.made.filter(([u])=>!M.revoked.includes(u)).length;
   const leakedAnchors=document.querySelectorAll('a[download="ashbelow-device-report.json"]').length;
   failClick=false;btn('JSON kopyala').click();await settle();
   const fileTexts=await Promise.all(M.files.map(f=>f.text()));
   const first={files:M.files.length,firstText:fileTexts[0],allSame:fileTexts.every(x=>x===fileTexts[0]),metadata:M.files.map(f=>[f.name,f.type,f.lastModified]),fallback,successRevoked,leakedAfterFailure,leakedAnchors,downloads:M.downloads.map(x=>x[0]),shared:M.shared.length};
   btn('Kapat').click();frameCount=99;start();const last=M.files.at(-1);
   return {first,newReport:{newFile:last!==M.files[0],text:await last.text(),totalFiles:M.files.length}};
  });
  assert.deepEqual(errors,[]);await page.close();return result;
 }
 try{
  const x=await reportCase(old(reportPath)),y=await reportCase(current(reportPath));
  for(const r of [x,y]){
   assert(r.first.allSame&&r.first.successRevoked);assert.equal(r.first.fallback,r.first.firstText);
   assert.deepEqual(r.first.downloads,['ashbelow-device-report.json','ashbelow-device-report.json']);
   assert.equal(r.first.shared,1);assert(r.newReport.newFile);assert.equal(JSON.parse(r.newReport.text).renderedFrames,99);
   assert.equal(JSON.parse(r.first.firstText).renderedFrames,60);
   assert(r.first.metadata.every(m=>m[0]==='ashbelow-device-report.json'&&m[1]==='application/json'));
  }
  assert.equal(y.first.firstText,x.first.firstText);assert.equal(y.newReport.text,x.newReport.text);
  assert.equal(y.first.files,1);assert.equal(x.first.files,6);assert.equal(y.newReport.totalFiles,2);
  assert(x.first.metadata.every(m=>m[2]>0));assert(y.first.metadata.every(m=>m[2]===0));
  assert.equal(x.first.leakedAfterFailure,1);assert.equal(x.first.leakedAnchors,1);
  assert.equal(y.first.leakedAfterFailure,0);assert.equal(y.first.leakedAnchors,0);
  console.log('Chromium actual File/URL/DOM: repeated download/share/abort/fallback constructions',x.first.files,'→',y.first.files,'; transferable lastModified >0 → 0; failure leaked URL/anchor',x.first.leakedAfterFailure,x.first.leakedAnchors,'→',y.first.leakedAfterFailure,y.first.leakedAnchors,'; exact JSON/report UI success/cancel/manual fallback; new report gets new file.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
