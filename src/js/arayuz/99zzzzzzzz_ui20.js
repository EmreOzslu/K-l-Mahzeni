/* ================= UI20 · Panel düğmeleri: basış kesin işlesin, etkisi görünsün; HUD geri gelsin =================
   1) İstemsiz tıklama koruması (68_guard) panel açıldıktan sonraki ilk 550 ms'deki HER dokunuşu yutuyordu → hızlı basışlar "etkisiz".
      Yeni kural: yalnız panel açılmadan ÖNCE başlamış basış (paneli açan dokunuşun hayalet tıklaması) yutulur; panel açıkken başlayan basış hemen işler.
   2) Her basışta düğme kısa bir "basıldı" parlaması alır (iOS'ta :active da çalışır).
   3) Ayarlarda değişiklik → panelin altında "✓ Ayar: yeni değer" onayı (1,4 sn).
   4) Panel kapandığı hâlde HUD gizli kalırsa (body.pan14 / pnlo10 takılı) yarım saniyede bir onarılır; ✕ ve Yeniden Doğ artık sarmalanmış fonksiyonları çağırır (10_main).
   Kare maliyeti yok: olaylar + 500 ms'lik tek sınıf denetimi. */
const UI20={pd:-1e9,ghost:350,fresh:90};
gBlocked=function(t){const el=t&&t.closest&&t.closest(GSEL);if(!el)return false;const s=GSHOW.get(el);if(s==null){gScan();return false;}
 const now=performance.now(),ty=(window.event&&window.event.type)||'';
 if(ty==='pointerdown'||ty==='touchstart'||ty==='mousedown'){if(now-s<UI20.fresh)return true;UI20.pd=now;return false;}
 if(UI20.pd>=s)return false;return now-s<UI20.ghost;};
try{addEventListener('touchstart',()=>{},{passive:true});}catch(e){}
document.addEventListener('pointerdown',e=>{const b=e.target&&e.target.closest&&e.target.closest('button,.btn,.tab,.card,[data-tier],[data-tab]');if(!b||b.disabled)return;
 b.classList.remove('prs20');void b.offsetWidth;b.classList.add('prs20');clearTimeout(b._p20);b._p20=setTimeout(()=>b.classList.remove('prs20'),220);},true);
/* ayar onayı */
function setLbl20(b){try{let row=b.parentElement;for(let k=0;row&&row.id!=='pBody'&&k<4;k++,row=row.parentElement){const c=row.cloneNode(true);c.querySelectorAll('button,small,select,input,details').forEach(x=>x.remove());const t=c.textContent.replace(/\s+/g,' ').trim();if(t)return t.split('(')[0].trim().slice(0,38);
  const pv=row.previousElementSibling;if(pv&&!pv.querySelector('button')&&pv.textContent.trim())return pv.textContent.replace(/\s+/g,' ').trim().split('(')[0].trim().slice(0,38);}return'';}catch(e){return'';}}
function setToast20(t){const p=document.getElementById('panel');if(!p)return;let d=document.getElementById('st20');if(!d){d=document.createElement('div');d.id='st20';p.appendChild(d);}
 d.textContent=t;d.classList.remove('on');void d.offsetWidth;d.classList.add('on');clearTimeout(d._t);d._t=setTimeout(()=>d.classList.remove('on'),1400);}
document.addEventListener('click',e=>{try{if(PANEL!=='set')return;const b=e.target.closest&&e.target.closest('#pBody button');if(!b||b.closest('.tabs15,.kare1112'))return;
 const lb=setLbl20(b),ks=Object.keys(b.dataset).filter(k=>k!=='keep'&&k[0]!=='_'),sel=ks.length?`[data-${ks[0].replace(/[A-Z]/g,m=>'-'+m.toLowerCase())}="${CSS.escape(b.dataset[ks[0]])}"]`:'',t0=b.textContent.trim();
 setTimeout(()=>{let el=b.isConnected?b:(sel?document.querySelector('#pBody '+sel):null);const v=(el?(el.innerText||el.textContent):t0).replace(/\s+/g,' ').replace(/\s+on$/,'').trim().slice(0,24);if(!lb&&!v)return;setToast20('✓ '+(lb?lb+': ':'')+v);},60);}catch(x){}},true);
/* HUD onarımı */
{let t20=0;XTICK.push(()=>{const now=performance.now();if(now<t20)return;t20=now+500;try{const p=document.getElementById('panel'),open=!!(p&&!p.classList.contains('hide'));const B=document.body.classList;
 if(!open&&!PANEL&&B.contains('pan14'))B.remove('pan14');if(typeof pnlSync10==='function')pnlSync10();}catch(e){}});}
