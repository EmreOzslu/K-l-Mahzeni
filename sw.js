/* Kül Mahzeni service worker
   oyun kabuğu (index.html vb.): önce ağ, her zaman en yeni sürüm; ağ yoksa önbellek
   assets/ (ses, doku, model): önce önbellek; dosya adları içerikle değiştiği için güvenli, ikinci açılış anlık
   ESK: aynı adla yerinde düzeltilen varlıklar (tools/texpack.py onar --yaz buraya ekler); yeni SW etkinleşince yalnız bunlar önbellekten düşer */
const C='km-v3',A='km-assets-v1';
const ESK=['tex/nc_bone_0_diff.webp','tex/nc_bone_0_nor.webp','tex/nc_bone_0_rough.webp','tex/old_planks_02_diff.webp','tex/old_planks_02_nor.webp','tex/old_planks_02_rough.webp','tex/tw_brick_diff.webp','tex/tw_brick_nor.webp','tex/tw_brick_rough.webp','tex/tw_cobble_diff.webp','tex/tw_cobble_nor.webp','tex/tw_cobble_rough.webp'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png']).catch(()=>{})));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==A).map(k=>caches.delete(k))))
 .then(()=>caches.open(A)).then(c=>c.keys().then(ks=>Promise.all(ks.filter(q=>ESK.some(n=>q.url.endsWith('/assets/'+n))).map(q=>c.delete(q))))).catch(()=>{}).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(/\/assets\/.+\.(mp3|webp|glb|png|jpg)$/.test(u.pathname)){e.respondWith(caches.open(A).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res&&res.ok&&res.status===200)c.put(r,res.clone());return res;}))));return;}
 e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));});
