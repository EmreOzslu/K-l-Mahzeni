/* C6 staging contract. This module has no HTTP router or live bindings.
 * Market callers MUST pass the verified server owner identity as a separate
 * argument (never body.user/uid). Keep trusted grants outside client routing.
 * Verify on D1 primary/read-your-own-write session before mounting an API.
 */
export const MAX_GOLD1054=1_000_000_000_000;
export const MAX_PRICE1054=50_000_000;
const enc=new TextEncoder();
const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&(Object.getPrototypeOf(x)===Object.prototype||Object.getPrototypeOf(x)===null);
const id=x=>typeof x==='string'&&/^[A-Za-z0-9._:-]{1,128}$/.test(x);
const owner=x=>typeof x==='string'&&x.length>=1&&x.length<=200&&!/[\u0000-\u001f\u007f]/.test(x);
const int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const keys=(x,list)=>record(x)&&Object.keys(x).length===list.length&&list.every(k=>Object.hasOwn(x,k));
export class Economy1054Error extends Error{
 constructor(code){super(code);this.name='Economy1054Error';this.code=code;}
}
const fail=c=>{throw new Economy1054Error(c);};
const errors=new Set(['balance_limit','item_conflict','invalid_item','item_not_owned','stale_item','listing_conflict','listing_limit','listing_not_open','self_purchase','escrow_mismatch','insufficient_verified_gold','not_open_owner','not_sold_owner']);
function dbError(e){
 const message=String(e?.message||'');
 const m=/\be1054_([a-z_]+)\b/.exec(message);
 if(m&&errors.has(m[1]))return m[1];
 if(/UNIQUE constraint failed: econ1054_events\.grant_key/.test(message))return 'grant_conflict';
 return 'unavailable';
}
function validateOwner(x){if(!owner(x))fail('invalid_owner');return x;}
function validDb(db){if(!db||typeof db.prepare!=='function')fail('unavailable');return db;}
function canonical(x,depth=0){
 if(depth>16)fail('invalid_item');
 if(x===null||typeof x==='string'||typeof x==='boolean')return x;
 if(typeof x==='number'&&Number.isFinite(x))return x;
 if(Array.isArray(x)){
  if(x.length>128)fail('invalid_item');
  const a=[];for(let i=0;i<x.length;i++){if(!Object.hasOwn(x,i))fail('invalid_item');a.push(canonical(x[i],depth+1));}return a;
 }
 if(!record(x))fail('invalid_item');
 const r=Object.create(null),ks=Object.keys(x).sort();if(ks.length>128)fail('invalid_item');
 for(const k of ks){if(['__proto__','prototype','constructor'].includes(k)||k.length>96)fail('invalid_item');r[k]=canonical(x[k],depth+1);}return r;
}
// Trusted producer still has to send a bounded, market-compatible immutable
// gear payload. This is schema hygiene, not proof that gameplay earned it.
function itemPayload(x){
 if(!record(x)||x.kind!=='gear'||!int(x.rar,2,5)||typeof x.slot!=='string'||!x.slot||x.slot.length>12||
    typeof x.name!=='string'||!x.name||x.name.length>90||/[<>]/.test(x.name)||
    !Array.isArray(x.mods)||x.mods.length>14||['unid','bound','lock','kopya735'].some(k=>x[k]!==undefined&&x[k]!==false&&x[k]!==0))fail('invalid_item');
 // Server ID/generation lives only in the verified ledger. An arbitrary
 // gameplay iid or gen734 is not a grant and never used as ownership proof.
 const j=JSON.stringify(canonical(x));if(enc.encode(j).length>6000)fail('invalid_item');return j;
}
const blank=(actor,op_id,kind)=>({actor,op_id,kind,listing_id:null,item_id:null,generation:null,amount:null,payload:null,grant_key:null});
const expectedState=Object.freeze({grant_gold:'credited',grant_item:'owned',list:'open',buy:'sold',withdraw:'back',payout:'paid'});
const fields=['actor','op_id','kind','listing_id','item_id','generation','amount','payload','grant_key'];
const insert=`INSERT INTO econ1054_events(${fields.join(',')}) SELECT ${fields.map(()=>'?').join(',')} WHERE NOT EXISTS(SELECT 1 FROM econ1054_events WHERE actor=? AND op_id=?)`;
// Read receipt with the exact persisted request. Never derive a receipt from
// current balance/listing; a later transfer or payout may already have run.
const read=`SELECT e.actor,e.op_id,e.kind,e.listing_id,e.item_id,e.generation,e.amount,e.payload,e.grant_key,
 r.kind AS receipt_kind,r.listing_id AS receipt_listing,r.item_id AS receipt_item,r.generation AS receipt_generation,
 r.amount AS receipt_amount,r.balance AS receipt_balance,r.state AS receipt_state
 FROM econ1054_events e LEFT JOIN econ1054_receipts r ON r.actor=e.actor AND r.op_id=e.op_id WHERE e.actor=? AND e.op_id=?`;
