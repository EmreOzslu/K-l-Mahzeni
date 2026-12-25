export async function createAccountSaves({fetchFn=fetch,keyForSlot,storage=localStorage}={}) {
 if(typeof keyForSlot!=='function') throw new Error('slot key mapping required');
 const request=async(path,init={},expected=null)=> {
  const res=await fetchFn(path,{credentials:'same-origin',cache:'no-store',redirect:'error',...init});
  if(!res.ok)throw Object.assign(new Error(expected!==null&&res.status===409?'Account changed':'Cloud save unavailable'),{status:res.status});
  if(expected!==null&&res.headers.get('X-KM-Save-Account')!==expected)throw Object.assign(new Error('Save account changed'),{status:409});
  return res.json();
 };
 const user=await request('/api/account'), snapshots=new Map();
 if(typeof user.accountId!=='string')throw new Error('Account unavailable');
 // Lazy so a malformed account string still fails at the original guarded
 // storage operation, not while constructing the authenticated transport.
 let encodedAccount;const scopedAccount=()=>encodedAccount??=encodeURIComponent(user.accountId);
 const pocket=(slot)=>'km-cf-v1:'+scopedAccount()+':'+slot;
 async function checkUser(){const now=await request('/api/account');if(now.accountId!==user.accountId)throw Object.assign(new Error('Account changed; switch from the title screen'),{status:409});}
 // Use the same compare-and-swap endpoint on final unload. Never replay a
 // local draft into a newly loaded revision, account or restored bfcache tab.
 const game=globalThis.window?.__kmCloudSaveGame;
 // Only retry a final authenticated PUT against its original server revision.
 // No legacy imports, no inventory merging and no replay over a newer slot.
 const outbox=slot=>'ash-final-put:'+scopedAccount()+':'+slot;
 const readPending=slot=>{try{return storage.getItem(outbox(slot));}catch{return null;}};
 function clearPending(slot,raw){
  try{if(raw&&readPending(slot)===raw)storage.removeItem(outbox(slot));}catch{}
 }
 function sameHero(a,b){
  try{
   const x=JSON.parse(a);if(!x?.createdAt)return false;
   const y=JSON.parse(b);// 1110: the first name is signed at the quay, after the character exists (saves.mjs checks the same step).
   return x.createdAt===y.createdAt&&x.cls===y.cls&&(x.name===y.name||x.s1110?.st==='gemi'&&['yol','bitti'].includes(y.s1110?.st));
  }catch{return false;}
 }
 const send=(slot,body,keepalive=false)=>request('/api/saves/'+slot,{
  method:'PUT',keepalive,headers:{'Content-Type':'application/json','X-KM-Save-Account':user.accountId},body
 },user.accountId);
 const readSlot=slot=>request('/api/saves/'+slot,{headers:{'X-KM-Save-Account':user.accountId}},user.accountId);
 if(game&&globalThis.window?.addEventListener){
  window.addEventListener('pagehide',event=>{
   if(event.persisted||!game.inPlay())return;
   // The canonical game refuses startup-normalization and conflicted writes.
   // Honor the same rule on pagehide; legacy downloadable saves have no gate.
   if(typeof window.__kmCloudCheckpoint145==='function'&&!window.__kmCloudCheckpoint145())return;
   const slot=game.playingId(),base=snapshots.get(slot),data=game.working();
   if(!base?.data||!data||data===base.data||!Number.isSafeInteger(base.rev))return;
   // UTF-8 bytes cannot be fewer than UTF-16 units, and the JSON envelope
   // cannot shrink its data string. Reject impossible drafts before copying.
   if(typeof data==='string'&&data.length>256*1024||!sameHero(base.data,data))return;
   const body=JSON.stringify({rev:base.rev,data});if(body.length>256*1024)return;
   const bytes=new TextEncoder().encode(body).length;if(bytes>256*1024)return;
   try{storage.setItem(outbox(slot),body);}catch{}
   if(bytes<=64000)void send(slot,body,true).then(r=>{
    if(r.rev===base.rev+1)clearPending(slot,body);
   }).catch(()=>{});
  });
 }
 async function load(slot){
  let r=await readSlot(slot);
  if(game?.inPlay())return r;
  const raw=game&&readPending(slot);
  if(raw){
   let p;try{p=JSON.parse(raw);}catch{}
   if(p&&r.rev===p.rev+1&&r.data===p.data)clearPending(slot,raw);
   else if(p&&r.rev===p.rev&&r.rev>0&&sameHero(r.data,p.data)&&readPending(slot)===raw){
    try{
     const ack=await send(slot,raw);
     if(ack.rev!==p.rev+1)throw Error('Invalid save acknowledgement');
     r={rev:ack.rev,data:p.data};clearPending(slot,raw);
    }catch(e){
     if(e.status!==409)throw e;
     r=await readSlot(slot);
     if(r.rev===p.rev)throw e;
    }
   }
  }
  snapshots.set(slot,r);return r;
 }
 return Object.freeze({
  email:user.email, isAdmin:user.isAdmin, accountId:user.accountId,load,
  async push(slot,revision,data,{intent}={}){
   if(data===null&&intent!=='delete')throw Error('Use explicit character deletion');
   await checkUser();
   const r=await send(slot,JSON.stringify({rev:revision,data,...(intent?{intent}:{})}));
   if(r.rev!==revision+1)throw Error('Invalid save acknowledgement');
   snapshots.set(slot,{rev:r.rev,data});
   try{if(data===null)storage.removeItem(pocket(slot));else storage.setItem(pocket(slot),data);}catch{}
   return r;
  },
  async createSlot(slot,revision,data){return this.push(slot,revision,data,{intent:'create'});},
  async deleteSlot(slot,revision,expectedData){
   if(typeof expectedData!=='string')throw Error('Character identity required');
   const r=await this.push(slot,revision,null,{intent:'delete'});
   // Clear only the outbox for this exact character, after the server ACK.
   const raw=readPending(slot);let draft;try{draft=JSON.parse(raw);}catch{}
   if(draft&&draft.rev<=revision&&(draft.data===expectedData||sameHero(draft.data,expectedData)))clearPending(slot,raw);
   return r;
  },
  async pullToGame(slot,{overwrite=false,expectedRevision,expectedLocal}={}){
   const r=await this.load(slot); const k=keyForSlot(slot); const current=storage.getItem(k);
   if((expectedRevision!==undefined&&r.rev!==expectedRevision)||(expectedLocal!==undefined&&current!==expectedLocal)||(!overwrite&&current!==null&&current!==r.data)) return {applied:false,conflict:true,revision:r.rev};
   if(r.data===null){storage.removeItem(k);storage.removeItem(pocket(slot));}else{storage.setItem(k,r.data);storage.setItem(pocket(slot),r.data);}
   return {applied:true,revision:r.rev};
  },
  async pushFromGame(slot,{confirmReplace=false}={}){
   const r=await this.load(slot),data=storage.getItem(keyForSlot(slot));
   if(data===r.data)return r;
   if(r.rev!==0&&!confirmReplace)return {applied:false,conflict:true,revision:r.rev};
   return this.push(slot,r.rev,data);
  }
 });
}

