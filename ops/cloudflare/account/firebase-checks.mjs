import assert from 'node:assert/strict';
import w from './firebase-worker.mjs';
const issuer='https://securetoken.google.com/kul-mahzeni',site='https://beta.workers.dev',owner='emrecanozuslu@gmail.com';
const key=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
const pub=await crypto.subtle.exportKey('jwk',key.publicKey);pub.kid='firebase-key';
globalThis.fetch=async(u)=>{assert.equal(u,'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com');return Response.json({keys:[pub]});};
const allow=new Map();
const env={OWNER_UID:'emre-uid',SESSION_SECRET:'c4'.repeat(32),ASSETS:{fetch:()=>new Response('asset')},SAVES:{prepare:sql=>({bind:(...p)=>({first:async()=>({approved:allow.get(p[0])}),run:async()=>{allow.set(p[0],p[1]);return {success:true};}}),all:async()=>({results:[...allow]})})}};
async function token(id,email,extra={},kid=pub.kid){const t=Math.floor(Date.now()/1000);const f=o=>Buffer.from(JSON.stringify(o)).toString('base64url');const data=f({kid,alg:'RS256'})+'.'+f({iss:issuer,aud:'kul-mahzeni',sub:id,email,email_verified:true,iat:t,auth_time:t,exp:t+900,firebase:{sign_in_provider:'google.com'},...extra});return data+'.'+Buffer.from(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',key.privateKey,Buffer.from(data))).toString('base64url');}
function req(p,opts={}){return w.fetch(new Request(site+p,{...opts,headers:{origin:site,'content-type':'application/json',...opts.headers}}),env);}
const login=(t)=>req('/api/session',{method:'POST',headers:{authorization:'Bearer '+t}});
const status=async(r,n)=>assert.equal((await r).status,n);
const extract=r=>r.headers.get('set-cookie').split(';')[0];
const admin=await token('emre-uid',owner), p=await token('p','p@example.com');
await status(req('/'),302);await status(req('/assets/test'),401);await status(req('/signin.mjs'),200);
await status(login(await token('emre-uid',owner,{email_verified:false})),401);
await status(login(await token('emre-uid',owner,{aud:'bad-project'})),401);
await status(login(await token('other-uid',owner)),403);
await status(login(p),403);
const a=await login(admin);
assert.match(a.headers.get('set-cookie'),/HttpOnly; Secure; SameSite=Lax/);
const ac=extract(a);
const permission=(approved)=>req('/api/admin/access',{method:'PUT',body:JSON.stringify({email:'p@example.com',approved}),headers:{cookie:ac}});
await status(permission(true),200);
const pc=extract(await login(p));
const ownerLogin=t=>req('/api/session',{method:'POST',headers:{authorization:'Bearer '+t,'X-KM-Owner-Login':'1'}});
const deniedOwner=await ownerLogin(p);
assert.equal(deniedOwner.status,403);
assert.equal(deniedOwner.headers.has('Set-Cookie'),false);
assert.equal((await deniedOwner.json()).error,'owner_account_required');
await status(ownerLogin(await token('other-uid',owner)),403);
await status(ownerLogin(await token('emre-uid',owner,{email_verified:false})),401);
const finish=(ticket,intent,headers={})=>req('/api/session/finish',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded',...headers},body:new URLSearchParams({ticket,intent}).toString()});
const ownerNav=await finish(admin,'owner');
assert.equal(ownerNav.status,303);
assert.equal(ownerNav.headers.get('location'),'/yonetim');
await status(req('/yonetim',{headers:{cookie:extract(ownerNav)}}),200);
const ownerPlay=await finish(admin,'game');
assert.equal(ownerPlay.headers.get('location'),'/?giris=1');
assert.equal((await (await req('/api/account',{headers:{cookie:extract(ownerPlay)}})).json()).isAdmin,true);
const testerNav=await finish(p,'game');
assert.equal(testerNav.headers.get('location'),'/?giris=1');
await status(req('/yonetim',{headers:{cookie:extract(testerNav)}}),403);
const wrongRole=await finish(p,'owner');
assert.equal(wrongRole.headers.get('location'),'/signin.html?mode=owner&problem=owner_account_required');
assert.equal(wrongRole.headers.has('set-cookie'),false);
await status(finish(admin,'owner',{origin:'https://other.example'}),403);
await status(finish(admin,'https://other.example/'),400);
const ownerResponse=await ownerLogin(admin);
assert.equal(ownerResponse.status,200);
assert.deepEqual(Object.fromEntries(Object.entries(await ownerResponse.json()).filter(([k])=>k!=='expiresIn')),{isAdmin:true,landing:'/yonetim'});
await status(req('/yonetim'),302);
await status(req('/yonetim',{headers:{cookie:pc}}),403);
await status(req('/yonetim',{headers:{cookie:ac}}),200);
assert.equal((await (await login(p)).json()).landing,'/');
assert.match((await req('/editor/animasyon.html')).headers.get('Location'),/mode=owner$/);

await status(req('/api/admin/access',{headers:{cookie:pc}}),403);
await status(req('/editor/animasyon.html'),302);
await status(req('/editor/animasyon.js'),401);
await status(req('/editor/animasyon.html',{headers:{cookie:pc}}),403);
await status(req('/editor/animasyon.css',{headers:{cookie:pc}}),403);
await status(req('/vendor/three-r147/build/three.min.js',{headers:{cookie:pc}}),403);
const studio=await req('/editor/animasyon.html',{headers:{cookie:ac}});
assert.equal(studio.status,200);assert.equal(studio.headers.get('cache-control'),'private, no-store');
await status(req('/editor/animasyon.js',{headers:{cookie:ac}}),200);
await status(req('/editor/animasyon.js',{method:'POST',headers:{cookie:ac}}),405);

await status(req('/assets/test',{headers:{cookie:pc}}),200);
await status(req('/assets/test',{headers:{cookie:pc+'invalid'}}),401);
await status(req('/api/admin/access',{headers:{cookie:ac}}),200);
await status(permission(false),200);
await status(req('/assets/test',{headers:{cookie:pc}}),401);
await status(req('/api/account',{headers:{cookie:ac}}),200);
assert.equal((await(await req('/api/account',{headers:{cookie:ac}})).json()).isAdmin,true);
await status(req('/api/session',{method:'DELETE',headers:{cookie:ac,origin:'https://different.example'}}),403);
await status(req('/api/auth/config'),503);
env.FIREBASE_WEB_API_KEY='AIza'+'x'.repeat(35);
assert.equal((await (await req('/api/auth/config')).json()).apiKey,env.FIREBASE_WEB_API_KEY);
await status(req('/api/admin/requests',{headers:{cookie:ac}}),503);
env.ASKS={prepare:()=>({all:async()=>({results:[{email:'p@example.com',created_at:1},{email:owner,created_at:1}]})})};
const original=env.SAVES.prepare;
env.SAVES.prepare=(sql)=>sql==='SELECT email FROM beta_allowlist WHERE approved=1'?{all:async()=>({results:[...allow].filter(([,v])=>v===1).map(([email])=>({email}))})}:original(sql);
await status(permission(true),200);
assert.deepEqual((await (await req('/api/admin/requests',{headers:{cookie:ac}})).json()).items,[]);
await status(permission(false),200);
assert.deepEqual((await (await req('/api/admin/requests',{headers:{cookie:ac}})).json()).items,[{email:'p@example.com',created_at:1}]);
await status(req('/api/admin/requests',{headers:{cookie:pc}}),401);
console.log('26 Firebase candidate checks passed');

const submitted=new Set();let requestsFull=false;
env.ASKS={prepare(sql){return {bind(email){return {async run(){assert.match(sql,/INSERT INTO access_requests/);const fresh=!requestsFull&&!submitted.has(email);if(fresh)submitted.add(email);return {success:true,meta:{changes:Number(fresh)}};},async first(){return submitted.has(email)?{exists:1}:null;}};}};}};
env.KM_GOOGLE_LOGIN='1';
const google={firebase:{sign_in_provider:'google.com'}};
const g=await token('p','p@example.com',google);
const submit=(token,headers={})=>req('/api/request/google',{method:'POST',headers:{authorization:'Bearer '+token,...headers}});
const legacy=await token('p','p@example.com',{firebase:{sign_in_provider:'password'}});
await status(submit(legacy),401);
await status(submit(await token('p','p@example.com',{...google,email_verified:false})),401);
await status(submit(g,{origin:'https://different.example'}),403);
assert.equal(submitted.size,0);
const first=await submit(g);
assert.equal(first.status,202);assert.deepEqual(await first.json(),{accepted:true});assert.equal(first.headers.has('set-cookie'),false);
await status(submit(g),202);assert.deepEqual([...submitted],['p@example.com']);
await status(login(g),403);
requestsFull=true;
await status(submit(await token('q','q@example.com',google)),429);
await status(submit(g),202);assert.equal(submitted.size,1);
await status(permission(true),200);
assert.deepEqual(await (await submit(g)).json(),{alreadyApproved:true});
await status(login(g),200);
console.log('10 Google application scenarios/assertion groups passed');

// Access requests may read the allowlist, but must not open or mutate save slots.
const guardedPrepare=env.SAVES.prepare;
const queries=[];
env.SAVES.prepare=(sql)=>{queries.push(sql);return guardedPrepare(sql);};
await status(submit(g),200);
await status(permission(false),200);
await status(submit(g),202);
assert.deepEqual(queries.filter(sql=>/save_slots/i.test(sql)),[]);
assert.deepEqual([...submitted],['p@example.com']);
console.log('Google application and approval toggles never access character save rows');

const keyRotated=await token('emre-uid',owner,{firebase:{sign_in_provider:'google.com'}},'rotated-key');
const lookupBase=globalThis.fetch;
let providerLookup=0;
let accountOverride=null;
let lookupDown=false;
globalThis.fetch=async (url,init)=>{
 if(!url.startsWith('https://identitytoolkit.googleapis.com/v1/accounts:lookup?'))return lookupBase(url,init);
 providerLookup++;
 assert.equal(init.method,'POST');assert.equal(init.redirect,'manual');
 const {idToken}=JSON.parse(init.body);
 if(lookupDown)return Response.json({}, {status:503});
 if(idToken!==keyRotated)return Response.json({error:'INVALID_ID_TOKEN'}, {status:400});
 return Response.json({users:[{localId:'emre-uid',email:owner,emailVerified:true,providerUserInfo:[{providerId:'google.com'}],...accountOverride}]});
};
const fallback=await finish(keyRotated,'owner');
assert.equal(fallback.status,303);
assert.equal(fallback.headers.get('location'),'/yonetim');
assert.ok(fallback.headers.get('set-cookie'));
const badSig=keyRotated.slice(0,keyRotated.lastIndexOf('.')+1)+'bad';
const rejectedTicket=await finish(badSig,'owner');
assert.equal(rejectedTicket.headers.has('set-cookie'),false);
assert.match(rejectedTicket.headers.get('location'),/verification_provider$/);
for(const mismatch of [{localId:'other'},{emailVerified:false},{email:'other@example.com'},{disabled:true},{providerUserInfo:[]},{validSince:String(Math.floor(Date.now()/1000)+5)}]){
 accountOverride=mismatch;
 assert.equal((await finish(keyRotated,'owner')).headers.has('set-cookie'),false);
}
accountOverride=null;lookupDown=true;
assert.equal((await finish(keyRotated,'owner')).headers.has('set-cookie'),false);
assert.equal(providerLookup,9);
const temporarilyUnavailable=await finish(keyRotated,'owner');
assert.match(temporarilyUnavailable.headers.get('location'),/verification_service$/);
console.log('Firebase fallback: original token, identity, provider and failure checks passed');

// Runtime does not follow a redirect from the verifier, even if Google responds with one.
globalThis.fetch=async (url, init)=>{
 if(url.startsWith('https://identitytoolkit.googleapis.com/v1/accounts:lookup?')){
  assert.equal(init.redirect,'manual');
  return new Response(null,{status:302,headers:{Location:'https://example.invalid/'}});
 }
 return lookupBase(url,init);
};
assert.equal((await finish(keyRotated,'owner')).headers.has('set-cookie'),false);

for(const id of ['arbalet','avci','bekci','cadi','dansci','rahibe','rahip','sovalye']) {
 await status(req('/signin-art/class-'+id+'.webp'),200);
 await status(req('/signin-art/class-'+id+'.webp',{method:'HEAD'}),200);
}
await status(req('/signin-art/wordmark.svg'),200);
await status(req('/signin-art/class-unknown.webp'),401);
await status(req('/assets/intro/class-sovalye.webp'),401);
await status(req('/signin-art/class-sovalye.webp',{method:'POST'}),401);
console.log('Eight reviewed portraits and wordmark public; raw/private paths rejected.');

// A verified e-mail/password account cannot create either type of beta session.
for(const who of [legacy,await token('emre-uid',owner,{firebase:{sign_in_provider:'password'}})]){
 const api=await login(who);
 assert.equal(api.status,403);
 assert.equal((await api.json()).error,'google_required');
 assert.equal(api.headers.has('set-cookie'),false);
 for(const intent of ['game','owner']){
  const nav=await finish(who,intent);
  assert.equal(nav.status,303);
  assert.match(nav.headers.get('location'),/problem=google_required$/);
  assert.equal(nav.headers.has('set-cookie'),false);
 }
}
console.log('Google-only gate enforced on both session endpoints; legacy verified credentials blocked.');

await import('./brorest-checks.mjs');

await import("./online-sync-checks.mjs");

await import('./social-ui-checks.mjs');

await import('./audio-wake-checks.mjs');

await import('./first-five/check5.cjs');

await import('./first-five/check23.cjs');

await import('./first-five/check1.cjs');
await import('./frame-budget-checks.cjs');
await import('./texture-scan-checks.mjs');
await import('./glb-bounds-checks.mjs');
await import('./zone-resources-checks.mjs');
await import('./crowd-contact-checks.mjs');
await import('./town-route-checks.mjs');
await import('./side-notices-checks.mjs');
await import('./brorest-compact-checks.mjs');
await import('./cooldown-hud-checks.cjs');
await import('./hud-orb-checks.cjs');

await import('./particle-range-checks.cjs');
await import('./map-budget-checks.cjs');
await import('./minimap-clip-checks.cjs');
await import('./heavy-combat-checks.cjs');
await import('./draw-budget-checks.cjs');
await import('./android-quality-motion-checks.cjs');
await import('./gear-compare-checks.mjs');