async function receipt(db,event){
 let row;
 try{row=await db.prepare(read).bind(event.actor,event.op_id).first();}catch{fail('unavailable');}
 if(!row)return null;
 if(!fields.every(k=>row[k]===event[k]))fail('request_conflict');
 if(row.receipt_kind!==event.kind||row.receipt_state!==expectedState[event.kind]||!int(row.receipt_amount,0,MAX_GOLD1054)||!int(row.receipt_balance,0,MAX_GOLD1054)||row.receipt_listing!==event.listing_id||
    (event.kind==='grant_gold'?(row.receipt_item!==null||row.receipt_generation!==null):(!id(row.receipt_item)||!int(row.receipt_generation,0,2147483647)))||
    (event.item_id!==null&&row.receipt_item!==event.item_id)||
    (event.amount!==null&&row.receipt_amount!==event.amount))fail('unavailable');
 return Object.freeze({requestId:event.op_id.slice(2),action:row.receipt_kind,listingId:row.receipt_listing??null,itemId:row.receipt_item??null,
  generation:row.receipt_generation??null,amount:row.receipt_amount,verifiedGold:row.receipt_balance,state:row.receipt_state});
}
async function apply(db,event){
 validDb(db);
 // All checks and mutations happen in this single statement. D1/SQLite
 // serializes events and triggers atomically. A caller may not write any
 // wallet, item, listing or receipt directly. Retry only the same request id.
 let err=null;
 try{
  const r=await db.prepare(insert).bind(...fields.map(k=>event[k]),event.actor,event.op_id).run();
  if(!r?.success)err=new Economy1054Error('unavailable');
 }catch(e){err=e;}
 // If the write committed and the response was lost, return its immutable
 // receipt. If it never committed, do not invent success or refund value.
 const r=await receipt(db,event);if(r)return r;
 fail(err?dbError(err):'unavailable');
}
export async function marketAction1054(db,verifiedOwner,command){
 const actor=validateOwner(verifiedOwner);
 if(!record(command)||!id(command.requestId)||!['list','buy','withdraw','payout'].includes(command.action))fail('invalid_action');
 const all=command.action==='list'?['action','requestId','listingId','itemId','generation','price']:['action','requestId','listingId'];
 if(!keys(command,all)||!id(command.listingId))fail('invalid_action');
 const event=blank(actor,'m:'+command.requestId,command.action);event.listing_id=command.listingId;
 if(command.action==='list'){
  if(!id(command.itemId)||!int(command.generation,0,2147483646)||!int(command.price,1,MAX_PRICE1054))fail('invalid_action');
  event.item_id=command.itemId;event.generation=command.generation;event.amount=command.price;
 }
 return apply(db,event);
}
// SERVER-ONLY producers. No HTTP router is allowed to call these from a
// client request. A grant key denotes an independently verified, globally
// unique server reward. There is no such production producer wired yet.
// Client saves, client signatures, claimed item IDs and amounts are excluded.
export async function trustedGoldGrant1054(db,verifiedOwner,verifiedGrantKey,verifiedAmount){
 const actor=validateOwner(verifiedOwner);if(!id(verifiedGrantKey)||!int(verifiedAmount,1,MAX_GOLD1054))fail('invalid_grant');
 const event=blank(actor,'g:'+verifiedGrantKey,'grant_gold');event.grant_key=verifiedGrantKey;event.amount=verifiedAmount;return apply(db,event);
}
export async function trustedItemGrant1054(db,verifiedOwner,verifiedGrantKey,verifiedItemId,verifiedPayload){
 const actor=validateOwner(verifiedOwner);if(!id(verifiedGrantKey)||!id(verifiedItemId))fail('invalid_grant');
 const event=blank(actor,'g:'+verifiedGrantKey,'grant_item');event.grant_key=verifiedGrantKey;event.item_id=verifiedItemId;event.payload=itemPayload(verifiedPayload);return apply(db,event);
}
export async function verifiedBalance1054(db,verifiedOwner){
 const actor=validateOwner(verifiedOwner);validDb(db);
 try{const row=await db.prepare('SELECT gold FROM econ1054_wallets WHERE owner=?').bind(actor).first();if(!row)return 0;if(!int(row.gold,0,MAX_GOLD1054))fail('unavailable');return row.gold;}catch{fail('unavailable');}
}
export async function verifiedItem1054(db,verifiedOwner,itemId){
 const actor=validateOwner(verifiedOwner);if(!id(itemId))fail('invalid_action');validDb(db);
 try{const row=await db.prepare('SELECT id,generation,payload,escrow FROM econ1054_items WHERE owner=? AND id=?').bind(actor,itemId).first();
  if(!row)return null;return Object.freeze({itemId:row.id,generation:row.generation,escrow:row.escrow??null,payload:JSON.parse(row.payload)});
 }catch{fail('unavailable');}
}
