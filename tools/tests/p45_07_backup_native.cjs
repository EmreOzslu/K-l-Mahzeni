/* Actual Chromium DOM + native scoped Storage and backup functions.
 * Synthetic scopes only; no real user records, requests or permission changes. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),base=process.env.P45_BASE||'a5c50aeddca8cf3f1e1c171bc726585519ccce93';
const old=p=>execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8'}),fresh=p=>fs.readFileSync(path.join(root,p),'utf8');
const pad='src/js/arayuz/31_padnav.js',scopeFile='ops/cloudflare/account/save-scope.js',origin='http://127.0.0.1:35821';
const extract=s=>{const start=s.indexOf(s.includes('function backupEncode31')?'function backupEncode31':'function openBackup'),end=s.indexOf("PERSIST.push('tel');",start);assert(start>=0&&end>start);return s.slice(start,end);};
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||undefined,args:['--no-sandbox']});
 async function run(source,scopeSource,mode){
  const ctx=await browser.newContext(),page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  const prefix='km-cf-isolated-v1:'+'a'.repeat(64)+':',otherPrefix='km-cf-isolated-v1:'+'b'.repeat(64)+':';
  const pre=`<!doctype html><html><head><meta charset=utf-8>${mode==='public'?'':'<meta name="km-beta-save-scope" content="'+'a'.repeat(64)+'">'+(mode==='canonical'?'<meta name="km-beta-save-mode" content="cloud">':'')}</head><body><div id=modal></div><script>
   const mode='${mode}',prefix='${prefix}',otherPrefix='${otherPrefix}';
   const M=window.M={key:0,len:0,get:0,encode:0,percentUnits:0,btoa:0,atob:0,escapeUnits:0,decode:0,nativeEncode:0,nativeDecode:0,downloads:[],made:[],revoked:[],msgs:[],reloads:0};
   const D0=Date;window.Date=class extends D0{constructor(...a){super(...(a.length?a:[1760000000000]));}static now(){return 1760000000000;}};
   const physical=window.localStorage,pk=Storage.prototype.key,pg=Storage.prototype.getItem,ps=Storage.prototype.setItem,pl=Object.getOwnPropertyDescriptor(Storage.prototype,'length').get;
   const physicalGet=k=>pg.call(physical,k),physicalSet=(k,v)=>ps.call(physical,k,v);
   const scoped=mode==='public'?'':prefix;
   physical.clear();
   for(let i=0;i<40;i++)physicalSet(otherPrefix+'km_other'+i,'PRIVATE_OTHER_'+i);
   for(let i=0;i<35;i++)physicalSet('local-other-'+i,'UNSCOPED_'+i);
   for(let i=0;i<80;i++){const k=(i%3?'km_pref':'kul_test')+i;physicalSet(scoped+k,JSON.stringify({id:i,text:'Kül🌙 漢 '+String.fromCharCode(0xd800)+' x'.repeat(20)}));}
   physicalSet(scoped+'kulmahzeni_e20261213_s0','KEEP_REALM');physicalSet(scoped+'km_bk_0','EXCLUDED');
   physicalSet(scoped+'ignored','IGNORED');physicalSet(prefix+'@private','HIDDEN_INTERNAL');physicalSet(prefix+'@restore-v1','fresh');
   // The scope captures these wrappers, so native calls are counted even when the facade is installed.
   Storage.prototype.key=function(i){M.key++;return pk.call(this,i);};
   Storage.prototype.getItem=function(k){M.get++;return pg.call(this,k);};
   Object.defineProperty(Storage.prototype,'length',{configurable:true,get(){M.len++;return pl.call(this);}});
   const oe=encodeURIComponent,od=decodeURIComponent,ou=unescape,os=escape,ob=btoa,oa=atob;
   window.encodeURIComponent=s=>{M.encode++;const v=oe(s);M.percentUnits+=v.length;return v;};
   window.decodeURIComponent=s=>{M.decode++;return od(s);};window.escape=s=>{const r=os(s);M.escapeUnits+=r.length;return r;};
   window.btoa=s=>{M.btoa++;return ob(s);};window.atob=s=>{M.atob++;return oa(s);};
   const origEncode=Uint8Array.prototype.toBase64,origDecode=Uint8Array.fromBase64;
   if(origEncode)Uint8Array.prototype.toBase64=function(...a){M.nativeEncode++;return origEncode.apply(this,a);};
   if(origDecode)Uint8Array.fromBase64=function(...a){M.nativeDecode++;return origDecode.apply(this,a);};
   const create=URL.createObjectURL.bind(URL),revoke=URL.revokeObjectURL.bind(URL);
   URL.createObjectURL=b=>{const u=create(b);M.made.push([u,b]);return u;};URL.revokeObjectURL=u=>{M.revoked.push(u);revoke(u);};
   let failDownload=false;HTMLAnchorElement.prototype.click=function(){if(failDownload)throw Error('fixture click');M.downloads.push([this.download,this.href]);};
   const timers=[];window.setTimeout=(fn,ms)=>{timers.push([fn,ms]);return timers.length;};window.setInterval=(fn,ms)=>{timers.push([fn,ms]);return timers.length;};
   let MODE='play';const T16=(a,b)=>a,msg=s=>M.msgs.push(s),sfx=()=>{};
   const modal=(html,fn)=>{const n=document.querySelector('#modal');n.innerHTML=html;fn(n);},modalClose=()=>{document.querySelector('#modal').textContent='';};
   const resetMetrics=()=>{for(const k of ['key','len','get','encode','percentUnits','btoa','atob','escapeUnits','decode','nativeEncode','nativeDecode'])M[k]=0;};
   const metrics=()=>Object.fromEntries(['key','len','get','encode','percentUnits','btoa','atob','escapeUnits','decode','nativeEncode','nativeDecode'].map(k=>[k,M[k]]));
   <\/script>${mode==='public'?'':'<script>'+scopeSource+'<\/script>'}<script>`;
  const html=pre+extract(source)+'<\/script></body></html>';
  await page.route('**/*',r=>r.request().url()===origin+'/'?r.fulfill({contentType:'text/html;charset=utf-8',body:html}):r.abort());
  try{
   await page.goto(origin);
   const result=await page.evaluate(async()=>{
    if(mode!=='public'&&!window.__kmVerifiedSaveScope)throw Error('scope bootstrap');
    resetMetrics();const dump=slotDump(),first=metrics();
    const keys=Object.keys(dump.k);
    if(mode!=='public'&&(JSON.stringify(dump).includes('PRIVATE_OTHER_')||JSON.stringify(dump).includes('UNSCOPED_')||JSON.stringify(dump).includes('HIDDEN_INTERNAL')))throw Error('scope leaked');
    if(mode==='canonical'){
     localStorage.setItem('kulmahzeni_e20261213_s0','MUTATED');localStorage.removeItem('kulmahzeni_e20261213_s0');
     if(localStorage.getItem('kulmahzeni_e20261213_s0')!=='KEEP_REALM'||window.__kmRestoreSafety.restore('kulmahzeni_e20261213_s0','x'))throw Error('canonical authority');
    }
    // Another tab changes the physical store between calls. Snapshot must be fresh,
    // ordered exactly as native facade and never include the other scope.
    const selected=mode==='public'?'':prefix;
    physicalSet(selected+'km_later','NEW_SETTING');
    physical.removeItem(selected+'km_pref1');
    resetMetrics();const changed=slotDump(),second=metrics();
    if(changed.k.km_later!=='NEW_SETTING'||Object.hasOwn(changed.k,'km_pref1'))throw Error('stale scope key list');
    const auto=timers.find(x=>x[1]===300000);if(!auto)throw Error('periodic backup missing');
    resetMetrics();auto[0]();const autoMetrics=metrics(),autoRaw=localStorage.getItem('km_bk_1');
    if(!autoRaw||JSON.parse(autoRaw).k.km_later!=='NEW_SETTING')throw Error('auto backup mismatch');
    if(physicalGet(otherPrefix+'km_other0')!=='PRIVATE_OTHER_0')throw Error('other scope changed');
    if(mode==='canonical')return {first,second,autoMetrics,exact:{dump,changed,autoRaw,keys}};
    // Public or legacy scoped export; actual old code expression or native codec.
    resetMetrics();openBackup();const text=document.querySelector('#bkT').value;
    const encoding=metrics();if(!text)throw Error('export empty');
    const download=document.querySelector('[data-bk=f]');
    download.onclick();for(const [f,n] of [...timers])if(n===10000)f();
    const afterSuccess=M.made.filter(([u])=>!M.revoked.includes(u)).length;
    failDownload=true;let thrown=false;try{download.onclick();}catch{thrown=true;}
    const afterFailure=M.made.filter(([u])=>!M.revoked.includes(u)).length;
    failDownload=false;
    // Actual import uses only synthetic storage; fake reload timer never executes.
    const importText=ob(ou(oe(JSON.stringify({v:1,t:1760000000000,k:{km_imported:'Kül🌩 漢'}}))));
    const area=document.querySelector('#bkT');area.value=importText;resetMetrics();
    document.querySelector('[data-bk=i]').onclick();const decoding=metrics();
    if(localStorage.getItem('km_imported')!=='Kül🌩 漢')throw Error('import failed');
    area.value='YQ=invalid';document.querySelector('[data-bk=i]').onclick();
    if(!M.msgs.includes('Kod geçersiz'))throw Error('bad code accepted '+JSON.stringify(M.msgs)+' '+area.value);
    if(physicalGet(otherPrefix+'km_other0')!=='PRIVATE_OTHER_0')throw Error('other scope modified');
    // Compare native codecs with the exact prior expressions, valid UTF-8 and
    // malformed/edge Base64 strings, all byte results and failure decisions.
    let checked=0;
    if(typeof backupEncode31==='function'){
     const codes=['','A','AA','AAA','AAAA','YQ','YQ=','YQ==','YQ===','Y Q = =','YQ\r\n','YQ\v','YQ\u00a0','YQ==A','YQ=\n'];
     const alphabet=['A','B','/','+','=',' ','\t','?'];let layer=[''];
     for(let n=0;n<5;n++){const next=[];for(const s of layer)for(const c of alphabet){const x=s+c;next.push(x);codes.push(x);}layer=next;}
     let rnd=42;const random=()=>((rnd=(Math.imul(rnd,1664525)+1013904223)>>>0)&255);
     for(let n=0;n<2048;n++){let s='';for(let i=0;i<n%19;i++)s+=String.fromCharCode(random());codes.push(ob(s));}
     for(const s of ['Kül🌩 漢','A\u0000B','\uFEFF{"v":1}','\uD800x','\uDFFF','',JSON.stringify({x:'\uD800'})]){
      let a,b;try{a=ob(ou(oe(s)));}catch{a='ERR';}try{b=backupEncode31(s);}catch{b='ERR';}
      if(a!==b)throw Error('encode equality');checked++;
      if(a!=='ERR')codes.push(a);
     }
     for(const s of codes){let a,b;try{a=od(os(oa(s)));}catch{a='ERR';}try{b=backupDecode31(s);}catch{b='ERR';}
      if(a!==b)throw Error('decode equality '+JSON.stringify(s));checked++;}
     // Feature fallback on older browsers must keep exact bytes/error.
     const t=Uint8Array.prototype.toBase64,f=Uint8Array.fromBase64;
     Uint8Array.prototype.toBase64=undefined;Uint8Array.fromBase64=undefined;
     const test='Kül🌙';if(backupEncode31(test)!==ob(ou(oe(test)))||backupDecode31(ob(ou(oe(test))))!==test)throw Error('fallback mismatch');
     Uint8Array.prototype.toBase64=t;Uint8Array.fromBase64=f;
    }
    return {first,second,autoMetrics,encoding,decoding,afterSuccess,afterFailure,thrown,checked,
     exact:{dump,changed,autoRaw,keys,text,importText,imported:localStorage.getItem('km_imported'),filename:M.downloads[0][0],
      downloaded:await M.made[0][1].text(),messages:M.msgs.filter(m=>!String(m).includes('Dosya indirilemedi'))}};
   });
   assert.deepEqual(errors,[]);
   if(mode==='canonical')return result;
   assert.equal(result.exact.downloaded,result.exact.text);
   return result;
  }finally{await ctx.close();}
 }
 try{
  for(const mode of ['canonical','legacy','public']){
   const a=await run(old(pad),old(scopeFile),mode),b=await run(fresh(pad),fresh(scopeFile),mode);
   assert.deepEqual(b.exact,a.exact,mode);
   if(mode!=='public'){
    assert.ok(a.first.key>10000&&b.first.key<300);assert.ok(a.autoMetrics.key>b.autoMetrics.key);
    console.log('Native '+mode+' scope exact dump/automatic 5-minute backup: physical key calls',a.first.key,'→',b.first.key,'; after keys change',a.second.key,'→',b.second.key,'; auto backup',a.autoMetrics.key,'→',b.autoMetrics.key);
   }
   if(mode!=='canonical'){
    assert.ok(a.encoding.percentUnits>0&&b.encoding.percentUnits===0&&b.encoding.nativeEncode===1);
    assert.ok(a.decoding.escapeUnits>0&&b.decoding.escapeUnits===0&&b.decoding.nativeDecode===1);
    assert.equal(a.afterSuccess,1);assert.equal(b.afterSuccess,0);assert.equal(a.afterFailure,2);assert.equal(b.afterFailure,0);
    assert.equal(a.thrown,true);assert.equal(b.thrown,false);assert.ok(b.checked>30000);
    console.log('Actual '+mode+' backup export/import exact string and restored key: percent UTF-16 units',a.encoding.percentUnits,'→',b.encoding.percentUnits,
     '; escaped decode units',a.decoding.escapeUnits,'→',b.decoding.escapeUnits,'; native codecs',b.checked,'exact valid/malformed tests; URL leaks after success/failure',a.afterSuccess,a.afterFailure,'→',b.afterSuccess,b.afterFailure);
   }
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
