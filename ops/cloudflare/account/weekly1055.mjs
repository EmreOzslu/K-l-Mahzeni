/* C5 staged server contract; not an HTTP endpoint, no deployment flags changed.
 * The caller supplies verified session account and server-resolved character
 * eligibility. Do not pass request body owner/class/clock as trusted context.
 * A bounded, formula-matching score is NOT evidence of a played run.
 */
export const WEEKLY_PROOF1055='formula_only';
const MS_DAY=86400000,MAX_TIME=8640000000000000;
const CURSES=Object.freeze(['can','deri','ceset','kalabalik','uyanik','hizli','av','tas','ayak','sizinti']);
const CLASSES=new Set(['sovalye','cadi','avci','rahip','arbalet','rahibe','bekci','dansci']);
const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&(Object.getPrototypeOf(x)===Object.prototype||Object.getPrototypeOf(x)===null);
const id=x=>typeof x==='string'&&/^[A-Za-z0-9._:-]{1,128}$/.test(x);
const identity=x=>typeof x==='string'&&x.length>=1&&x.length<=200&&!/[\u0000-\u001f\u007f]/.test(x);
const int=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b;
const keys=(x,list)=>record(x)&&Object.keys(x).length===list.length&&list.every(k=>Object.hasOwn(x,k));
export class Weekly1055Error extends Error{constructor(code){super(code);this.name='Weekly1055Error';this.code=code;}}
const fail=x=>{throw new Weekly1055Error(x);};
function clock(now){const n=now();if(!int(n,0,MAX_TIME))fail('time_invalid');return n;}
export function week1055(ms){if(!int(ms,0,MAX_TIME))fail('time_invalid');return Math.floor((Math.floor(ms/MS_DAY)+3)/7);}
export function score1055(floors,seconds,kills){
 if(!int(floors,0,3)||!int(seconds,0,14400)||!int(kills,0,600)||(floors===3&&seconds<45))fail('invalid_score');
 return floors*1000+Math.min(300,kills)*2+(floors===3?Math.max(0,900-seconds):0);
}
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
// Native HAFTA732.yasa uses this exact fixed key order and seed sequence.
export function law1055(w){
 if(!int(w,0,week1055(MAX_TIME)))fail('invalid_week');
 const r=mulberry(w*7919+13),K=[...CURSES],a=K.splice(Math.floor(r()*K.length),1)[0],b=K[Math.floor(r()*K.length)];
 const kat=[4+Math.floor(r()*18),4+Math.floor(r()*18),26+Math.floor(r()*22)].map(f=>f===25?26:f);
 return {w,l:[a,b],kat,seed:kat.map(()=>1+Math.floor(r()*1e8))};
}
function scope(account){if(!identity(account))fail('invalid_account');return account;}
function character(c){
 // Eligible and solo MUST be decided by trusted server policy, never by body.
 // The observed max floor is an admission condition, not run attestation.
 if(!keys(c,['id','name','classId','level','maxFloor','eligible','solo'])||!identity(c.id)||
    typeof c.name!=='string'||!c.name.trim()||c.name.length>20||/[<>\u0000-\u001f\u007f]/.test(c.name)||!CLASSES.has(c.classId)||
    !int(c.level,1,120)||!int(c.maxFloor,5,1000000)||c.eligible!==true||c.solo!==true)fail('character_ineligible');
 return c;
}
function dbReady(db){if(!db||typeof db.prepare!=='function')fail('unavailable');return db;}
async function first(db,q,...b){try{return await db.prepare(q).bind(...b).first()??null;}catch{fail('unavailable');}}
async function attemptRead(db,account,where,v){
 // `where` is internal fixed SQL chosen by the functions below, never input.
 return first(db,`SELECT a.*,r.request_id AS result_request FROM weekly1055_attempts a LEFT JOIN weekly1055_results r ON r.account_id=a.account_id AND r.week=a.week WHERE a.account_id=? AND a.${where}=?`,account,v);
}
const sameCharacter=(r,c)=>r.character_id===c.id&&r.character_name===c.name&&r.class_id===c.classId&&r.level===c.level&&r.max_floor===c.maxFloor;
function reserveView(row,serverWeek){
 return Object.freeze({requestId:row.request_id,attemptId:row.attempt_id,week:row.week,reservedAt:row.reserved_at,
  expiresAt:(row.week+1)*7*MS_DAY-3*MS_DAY,challenge:law1055(row.week),
  state:row.result_request!=null?'completed':row.week===serverWeek?'reserved':'expired',verification:WEEKLY_PROOF1055});
}
const errorCode=e=>{const m=/\bw1055_([a-z_]+)\b/.exec(String(e?.message||''));return m&&['attempt_unavailable','time_invalid','elapsed_invalid'].includes(m[1])?m[1]:'unavailable';};
async function resultRead(db,account,request){return first(db,'SELECT * FROM weekly1055_results WHERE account_id=? AND request_id=?',account,request);}
function resultView(r){
 if(r.verification!==WEEKLY_PROOF1055)fail('unavailable');
 return Object.freeze({requestId:r.request_id,attemptId:r.attempt_id,week:r.week,floors:r.floors,seconds:r.seconds,kills:r.kills,score:r.score,finishedAt:r.finished_at,verification:WEEKLY_PROOF1055,rewardGranted:false});
}
const sameFinish=(r,c)=>r.attempt_id===c.attemptId&&r.floors===c.floors&&r.seconds===c.seconds&&r.kills===c.kills&&r.score===c.score;
function priorResult(r,c){if(!sameFinish(r,c))fail('request_conflict');return resultView(r);}
// Clock/ID injection exists solely for local server tests. Production caller
// uses defaults and must never let client payload supply this configuration.
export function weekly1055(db,{now=Date.now,newAttemptId=()=>crypto.randomUUID()}={}){
 dbReady(db);if(typeof now!=='function'||typeof newAttemptId!=='function')fail('unavailable');
 async function reserve(verifiedAccount,verifiedCharacter,command){
  const account=scope(verifiedAccount),c=character(verifiedCharacter);if(!keys(command,['requestId'])||!id(command.requestId))fail('invalid_request');
  const at=clock(now),week=week1055(at);
  let prior=await attemptRead(db,account,'request_id',command.requestId);
  if(prior){if(!sameCharacter(prior,c))fail('request_conflict');return reserveView(prior,week);}
  const aid=newAttemptId();if(!id(aid))fail('unavailable');let err=null;
  try{
   const r=await db.prepare(`INSERT INTO weekly1055_attempts(account_id,week,request_id,attempt_id,character_id,character_name,class_id,level,max_floor,reserved_at)
    SELECT ?,?,?,?,?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM weekly1055_attempts WHERE account_id=? AND (week=? OR request_id=?))`)
    .bind(account,week,command.requestId,aid,c.id,c.name,c.classId,c.level,c.maxFloor,at,account,week,command.requestId).run();if(!r?.success)err=new Weekly1055Error('unavailable');
  }catch(e){err=e;}
  // A committed but lost response is resolved by immutable reservation ID.
  prior=await attemptRead(db,account,'request_id',command.requestId);
  if(prior){if(!sameCharacter(prior,c))fail('request_conflict');return reserveView(prior,week);}
  if(await attemptRead(db,account,'week',week))fail('attempt_used');
  fail(err?errorCode(err):'unavailable');
 }
 async function finish(verifiedAccount,command){
  const account=scope(verifiedAccount);
  if(!keys(command,['requestId','attemptId','floors','seconds','kills','score'])||!id(command.requestId)||!id(command.attemptId))fail('invalid_request');
  const points=score1055(command.floors,command.seconds,command.kills);if(command.score!==points)fail('invalid_score');
  let old=await resultRead(db,account,command.requestId);if(old)return priorResult(old,command);
  const at=clock(now),week=week1055(at),attempt=await attemptRead(db,account,'attempt_id',command.attemptId);
  if(!attempt)fail('attempt_unavailable');
  // A concurrent identical request may have completed between the first
  // receipt lookup and this attempt lookup; resolve it before state checks.
  if(attempt.result_request!=null){old=await resultRead(db,account,command.requestId);if(old)return priorResult(old,command);fail('already_completed');}
  if(attempt.week!==week)fail('attempt_expired');
  if(at<attempt.reserved_at)fail('time_invalid');if(command.seconds>Math.floor((at-attempt.reserved_at)/1000)+1)fail('elapsed_invalid');
  let err=null;
  try{
   const r=await db.prepare(`INSERT INTO weekly1055_results(account_id,week,attempt_id,request_id,floors,seconds,kills,score,finished_at,verification)
    SELECT ?,?,?,?,?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM weekly1055_results WHERE account_id=? AND (week=? OR request_id=?))`)
    .bind(account,week,command.attemptId,command.requestId,command.floors,command.seconds,command.kills,points,at,WEEKLY_PROOF1055,account,week,command.requestId).run();if(!r?.success)err=new Weekly1055Error('unavailable');
  }catch(e){err=e;}
  old=await resultRead(db,account,command.requestId);if(old)return priorResult(old,command);
  if(await first(db,'SELECT 1 AS done FROM weekly1055_results WHERE account_id=? AND week=?',account,week))fail('already_completed');
  fail(err?errorCode(err):'unavailable');
 }
 async function status(verifiedAccount){
  const account=scope(verifiedAccount),week=week1055(clock(now)),a=await attemptRead(db,account,'week',week);
  if(!a)return Object.freeze({week,attempt:null,result:null,verification:WEEKLY_PROOF1055});
  const r=a.result_request==null?null:await resultRead(db,account,a.result_request);
  if(a.result_request!=null&&!r)fail('unavailable');return Object.freeze({week,attempt:reserveView(a,week),result:r?resultView(r):null,verification:WEEKLY_PROOF1055});
 }
 async function board(verifiedAccount,limit=100){
  scope(verifiedAccount);if(!int(limit,1,100))fail('invalid_request');const week=week1055(clock(now));let r;
  try{r=await db.prepare(`SELECT a.character_name AS name,a.class_id AS classId,a.level,r.floors,r.seconds,r.kills,r.score,r.verification
   FROM weekly1055_results r JOIN weekly1055_attempts a ON a.account_id=r.account_id AND a.week=r.week
   WHERE r.week=? ORDER BY r.score DESC,r.finished_at,r.account_id LIMIT ?`).bind(week,limit).all();}catch{fail('unavailable');}
  if(!r?.success||!Array.isArray(r.results)||r.results.some(x=>x.verification!==WEEKLY_PROOF1055))fail('unavailable');
  // Deliberately omit account, trusted character id, request and attempt ids.
  return Object.freeze({week,verification:WEEKLY_PROOF1055,entries:r.results.map(x=>Object.freeze({name:x.name,classId:x.classId,level:x.level,floors:x.floors,seconds:x.seconds,kills:x.kills,score:x.score,verification:WEEKLY_PROOF1055}))});
 }
 return Object.freeze({reserve,finish,status,board});
}
