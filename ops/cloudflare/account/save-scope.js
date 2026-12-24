/* Synchronous bootstrap: install before the game's first script. */
(function () {
 'use strict';
 const marker=document.querySelector('meta[name="km-beta-save-scope"]');
 const scope=marker?.content||'';
 const fail=()=>{window.stop();location.replace('/signin.html?session=storage');throw new Error('Verified save scope unavailable');};
 if(!/^[a-f0-9]{64}$/.test(scope))return fail();
 const prefix='km-cf-isolated-v1:'+scope+':';
 const canonical=document.querySelector('meta[name="km-beta-save-mode"]')?.content==='cloud';
 let backing, native;
 try{
  backing=window.localStorage;
  const {getItem,setItem,removeItem,key}=Storage.prototype;
  const length=Object.getOwnPropertyDescriptor(Storage.prototype,'length').get;
  native={get:getItem.bind(backing),set:setItem.bind(backing),del:removeItem.bind(backing),key:key.bind(backing),len:()=>length.call(backing)};
 }catch{return fail();}
 const match=k=>/^kulmahzeni_e[0-9]{8}_s(0|[1-9]|1[0-5])$/.exec(k);
 const slotOf=k=>match(k)?.[1];
 const policyKey=prefix+'@restore-v1';
 const tombstoneKey=i=>prefix+'@deleted:'+i;
 let enabled=false;
 try{
  const existing=native.get(policyKey);
  // An older, untracked account partition might contain a deleted slot.
  if(existing===null){
   let known=false;
   for(let i=0,n=native.len();i<n;i++){if(native.key(i)?.startsWith(prefix)){known=true;break;}}
   native.set(policyKey,known?'manual':'fresh');
  }
  enabled=native.get(policyKey)==='fresh';
 }catch{}
 const recordDeletion=k=>{const i=slotOf(k);if(i!==undefined){try{native.set(tombstoneKey(i),'1');}catch{enabled=false;}}};
 const mayRestore=k=>{
  if(!enabled||native.get(policyKey)!=='fresh')return false;
  const i=slotOf(k);if(i===undefined||native.get(tombstoneKey(i))!==null||native.get(prefix+k)!==null)return false;
  // A compatible slot can move with SAVE_EPOCH. Keep any older local copy intact.
  for(let n=0,l=native.len();n<l;n++){
   const old=native.key(n);if(old?.startsWith(prefix)&&slotOf(old.slice(prefix.length))===i)return false;
  }
  return true;
 };
 const keys=()=>{const a=[];for(let i=0,n=native.len();i<n;i++){const k=native.key(i);if(k&&k.startsWith(prefix)&&!k.startsWith('@',prefix.length))a.push(k.slice(prefix.length));}return a;};
 const keepLegacy=k=>canonical&&!!/^(?:kulmahzeni_e[0-9]{8}_s(?:0|[1-9]|1[0-5])(?:_|$)|km-cf-v1:|km-cloud145-recovery:)/.test(k);
 const methods={
  getItem:k=>native.get(prefix+String(k)),
  setItem:(k,v)=>{const k0=String(k);if(keepLegacy(k0))return;native.set(prefix+k0,String(v));if(slotOf(k0)!==undefined)dispatchEvent(new Event('km-beta-slots-changed'));},
  removeItem:k=>{const k0=String(k);if(keepLegacy(k0))return;recordDeletion(k0);native.del(prefix+k0);if(slotOf(k0)!==undefined)dispatchEvent(new Event('km-beta-slots-changed'));},
  key:i=>keys()[Number(i)]??null,
  clear:()=>{try{native.set(policyKey,'manual');}catch{}enabled=false;for(const k of keys())if(!k.startsWith('@')&&!keepLegacy(k))native.del(prefix+k);dispatchEvent(new Event('km-beta-slots-changed'));}
 };
 const store=new Proxy(methods,{
  get(t,k){if(k==='length')return keys().length;if(Reflect.has(t,k))return Reflect.get(t,k);return typeof k==='string'?t.getItem(k)??undefined:undefined;},
  set(t,k,v){if(Reflect.has(t,k)||typeof k!=='string')return Reflect.set(t,k,v);t.setItem(k,v);return true;},
  deleteProperty(t,k){if(Reflect.has(t,k))return Reflect.deleteProperty(t,k);t.removeItem(k);return true;},
  ownKeys(t){return [...new Set([...Reflect.ownKeys(t).filter(k=>!Reflect.getOwnPropertyDescriptor(t,k)?.configurable),...keys()])];},
  getOwnPropertyDescriptor(t,k){
   const d=Reflect.getOwnPropertyDescriptor(t,k);if(d||typeof k!=='string')return d;
   const value=t.getItem(k);return value===null?undefined:{configurable:true,enumerable:true,writable:true,value};
  }
 });
 try{
  Object.defineProperty(window,'localStorage',{configurable:false,enumerable:true,get:()=>store});
  if(window.localStorage!==store)return fail();
  Object.defineProperty(window,'__kmVerifiedSaveScope',{value:scope});
  // A fresh, ordered snapshot of the exact same visible keys as key()/length.
  // The native periodic backup can avoid rescanning physical storage per key.
  // No cache, no raw values, and never any other scope or internal @ marker.
  Object.defineProperty(window,'__kmScopedStorageKeys145',{value:keys});
  if(canonical)Object.defineProperty(window,'__kmCloudRecovery145',{value:Object.freeze({
  put(k,raw){if(/^km-cloud145-recovery:(?:0|[1-9]|1[0-5]):[a-f0-9-]{36}$/.test(k)&&typeof raw==='string')native.set(prefix+k,raw);},
  remove(k){if(/^km-cloud145-recovery:(?:0|[1-9]|1[0-5]):[a-f0-9-]{36}$/.test(k))native.del(prefix+k);},
  pending:()=>{
   const recoverPrefix=prefix+'km-cloud145-recovery:';let count=0;
   for(let i=0,n=native.len();i<n;i++)if(native.key(i)?.startsWith(recoverPrefix))count++;
   return count;
  }
 })});
 Object.defineProperty(window,'__kmRestoreSafety',{value:Object.freeze({
   mayRestore, restore:(k,data)=>{if(canonical||!mayRestore(k)||typeof data!=='string')return false;native.set(prefix+k,data);dispatchEvent(new Event('km-beta-slots-changed'));return native.get(prefix+k)===data;},
   recordDeletion
  })});
 }catch{return fail();}
})();

