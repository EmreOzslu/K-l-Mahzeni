import {cacheControl,cacheVary} from './cache-policy.mjs';
const dec=x=>Uint8Array.from(atob(x.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const td=new TextDecoder(), enc=new TextEncoder();
const unpack=s=>JSON.parse(td.decode(dec(s)));
const response=(body,status=200,extra={})=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff',...extra}});
const limit=256*1024;
let keyCache;
export async function identity(req,env) {
 try {
  const issuer=new URL(env.ACCESS_ISSUER);
  if(issuer.protocol!=='https:' || !issuer.hostname.endsWith('.cloudflareaccess.com') || issuer.pathname!=='/' || !env.ACCESS_AUD) return;
  const jwt=req.headers.get('Cf-Access-Jwt-Assertion')||'';
  if(jwt.length>16384)return;
  const [h,p,s,...rest]=jwt.split('.');if(rest.length||!h||!p||!s)return;
  const header=unpack(h),claims=unpack(p);
  if(header.alg!=='RS256'||typeof header.kid!=='string')return;
  const now=Date.now()/1000;
  if(claims.iss!==issuer.origin||!Array.isArray(claims.aud)||!claims.aud.includes(env.ACCESS_AUD)||typeof claims.exp!=='number'||claims.exp<=now|| (claims.nbf!=null&&(typeof claims.nbf!=='number'||claims.nbf>now))||typeof claims.sub!=='string'||!claims.sub||claims.sub.length>200||typeof claims.email!=='string')return;
  if(!keyCache||keyCache.issuer!==issuer.origin||keyCache.exp<=now){
   const rs=await fetch(issuer.origin+'/cdn-cgi/access/certs',{redirect:'error'});
   if(!rs.ok)return;
   const j=await rs.json(); if(!Array.isArray(j.keys))return;
   keyCache={issuer:issuer.origin,exp:now+300,keys:j.keys};
  }
  const jwk=keyCache.keys.find(k=>k.kid===header.kid&&k.kty==='RSA');if(!jwk)return;
  const k=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  if(!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',k,dec(s),enc.encode(h+'.'+p)))return;
  const email=claims.email.trim().toLowerCase();
  if(!email.includes('@')||email.length>254)return;
  return {sub:claims.sub,email,isAdmin: email==='emrecanozuslu@gmail.com'};
 } catch{return;}
}
async function boundedJson(request){
 if(!request.body||Number(request.headers.get('Content-Length')||0)>limit)return;
 // Each stream needs its own decoder: another request may interleave at read().
 const rdr=request.body.getReader(),decoder=new TextDecoder();let total=0,text='';
 try{for(;;){const {done,value}=await rdr.read();if(done)break;total+=value.length;if(total>limit){await rdr.cancel();return;}if(value.length)text+=decoder.decode(value,{stream:true});}
 return JSON.parse(text+decoder.decode());}catch{return;}
}
// Same authenticated slot, same immediate successor, byte-identical snapshot.
// A delete receipt must be the immediate same explicit tombstone action.
export function sameReceipt(row,body){
 return row?.rev===body.rev+1&&row.data===body.data&&(body.data!==null||body.intent==='delete');
}
// Validate the persisted character envelope, not item values or game balance.
// The opening (1110) creates the character before its name is known; the name
// is written once, on the deed, in the same snapshot that closes the 'gemi' stage.
const signsDeed1110=(old,next)=>old?.s1110?.st==='gemi'&&['yol','bitti'].includes(next?.s1110?.st)&&
 typeof next.name==='string'&&next.name.trim().length>=2&&next.name.length<=16;
// Preserve older readable records without newer metadata. Never replace the
// known identity or a structurally intact inventory with a damaged payload.
const record=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
function validSnapshot(old,next){
 if(!record(next)||!Number.isSafeInteger(next.lvl)||next.lvl<1||next.lvl>100)return false;
 for(const k of ['cls','name'])if(next[k]!==undefined&&(typeof next[k]!=='string'||(!next[k].trim()&&!(k==='name'&&old?.name===next[k]))))return false;
 // Historical records may have no creation date. Keep an existing null marker;
 // newly created characters must have a real positive timestamp.
 if(next.createdAt!==undefined&&!(next.createdAt===null&&old&&old.createdAt==null)&&(!Number.isSafeInteger(next.createdAt)||next.createdAt<0))return false;
 for(const k of ['inv','stash'])if((next[k]!==undefined||Array.isArray(old?.[k]))&&!Array.isArray(next[k]))return false;
 if((next.eq!==undefined||record(old?.eq))&&!record(next.eq))return false;
 if(old){
  // A signed deed never reopens, so the name step above cannot be repeated.
  if(next.s1110?.st==='gemi'&&old.s1110?.st!=='gemi')return false;
  for(const k of ['cls','name'])if(typeof old[k]==='string'&&old[k].trim()&&next[k]!==old[k]&&!(k==='name'&&signsDeed1110(old,next)))return false;
  if(Number.isSafeInteger(old.createdAt)&&old.createdAt>0&&next.createdAt!==old.createdAt)return false;
  if(Number.isSafeInteger(old.lvl)&&old.lvl<=100&&next.lvl<old.lvl)return false;
 }
 return true;
}
// The PUT path already validated the envelope with validSnapshot; creation
// can only reach this check when the prior slot is absent or a tombstone.
function freshCharacter(next){
 return ['sovalye','cadi','avci','rahip'].includes(next.cls)&&
  typeof next.name==='string'&&next.name.trim().length>=2&&next.name.length<=16&&
  Number.isSafeInteger(next.createdAt)&&next.createdAt>0&&next.lvl===1&&
  next.xp===0&&next.maxFloor===1&&Array.isArray(next.inv)&&Array.isArray(next.stash)&&record(next.eq);
}
export function validSeals(old,next){
 const keys=next.nineSeals??[];
 if(!Array.isArray(keys)||keys.length>250||keys.length&&(!Number.isSafeInteger(next.maxFloor)||next.maxFloor<2))return false;
 const prior=old?.nineSeals||[];
 // Early characters hold no seals. Do not construct an empty hash set, but
 // keep the old prior-seal removal and malformed-array rejection.
 if(!keys.length)return Array.isArray(prior)&&!prior.some(()=>true);
 const membership=new Set(keys);
 if(membership.size!==keys.length||keys.some(k=>typeof k!=='string'||!/^[1-9]\d{0,2}$/.test(k)||+k<2||+k>250||+k>Number(next.maxFloor||0)))return false;
 if(!Array.isArray(prior)||prior.some(k=>!membership.has(k)))return false;
 // One inventory object can only represent one reward in a snapshot.
 if(!Array.isArray(next.inv)||!Array.isArray(next.stash))return false;
 const seen=new Set();let prefix;
 // Keep the same ordered validation, without copying every inventory object.
 for(const items of [next.inv,next.stash,Object.values(next.eq||{})])for(const item of items){
  if(!item?.nineGrant)continue;
  const id=item.nineGrant;
  if(typeof id!=='string'||id.length>64||seen.has(id))return false;
  prefix??=String(next.createdAt||0)+'/';
  if(id.startsWith(prefix)&&!membership.has(id.slice(prefix.length)))return false;
  seen.add(id);
 }
 return true;
}
export function createSavesWorker(identify=identity){return {async fetch(req,env){
 const url=new URL(req.url);
 const user=await identify(req,env);if(!user)return response({error:'unauthenticated'},401);
 if(url.pathname==='/api/account'&&req.method==='GET')return response({email:user.email,isAdmin:user.isAdmin,accountId:user.sub});
 const m=/^\/api\/saves\/(0|[1-9]|1[0-5])$/.exec(url.pathname);
 if(!m){if(url.pathname.startsWith('/api/'))return response({error:'not_found'},404); const r=await env.ASSETS.fetch(req);const h=new Headers(r.headers);const policy=cacheControl(url.pathname,r.status);h.set('Cache-Control',policy);if(policy==='private, no-cache')cacheVary(h);return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h});}
 const slot=Number(m[1]),db=env.SAVES;
 if(!db)return response({error:'unavailable'},503);
 try{
  if(req.method==='GET'){
   const expected=req.headers.get('x-km-save-account');
   if(expected!==null&&expected!==user.sub)return response({error:'account_changed'},409);
   const r=await db.prepare('SELECT rev,data FROM save_slots WHERE account_id=? AND slot=?').bind(user.sub,slot).first();
   return response({rev:r?.rev||0,data:r?.data??null},200,expected===null?{}:{'X-KM-Save-Account':user.sub});
  }
  if(req.method!=='PUT')return response({error:'method'},405);
  if(req.headers.get('origin')!==url.origin)return response({error:'origin'},403);
  if(req.headers.get('x-km-save-account')!==user.sub)return response({error:'account_changed'},409);
  if(!/^application\/json(?:;|$)/i.test(req.headers.get('content-type')||''))return response({error:'type'},415);
  const data=await boundedJson(req);
  if(!data||!Number.isSafeInteger(data.rev)||data.rev<0||!(data.data===null||typeof data.data==='string')||
     ![undefined,'create','delete'].includes(data.intent))return response({error:'invalid_save'},400);
  if((data.data===null)!==(data.intent==='delete'))return response({error:'explicit_delete_required'},400);
  const ack=rev=>response({rev},200,{'X-KM-Save-Account':user.sub});
  const old=await db.prepare('SELECT rev,data FROM save_slots WHERE account_id=? AND slot=?').bind(user.sub,slot).first();
  if(sameReceipt(old,data))return ack(old.rev);
  if((old?.rev||0)!==data.rev)return response({error:'conflict'},409);
  if(data.intent==='delete'){
   // Deletion must be a separate, revision-bound action on an occupied slot.
   // A tombstone retains the revision; stale updates can never re-open it.
   if(!old||old.data===null)return response({error:'empty_slot'},409);
  }else{
   let save,prior;
   try{save=JSON.parse(data.data);prior=old?.data?JSON.parse(old.data):null;}catch{return response({error:'invalid_save'},400);}
   if(!validSnapshot(prior,save))return response({error:'invalid_save'},400);
   if(data.intent==='create'){
    if(old?.data!=null||!freshCharacter(save))return response({error:'fresh_character_required'},409);
   }else if(old&&old.data===null)return response({error:'fresh_character_required'},409);
   if(!validSeals(prior,save))return response({error:'invalid_seals'},409);
  }
  const r=data.rev===0?await db.prepare('INSERT INTO save_slots(account_id,slot,rev,data) VALUES(?,?,1,?) ON CONFLICT DO NOTHING').bind(user.sub,slot,data.data).run():await db.prepare('UPDATE save_slots SET rev=rev+1,data=?,updated_at=unixepoch() WHERE account_id=? AND slot=? AND rev=?').bind(data.data,user.sub,slot,data.rev).run();
  if(!r.success)return response({error:'unavailable'},503);
  if(r.meta.changes!==1){
   const winner=await db.prepare('SELECT rev,data FROM save_slots WHERE account_id=? AND slot=?').bind(user.sub,slot).first();
   if(sameReceipt(winner,data))return ack(winner.rev);
   return response({error:'conflict'},409);
  }
  return ack(data.rev+1);
 }catch{return response({error:'unavailable'},503);}
}};;}
export default createSavesWorker();

