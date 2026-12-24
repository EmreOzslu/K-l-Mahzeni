// P45-05B-DATA: execute the actual before/after source module, not a duplicate
// implementation. Optional Chromium uses the emitted baseline with an exact
// source replacement for the candidate. No account, writes or gameplay changes.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),cp=require('node:child_process');
const root=path.resolve(__dirname,'../..'),rel='src/js/x/530_demirci_katalog.js';
const baseRoot=process.env.KM_DATA_BASE;
const original=baseRoot?fs.readFileSync(path.join(baseRoot,rel),'utf8'):
 cp.execFileSync('git',['show','0ede517a443accd5f76739258ee82e80fb9ff080:'+rel],{cwd:root,encoding:'utf8'});
const candidate=fs.readFileSync(path.join(root,rel),'utf8');
const classes=['sovalye','cadi'],slots=['weapon','armor','helm','legs','boots'],titles=['Kül','Is','İs','Çan','Örs','Ör','âşık','Aşık','Zırh','Işık','Köprü','Ore','Yarık'];
// Match actual catalog distribution (130 prototype, 150 live per class).
const models={},legacy={};
for(const c of classes){
 models[c]=slots.flatMap((sl,i)=>Array.from({length:[40,30,30,15,15][i]},(_,j)=>({id:c+'-'+sl+'-'+j,kind:sl,name:titles[j%titles.length]+' '+(j%4),tier:1+j%5})));
 legacy[c]=slots.slice(0,3).flatMap(sl=>Array.from({length:50},(_,j)=>({id:c+'-'+sl+'-'+j,slot:sl,name:titles[j%titles.length]+' '+(j%3),[c==='sovalye'?'level':'il']:10+10*(j%10),f:j%5})));
}
function context(source,isNew) {
 const c=vm.createContext({console});
 vm.runInContext(`
 let counts={row:0,entries:0,sorts:0,collations:0,mapped:0},LANG12='tr';
 const reset=()=>{counts={row:0,entries:0,sorts:0,collations:0,mapped:0}};
 const stats=()=>({...counts});
 const make=rs=>new Proxy(Object.freeze(rs.map(r=>new Proxy(Object.freeze(r),{
   get(t,k,r){if(typeof k==='string')counts.row++;return Reflect.get(t,k,r);}
 }))),{
   get(t,k,r){if(typeof k==='string'&&/^\\d+$/.test(k))counts.entries++;return Reflect.get(t,k,r);},
   getOwnPropertyDescriptor(t,k){if(typeof k==='string'&&/^\\d+$/.test(k))counts.entries++;return Reflect.getOwnPropertyDescriptor(t,k);}
 });
 let protos=${JSON.stringify(models)},lives=${JSON.stringify(legacy)};
 for(const k of ['sovalye','cadi']){protos[k]=make(protos[k]);lives[k]=make(lives[k]);}
 let KMEQUIP200={list:c=>protos[c]||[]},OCAK451={designs:lives.sovalye},CADI452={registry:lives.cadi};
 let T16=(tr,en)=>LANG12==='tr'?tr:en,renderPanel=()=>{};
 const realLC=String.prototype.localeCompare;
 String.prototype.localeCompare=function(...args){counts.collations++;return realLC.apply(this,args)};
 const realSort=Array.prototype.sort;
 Array.prototype.sort=function(...args){counts.sorts++;return realSort.apply(this,args)};
 const realMap=Array.prototype.map;
 Array.prototype.map=function(...args){counts.mapped+=this.length;return realMap.apply(this,args)};
 `,c);
 const oldExport='return {open,items,heading};';
 const qaExport=isNew?'return {open,items,heading,privateRows:selectRows530,count:modelCount530};':'return {open,items,heading,privateRows:items,count:c=>models(c).length};';
 assert(source.includes(oldExport),'production export anchor');
 vm.runInContext(source.replace(oldExport,qaExport),c);
 return expression=>vm.runInContext(expression,c);
}
const old=context(original,false),fresh=context(candidate,true);
function same(expr){assert.equal(fresh('JSON.stringify('+expr+')'),old('JSON.stringify('+expr+')'),expr)}
for(const lang of ['tr','en']){
 old(`LANG12='${lang}'`);fresh(`LANG12='${lang}'`);
 for(const c of classes)for(const s of slots)for(const mode of ['live','prototype'])for(const down of [true,false]){
  const args=[c,s,mode,down].map(x=>JSON.stringify(x)).join(',');
  same('SMITH530.items('+args+')');same('SMITH530.privateRows('+args+')');
 }
}
for(const c of classes)same('SMITH530.count('+JSON.stringify(c)+')');
const warm=e=>{
 e("LANG12='tr';reset();");
 for(let i=0;i<80;i++)e("SMITH530.privateRows('sovalye','weapon','prototype',false);SMITH530.privateRows('cadi','helm','live',true);SMITH530.count('sovalye')");
 return JSON.parse(e('JSON.stringify(stats())'));
};
const before=warm(old),after=warm(fresh);
assert(before.row>10000&&after.row===0,{before,after});
assert(before.entries>10000&&after.entries===0,{before,after});
assert(before.collations>1000&&after.collations===0&&before.sorts===160&&after.sorts===0,{before,after});
assert(before.mapped===80*(40+50)&&after.mapped===0,{before,after});
console.log('host warm native source operations',JSON.stringify({before,after}));
const mutation=fresh(`(()=>{const a=SMITH530.items('sovalye','weapon','prototype',false),first={...a[0]};a[0].name='edited';a.pop();
 const b=SMITH530.items('sovalye','weapon','prototype',false);return b.length===40&&b[0]!==a[0]&&b[0].name===first.name&&!Object.isFrozen(b)&&!Object.isFrozen(b[0])})()`);
