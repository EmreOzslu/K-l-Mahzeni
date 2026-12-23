/* V10 C5 staged routes. The real beta worker supplies its existing session
 * verifier. No trusted character resolver / gameplay grant producer is wired
 * in production yet, so flags alone cannot enable these endpoints safely.
 */
import {weekly1055,Weekly1055Error} from './weekly1055.mjs';
import {marketAction1054,MAX_GOLD1054,Economy1054Error} from './economy1054.mjs';
const limit=4096,enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true});
const paths=new Map([
 ['/api/v10/weekly/status',['weekly','GET','weeklyStatus']],['/api/v10/weekly/board',['weekly','GET','weeklyBoard']],
 ['/api/v10/weekly/reserve',['weekly','POST','weeklyReserve']],['/api/v10/weekly/finish',['weekly','POST','weeklyFinish']],
 ['/api/v10/market/status',['market','GET','marketStatus']],['/api/v10/market/listings',['market','GET','marketListings']],
 ['/api/v10/market/item',['market','GET','marketItem']],['/api/v10/market/action',['market','POST','marketAction']]
]);
const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&(Object.getPrototypeOf(x)===Object.prototype||Object.getPrototypeOf(x)===null);
const own=(x,k)=>Object.hasOwn(x,k);
const keys=(x,list)=>record(x)&&Object.keys(x).length===list.length&&list.every(k=>own(x,k));
const identity=x=>typeof x==='string'&&x.length>=1&&x.length<=200&&!/[\u0000-\u001f\u007f]/.test(x);
const id=x=>typeof x==='string'&&/^[A-Za-z0-9._:-]{1,128}$/.test(x);
const slot=x=>Number.isInteger(x)&&x>=0&&x<=15;
const classes=new Set(['sovalye','cadi','avci','rahip','arbalet','rahibe','bekci','dansci']);
const status=(body,code=200,extra={})=>Response.json(body,{status:code,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',...extra}});
class RouteError extends Error{constructor(code,status){super(code);this.code=code;this.status=status;}}
const fail=(code,s=400)=>{throw new RouteError(code,s);};
function enabled(env,feature){
 if(feature==='market')return env.KM_V10_MARKET_ENABLED==='1'&&env.KM_V10_MARKET_PROVENANCE==='1';
 return env.KM_V10_WEEKLY_ENABLED==='1'&&env.KM_V10_WEEKLY_FORMULA_ONLY==='1';
}
function ownOrigin(req,url){
 const origin=req.headers.get('origin'),site=req.headers.get('sec-fetch-site');
 // Writes must carry Origin. For reads a same-origin fetch metadata header is
 // sufficient (normal browser GET may omit Origin); cross-site/none denied.
 if(site!==null&&site!=='same-origin')return false;
 if(req.method==='POST')return origin===url.origin;
 return origin===url.origin||(origin===null&&site==='same-origin');
}
async function json(req){
 if(!/^application\/json(?:;\s*charset=utf-8)?$/i.test(req.headers.get('content-type')||''))fail('type',415);
 const n=req.headers.get('content-length');if(n!==null&&(!/^\d+$/.test(n)||Number(n)>limit))fail('too_large',413);
 if(!req.body)fail('invalid_request');const rd=req.body.getReader(),bytes=new Uint8Array(limit);let length=0;
 try{for(;;){const {done,value}=await rd.read();if(done)break;if(length+value.length>limit){await rd.cancel();fail('too_large',413);}bytes.set(value,length);length+=value.length;}
  const obj=JSON.parse(dec.decode(bytes.subarray(0,length)));if(!record(obj))fail('invalid_request');return obj;
 }catch(e){if(e instanceof RouteError)throw e;fail('invalid_request');}
}
function query(url,allowed){const q=Object.create(null);for(const [k,v]of url.searchParams){if(!allowed.includes(k)||own(q,k))fail('invalid_request');q[k]=v;}return q;}
function qint(x,min,max,fallback){if(x===undefined&&fallback!==undefined)return fallback;if(typeof x!=='string'||!/^(0|[1-9]\d*)$/.test(x)||!Number.isSafeInteger(+x)||+x<min||+x>max)fail('invalid_request');return +x;}
function primary(env){
 // A D1 session whose first statement goes to primary also guarantees its
 // later reads observe its own writes. No fallback to an unconfigured binding.
 if(env.KM_V10_C5_PRIMARY!=='1'||!env.SAVES||typeof env.SAVES.withSession!=='function')fail('unavailable',503);
 const db=env.SAVES.withSession('first-primary');if(!db||typeof db.prepare!=='function')fail('unavailable',503);return db;
}
export async function marketOwner105x(accountId,characterId){
 if(!identity(accountId)||!identity(characterId))fail('character_unavailable',403);
 const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(JSON.stringify([accountId,characterId]))));
 return 'km-v10:'+Array.from(hash,x=>x.toString(16).padStart(2,'0')).join('');
}
async function character(db,resolver,accountId,number,feature){
 if(!slot(number))fail('invalid_request');
 let c;try{c=await resolver(db,{accountId,slot:number});}catch{fail('character_unavailable',503);}
 // Server-resolved, not a save blob or body assertion. Validate the binding
 // even if a future resolver mistakenly returns another user's row.
 if(!record(c)||c.accountId!==accountId||c.slot!==number||!identity(c.characterId)||c.eligible!==true||!classes.has(c.classId))fail('character_unavailable',403);
 if(feature==='market'){
  if(c.marketEligible!==true)fail('character_unavailable',403);
  return {actor:await marketOwner105x(accountId,c.characterId),accountId,slot:number,generationId:c.characterId};
 }
 return {id:c.characterId,name:c.name,classId:c.classId,level:c.level,maxFloor:c.maxFloor,eligible:c.eligible,solo:c.solo};
}
function publicItem(payload){
 // Buyers get only fields needed for a listing preview. Full immutable
 // payload is available only to its verified owner via market/item.
 const p=JSON.parse(payload);
 if(!record(p)||p.kind!=='gear'||!Number.isSafeInteger(p.rar)||p.rar<2||p.rar>5||typeof p.name!=='string'||p.name.length>90||/[<>\u0000-\u001f\u007f]/.test(p.name)||typeof p.slot!=='string'||p.slot.length>12)throw Error('invalid ledger payload');
 const l=p.il??p.ilvl;return {kind:'gear',name:p.name,rar:p.rar,slot:p.slot,level:Number.isSafeInteger(l)&&l>=0&&l<=600?l:null};
}
// Every market read is one SQLite statement on the same primary D1 session.
// The sentinel keeps absent authorization distinct from a legitimate empty
// wallet, item lookup or page. Do not create aliases or consult a save blob.
const activeReadCTE=`WITH cfg AS (
 SELECT ((SELECT COUNT(*) FROM sqlite_master WHERE (type='trigger' AND name IN
 ('generation1057_event_active','generation1057_alias_guard','generation1057_alias_no_update','generation1057_alias_no_delete','character1056_birth','character1056_reuse','character1056_retire'))
 OR (type='view' AND name='generation1057_active'))=8
 AND EXISTS(SELECT 1 FROM generation1057_installation WHERE id=1)) AS ok
), member AS (
 SELECT actor FROM generation1057_active WHERE actor=? AND account_id=? AND slot=? AND generation_id=?
 AND (SELECT ok FROM cfg)
)`;
async function activeMarketRead(db,c,op,arg){
 const tail=op==='marketStatus'?`
 SELECT cfg.ok,member.actor AS authorized,w.gold FROM cfg LEFT JOIN member ON 1
 LEFT JOIN econ1054_wallets w ON w.owner=member.actor`:
 op==='marketItem'?`
 SELECT cfg.ok,member.actor AS authorized,i.id,i.generation,i.payload,i.escrow FROM cfg LEFT JOIN member ON 1
 LEFT JOIN econ1054_items i ON i.owner=member.actor AND i.id=?`:`
 , page AS (
 SELECT l.id,l.price,l.seller,l.generation,i.payload FROM econ1054_listings l
 JOIN generation1057_active seller ON seller.actor=l.seller
 JOIN econ1054_items i ON i.id=l.item_id AND i.owner=l.seller AND i.escrow=l.id AND i.generation=l.generation
 WHERE l.state='open' AND EXISTS(SELECT 1 FROM member) ORDER BY l.price,l.id LIMIT ?
 )
 SELECT cfg.ok,member.actor AS authorized,page.* FROM cfg LEFT JOIN member ON 1
 LEFT JOIN page ON 1 ORDER BY page.price,page.id`;
 try{
  const args=[c.actor,c.accountId,c.slot,c.generationId];if(op!=='marketStatus')args.push(arg);
  const r=await db.prepare(activeReadCTE+tail).bind(...args).all();
  if(!r?.success||!Array.isArray(r.results)||!r.results.length||r.results.some(x=>x.ok!==1))fail('unavailable',503);
  if(r.results.some(x=>x.authorized!==c.actor))fail('character_unavailable',403);
  const x=r.results[0];
  if(op==='marketStatus'){
   const n=x.gold??0;if(!Number.isSafeInteger(n)||n<0||n>MAX_GOLD1054)fail('unavailable',503);
   return {verifiedGold:n};
  }
  if(op==='marketItem')return x.id===null?null:{itemId:x.id,generation:x.generation,escrow:x.escrow??null,payload:JSON.parse(x.payload)};
  return {entries:r.results.filter(x=>x.id!==null).map(x=>({listingId:x.id,price:x.price,generation:x.generation,own:x.seller===c.actor,item:publicItem(x.payload)}))};
 }catch(e){if(e instanceof RouteError)throw e;fail('unavailable',503);}
}
function domainError(e){
 if(e instanceof RouteError)return status({error:e.code},e.status);
 if(!(e instanceof Weekly1055Error||e instanceof Economy1054Error))return status({error:'unavailable'},503);
 const c=e.code;
 if(['unavailable','escrow_mismatch','time_invalid'].includes(c))return status({error:'unavailable'},503);
 if(['invalid_request','invalid_action','invalid_score','invalid_owner','invalid_account','invalid_item','invalid_grant','invalid_week','elapsed_invalid'].includes(c))return status({error:c},400);
 if(['character_ineligible','item_not_owned','self_purchase','not_open_owner','not_sold_owner'].includes(c))return status({error:c},403);
 if(c==='attempt_unavailable')return status({error:c},404);
 if(['attempt_used','attempt_expired','already_completed','request_conflict','listing_not_open','insufficient_verified_gold','listing_limit','stale_item','item_conflict','listing_conflict','balance_limit','grant_conflict'].includes(c))return status({error:c},409);
 return status({error:'unavailable'},503);
}
export function createV10C5Routes({identify,resolveCharacter,weeklyOptions}={}){
 if(typeof identify!=='function')throw Error('session verifier required');
 return {async fetch(req,env){
  try{
   const url=new URL(req.url),route=paths.get(url.pathname);if(!route)return status({error:'not_found'},404);
   const [feature,method,op]=route;
   if(!enabled(env,feature))return status({error:'feature_disabled'},404);
   if(req.method!==method)return status({error:'method'},405,{Allow:method});
   if(!ownOrigin(req,url))return status({error:'origin'},403);
   const user=await identify(req,env);if(!user||!identity(user.sub))return status({error:'unauthenticated'},401);
   const account=user.sub,db=primary(env);
   // Even status/board stay closed if no trusted character registry is wired.
   if(typeof resolveCharacter!=='function')return status({error:'character_provenance_unavailable'},503);
   if(method==='POST'&&url.search)fail('invalid_request');
   if(feature==='weekly'){
    const weekly=weekly1055(db,weeklyOptions);
    if(op==='weeklyStatus'){query(url,[]);return status(await weekly.status(account));}
    if(op==='weeklyBoard'){const q=query(url,['limit']);return status(await weekly.board(account,qint(q.limit,1,100,100)));}
    const body=await json(req);
    if(op==='weeklyReserve'){
     if(!keys(body,['slot','requestId'])||!id(body.requestId))fail('invalid_request');
     const c=await character(db,resolveCharacter,account,body.slot,'weekly');return status(await weekly.reserve(account,c,{requestId:body.requestId}));
    }
    return status(await weekly.finish(account,body));
   }
   if(op==='marketAction'){
    const body=await json(req);if(!own(body,'slot'))fail('invalid_request');const {slot:number,...command}=body;
    const actor=await character(db,resolveCharacter,account,number,'market');return status(await marketAction1054(db,actor.actor,command));
   }
   const q=query(url,op==='marketListings'?['slot','limit']:op==='marketItem'?['slot','itemId']:['slot']);
   const actor=await character(db,resolveCharacter,account,qint(q.slot,0,15),'market');
   if(op==='marketStatus')return status(await activeMarketRead(db,actor,op));
   if(op==='marketListings')return status(await activeMarketRead(db,actor,op,qint(q.limit,1,60,60)));
   if(!id(q.itemId))fail('invalid_request');const found=await activeMarketRead(db,actor,op,q.itemId);return found?status(found):status({error:'not_found'},404);
  }catch(e){return domainError(e);}
 }};
}
