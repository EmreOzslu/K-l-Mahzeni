export { BrorestPresence } from './brorest.mjs';
import { createSavesWorker } from './saves.mjs';
import { createV10C5Routes } from './v10-c5-routes.mjs';
const project='kul-mahzeni', owner='emrecanozuslu@gmail.com';
const jwks='https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const cname='__Host-kmbeta', te=new TextEncoder(), td=new TextDecoder();
const from=x=>Uint8Array.from(atob(x.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const to=x=>btoa(String.fromCharCode(...x)).replace(/=+$/,'').replace(/\+/g,'-').replace(/\//g,'_');
const canonical=x=>{if(typeof x!=='string')return '';const s=x.trim().toLowerCase();return s.length<=254 && /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(s)?s:'';};
const j=(body,status=200,extra={})=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff',...extra}});
const now=()=>Math.floor(Date.now()/1000);
const ownerAllowed=(id,env)=>id.email===owner&& !!env.OWNER_UID && id.sub===env.OWNER_UID;
const isId=x=>typeof x==='string'&&x.length>0&&x.length<=128;
const cookie=(v,age)=>cname+'='+v+'; Path=/; Max-Age='+age+'; HttpOnly; Secure; SameSite=Lax';
let keys;
async function verifySignature(a,h,t){
 try{
  if(!keys||keys.expires<=t){
   const r=await fetch(jwks,{redirect:'manual',signal:AbortSignal.timeout(4500)});if(!r.ok)return false;
   const b=await r.json();if(!Array.isArray(b.keys))return false;
   const m=/max-age=(\d+)/i.exec(r.headers.get('cache-control')||'');
   keys={expires:t+Math.max(10,Math.min(+m?.[1]||60,21600)),data:b.keys};
  }
  const jwk=keys.data.find(k=>k.kid===h.kid&&k.kty==='RSA'&&(!k.alg||k.alg==='RS256')&&(!k.use||k.use==='sig'));if(!jwk)return false;
  const k=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  return await crypto.subtle.verify('RSASSA-PKCS1-v1_5',k,from(a[2]),te.encode(a[0]+'.'+a[1]));
 }catch{return false;}
}
async function verifiedByFirebase(jwt,c,email,env){
 try{
  const key=env?.FIREBASE_WEB_API_KEY;
  if(typeof key!=='string'||!/^AIza[A-Za-z0-9_-]{30,50}$/.test(key))return {kind:'unavailable'};
  // Send the original token to this project's official Firebase authority only.
  // No redirects, no token logging, and no accept-on-error.
  const url=new URL('https://identitytoolkit.googleapis.com/v1/accounts:lookup');url.searchParams.set('key',key);
  const res=await fetch(url.href,{method:'POST',redirect:'manual',signal:AbortSignal.timeout(6500),headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken:jwt})});
  if(!res.ok)return {kind:res.status===400||res.status===401?'rejected':'unavailable'};
  const body=await res.json(),account=body.users?.length===1?body.users[0]:null;
  if(!account||account.disabled===true||account.localId!==c.sub||canonical(account.email)!==email||account.emailVerified!==true)return {kind:'identity'};
  if(c.firebase?.sign_in_provider==='google.com'&&!account.providerUserInfo?.some(x=>x?.providerId==='google.com'))return {kind:'identity'};
  if(account.validSince&&Number(account.validSince)>c.auth_time)return {kind:'rejected'};
  const dt=Date.parse(res.headers.get('Date')||''),providerNow=Number.isFinite(dt)?Math.floor(dt/1000):now();
  const ttl=Math.min(1800,c.exp-providerNow);
  return ttl>0 ? {kind:'verified',ttl} : {kind:'rejected'};
 }catch{return {kind:'unavailable'};}
}
async function verifyToken(jwt,env,diagnose=false) {
 const fail=code=>diagnose?{error:code}:undefined;
 try {
  if(typeof jwt!=='string'||jwt.length>12000)return fail('verification_required');
  const a=jwt.split('.');if(a.length!==3||!a.every(x=>/^[A-Za-z0-9_-]+$/.test(x)))return fail('verification_required');
  const h=JSON.parse(td.decode(from(a[0]))),c=JSON.parse(td.decode(from(a[1]))),t=now();
  if(h.alg!=='RS256'||typeof h.kid!=='string'||h.kid.length>128)return fail('verification_required');
  const email=canonical(c.email);
  if(c.iss!=='https://securetoken.google.com/'+project||c.aud!==project||!isId(c.sub)||!email||c.email_verified!==true)return fail('verification_identity');
  if([c.iat,c.auth_time,c.exp].some(x=>!Number.isSafeInteger(x))||c.auth_time>c.iat+60||c.exp<=c.iat||c.exp-c.iat>3700)return fail('verification_required');
  let expiry=c.exp;
  const localTimeOk=c.iat<=t+60&&c.auth_time<=t+60&&c.exp>t&&c.exp<=t+3700;
  // Prefer the official project lookup for navigational sign-ins, including revocation.
  // Keep the local verifier as fallback only when the authority is temporarily unreachable.
  if(diagnose||!localTimeOk||!await verifySignature(a,h,t)){
   const proof=await verifiedByFirebase(jwt,c,email,env);
   if(proof.kind==='verified')expiry=t+proof.ttl;
   else if(proof.kind!=='unavailable')return fail(proof.kind==='identity'?'verification_identity':'verification_provider');
   else if(!localTimeOk||!await verifySignature(a,h,t))return fail('verification_service');
  }
  return {sub:c.sub,email,exp:expiry,google:c.firebase?.sign_in_provider==='google.com'};
 }catch{return fail('verification_required');}
}
async function allowed(id,env){
 if(id.email===owner)return ownerAllowed(id,env);
 if(!env.SAVES)return false;
 const row=await env.SAVES.prepare('SELECT approved FROM beta_allowlist WHERE email=?').bind(id.email).first();
 return row?.approved===1;
}
async function signKey(env){
 if(typeof env.SESSION_SECRET!=='string'||!/^([a-f0-9]{64})$/.test(env.SESSION_SECRET))return;
 const secret=Uint8Array.from(env.SESSION_SECRET.match(/../g),x=>parseInt(x,16));
 return crypto.subtle.importKey('raw',secret,{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);
}
async function session(req,env){
 try{
  const all=(req.headers.get('cookie')||'').split(';').map(x=>x.trim()).filter(x=>x.startsWith(cname+'='));
  if(all.length!==1||all[0].length>1500)return;
  const [payload,tag,...tail]=all[0].slice(cname.length+1).split('.');
  if(tail.length||!payload||!tag||![payload,tag].every(x=>/^[A-Za-z0-9_-]+$/.test(x)))return;
  const key=await signKey(env);if(!key||!await crypto.subtle.verify('HMAC',key,from(tag),te.encode(payload)))return;
  const c=JSON.parse(td.decode(from(payload)));
  if(c.v!==1||c.origin!==new URL(req.url).origin||!isId(c.sub)||!canonical(c.email)||!Number.isSafeInteger(c.exp)||c.exp<=now()||!await allowed(c,env))return;
  return {sub:c.sub,email:c.email,isAdmin:ownerAllowed(c,env),exp:c.exp};
 }catch{return;}
}
const saves=createSavesWorker(session);
// V10 C5: existing verified session only. No trusted character resolver or
// earned-provenance producer is wired: routes fail closed even with flags.
const v10C5=createV10C5Routes({identify:session});
const sameOrigin=req=>req.headers.get('origin')===new URL(req.url).origin;
async function smallJson(req) {
 if(!/^application\/json(?:;|$)/i.test(req.headers.get('content-type')||'')||!req.body||Number(req.headers.get('Content-Length')||0)>2048)return;
 const rd=req.body.getReader(),bytes=new Uint8Array(2048);let len=0;
 try{for(;;){const {done,value}=await rd.read();if(done)break;if(len+value.length>2048){await rd.cancel();return;}bytes.set(value,len);len+=value.length;}return JSON.parse(td.decode(bytes.subarray(0,len)));}catch{return;}
}
async function readFinishForm(req){
 if(!/^application\/x-www-form-urlencoded(?:;|$)/i.test(req.headers.get('content-type')||'')||!req.body||Number(req.headers.get('Content-Length')||0)>13000)return;
 const rd=req.body.getReader(), buf=new Uint8Array(13000);let len=0;
 try{
  for(;;){const {done,value}=await rd.read();if(done)break;if(len+value.length>buf.length){await rd.cancel();return;}buf.set(value,len);len+=value.length;}
  const p=new URLSearchParams(td.decode(buf.subarray(0,len)));
  if(p.getAll('ticket').length!==1||p.getAll('intent').length!==1||![...p.keys()].every(k=>k==='ticket'||k==='intent'))return;
  if(!['owner','game'].includes(p.get('intent')))return;
  return {token:p.get('ticket'),owner:p.get('intent')==='owner'};
 }catch{return;}
}
const toLocation=(path,headers={})=>new Response(null,{status:303,headers:{Location:path,'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer',...headers}});
async function startSession(req,env,id,{ownerOnly=false,navigate=false}={}){
 const failed=(code,status)=>navigate?toLocation('/signin.html?'+(ownerOnly?'mode=owner&':'')+'problem='+code):j({error:code},status);
 if(!id||id.error)return failed(id?.error||'verification_required',401);
 if(id.google!==true)return failed('google_required',403);
 if(ownerOnly&&!ownerAllowed(id,env))return failed('owner_account_required',403);
 if(!await allowed(id,env))return failed('not_approved',403);
 const key=await signKey(env);if(!key)return failed('unavailable',503);
 const ttl=Math.min(1800,id.exp-now());if(ttl<=0)return failed('expired',401);
 const v=to(te.encode(JSON.stringify({v:1,sub:id.sub,email:id.email,origin:new URL(req.url).origin,exp:now()+ttl})));
 const tag=to(new Uint8Array(await crypto.subtle.sign('HMAC',key,te.encode(v))));
 const isAdmin=ownerAllowed(id,env),hdr={'Set-Cookie':cookie(v+'.'+tag,ttl)};
 if(navigate)return toLocation(ownerOnly?'/yonetim':'/?giris=1',hdr);
 return j({isAdmin,expiresIn:ttl,landing:isAdmin?'/yonetim':'/'},200,hdr);
}
const publicSignInArt=p=>/^\/signin-art\/(wordmark\.svg|class-(arbalet|avci|bekci|cadi|dansci|rahibe|rahip|sovalye)\.webp)$/.test(p);
export default {async fetch(req,env){
 const url=new URL(req.url),p=url.pathname;
 try {
  if(p.startsWith('/api/v10/'))return v10C5.fetch(req,env);
  if(p==='/api/brorest'){
   if(req.method!=='GET'||req.headers.get('Upgrade')?.toLowerCase()!=='websocket')return j({error:'upgrade_required'},426);
   if(!sameOrigin(req))return j({error:'origin'},403);
   const id=await session(req,env);
   if(!id)return j({error:'unauthenticated'},401);
   if(!env.BROREST)return j({error:'unavailable'},503);
   const key=to(new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode(id.sub))));
   return env.BROREST.get(env.BROREST.idFromName('brorest-v1')).fetch(new Request('https://brorest.internal/',{headers:{
    'Upgrade':'websocket','x-brorest-private-id':key,'x-brorest-lease':String(Math.min(id.exp*1000,Date.now()+300000))
   }}));
  }
  if(p==='/api/auth/config'&&req.method==='GET'){
   const key=env.FIREBASE_WEB_API_KEY;
   if(typeof key!=='string'||!/^AIza[A-Za-z0-9_-]{30,50}$/.test(key))return j({error:'unavailable'},503);
   return j({apiKey:key,googleEnabled:env.KM_GOOGLE_LOGIN==='1'});
  }
  if(p==='/api/request/google'&&req.method==='POST'){
   if(!sameOrigin(req))return j({error:'origin'},403);
   if(env.KM_GOOGLE_LOGIN!=='1'||!env.ASKS||!env.SAVES)return j({error:'unavailable'},503);
   const a=/^Bearer ([A-Za-z0-9_.-]+)$/.exec(req.headers.get('authorization')||'');
   const id=a&&await verifyToken(a[1],env);if(!id?.google)return j({error:'verification_required'},401);
   if(await allowed(id,env))return j({alreadyApproved:true});
   if(id.email===owner)return j({error:'not_approved'},403);
   const r=await env.ASKS.prepare('INSERT INTO access_requests(email) SELECT ?1 WHERE (SELECT COUNT(*) FROM access_requests WHERE created_at >= unixepoch()-86400)<300 ON CONFLICT(email) DO NOTHING').bind(id.email).run();
   if(!r.success)return j({error:'unavailable'},503);
   if(r.meta?.changes===0&&!await env.ASKS.prepare('SELECT 1 FROM access_requests WHERE email=?').bind(id.email).first())return j({error:'request_limit'},429);
   return j({accepted:true},202);
  }
  if(p==='/api/session/finish'){
   if(req.method!=='POST')return j({error:'method'},405);
   if(!sameOrigin(req))return j({error:'origin'},403);
   const data=await readFinishForm(req);
   if(!data)return j({error:'invalid'},400);
   return startSession(req,env,await verifyToken(data.token,env,true),{ownerOnly:data.owner,navigate:true});
  }
  if(p==='/api/session'&&req.method==='POST'){
   if(!sameOrigin(req))return j({error:'origin'},403);
   const a=/^Bearer ([A-Za-z0-9_.-]+)$/.exec(req.headers.get('authorization')||'');
   return startSession(req,env,a&&await verifyToken(a[1],env),{ownerOnly:req.headers.get('X-KM-Owner-Login')==='1'});
  }
  if(p==='/api/session'&&req.method==='DELETE'){
   if(!sameOrigin(req))return j({error:'origin'},403);
   return j({ok:true},200,{'Set-Cookie':cookie('',0)});
  }
  if(p==='/api/admin/requests'&&req.method==='GET'){
   const id=await session(req,env);if(!id)return j({error:'unauthenticated'},401);
   if(!id.isAdmin)return j({error:'forbidden'},403);
   if(!env.ASKS)return j({error:'requests_unbound'},503);
   const rs=await env.ASKS.prepare('SELECT email,created_at FROM access_requests ORDER BY created_at DESC LIMIT 500').all();
   const grants=await env.SAVES.prepare('SELECT email FROM beta_allowlist WHERE approved=1').all();
   const approved=new Set(grants.results.map(x=>x.email));
   return j({items:rs.results.filter(x=>x.email!==owner&&!approved.has(x.email))});
  }
  if(p==='/api/admin/access'){
   const id=await session(req,env);if(!id)return j({error:'unauthenticated'},401);
   if(!id.isAdmin)return j({error:'forbidden'},403);
   if(req.method==='GET'){
    const list=await env.SAVES.prepare('SELECT email,approved,updated_at FROM beta_allowlist ORDER BY email LIMIT 500').all();
    return j({owner,items:list.results});
   }
   if(req.method!=='PUT')return j({error:'method'},405);
   if(!sameOrigin(req))return j({error:'origin'},403);
   const data=await smallJson(req);const email=canonical(data?.email);
   if(!email||email===owner||typeof data.approved!=='boolean')return j({error:'invalid'},400);
   const r=await env.SAVES.prepare('INSERT INTO beta_allowlist(email,approved) VALUES(?,?) ON CONFLICT(email) DO UPDATE SET approved=excluded.approved,updated_at=unixepoch()').bind(email,Number(data.approved)).run();
   if(!r.success)return j({error:'unavailable'},503);
   return j({email,approved:data.approved});
  }
  if(['/editor/animasyon.html','/editor/animasyon.css','/editor/animasyon.js',
      '/vendor/three-r147/build/three.min.js','/vendor/three-r147/examples/js/loaders/GLTFLoader.min.js'].includes(p)){
   if(req.method!=='GET'&&req.method!=='HEAD')return j({error:'method'},405);
   const id=await session(req,env);
   if(!id&&p==='/editor/animasyon.html')return new Response(null,{status:302,headers:{Location:'/signin.html?mode=owner','Cache-Control':'private, no-store'}});
   if(!id)return j({error:'unauthenticated'},401);
   if(!id.isAdmin)return j({error:'forbidden'},403);
   const r=await env.ASSETS.fetch(req), headers=new Headers(r.headers);
   headers.set('Cache-Control','private, no-store');headers.set('X-Content-Type-Options','nosniff');
   headers.set('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' blob: data:; connect-src 'self' blob:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
   return new Response(r.body,{status:r.status,headers});
  }
  if(p==='/yonetim'&&(req.method==='GET'||req.method==='HEAD')){
   const id=await session(req,env);
   if(!id)return new Response(null,{status:302,headers:{Location:'/signin.html?mode=owner&session=missing','Cache-Control':'private, no-store'}});
   if(!id.isAdmin)return j({error:'forbidden'},403);
   const shell=await env.ASSETS.fetch(new Request(new URL('/signin.html',url),{method:req.method}));
   if(!shell.ok)return j({error:'dashboard_unavailable'},503);
   const h=new Headers(shell.headers);h.set('Cache-Control','private, no-store');
   return new Response(shell.body,{status:shell.status,headers:h});
  }
  // These must be dedicated, reviewed sign-in files. Never put the game here.
  if((req.method==='GET'||req.method==='HEAD')&&(['/signin.html','/signin.mjs','/signin.css','/assets/ashbelow-icon.svg','/manifest.webmanifest','/icon-192.png','/icon-512.png'].includes(p)||publicSignInArt(p))) return env.ASSETS.fetch(req);
  if((req.method==='GET'||req.method==='HEAD')&&(p==='/'||p==='/index.html')){
   const id=await session(req,env);
   if(!id)return new Response(null,{status:302,headers:{Location:url.searchParams.get('giris')==='1'?'/signin.html?session=missing':'/signin.html','Cache-Control':'private, no-store'}});
   const source=new Request(new URL('/index.html',url),{method:req.method});
   const r=await env.ASSETS.fetch(source);
   if(!r.ok||!(r.headers.get('content-type')||'').startsWith('text/html'))return j({error:'game_unavailable'},503);
   const headers=new Headers(r.headers);headers.set('Cache-Control','private, no-store');headers.delete('Content-Length');headers.delete('ETag');
   if(req.method==='HEAD')return new Response(null,{status:r.status,headers});
   const scope=[...new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode(id.sub)))].map(x=>x.toString(16).padStart(2,'0')).join('');
   const sourceResponse=new Response(r.body,{status:r.status,headers});
   const bootstrap='<meta name="km-beta-save-scope" content="'+scope+'"><meta name="km-beta-save-mode" content="cloud"><script src="/save-scope.js"></script>';
   if(typeof HTMLRewriter!=='undefined')return new HTMLRewriter().on('head',{element(e){e.prepend(bootstrap,{html:true});}}).transform(sourceResponse);
   // Plain JS fallback for the local test harness, not the Worker runtime.
   const html=await sourceResponse.text(), marker='<!--KM_PRIVATE_SAVE_BOOTSTRAP-->';
   if(html.split(marker).length!==2)return j({error:'game_bootstrap_missing'},503);
   return new Response(html.replace(marker,bootstrap),{status:r.status,headers});
  }
  const result=await saves.fetch(req,env);
  if((result.headers.get("content-type")||"").startsWith("text/html"))return j({error:"not_found"},404);
  return result;
 }catch{return j({error:'unavailable'},503);}
}};


