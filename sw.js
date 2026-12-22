/* Kül Mahzeni: oyun sayfası ve değişebilir varlıklar için ağ öncelikli yayın. */
const BASE=new URL(self.registration.scope);
const C='kul-mahzeni:shell:v4:'+BASE.pathname,A='kul-mahzeni:assets:v4:'+BASE.pathname;
const INDEX=new URL('index.html',BASE).href;
const OLD=new Set(['km-v1','km-v2','km-v3','km-assets-v1']);
const ESK=['tex/nc_bone_0_diff.webp','tex/nc_bone_0_nor.webp','tex/nc_bone_0_rough.webp','tex/old_planks_02_diff.webp','tex/old_planks_02_nor.webp','tex/old_planks_02_rough.webp','tex/tw_brick_diff.webp','tex/tw_brick_nor.webp','tex/tw_brick_rough.webp','tex/tw_cobble_diff.webp','tex/tw_cobble_nor.webp','tex/tw_cobble_rough.webp'];
const checked=new Set();
function inGame(u){return u.origin===BASE.origin&&u.pathname.startsWith(BASE.pathname);}
function ownCache(n){
 return OLD.has(n)||n===C||n===A||/^kul-mahzeni:(shell|assets):v[0-9]+:/.test(n)&&n.endsWith(':'+BASE.pathname);
}
function unavailable(){return new Response('Kül Mahzeni: bağlantı yok', {status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
async function cached(key,name){try{return await (await caches.open(name)).match(key);}catch(_){return undefined;}}
async function keep(key,name,res){try{await (await caches.open(name)).put(key,res.clone());}catch(_){}}
async function obtain(r,key,name,html){
 try{
  const res=await fetch(r,{cache:'no-cache'});
  if(res.status>=500)return (await cached(key,name))||res;
  if(res.ok&&res.status===200){
   const type=res.headers.get('content-type')||'';
   if(html!==/text\/html/i.test(type))
    return new Response('Kül Mahzeni: beklenmeyen dosya türü',{status:502,headers:{'Content-Type':'text/plain; charset=utf-8'}});
   await keep(key,name,res);
   if(!html){if(checked.size>=420)checked.clear();checked.add(key);}
  }else if(res.status===404||res.status===410){
   // A server-confirmed removal is not an offline hit.
   try{await (await caches.open(name)).delete(key);}catch(_){}
   checked.delete(key);
  }
  return res;
 }catch(_){return (await cached(key,name))||unavailable();}
}
// İçerik özetli görsel adresleri (?v=): açılışta bir kez, aynı dosyanın en yeni kopyası dışındakiler silinir.
let tidied=false;
async function tidy(){
 if(tidied)return;tidied=true;
 try{
  const c=await caches.open(A),last=new Map(),old=[];
  for(const q of await c.keys()){const u=new URL(q.url);if(!u.searchParams.has('v'))continue;
   if(last.has(u.pathname))old.push(last.get(u.pathname));last.set(u.pathname,q);}
  for(const q of old)await c.delete(q);
 }catch(_){}
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 try{const x=await fetch(INDEX,{cache:'reload'});if(x.ok)await keep(INDEX,C,x);}catch(_){}
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 try{
  const names=await caches.keys();
  await Promise.all(names.filter(k=>ownCache(k)&&k!==C&&k!==A).map(k=>caches.delete(k)));
  const c=await caches.open(A),items=await c.keys();
  await Promise.all(items.filter(q=>{
   const url=new URL(q.url);
   return inGame(url)&&ESK.includes(url.pathname.slice(BASE.pathname.length+'assets/'.length));
  }).map(q=>c.delete(q)));
 }catch(_){}
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||r.cache==='only-if-cached'&&r.mode!=='same-origin')return;
 const u=new URL(r.url);if(!inGame(u))return;
 const path=u.pathname.slice(BASE.pathname.length);
 if(r.mode==='navigate'){
  if(path&&path!=='index.html')return;
  checked.clear();e.respondWith(obtain(r,INDEX,C,true));e.waitUntil(tidy());return;
 }
 if(!/^(assets|vendor)\//.test(path)&&!/^icon-(192|512)\.png$|^manifest\.webmanifest$/.test(path))return;
 // Keep the browser's Range/206 handling for Safari audio and other streaming media.
 if(r.headers.has('range')){e.respondWith(fetch(r,{cache:'no-cache'}).catch(unavailable));return;}
 const key=u.href;
 if(checked.has(key)&&r.cache!=='reload'&&r.cache!=='no-cache'){
  e.respondWith(cached(key,A).then(c=>c||obtain(r,key,A,false)));return;
 }
 e.respondWith(obtain(r,key,A,false));
});
self.addEventListener('message',e=>{
 if(e.data?.type!=='KM_REFRESH_WEB'||!e.source?.url||!inGame(new URL(e.source.url))||!e.ports[0])return;
 e.waitUntil((async()=>{
  checked.clear();
  try{await Promise.all((await caches.keys()).filter(ownCache).map(k=>caches.delete(k)));e.ports[0].postMessage(true);}
  catch(_){e.ports[0].postMessage(false);}
 })());
});