assert.equal(mutation,true,'public rows remain fresh mutable copies');
// New references must be seen; mutable/frozen accessor descriptors cannot be
// retained by the source cache, and malformed requested slots do not appear.
for(const e of [old,fresh]){
 e(`protos.sovalye=[{id:'x',name:'Z',kind:'weapon',tier:1},{id:'a',name:'A',kind:'helm',tier:2}];`);
}
same("SMITH530.items('sovalye','weapon','prototype',false)");
for(const e of [old,fresh])e("protos.sovalye[0].name='changed';protos.sovalye.push({id:'q',name:'A',kind:'weapon',tier:2});");
same("SMITH530.items('sovalye','weapon','prototype',true)");
for(const e of [old,fresh])e(`let val='Örs';protos.sovalye=Object.freeze([Object.freeze({id:'acc',kind:'weapon',tier:1,get name(){return val;}})]);`);
same("SMITH530.items('sovalye','weapon','prototype',false)");
for(const e of [old,fresh])e("val='Kül'");
same("SMITH530.items('sovalye','weapon','prototype',false)");
for(const e of [old,fresh])e(`protos.sovalye=Object.freeze([Object.freeze({id:'new',name:'Yeni',kind:'weapon',tier:3}),Object.freeze({id:1,name:'invalid',kind:'weapon',tier:1})]);`);
same("SMITH530.items('sovalye','weapon','prototype',false)");
same("SMITH530.count('sovalye')");
same("SMITH530.items('sovalye',NaN,'prototype',false)");
same("SMITH530.items('bad','weapon','live',false)");
console.log('host parity: 80 selector combinations (160 public/private), both languages, ties, count, fresh mutable API, mutable/accessor/replacement fallback');

