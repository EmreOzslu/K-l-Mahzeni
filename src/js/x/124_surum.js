/* ================= 124 · Yeni sürüm bildirimi (V5-19) =================
   Oyun açıkken yeni sürüm yayınlanırsa oyuncuya küçük, oyunu bölmeyen bir çip: "Yeni sürüm hazır · Yenile".
   Denetim: index.html'e HEAD isteği (5 MB indirmez), ETag/Last-Modified ilk değerle karşılaştırılır.
   Ne zaman: açılıştan 1 dk sonra taban, sonra 10 dakikada bir ve sekmeye dönülünce (en sık 2 dk). Yalnız http(s) yayında; yerel sunucu/dosya/APK'da kapalı.
   Kare başına iş: yok. Deneme: konsolda upd124.show(). */
const upd124={base:null,last:0,shown:false,on:/^https?:$/.test(location.protocol)&&!/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname),
 sig(r){return r&&r.ok?(r.headers.get('etag')||r.headers.get('last-modified')||''):'';},
 check(){if(!this.on||this.shown||document.hidden)return;const now=Date.now();if(now-this.last<120000)return;this.last=now;
  fetch(location.pathname.replace(/[^/]*$/,'')+'index.html',{method:'HEAD',cache:'no-store'}).then(r=>{const s=this.sig(r);if(!s)return;if(this.base==null){this.base=s;return;}if(s!==this.base)this.show();}).catch(()=>{});},
 show(){if(this.shown)return;this.shown=true;try{const d=document.createElement('div');d.id='upd124';
  d.innerHTML=`<span>${esc(T16('Yeni sürüm hazır','New version ready'))}</span><button class="btn sm pri" data-u="r">${esc(T16('Yenile','Reload'))}</button><button class="x124" data-u="x" aria-label="${esc(T16('Kapat','Close'))}">✕</button>`;
  d.addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(!b)return;if(b.dataset.u==='r'){try{if(typeof save==='function')save();}catch(x){}location.reload();}else d.remove();});
  document.body.appendChild(d);}catch(e){}}};
if(upd124.on){setTimeout(()=>upd124.check(),60000);setInterval(()=>{upd124.last=0;upd124.check();},600000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)upd124.check();});}
