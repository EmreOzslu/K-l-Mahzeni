import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(here,'../../..');
const base=process.env.P45_BASE||'0ede517a443accd5f76739258ee82e80fb9ff080';
const old=name=>execFileSync('git',['show',base+':ops/cloudflare/account/'+name],{cwd:root,encoding:'utf8'});
const fresh=name=>fs.readFileSync(path.join(here,name),'utf8');
const asModule=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const hero={cls:'sovalye',name:'Kul',createdAt:1234,lvl:1,xp:0,maxFloor:1,inv:[],stash:[],eq:{}};
const limit=256*1024;
const stringify=JSON.stringify,encoder=new TextEncoder();
async function transport(source){
 const {createAccountSaves}=await import(asModule(source)),previous=globalThis.window;
 const raw=stringify(hero),storageCopy=new Map(),calls=[],received=[];
 const storage={getItem:k=>storageCopy.get(k)??null,setItem:(k,v)=>storageCopy.set(k,v),removeItem:k=>storageCopy.delete(k)};
 let hide,working=raw,play=false;
 globalThis.window={__kmCloudCheckpoint145:()=>true,__kmCloudSaveGame:{inPlay:()=>play,playingId:()=>0,working:()=>working},
 addEventListener:(name,fn)=>{if(name==='pagehide')hide=fn;}};
 const account={accountId:'synthetic'},ack=()=>Response.json({rev:2},{headers:{'X-KM-Save-Account':'synthetic'}});
 const enc=TextEncoder.prototype.encode,parse=JSON.parse;
 let encoded=0,parsed=0;
 try{
  const api=await createAccountSaves({keyForSlot:String,storage,fetchFn:async(url,init)=>{
   if(url==='/api/account')return Response.json(account);
   if(init.method==='PUT'){calls.push({body:init.body,keepalive:init.keepalive});return ack();}
   return Response.json({rev:1,data:raw},{headers:{'X-KM-Save-Account':'synthetic'}});
  }});
  await api.load(0);play=true;
  TextEncoder.prototype.encode=function(v,...a){const r=enc.call(this,v,...a);if(typeof v==='string'&&v.includes('fixtureSize145'))encoded+=r.length;return r;};
  JSON.parse=function(v,...a){if(typeof v==='string'&&v.includes('fixtureSize145'))parsed++;return parse.call(this,v,...a);};
  // Each local attempt has an independent synthetic outbox; no real PUTs.
  const check=async(data)=>{
   working=data;storageCopy.clear();const c=calls.length,eb=encoded,pb=parsed;
   hide({persisted:false});const saved=[...storageCopy.values()];await new Promise(r=>setImmediate(r));
   return {calls:calls.slice(c),saved,after:[...storageCopy.values()],bytes:encoded-eb,parses:parsed-pb};
  };
  const draft=target=>{
   let d=stringify({...hero,xp:1,fixtureSize145:''});
   const start=enc.call(encoder,stringify({rev:1,data:d})).length;
   d=stringify({...hero,xp:1,fixtureSize145:'a'.repeat(target-start)});
   assert.equal(enc.call(encoder,stringify({rev:1,data:d})).length,target);return d;
  };
  for(const target of [63999,64000,64001,limit-1,limit,limit+1])received.push(await check(draft(target)));
  received.push(await check(stringify({...hero,xp:1,fixtureSize145:'🙂'.repeat(140000)})));
  received.push(await check(stringify({...hero,xp:1,fixtureSize145:'é'.repeat(140000)}))); // UTF-16 fits; UTF-8 does not.
  received.push(await check(stringify({...hero,xp:1,fixtureSize145:'a'.repeat(limit*2)})));
  return received;
 }finally{TextEncoder.prototype.encode=enc;JSON.parse=parse;globalThis.window=previous;}
}
const tA=await transport(old('client.mjs')),tB=await transport(fresh('client.mjs'));
const fields=x=>({calls:x.calls,saved:x.saved,after:x.after});
assert.deepEqual(tB.map(fields),tA.map(fields));
assert.equal(tB[0].calls.length,1);assert.equal(tB[1].calls.length,1);
assert.equal(tB[2].calls.length,0);assert.equal(tB[4].saved.length,1);
assert.equal(tB[5].saved.length,0);assert.equal(tB[6].saved.length,0);
assert.equal(tB[7].saved.length,0);assert.equal(tB[8].saved.length,0);
assert.equal(tB[5].bytes,0);assert.equal(tB[6].bytes,0);assert.equal(tB[8].bytes,0);
assert.ok(tA[8].parses>tB[8].parses);
console.log('Unload exact 9 boundary/Unicode cases: 63,999/64,000 keepalive; 64,001–262,144 local draft; larger rejected. Impossible >256KiB allocation/parse:',tA[8].bytes,'→',tB[8].bytes,'bytes,',tA[8].parses,'→',tB[8].parses,'full draft parses. Exact scoped requests/outboxes; no live requests.');