async function chromium(){
 if(!process.env.KM_DATA_NATIVE)return;
 assert(baseRoot,'KM_DATA_BASE required for native exact emitted baseline');
 const {chromium}=require('playwright'),html=fs.readFileSync(path.join(baseRoot,'index.html'),'utf8');
 // build.py emits error-ledger reporting into empty catch(e) blocks.
 const emit=s=>s.replaceAll('catch(e){}','catch(e){self.KH&&KH(e)}');
 const baseModule=html.includes(original)?original:emit(original);
 const nextModule=baseModule===original?candidate:emit(candidate);
 assert.equal(html.split(baseModule).length,2,'one exact emitted 530 module in built baseline');
 const marker=html.lastIndexOf('})();');assert(marker>0);
 const helper=`
 window.qa530=s=>eval(s);
 `;
 const baseHtml=html.slice(0,marker)+helper+html.slice(marker);
 const exp='return {open,items,heading};';
 assert(baseModule.includes(exp)&&nextModule.includes(exp));
 const baseQA=baseModule.replace(exp,'return {open,items,heading,privateRows:items,count:c=>models(c).length};');
 const nextQA=nextModule.replace(exp,'return {open,items,heading,privateRows:selectRows530,count:modelCount530};');
 const variants=[baseHtml.replace(baseModule,baseQA),baseHtml.replace(baseModule,nextQA)];
 const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const snapshots=[],nativeCounts=[];
  for(let i=0;i<variants.length;i++){
   const snap=[],metrics=[];
   for(const lang of ['tr','en']){
   const ctx=await browser.newContext({viewport:{width:1152,height:700},serviceWorkers:'block'});
   const url='http://127.0.0.1:37306/?lang='+lang;
   await ctx.route('**/*',route=>route.request().url()===url?route.fulfill({body:variants[i],contentType:'text/html; charset=utf-8'}):route.abort());
   await ctx.routeWebSocket('**/*',s=>s.close());
   const pg=await ctx.newPage(),errors=[];pg.on('pageerror',e=>errors.push(String(e)));
   await pg.addInitScript(`localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);`);
   await pg.goto(url,{waitUntil:'domcontentloaded',timeout:90000});await pg.waitForFunction("typeof qa530==='function'");
   const evalGame=expr=>pg.evaluate(s=>qa530(s),expr);
   assert.equal(await evalGame('LANG12'),lang,'native language query');
   for(const c of classes)for(const sl of slots)for(const t of ['prototype','live'])for(const desc of [false,true])
    snap.push(await evalGame(`JSON.stringify(SMITH530.items(${JSON.stringify(c)},${JSON.stringify(sl)},${JSON.stringify(t)},${desc}))`));
   const out=await evalGame(`(()=>{const a=SMITH530.items('sovalye','weapon','prototype',false),before=JSON.stringify(a);a[0].name='test';a.pop();return JSON.stringify(SMITH530.items('sovalye','weapon','prototype',false))===before})()`);
   assert(out,'native mutable API');
   // Exact real catalogue in the native game. Instrument only this
   // synchronous QA workload, restoring built-ins before returning.
   // All language/slot/order combinations were primed above.
   const measured=await evalGame(`(()=>{
    const F=Array.prototype.filter,M=Array.prototype.map,S=Array.prototype.sort,C=String.prototype.localeCompare,D=Object.getOwnPropertyDescriptor;
    const sources=new Set([KMEQUIP200.list('sovalye'),KMEQUIP200.list('cadi'),OCAK451.designs,CADI452.registry]);
    let sourceRows=0,sourceFilters=0,sorts=0,collations=0,mapped=0;
    Array.prototype.filter=function(...args){if(sources.has(this)){sourceRows+=this.length;sourceFilters++;}return F.apply(this,args);};
    Array.prototype.map=function(...args){mapped+=this.length;return M.apply(this,args);};
    Array.prototype.sort=function(...args){sorts++;return S.apply(this,args);};
    String.prototype.localeCompare=function(...args){collations++;return C.apply(this,args);};
    Object.getOwnPropertyDescriptor=function(obj,k){if(sources.has(obj)&&/^\\d+$/.test(String(k)))sourceRows++;return D(obj,k);};
    try{for(let i=0;i<80;i++){SMITH530.privateRows('sovalye','weapon','prototype',false);SMITH530.privateRows('cadi','helm','live',true);SMITH530.count('sovalye');}}
    finally{Array.prototype.filter=F;Array.prototype.map=M;Array.prototype.sort=S;String.prototype.localeCompare=C;Object.getOwnPropertyDescriptor=D;}
    return {sourceRows,sourceFilters,sorts,collations,mapped};
   })()`);
   metrics.push(measured);
   assert.deepEqual(errors,[]);await ctx.close();
   }
   snapshots.push(snap);nativeCounts.push(metrics);
  }
  assert.deepEqual(snapshots[1],snapshots[0]);
  for(let n=0;n<nativeCounts[0].length;n++){
   const a=nativeCounts[0][n],b=nativeCounts[1][n];
   assert(a.sourceRows>10000&&a.sourceFilters===240&&a.sorts===160&&a.collations>1000&&a.mapped===7200,{a,b});
   assert.deepEqual(b,{sourceRows:0,sourceFilters:0,sorts:0,collations:0,mapped:0});
  }
  console.log('Chromium actual frozen model registries: 80 native selector combinations, exact byte text/order, fresh copies, 0 pageerror; TR/EN warm operations',JSON.stringify(nativeCounts));
 }finally{await browser.close()}
}
chromium().catch(e=>{console.error(e);process.exitCode=1});
