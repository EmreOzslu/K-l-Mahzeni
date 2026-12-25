import assert from 'node:assert/strict';
import worker,{createSavesWorker} from './saves.mjs';
import {createAccountSaves} from './client.mjs';
const key=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
const jwk=await crypto.subtle.exportKey('jwk',key.publicKey);jwk.kid='abc';
const issuer='https://test.cloudflareaccess.com', url='https://game.example';
globalThis.fetch=async()=>Response.json({keys:[jwk]});
const b=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
async function jwt(sub,email,extra={}){const s=b({alg:'RS256',kid:'abc'})+'.'+b({iss:issuer,aud:['beta'],sub,email,exp:Date.now()/1000+60,...extra});return s+'.'+Buffer.from(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',key.privateKey,Buffer.from(s))).toString('base64url');}
const rows=new Map();
const DB={prepare(sql){return {bind(...a){return {async first(){return rows.get(a[0]+':'+a[1]);},async run(){let changes=0;if(sql.startsWith('INSERT')){const k=a[0]+':'+a[1];if(!rows.has(k)){rows.set(k,{data:a[2],rev:1});changes=1;}}else{const k=a[1]+':'+a[2],r=rows.get(k);if(r?.rev===a[3]){rows.set(k,{data:a[0],rev:r.rev+1});changes=1;}}return {success:true,meta:{changes}};}};}};}};
const env={ACCESS_ISSUER:issuer,ACCESS_AUD:'beta',SAVES:DB,ASSETS:{fetch:()=>new Response('asset')}};
const admin=await jwt('admin','emrecanozuslu@gmail.com'),p=await jwt('player','p@example.com');
function req(path,t,init={}){const h=new Headers({'cf-access-jwt-assertion':t||'',origin:url,'content-type':'application/json'});for(const [k,v] of new Headers(init.headers))h.set(k,v);return worker.fetch(new Request(url+path,{...init,headers:h}),env);}
function put(t,rev,data,headers,intent,slot=0){return req('/api/saves/'+slot,t,{method:'PUT',body:JSON.stringify({rev,data,...(intent?{intent}:{})}),headers:{'x-km-save-account':t===admin?'admin':'player',...headers}});}
assert.equal((await req('/',null)).status,401);
assert.equal((await req('/assets/x.glb',null)).status,401);
for(const [path,want] of [['/assets/x.glb','private, no-cache'],['/assets/tex/a.webp?v=1234567','private, no-cache'],
 ['/game-0123456789abcdef.js','private, no-cache'],['/game-0123456789abcdef.css','private, no-cache'],
 ['/assets/snd/0123456789abcdef.mp3','private, no-cache'],['/game-latest.js','private, no-store'],['/km-version.js','private, no-store'],['/version.json','private, no-store']]){
 assert.equal((await req(path,null)).status,401,path);const permitted=await req(path,p);assert.equal(permitted.headers.get('cache-control'),want,path);
 if(want==='private, no-cache'){assert.match(permitted.headers.get('vary'),/Cookie/i);assert.match(permitted.headers.get('vary'),/CF-Access-Jwt-Assertion/i);assert.equal((await req(path,null,{headers:{'if-none-match':'"cached"'}})).status,401,path);}
}
{const {cacheControl}=await import('./cache-policy.mjs');for(const st of [301,403,404,500])assert.equal(cacheControl('/game-0123456789abcdef.js',st),'private, no-store');}
assert.equal((await req('/api/account',await jwt('p','p@example.com',{aud:['other']}))).status,401);
assert.equal((await req('/api/account',p.replace(/^[^.]+\.[^.]+\./,'eyJhbGciOiJSUzI1NiIsImtpZCI6ImFiYyJ9.'+b({iss:issuer,aud:['beta'],sub:'spoof',email:'emrecanozuslu@gmail.com',exp:Date.now()/1000+60})+'.'))).status,401);
assert.equal((await (await req('/api/account',admin)).json()).isAdmin,true);
assert.equal((await (await req('/api/account',p)).json()).isAdmin,false);
assert.equal((await put(admin,0,'{"lvl":2}')).status,200);
assert.equal((await put(admin,0,'{"lvl":3}')).status,409);
assert.equal((await put(admin,1,null,{origin:'https://other.example'})).status,403);
assert.deepEqual(await (await req('/api/saves/0',p)).json(),{rev:0,data:null});
assert.deepEqual(await (await req('/api/saves/0',admin)).json(),{rev:1,data:'{"lvl":2}'});
assert.equal((await put(admin,1,null)).status,400);
assert.equal((await put(admin,1,null,{},'delete')).status,200);
assert.deepEqual(await (await req('/api/saves/0',admin)).json(),{rev:2,data:null});
const store=new Map([['slot-0','{"lvl":4}']]);const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
let active=p;
const api=await createAccountSaves({fetchFn:(url,init)=>req(url,active,init),keyForSlot:i=>'slot-'+i,storage});
assert.equal(typeof api.accountId,'string','verified account identifier must reach the game bootstrap');
assert.equal((await api.pullToGame(0)).conflict,true);
assert.equal((await api.pushFromGame(0)).rev,1);
active=admin;await assert.rejects(api.pushFromGame(0),/Account changed/);
console.log('15 Node checks passed; no live requests or account data');


// Two isolated game tabs, same mock account and real Worker/client code.
// Map implements the D1 revision guard locally; no live account or save is touched.
active=p;
const oldStore=new Map();
const oldTab=await createAccountSaves({fetchFn:(path,init)=>req(path,p,init),keyForSlot:i=>'slot-'+i,
 storage:{getItem:k=>oldStore.get(k)??null,setItem:(k,v)=>oldStore.set(k,v),removeItem:k=>oldStore.delete(k)}});
assert.equal(oldTab.accountId,api.accountId);
const cloud=()=>api.load(0);
let optimisticCases=0;
for(let i=0;i<128;i++){
 const snapshotA=await cloud(),snapshotB=await oldTab.load(0);
 assert.deepEqual(snapshotA,snapshotB);
 // Distinct payloads identify exactly which compare-and-swap won.
 const prior=JSON.parse(snapshotA.data);
 const changes=[JSON.stringify({...prior,lvl:Math.min(100,5+i),testStep:i,from:'A'}),JSON.stringify({...prior,lvl:Math.min(100,5+i),testStep:i,from:'B'})];
 const writers=[api,oldTab];
 const order=i%2?[1,0]:[0,1];
 const results=await Promise.allSettled(order.map(k=>writers[k].push(0,snapshotA.rev,changes[k])));
 assert.equal(results.filter(x=>x.status==='fulfilled').length,1);
 const winner=results.findIndex(x=>x.status==='fulfilled');
 const accepted=changes[order[winner]],rev=snapshotA.rev+1;
 assert.equal(results[winner].value.rev,rev);
 assert.equal(results[1-winner].reason.status,409);
 assert.deepEqual(await cloud(),{rev,data:accepted});
 assert.equal((await put(p,snapshotA.rev,snapshotB.data)).status,409);
 assert.deepEqual(await cloud(),{rev,data:accepted});
 optimisticCases++;
 if(i%4===0){
   assert.equal((await api.deleteSlot(0,rev,accepted)).rev,rev+1);
   await assert.rejects(oldTab.push(0,rev,accepted),e=>e.status===409);
   assert.deepEqual(await oldTab.load(0),{rev:rev+1,data:null});
   await assert.rejects(oldTab.push(0,rev+1,accepted),e=>e.status===409);
   const fresh=JSON.stringify({cls:'cadi',name:'Yeni '+i,createdAt:1000+i,lvl:1,xp:0,maxFloor:1,inv:[],stash:[],eq:{}});
   assert.equal((await api.createSlot(0,rev+1,fresh)).rev,rev+2);
   optimisticCases++;
 }
}
console.log(optimisticCases+' local concurrent-write, stale-replay and deletion checks passed.');

// Real worker/client, disposable isolated account and slot (not a live request).
const slot=7,hero={cls:'sovalye',name:'Deneme',createdAt:12345,lvl:1,xp:0,maxFloor:1,inv:[],stash:[],eq:{}};
const raw=JSON.stringify(hero),load=(t,n)=>req('/api/saves/'+n,t).then(r=>r.json());
assert.equal((await put(p,0,raw,{},'create',slot)).status,200);
assert.equal((await put(admin,0,raw,{},'create',slot)).status,200);
assert.equal((await put(p,0,raw,{},'create',slot+1)).status,200);
const grown={...hero,lvl:19,xp:40,maxFloor:5,inv:[{id:123}],eq:{weapon:{id:456}}},grownRaw=JSON.stringify(grown);
assert.equal((await put(p,1,grownRaw,{},undefined,slot)).status,200);
for(const broken of [{},{...grown,lvl:0},{...grown,lvl:101},{...grown,lvl:1},{...grown,cls:'cadi'},
 {...grown,createdAt:999},{...grown,name:'Different'},{...grown,inv:{}},
 {...grown,stash:null},{...grown,eq:[]},Object.fromEntries(Object.entries(grown).filter(([k])=>k!=='inv'))]){
 assert.equal((await put(p,2,JSON.stringify(broken),{},undefined,slot)).status,400);
 assert.deepEqual(await load(p,slot),{rev:2,data:grownRaw});
}
assert.equal((await put(p,2,null,{},undefined,slot)).status,400);
assert.equal((await put(p,2,null,{'x-km-save-account':'admin'},'delete',slot)).status,409);
assert.equal((await put(p,2,null,{origin:'https://wrong.example'},'delete',slot)).status,403);
assert.equal((await put(p,1,null,{},'delete',slot)).status,409);
assert.deepEqual(await load(p,slot),{rev:2,data:grownRaw});
assert.deepEqual(await (await put(p,2,null,{},'delete',slot)).json(),{rev:3});
assert.deepEqual(await (await put(p,2,null,{},'delete',slot)).json(),{rev:3});
assert.deepEqual(await load(p,slot),{rev:3,data:null});
assert.deepEqual(await load(admin,slot),{rev:1,data:raw});
assert.deepEqual(await load(p,slot+1),{rev:1,data:raw});
assert.equal((await put(p,2,grownRaw,{},undefined,slot)).status,409);
assert.equal((await put(p,3,grownRaw,{},undefined,slot)).status,409);
assert.equal((await put(p,3,grownRaw,{},'create',slot)).status,409);
for(const cls of ['bekci','arbalet','rahibe','dansci'])assert.equal((await put(p,3,JSON.stringify({...hero,cls}),{},'create',slot)).status,409);
for(const [n,cls] of ['sovalye','cadi','avci','rahip'].entries()){
 const fresh=JSON.stringify({...hero,cls,name:'Sınıf '+n,createdAt:12350+n});
 assert.equal((await put(p,0,fresh,{},'create',10+n)).status,200);
 assert.deepEqual(await load(p,10+n),{rev:1,data:fresh});
}
const newRaw=JSON.stringify({...hero,name:'Yeni',createdAt:12346});
assert.deepEqual(await (await put(p,3,newRaw,{},'create',slot)).json(),{rev:4});
assert.equal((await put(p,2,grownRaw,{},undefined,slot)).status,409);
assert.equal((await put(p,4,grownRaw,{},undefined,slot)).status,400);
assert.deepEqual(await load(p,slot),{rev:4,data:newRaw});
console.log('Explicit selected-slot tombstone: malformed/rollback/identity guard, raw delete rejection, account/origin/revision isolation, duplicate ACK, stale resurrection blocked and clean slot reuse passed.');

// On modern Node, verify the same worker SQL with a real disposable SQLite DB.
// Older CI runtimes retain the Map fixture above rather than failing at import.
let SQLite;try{SQLite=await import('node:sqlite');}catch{}
if(SQLite){
 const sqlDb=new SQLite.DatabaseSync(':memory:');
 sqlDb.exec('CREATE TABLE save_slots(account_id TEXT,slot INTEGER,rev INTEGER,data TEXT,updated_at INTEGER,PRIMARY KEY(account_id,slot))');
 const testEnv={SAVES:{prepare(sql){const stmt=sqlDb.prepare(sql);return {bind(...args){return {
  first:async()=>stmt.get(...args),run:async()=>({success:true,meta:stmt.run(...args)})
 };}};}}};
 const localWorker=createSavesWorker(async r=>({sub:r.headers.get('x-test-user')}));
 const call=(account,n,body)=>localWorker.fetch(new Request('https://local.test/api/saves/'+n,{
  method:body?'PUT':'GET',headers:{origin:'https://local.test','content-type':'application/json','x-test-user':account,'x-km-save-account':account},
  body:body?JSON.stringify(body):undefined
 }),testEnv);
 const read=(account,n)=>call(account,n).then(r=>r.json());
 const draft=n=>JSON.stringify({...hero,name:'Slot '+n,createdAt:1200+n});
 try{
  for(let n=0;n<16;n++){
   const first=draft(n),next=JSON.stringify({...JSON.parse(first),lvl:19,xp:20,maxFloor:9,inv:[{id:1}]});
   assert.equal((await call('A',n,{intent:'create',rev:0,data:first})).status,200);
   assert.equal((await call('B',n,{intent:'create',rev:0,data:first})).status,200);
   const pair=[{intent:'delete',rev:1,data:null},{rev:1,data:next}];if(n%2)pair.reverse();
   const res=await Promise.all(pair.map(v=>call('A',n,v)));
   assert.deepEqual(res.map(x=>x.status).sort(),[200,409]);
   let row=await read('A',n);assert.equal(row.rev,2);
   if(row.data!==null){
    assert.equal(row.data,next);assert.equal((await call('A',n,{intent:'delete',rev:1,data:null})).status,409);
    assert.equal((await call('A',n,{intent:'delete',rev:2,data:null})).status,200);
    row=await read('A',n);assert.equal(row.rev,3);
   }
   assert.equal(row.data,null);
   assert.equal((await call('A',n,{rev:row.rev,data:next})).status,409);
   const replacement=draft(n+100);assert.equal((await call('A',n,{intent:'create',rev:row.rev,data:replacement})).status,200);
   const replaced={rev:row.rev+1,data:replacement};
   // Old identity cannot be written back even at the current revision.
   assert.equal((await call('A',n,{rev:replaced.rev,data:next})).status,400);
   assert.deepEqual(await read('A',n),replaced);
   assert.deepEqual(await read('B',n),{rev:1,data:first});
   const duplicate={intent:'delete',rev:replaced.rev,data:null};
   for(const ack of await Promise.all([call('A',n,duplicate),call('A',n,duplicate)])){
    assert.deepEqual(await ack.json(),{rev:replaced.rev+1});assert.equal(ack.headers.get('X-KM-Save-Account'),'A');
   }
   assert.deepEqual(await read('A',n),{rev:replaced.rev+1,data:null});
  }
 }finally{sqlDb.close();}
 console.log('Real SQLite: 16 delete/save races, 16 exact duplicate delete receipts, new heroes, stale resurrection and account isolation passed.');
}else console.log('SQLite-specific tests skipped: this Node runtime does not expose node:sqlite.');

rows.set('player:15',{rev:9,data:JSON.stringify({cls:'cadi',name:'',createdAt:null,lvl:5,inv:[]})});
const legacyNext=JSON.stringify({cls:'cadi',name:'',createdAt:null,lvl:6,inv:[]});
assert.equal((await put(p,9,legacyNext,{},undefined,15)).status,200);
assert.deepEqual(await load(p,15),{rev:10,data:legacyNext});
console.log('Legacy missing creation date and unchanged empty name remain writable without weakening explicit new-character validation.');

// Canonical final-unload transport: a host fixture with the actual client,
// Worker CAS and explicit gate. The canonical UI fixture separately proves
// its gate follows real progress and retains a conflicted local draft.
const unloadSlot=6,unloadFirst=JSON.stringify({...hero,name:'Unload',createdAt:9999});
assert.equal((await put(p,0,unloadFirst,{},'create',unloadSlot)).status,200);
const unloadDraft=JSON.stringify({...JSON.parse(unloadFirst),xp:25});
const unloadStore=new Map(),unloadStorage={getItem:k=>unloadStore.get(k)??null,setItem:(k,v)=>unloadStore.set(k,v),removeItem:k=>unloadStore.delete(k)};
const oldWindow=globalThis.window;
let unloadPlay=false,gate=false,unloadCallback,unloadRequest,working=JSON.stringify({...JSON.parse(unloadFirst),_t:12});
try{
 globalThis.window={__kmCloudCheckpoint145:()=>gate,__kmCloudSaveGame:{inPlay:()=>unloadPlay,playingId:()=>unloadSlot,working:()=>working},
  addEventListener(k,cb){if(k==='pagehide')unloadCallback=cb;}};
 const api2=await createAccountSaves({keyForSlot:String,storage:unloadStorage,
  fetchFn:(path,init)=>init.keepalive?(unloadRequest=req(path,p,init)):req(path,p,init)});
 await api2.load(unloadSlot);unloadPlay=true;
 unloadCallback({persisted:false});assert.equal(unloadRequest,undefined);assert.equal(unloadStore.size,0);
 assert.deepEqual(await load(p,unloadSlot),{rev:1,data:unloadFirst});
 gate=true;working=unloadDraft;unloadCallback({persisted:false});assert.ok(unloadRequest);
 assert.equal((await unloadRequest).status,200);
 assert.deepEqual(await load(p,unloadSlot),{rev:2,data:unloadDraft});
 unloadRequest=undefined;gate=false;working=JSON.stringify({...JSON.parse(unloadDraft),xp:30});
 unloadCallback({persisted:false});assert.equal(unloadRequest,undefined);
 assert.deepEqual(await load(p,unloadSlot),{rev:2,data:unloadDraft});
}finally{globalThis.window=oldWindow;}
console.log('Canonical final unload: untouched startup and conflicted sessions send no PUT; meaningful progress writes exact CAS.');

// The native cap is 100; divine ranks are separate. A damaged historical row
// is allowed to be repaired back to the legal cap, not locked permanently.
rows.set('player:14',{rev:4,data:JSON.stringify({...hero,lvl:101})});
const repaired=JSON.stringify({...hero,lvl:100});
assert.equal((await put(p,4,repaired,{},undefined,14)).status,200);
assert.deepEqual(await load(p,14),{rev:5,data:repaired});
console.log('Native 100-level cap enforced; legacy >100 row can be repaired to 100.');

// Both reviewed slot portrait editions must patch exactly once. Never fall
// back to a broad replacement that could silently drop private-slot artwork.
{
 const {runInNewContext}=await import('node:vm');
 const {patchAscensionArt}=await import('./ascension-art-portfolio.mjs');
 const old='src="assets/intro/class-${m.cls}.webp?v=${/^(arbalet|dansci)$/.test(m.cls)?\'folio2\':\'folio1\'}" alt=""';
 const deck=old.replace("'folio2':'folio1'","'folio2':/^(sovalye|cadi)$/.test(m.cls)?'guverte1':'folio1'");
 // Other anchors here include those introduced earlier by the private
 // pipeline; the release's actual full assembler separately checks all of them.
 const fixture=[
 "function yolS18(){","img:YOL18.img+cls+'_'+(i+1)+'.webp'}",
 "cards.push({m,C,asc,path,ok,reached:","const {m,C,asc,path,ok,reached,createdAt,createdSeason}=entry;",
 "const specialization=path||asc;",
 "const fallback=()=>{img.hidden=true;img.nextElementSibling.hidden=false;};\n  img.addEventListener('error',fallback,{once:true});",
 "hudHTML09b(ic,EMBLEM[P.cls]||'');","setT('#lvC',CLASSES[P.cls]?CLASSES[P.cls].n:'');",
 "const want=CLASSES[P.cls].n+' · «'+P.cos.title+'»';","label.textContent=CLASSES[P.cls].n+'  ·  '+T16('Sv. ','Lv. ')+P.lvl;",
 "name.append(el('small','',CLASSES[P.cls].n));",
 '<div class="y18root"><b>${esc(YOL18.cn[cls])}</b>',"${YOL18.cn[c]}${c===P.cls?' ★':''}","</head>"
 ].join('\n');
 const legacy=fixture+'\n'+old,fresh=fixture+'\n'+deck;
 for(const [source,version] of [[legacy,'folio1'],[fresh,'guverte1']]){
  const patched=patchAscensionArt(source);
  const helper=patched.match(/const ASCART631_CLASSES=new Set\([^\n]+\);\n[^\n]+\nfunction ascArt631Base\(cls\)\{[^\n]+\}/)?.[0];
  assert.ok(helper);
  const urls=runInNewContext(helper+"\n['sovalye','cadi','arbalet','dansci','avci','invalid'].map(ascArt631Base)");
  assert.deepEqual(Array.from(urls),[
   'assets/intro/class-sovalye.webp?v='+version,'assets/intro/class-cadi.webp?v='+version,
   'assets/intro/class-arbalet.webp?v=folio2','assets/intro/class-dansci.webp?v=folio2','assets/intro/class-avci.webp?v=folio1',''
  ]);
  assert.equal(patched.split('data-slot-base="${ascArt631Base(m.cls)}"').length,2);
 }
 for(const bad of [fresh.replace(deck,'BAD_SLOT'),fresh+deck,fresh+old])assert.throws(()=>patchAscensionArt(bad),/Ascension portrait/);
 console.log('Protected slot portrait: strict legacy/deck editions, class cache URL parity, missing/duplicate/mixed anchor rejection passed.');
}
// Opening 1110: published files and the one-time deed name.
await import('./acilis1110.test.mjs');
