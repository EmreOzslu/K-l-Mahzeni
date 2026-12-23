/* Identity-only server staging; no route, no grant API, no eligibility proof.
 * Caller must supply authenticated server account subject and slot selector.
 * Use a primary/read-your-write D1 session, not a worker's stale read cache.
 * Stable generation IDs are allocated exclusively by SQL CAS lifecycle hooks.
 */
export class Character1056Error extends Error{constructor(code){super(code);this.name='Character1056Error';this.code=code;}}
const fail=c=>{throw new Character1056Error(c);};
const account=x=>typeof x==='string'&&x.length>0&&x.length<=200&&!/[\u0000-\u001f\u007f]/.test(x);
const slot=x=>Number.isInteger(x)&&x>=0&&x<=15;
const generation=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const revision=x=>Number.isSafeInteger(x)&&x>0;
// Do not select or parse save data. Only row existence/non-null occupancy and
// CAS revision are consumed; createdAt, name, class, gold, gear etc. never read.
const activeSql=`SELECT g.account_id,g.slot,g.generation_id,g.source,g.born_rev,s.rev AS save_rev
 FROM character1056_generations g JOIN save_slots s ON s.account_id=g.account_id AND s.slot=g.slot
 WHERE g.account_id=? AND g.slot=? AND g.retired_rev IS NULL AND s.data IS NOT NULL AND s.rev>=g.born_rev`;
export async function activeCharacter1056(db,verifiedAccount,selectedSlot){
 if(!account(verifiedAccount)||!slot(selectedSlot))fail('invalid_identity');
 if(!db||typeof db.prepare!=='function')fail('unavailable');
 let r;try{r=await db.prepare(activeSql).bind(verifiedAccount,selectedSlot).first();}catch{fail('unavailable');}
 if(!r)return null; // unknown, occupied legacy, retired or empty slot: no identity
 if(r.account_id!==verifiedAccount||r.slot!==selectedSlot||!generation(r.generation_id)||!revision(r.born_rev)||!revision(r.save_rev)||r.save_rev<r.born_rev||
    !['first_write','reuse'].includes(r.source)||(r.source==='first_write')!==(r.born_rev===1))fail('unavailable');
 // Not a C5 eligible/marketEligible context. Identity is stable server-side;
 // actual gameplay and item/gold provenance remain wholly unverified.
 return Object.freeze({accountId:r.account_id,slot:r.slot,generationId:r.generation_id,bornRevision:r.born_rev,saveRevision:r.save_rev,source:r.source,identityOnly:true,provenance:'unverified'});
}
