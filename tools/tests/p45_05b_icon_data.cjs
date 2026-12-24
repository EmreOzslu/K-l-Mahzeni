'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),cp=require('node:child_process');
const root=path.resolve(__dirname,'../..'),rel='src/js/x/541_esya_ikonlari.js',baseRoot=process.env.KM_DATA_BASE;
const before=baseRoot?fs.readFileSync(path.join(baseRoot,rel),'utf8'):
 cp.execFileSync('git',['show','0ede517a443accd5f76739258ee82e80fb9ff080:'+rel],{cwd:root,encoding:'utf8'});
const after=fs.readFileSync(path.join(root,rel),'utf8');
function instrument(text,modern){
 const anchor='const KMI541=(()=>{';
 assert(text.includes(anchor));text=text.replace(anchor,anchor+'\n let qaCounts541={hash:0,spread:0};');
 if(modern){
  const hash='function hash(s){let h=0;';
  assert(text.includes(hash));text=text.replace(hash,'function hash(s){qaCounts541.hash++;let h=0;');
 }else{
  const hash='const hash=s=>[...String(s)].reduce((a,c)=>(Math.imul(a,31)+c.charCodeAt(0))>>>0,0);';
  assert(text.includes(hash));text=text.replace(hash,'const hash=s=>{qaCounts541.hash++;qaCounts541.spread++;return [...String(s)].reduce((a,c)=>(Math.imul(a,31)+c.charCodeAt(0))>>>0,0);};');
 }
 const exp='return {render,pick,siluet};';assert(text.includes(exp));
 return text.replace(exp,'return {render,pick,siluet,rawPick541:pick,qaHash541:hash,qaCounts541:()=>({...qaCounts541}),qaReset541:()=>{qaCounts541={hash:0,spread:0};}};');
}
function build(source,modern){
 const c=vm.createContext({});
 vm.runInContext(`
 let count={lower:0,tests:0,weaponReads:0};
 const L=String.prototype.toLocaleLowerCase,T=RegExp.prototype.test;
 String.prototype.toLocaleLowerCase=function(...a){count.lower++;return L.apply(this,a)};
 RegExp.prototype.test=function(...a){count.tests++;return T.apply(this,a)};
 `+instrument(source,modern)+`
 const reset=()=>{count={lower:0,tests:0,weaponReads:0};KMI541.qaReset541()};
 const stats=()=>({...count,...KMI541.qaCounts541()});
 `,c);
 return {eval:s=>vm.runInContext(s,c),set:(k,v)=>{c[k]=v}};
}
const A=build(before,false),B=build(after,true);
const names=['İs Kılıcı','IŞIK','Kül','Ağaç','Çöl Güneşi','Örs','bakır','LEATHER','Buz','Shadow','Altın','teber','yarık','mızrak','Arbalet','AĞIR KILIÇ','𐐷𝄞😃','a\u0301','I\u0307','\ud800',''];
const slots=['weapon','armor','helm','legs','boots','silah','zira','ZIRH','gövde','mifer','miğfer','kalkan','çizme','pelerin','amulet','ring','gloves','brace','constructor','__proto__','',null];
const classes=['sovalye','cadi','avci','rahip','rahibe','witch','knight','Cadı','Şövalye','CA DI',null];
const cases=[];
for(let i=0;i<2300;i++){
 const cls=classes[i%classes.length],slot=slots[Math.floor(i/3)%slots.length],n=names[i%names.length];
 const ids=['knight-weapon-0-1','knight-weapon-9-3','knight-weapon-10-2','witch-weapon-1-4','witch-weapon-10-0','witch-weapon-0-0','witch-armor-5-1','bad-id',null,i];
 const row={id:ids[Math.floor(i/7)%ids.length],slot,kind:'gear',name:n,base:n+' alt',unid:i%8===0};
 if(i%6===0)row.f=i%13-2;
 if(i%5===0)row.m=['great','bow','wand','axe','orb'][i%5];
 if(i%4===0)row.wtype='arbalet';
 if(i%3===0)row.form='İşlenmiş';
 cases.push([row,cls,'fallback',i%9===0?null:slot]);
}
A.set('cases',cases);B.set('cases',cases);
const result="JSON.stringify(cases.map(x=>[KMI541.pick(...x),KMI541.pick(...x,true),KMI541.siluet(x[0],x[1],x[3])]))";
assert.equal(A.eval(result),B.eval(result));
A.set('unicode',names.concat(cases.map(x=>x[0].name)));B.set('unicode',names.concat(cases.map(x=>x[0].name)));
assert.equal(A.eval("JSON.stringify(unicode.map(x=>KMI541.qaHash541(x)))"),B.eval("JSON.stringify(unicode.map(x=>KMI541.qaHash541(x)))"),'exact uint32 code-point hash');
const scenarios={
 silhouette:`for(let i=0;i<1000;i++)KMI541.siluet({kind:'gear',slot:'armor',name:'Kül '+i},'sovalye','armor')`,
 exactWeapon:`for(let i=0;i<1000;i++){const row=new Proxy({id:'knight-weapon-'+i%10+'-1',kind:'weapon',name:'Kül Alevi',m:'arbalet',wtype:'staff',form:'balta',weaponType:'mızrak',silahTip:'topuz'},{get(t,k,r){if(['m','wtype','form','weaponType','silahTip'].includes(k))count.weaponReads++;return Reflect.get(t,k,r)}});KMI541.pick(row,'sovalye','','weapon')}`,
 canonicalColor:`for(let i=0;i<1000;i++)KMI541.pick({kind:'armor',name:'Kül '+i,f:1},'sovalye','','armor')`,
 colorHash:`for(let i=0;i<1000;i++)KMI541.pick({kind:'armor',name:unicode[i]},'cadi','','armor')`
};
const proof={};
for(const [k,s] of Object.entries(scenarios)){
 for(const C of [A,B])C.eval('reset();'+s);
 const a=JSON.parse(A.eval('JSON.stringify(stats())')),b=JSON.parse(B.eval('JSON.stringify(stats())'));
 proof[k]={before:a,after:b};
 if(k==='silhouette'){assert(a.hash===1000&&a.tests===5000&&b.hash===0&&b.tests===0)}
 if(k==='exactWeapon'){assert(a.weaponReads===5000&&b.weaponReads===0&&a.tests>b.tests)}
 if(k==='canonicalColor'){assert(a.lower===3000&&b.lower===1000&&a.hash===b.hash&&a.tests===b.tests)}
 if(k==='colorHash'){assert(a.hash===1000&&b.hash===1000&&a.spread===1000&&b.spread===0)}
}
console.log('x541 host exact 2300 color/shape/silhouette cases, 2321 uint32 hashes',JSON.stringify(proof));
async function native(){
 if(!process.env.KM_DATA_NATIVE)return;
 assert(baseRoot,'KM_DATA_BASE required');
 const {chromium}=require('playwright'),html=fs.readFileSync(path.join(baseRoot,'index.html'),'utf8');
 const emit=s=>s.replaceAll('catch(e){}','catch(e){self.KH&&KH(e)}');
 const source=html.includes(before)?before:emit(before),next=source===before?after:emit(after);
 assert.equal(html.split(source).length,2);
 const marker=html.lastIndexOf('})();');assert(marker>0);
 const h=html.slice(0,marker)+'\nwindow.qaIcon541=s=>eval(s);\n'+html.slice(marker);
 const variants=[h.replace(source,instrument(source,false)),h.replace(source,instrument(next,true))];
 const b=await chromium.launch({executablePath:process.env.KM_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const result=[],metrics=[];
  for(let i=0;i<2;i++){
   const ctx=await b.newContext({viewport:{width:1152,height:700},serviceWorkers:'block'});
   const url='http://127.0.0.1:37307/';
   await ctx.route('**/*',r=>r.request().url()===url?r.fulfill({body:variants[i],contentType:'text/html; charset=utf-8'}):r.abort());
   await ctx.routeWebSocket('**/*',s=>s.close());
   const pg=await ctx.newPage(),errors=[];pg.on('pageerror',e=>errors.push(String(e)));
   await pg.addInitScript("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));const oldRAF=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:oldRAF(cb);");
   await pg.goto(url,{waitUntil:'domcontentloaded',timeout:90000});await pg.waitForFunction("typeof qaIcon541==='function'");
   const v=await pg.evaluate(s=>qaIcon541(s),`(()=>{
     const rows=[];
     for(const c of ['sovalye','cadi'])for(const sl of ['weapon','armor','helm','legs','boots'])for(const tab of ['prototype','live'])
      for(const row of SMITH530.items(c,sl,tab,false))rows.push([row,c,sl]);
     // Additional real BASES descriptors exercise ordinary, non-model silhouettes.
     const baseRows=[];
     for(const sl of Object.keys(BASES))for(const base of BASES[sl])baseRows.push([{kind:'gear',slot:sl,base:base.n,name:base.n,m:base.m,cls:base.cls},base.cls||'sovalye',sl]);
     const all=rows.concat(baseRows),outputs=all.map(([row,c,sl])=>[KMI541.rawPick541(row,c,'',sl),KMI541.rawPick541(row,c,'',sl,true),KMI541.siluet(row,c,sl),KMI541.pick(row,c,'',sl)]);
     const L=String.prototype.toLocaleLowerCase,T=RegExp.prototype.test;
     let lower=0,tests=0;
     String.prototype.toLocaleLowerCase=function(...a){lower++;return L.apply(this,a)};
     RegExp.prototype.test=function(...a){tests++;return T.apply(this,a)};
     let measured={};
     try{
      for(const mode of ['silhouette','colored']){
       lower=tests=0;KMI541.qaReset541();
       for(let turn=0;turn<5;turn++)for(const [row,c,sl] of all){if(mode==='silhouette')KMI541.siluet(row,c,sl);else KMI541.rawPick541(row,c,'',sl);}
       measured[mode]={lower,tests,...KMI541.qaCounts541()};
      }
     }finally{String.prototype.toLocaleLowerCase=L;RegExp.prototype.test=T;}
     return {rows:rows.length,bases:baseRows.length,outputs,measured};
   })()`);
   assert.deepEqual(errors,[]);assert.equal(v.rows,560);assert(v.bases>300);
   result.push(v.outputs);metrics.push({rows:v.rows,bases:v.bases,measured:v.measured});await ctx.close();
  }
  assert.deepEqual(result[0],result[1]);
  const a=metrics[0].measured,bm=metrics[1].measured;
  assert(a.silhouette.lower>bm.silhouette.lower&&a.silhouette.hash>0&&bm.silhouette.hash===0);
  assert(a.colored.lower>bm.colored.lower&&a.colored.hash===bm.colored.hash&&a.colored.spread>0&&bm.colored.spread===0);
  console.log('Chromium actual 560 catalogue + real item bases, raw colors/shapes, silhouettes, wrapped icon byte parity, 0 pageerror',JSON.stringify(metrics));
 }finally{await b.close()}
}
native().catch(e=>{console.error(e);process.exitCode=1});
