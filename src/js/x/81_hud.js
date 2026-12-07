/* ===== x81 · HUD · Emre'nin "mobil yatay/dikey HUD" tasarımına göre düzen =====
   1) Menü düğmeleri (#drwb10, #bMenu26): ☰ yazısı karo zeminin altında kalıyordu → SVG simge (yalnız simge, %85 opak)
   2) Saat/pil/gün hapı: daha küçük ve saydam; kademe satırının (#ml17) altına, haritanın soluna (üst üste binmez)
   3) Diyalog: mobil yatayda joystik ile iksirlerin arasında, kompakt ve yarı saydam (tasarımdaki "dialogue-box")
   60 FPS: konumlar saniyede bir ve yalnız değişince yazılır. */
const MENU81='<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2.5 4h11M2.5 8h11M2.5 12h11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
function menuIco81(){for(const id of['drwb10','bMenu26']){const b=document.getElementById(id);if(!b||b.querySelector('svg'))continue;
 for(const n of[...b.childNodes])if(n.nodeType===3&&/☰/.test(n.textContent))n.remove();b.insertAdjacentHTML('afterbegin',MENU81.replace('<svg','<svg class="m81"'));}}
setInterval(menuIco81,1000);
/* saat hapı: ml17'nin altına */
const HD81={t:0,pos:''};
XTICK.push(()=>{const n=performance.now();if(n<HD81.t||MODE!=='play')return;HD81.t=n+1000;const t=document.getElementById('tl77'),m=document.getElementById('mmw');if(!t||!m)return;
 const r=m.getBoundingClientRect(),l=document.getElementById('ml17');const lr=l?l.getBoundingClientRect():null;
 const top=Math.round(lr&&lr.height?Math.max(r.top,lr.bottom+3):r.top+2),right=Math.round(innerWidth-r.left+4);const p=top+','+right;
 if(p!==HD81.pos){HD81.pos=p;t.style.top=top+'px';t.style.right=right+'px';}});



