import assert from 'node:assert/strict';
import worker from './saves.mjs';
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
function put(t,rev,data,headers){return req('/api/saves/0',t,{method:'PUT',body:JSON.stringify({rev,data}),headers:{'x-km-save-account':t===admin?'admin':'player',...headers}});}
assert.equal((await req('/',null)).status,401);
assert.equal((await req('/assets/x.glb',p)).headers.get('cache-control'),'private, no-store');
assert.equal((await req('/api/account',await jwt('p','p@example.com',{aud:['other']}))).status,401);
assert.equal((await req('/api/account',p.replace(/^[^.]+\.[^.]+\./,'eyJhbGciOiJSUzI1NiIsImtpZCI6ImFiYyJ9.'+b({iss:issuer,aud:['beta'],sub:'spoof',email:'emrecanozuslu@gmail.com',exp:Date.now()/1000+60})+'.'))).status,401);
assert.equal((await (await req('/api/account',admin)).json()).isAdmin,true);
assert.equal((await (await req('/api/account',p)).json()).isAdmin,false);
assert.equal((await put(admin,0,'{"lvl":2}')).status,200);
assert.equal((await put(admin,0,'{"lvl":3}')).status,409);
assert.equal((await put(admin,1,null,{origin:'https://other.example'})).status,403);
assert.deepEqual(await (await req('/api/saves/0',p)).json(),{rev:0,data:null});
assert.deepEqual(await (await req('/api/saves/0',admin)).json(),{rev:1,data:'{"lvl":2}'});
assert.equal((await put(admin,1,null)).status,200);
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
 const changes=[JSON.stringify({lvl:5+i,from:'A'}),JSON.stringify({lvl:5+i,from:'B'})];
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
   assert.equal((await api.push(0,rev,null)).rev,rev+1);
   await assert.rejects(oldTab.push(0,rev,accepted),e=>e.status===409);
   assert.deepEqual(await oldTab.load(0),{rev:rev+1,data:null});
   optimisticCases++;
 }
}
console.log(optimisticCases+' local concurrent-write, stale-replay and deletion checks passed.');
