/* Kül Mahzeni service worker
   oyun kabuğu (index.html vb.): önce ağ, her zaman en yeni sürüm; ağ yoksa önbellek
   assets/ (ses, doku, model): önce önbellek; dosya adları içerikle değiştiği için güvenli, ikinci açılış anlık */
const C='km-v3',A='km-assets-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png']).catch(()=>{})));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==A).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(/\/assets\/.+\.(mp3|webp|glb|png|jpg)$/.test(u.pathname)){e.respondWith(caches.open(A).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res&&res.ok&&res.status===200)c.put(r,res.clone());return res;}))));return;}
 e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));});
