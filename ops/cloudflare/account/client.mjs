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
 const pocket=(slot)=>'km-cf-v1:'+encodeURIComponent(user.accountId)+':'+slot;
 async function checkUser(){const now=await request('/api/account');if(now.accountId!==user.accountId)throw new Error('Account changed; switch from the title screen');}
 return Object.freeze({
  email:user.email, isAdmin:user.isAdmin, accountId:user.accountId,
  async load(slot){const r=await request('/api/saves/'+slot,{headers:{'X-KM-Save-Account':user.accountId}},user.accountId);snapshots.set(slot,r);return r;},
  async push(slot,revision,data){await checkUser();const r=await request('/api/saves/'+slot,{method:'PUT',headers:{'Content-Type':'application/json','X-KM-Save-Account':user.accountId},body:JSON.stringify({rev:revision,data})});snapshots.set(slot,{rev:r.rev,data});if(data===null)storage.removeItem(pocket(slot));else storage.setItem(pocket(slot),data);return r;},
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

