/* Synchronous bootstrap: install before the game's first script. */
(function () {
 'use strict';
 const marker=document.querySelector('meta[name="km-beta-save-scope"]');
 const scope=marker?.content||'';
 const fail=()=>{window.stop();location.replace('/signin.html');throw new Error('Verified save scope unavailable');};
 if(!/^[a-f0-9]{64}$/.test(scope))return fail();
 const prefix='km-cf-isolated-v1:'+scope+':';
 let backing, native;
 try{
  backing=window.localStorage;
  const {getItem,setItem,removeItem,key}=Storage.prototype;
  const length=Object.getOwnPropertyDescriptor(Storage.prototype,'length').get;
  native={get:getItem.bind(backing),set:setItem.bind(backing),del:removeItem.bind(backing),key:key.bind(backing),len:()=>length.call(backing)};
 }catch{return fail();}
 const validSlot=k=>/^kulmahzeni_e[0-9]{8}_s(?:[0-9]|1[0-5])$/.test(k);
 const keys=()=>{const a=[];for(let i=0,n=native.len();i<n;i++){const k=native.key(i);if(k&&k.startsWith(prefix))a.push(k.slice(prefix.length));}return a;};
 const methods={
  getItem:k=>native.get(prefix+String(k)),
  setItem:(k,v)=>{const k0=String(k);native.set(prefix+k0,String(v));if(validSlot(k0))dispatchEvent(new Event('km-beta-slots-changed'));},
  removeItem:k=>{const k0=String(k);native.del(prefix+k0);if(validSlot(k0))dispatchEvent(new Event('km-beta-slots-changed'));},
  key:i=>keys()[Number(i)]??null,
  clear:()=>{for(const k of keys())native.del(prefix+k);dispatchEvent(new Event('km-beta-slots-changed'));}
 };
 const store=new Proxy(methods,{
  get(t,k){if(k==='length')return keys().length;if(Reflect.has(t,k))return Reflect.get(t,k);return typeof k==='string'?t.getItem(k)??undefined:undefined;},
  set(t,k,v){if(Reflect.has(t,k)||typeof k!=='string')return Reflect.set(t,k,v);t.setItem(k,v);return true;},
  deleteProperty(t,k){if(Reflect.has(t,k))return Reflect.deleteProperty(t,k);t.removeItem(k);return true;},
  ownKeys(t){return [...new Set([...Reflect.ownKeys(t).filter(k=>!Reflect.getOwnPropertyDescriptor(t,k)?.configurable),...keys()])];},
  getOwnPropertyDescriptor(t,k){return Reflect.getOwnPropertyDescriptor(t,k)||(typeof k==='string'&&t.getItem(k)!==null?{configurable:true,enumerable:true,writable:true,value:t.getItem(k)}:undefined);}
 });
 try{
  Object.defineProperty(window,'localStorage',{configurable:false,enumerable:true,get:()=>store});
  if(window.localStorage!==store)return fail();
  Object.defineProperty(window,'__kmVerifiedSaveScope',{value:scope});
 }catch{return fail();}
})();
