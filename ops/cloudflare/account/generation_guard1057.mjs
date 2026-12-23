/* Identity-only alias binding for staged C6. No HTTP routes; no eligibility,
 * grants, or old save imports. Caller must already authenticate the account.
 * The same primary SAVES database must host identity and economy schemas.
 */
import {activeCharacter1056} from './character1056.mjs';
export class Generation1057Error extends Error{constructor(code){super(code);this.name='Generation1057Error';this.code=code;}}
const fail=c=>{throw new Generation1057Error(c);};
const validAccount=x=>typeof x==='string'&&x.length>0&&x.length<=200&&!/[\u0000-\u001f\u007f]/.test(x);
const validSlot=x=>Number.isInteger(x)&&x>=0&&x<=15;
const enc=new TextEncoder();
async function owner(account,id){
 const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(JSON.stringify([account,id]))));
 return 'km-v10:'+Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
}
export async function bindGeneration1057(db,verifiedAccount,selectedSlot){
 if(!validAccount(verifiedAccount)||!validSlot(selectedSlot))fail('invalid_identity');
 if(!db||typeof db.prepare!=='function')fail('unavailable');
 // Missing or incomplete staging migration is unavailable, not a legacy
 // fallback. Never trust a stale mapping when the active gate is absent.
 let cfg,identity;
 try{
  cfg=await db.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE (type='trigger' AND name IN ('generation1057_event_active','generation1057_alias_guard','generation1057_alias_no_update','generation1057_alias_no_delete','character1056_birth','character1056_reuse','character1056_retire')) OR (type='view' AND name='generation1057_active')").bind().first();
  if(cfg?.n!==8)fail('unavailable');
  identity=await activeCharacter1056(db,verifiedAccount,selectedSlot);
 }catch{fail('unavailable');}
 if(!identity)return null;
 const generationId=identity.generationId,actor=await owner(verifiedAccount,generationId);
 // Race-safe insertion: SQL checks this exact generation is still active;
 // if an exact retry already exists it is not rewritten. Re-read active
 // association after write (including ACK loss), never substitute a new hero.
 try{await db.prepare('INSERT INTO generation1057_aliases(actor,generation_id) SELECT ?,? WHERE NOT EXISTS(SELECT 1 FROM generation1057_aliases WHERE actor=? AND generation_id=?)').bind(actor,generationId,actor,generationId).run();}catch{}
 let row;try{row=await db.prepare('SELECT actor,generation_id,account_id,slot FROM generation1057_active WHERE actor=? AND generation_id=?').bind(actor,generationId).first();}catch{fail('unavailable');}
 if(!row)return null;
 if(row.actor!==actor||row.generation_id!==generationId||row.account_id!==verifiedAccount||row.slot!==selectedSlot)fail('unavailable');
 return Object.freeze({actor,accountId:verifiedAccount,slot:selectedSlot,generationId,identityOnly:true,provenance:'unverified'});
}
