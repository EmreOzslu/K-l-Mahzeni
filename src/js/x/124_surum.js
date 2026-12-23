/* ================= 124 · Yeni sürüm bildirimi (V5-19) =================
   Korumalı paket, SHA tabanlı km-version.js kullanır; aynı sayfanın ikinci HEAD denetimini çalıştırma.
   Diğer HTTP yayınlarında eski ETag/Last-Modified denetimi korunur. Gizli/çevrimdışı sekmede bekleyen iş yok. */
const upd124={base:null,last:-Infinity,shown:false,busy:false,timer:0,
 on:/^https?:$/.test(location.protocol)&&!/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname)&&!/^[a-f0-9]{40}$/.test(document.querySelector('meta[name="km-release"]')?.content||''),
 sig(r){return r&&r.ok?(r.headers.get('etag')||r.headers.get('last-modified')||''):'';},
 usable(){return this.on&&!this.shown&&!document.hidden&&navigator.onLine!==false;},
 stop(){clearTimeout(this.timer);this.timer=0;},
 plan(ms=600000){this.stop();if(this.usable())this.timer=setTimeout(()=>{this.timer=0;this.check();},ms);},
 async check(){if(!this.usable()){this.stop();return;}if(this.busy)return;const now=Date.now();if(now-this.last<120000){if(!this.timer)this.plan(120000-(now-this.last));return;}
  this.stop();this.last=now;this.busy=true;let tm=0;
  try{const c=typeof AbortController==='function'?new AbortController():null;if(c)tm=setTimeout(()=>c.abort(),8000);
   const r=await fetch(location.pathname.replace(/[^/]*$/,'')+'index.html',{method:'HEAD',cache:'no-store',...(c?{signal:c.signal}:{})});
   const s=this.sig(r);if(!s)return;if(this.base==null){this.base=s;return;}if(s!==this.base&&this.usable())this.show();
  }catch(e){}finally{clearTimeout(tm);this.busy=false;this.plan();}},
 wake(){if(!this.usable()){this.stop();return;}if(!this.busy)this.check();},
 show(){if(this.shown)return;try{const d=document.createElement('div');d.id='upd124';
  d.innerHTML=`<span>${esc(T16('Yeni sürüm hazır','New version ready'))}</span><button class="btn sm pri" data-u="r">${esc(T16('Yenile','Reload'))}</button><button class="x124" data-u="x" aria-label="${esc(T16('Kapat','Close'))}">✕</button>`;
  d.addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(!b)return;if(b.dataset.u==='r'){try{if(typeof save==='function')save();}catch(x){}location.reload();}else d.remove();});
  document.body.appendChild(d);this.shown=true;this.stop();}catch(e){}}};
if(upd124.on){upd124.plan(60000);document.addEventListener('visibilitychange',()=>upd124.wake());window.addEventListener('online',()=>upd124.wake());window.addEventListener('offline',()=>upd124.stop());}