if(process.argv.includes('--browser')){
 const {createRequire}=await import('node:module');
 const {chromium}=createRequire(import.meta.url)('playwright');
 const sourceRoot=path.resolve(process.env.P45_GAME_ROOT||root);
 const oldHtml=process.env.P45_BASE_HTML,newHtml=process.env.P45_CANDIDATE_HTML;
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'p45-title-check-'));
 // Build original and candidate protected game locally, from the exact same
 // unmodified input. Only canonical-game.mjs differs between these copies.
 let paths=[oldHtml,newHtml];
 try{
  if(!paths.every(Boolean)){
   const copy=path.join(tmp,'account');fs.cpSync(here,copy,{recursive:true});
   fs.writeFileSync(path.join(copy,'canonical-game.mjs'),old('canonical-game.mjs'));
   paths=[path.join(tmp,'baseline.html'),path.join(tmp,'candidate.html')];
   execFileSync(process.execPath,[path.join(copy,'patch-game.mjs'),path.join(root,'index.html'),paths[0]]);
   execFileSync(process.execPath,[path.join(here,'patch-game.mjs'),path.join(root,'index.html'),paths[1]]);
  }
  const origin='https://beta-game.test',account='title-fixture',scope=Buffer.from(await crypto.subtle.digest('SHA-256',encoder.encode(account))).toString('hex');
  const baseRows=Array.from({length:16},(_,i)=>{
   if(i===15)return {rev:0,data:null};
   const dates=[Date.UTC(2026,11,23,22,30),8640000000000001,-1,0,undefined,'bad',Date.UTC(2024,1,29,23,50)];
   const p={...hero,name:'Hero '+i,cls:i%2?'cadi':'sovalye',createdAt:dates[i%dates.length],_t:dates[(i+2)%dates.length],
    lvl:i+1,maxFloor:i+2,fixturePreview145:i,createdSeason:i%2?'s1':'legacy',v:5,v6:1,
    inv:Array.from({length:100},(_,j)=>({id:j,label:'Fixture '+j,pad:'x'.repeat(90)}))};
   return {rev:1,data:stringify(p)};
  });
  const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||process.env.CHROME_PATH||undefined,
   args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try{
   async function run(file,lang,tz){
    const context=await browser.newContext({viewport:{width:851,height:393},isMobile:true,hasTouch:true,
     locale:lang==='tr'?'tr-TR':'en-US',timezoneId:tz,serviceWorkers:'block'});
    const page=await context.newPage(),errors=[],seen=new Set(),writes=[];
    page.on('pageerror',e=>errors.push(String(e)));
    const html=fs.readFileSync(file,'utf8').replace('<!--KM_PRIVATE_SAVE_BOOTSTRAP-->',`<meta name="km-beta-save-scope" content="${scope}"><meta name="km-beta-save-mode" content="cloud"><script src="/save-scope.js"></script>`);
    const rows=baseRows.map(r=>({...r}));
    await page.addInitScript({content:`
     const M=window.__title145Metrics={parse:0,date:0,format:0,key:0};
     const nativeParse=JSON.parse;JSON.parse=function(v,...a){if(typeof v==='string'&&v.includes('"fixturePreview145"'))M.parse++;return nativeParse.call(JSON,v,...a);};
     const date=Date.prototype.toLocaleDateString;Date.prototype.toLocaleDateString=function(...a){if(a[1]?.day==='numeric'&&a[1]?.month==='short'&&a[1]?.year==='numeric')M.date++;return date.apply(this,a);};
     Intl.DateTimeFormat=new Proxy(Intl.DateTimeFormat,{construct(t,a,n){if(a[1]?.day==='numeric'&&a[1]?.month==='short'&&a[1]?.year==='numeric')M.format++;return Reflect.construct(t,a,n);}});
     const nativeRaf=requestAnimationFrame;window.requestAnimationFrame=fn=>fn.name==='loop'?0:nativeRaf(fn);
     localStorage.setItem('km-cf-isolated-v1:${scope}:km_s1_seen','1');
     localStorage.setItem('km-cf-isolated-v1:${scope}:km_ver_seen','qa');
     localStorage.setItem('km-cf-isolated-v1:${scope}:km2set','{"q":"low","sound":false}');
    `});
    await page.route('**/*',async route=>{
     const u=new URL(route.request().url());if(u.origin!==origin)return route.abort();
     const p=decodeURIComponent(u.pathname);
     if(p==='/')return route.fulfill({contentType:'text/html',body:html});
     if(p==='/api/account')return route.fulfill({json:{accountId:account,email:'fixture@example.test',isAdmin:false}});
     const m=/^\/api\/saves\/(\d+)$/.exec(p);
     if(m){if(route.request().method()!=='GET'){writes.push(route.request().method());return route.fulfill({status:405,body:''});}
      if(route.request().headers()['x-km-save-account']!==account)return route.fulfill({status:409,body:''});
      const i=+m[1];seen.add(i);return route.fulfill({json:rows[i],headers:{'X-KM-Save-Account':account}});
     }
     const local=path.resolve(here,'.'+p),asset=path.resolve(sourceRoot,'.'+p);
     if(local.startsWith(here+path.sep)&&fs.existsSync(local)&&fs.statSync(local).isFile())
      return route.fulfill({path:local,...(/\.(?:js|mjs)$/.test(p)?{contentType:'application/javascript'}:{})});
     if(asset.startsWith(sourceRoot+path.sep)&&fs.existsSync(asset)&&fs.statSync(asset).isFile())return route.fulfill({path:asset});
     return route.fulfill({status:404,body:''});
    });
    try{
     await page.goto(origin+'/?giris=1&lang='+lang,{waitUntil:'domcontentloaded',timeout:60000});
     await page.waitForFunction(()=>document.querySelector('#ashCloud145Status')?.textContent?.includes('Karakterler Brorest'),{timeout:90000});
     const result=await page.evaluate(baseRows=>{
      const M=window.__title145Metrics,ev=window.__ev;
      const snapshot=()=>({cards:[...document.querySelectorAll('#slotO .slotArchiveCard')].map(c=>({text:c.innerText,buttons:[...c.querySelectorAll('[data-sl]')].map(b=>[b.dataset.sl,b.disabled,b.getAttribute('aria-pressed'),b.getAttribute('aria-label')])})),note:document.querySelector('#slotO .note')?.innerText});
      const before={...M};let first,last;
      for(let i=0;i<12;i++){
       document.querySelector('#bSlots').click();
       const s=snapshot();if(!first)first=s;last=s;
       document.querySelector('#slotO [data-sl=x]').click();
      }
      const archive={parse:M.parse-before.parse,date:M.date-before.date,format:M.format-before.format};
      // Direct native bridge with a changed and then invalid raw record. The
      // snapshot must use new bytes, and empty/unknown must remain distinct.
      const changed=baseRows.map(r=>({...r}));
      changed[2]={rev:2,data:JSON.stringify({...JSON.parse(changed[2].data),name:'Updated 2',lvl:29})};
      window.__kmCloudSaveGame.catalog(changed.map((r,i)=>[i,r]));document.querySelector('#bSlots').click();
      const refreshed=snapshot();document.querySelector('#slotO [data-sl=x]').click();
      changed[2]={rev:3,data:'{broken-json'};window.__kmCloudSaveGame.catalog(changed.map((r,i)=>[i,r]));
      document.querySelector('#bSlots').click();const invalid=snapshot();document.querySelector('#slotO [data-sl=x]').click();
      window.__kmCloudSaveGame.catalog(baseRows.map((r,i)=>[i,r]));document.querySelector('#bSlots').click();const restored=snapshot();document.querySelector('#slotO [data-sl=x]').click();
      ev('setSlot(12);window.__oldSlotKey145=slotKey;slotKey=function(i){window.__title145Metrics.key++;return window.__oldSlotKey145(i)};1');
      const k0=M.key,select=ev('(()=>{const p=loadSave();return [p?.name,p?.cls,p?.lvl,p?.inv?.length]})()'),selectedKey=M.key-k0;
      const k1=M.key,other=ev('(()=>{const p=readPlayableSlot(4);return [p?.name,p?.cls,p?.lvl,p?.inv?.length]})()'),fallbackKey=M.key-k1;
      ev('slotKey=window.__oldSlotKey145;1');
      return {archive,selectedKey,fallbackKey,exact:{first,last,refreshed,invalid,restored,select,other,lang:ev('LANG12')}};
     },baseRows);
     assert.equal(seen.size,16);assert.deepEqual(writes,[]);assert.deepEqual(errors,[]);
     assert.equal(result.exact.lang,lang);
     assert.equal(result.exact.select[0],'Hero 12');assert.equal(result.exact.other[0],'Hero 4');
     assert.ok(result.exact.refreshed.cards.some(c=>c.text.includes('Updated 2')));
     assert.ok(!result.exact.invalid.cards.some(c=>c.text.includes('Updated 2')));
     assert.ok(result.exact.restored.cards.some(c=>c.text.includes('Hero 2')));
     return result;
    }finally{await context.close();}
   }
   for(const [lang,tz] of [['tr','Europe/Istanbul'],['en','America/Los_Angeles']]){
    const old=await run(paths[0],lang,tz),candidate=await run(paths[1],lang,tz);
    assert.deepEqual(candidate.exact,old.exact);
    assert.ok(old.archive.parse>200&&candidate.archive.parse===0);
    assert.ok(old.archive.date>0&&candidate.archive.date===0&&candidate.archive.format===12);
    assert.ok(old.selectedKey>candidate.selectedKey&&old.fallbackKey>candidate.fallbackKey);
    console.log('Protected actual archive',lang,tz,old.archive,'→',candidate.archive,'; selected/fallback slotKey calls',old.selectedKey,old.fallbackKey,'→',candidate.selectedKey,candidate.fallbackKey,'; raw change/corruption/recovery+dates+buttons exact.');
   }
  }finally{await browser.close();}
 }finally{fs.rmSync(tmp,{recursive:true,force:true});}
}
