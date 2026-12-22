/* ===== x158 · Dünya Kademesi ikonografisi (Emre 2026-12-11) =====
   Her kademe zorluğu gösteren kod çizimi bir amblem alır (emoji yok). Kalkan çerçevesi + içte yükselen motif:
   I fener alevi · II tek kılıç · III çapraz kılıçlar · IV kafatası · sonra dörder kademede bir: boynuzlu kafatası,
   taçlı kafatası, yanan kafatası, kuyu gözü, kara güneş. Alt kademe 1-4 benekle, renk pirinçten koyu kızıla ve mora kayar.
   Kademe kartlarına (data-tier) panel çizildikten sonra bir kez eklenir; kare başına maliyet yok. */
const TI158={cols:['#c9b48a','#c8a26a','#c98a52','#c56a44','#b84a3a','#a8323a','#8e2a48','#6e2a5e','#4a2a6a']};
function col158(i,n){const c=TI158.cols,f=Math.min(1,i/Math.max(1,n-1))*(c.length-1),a=Math.floor(f);return c[Math.min(c.length-1,a+(f-a>.5?1:0))];}
function motif158(m,c){const S=`stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"`,F=`fill="${c}"`;
 const skull=`<path ${S} d="M13 21a7 7 0 1 1 14 0v3l-2 1.5v2.5h-10v-2.5l-2-1.5z"/><circle cx="17.2" cy="21" r="1.8" ${F}/><circle cx="22.8" cy="21" r="1.8" ${F}/><path ${S} d="M18 28v-2M20 28v-2M22 28v-2"/>`;
 switch(m){
  case 0:return`<path ${S} d="M20 12c3 4 4 6 4 9a4 4 0 0 1-8 0c0-3 1-5 4-9z"/><path ${S} d="M15 28h10M17 31h6"/>`;
  case 1:return`<path ${S} d="M20 10v16M16.5 24h7M20 26v4"/><circle cx="20" cy="31" r="1.2" ${F}/>`;
  case 2:return`<path ${S} d="M12 12l16 16M28 12l-16 16M14 25l-2 2M26 25l2 2M11 22l7 7M29 22l-7 7"/>`;
  case 3:return skull;
  case 4:return skull+`<path ${S} d="M13.5 17c-3-1-4-4-3.5-6.5 1.5 1.5 3 2.5 5 3M26.5 17c3-1 4-4 3.5-6.5-1.5 1.5-3 2.5-5 3"/>`;
  case 5:return skull+`<path ${S} d="M13 13l2.5 2.5 2-4 2.5 3 2.5-3 2 4 2.5-2.5v-2.5"/>`;
  case 6:return skull+`<path ${S} d="M14 14c-1-3 1-4 1-6 1.5 1.5 2 3 2 4.5M20 13c0-3 2-4 1.5-6.5 2 2 2.5 4 2 6.5M26 14c1-2.5-.5-4-.5-5.5"/>`;
  case 7:return`<ellipse cx="20" cy="20" rx="9" ry="5.5" ${S}/><circle cx="20" cy="20" r="3.2" ${F}/><path ${S} d="M20 25.5v5M16 30h8M13 26l-2 3M27 26l2 3"/>`;
  default:return`<circle cx="20" cy="20" r="5.5" ${F}/>${[0,1,2,3,4,5,6,7].map(k=>{const a=k*Math.PI/4,x1=20+Math.cos(a)*8,y1=20+Math.sin(a)*8,x2=20+Math.cos(a)*11.5,y2=20+Math.sin(a)*11.5;return`<path ${S} d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;}).join('')}`;}}
function svg158(i,n){const c=col158(i,n),m=i<4?i:Math.min(8,4+Math.floor((i-4)/4)),pip=i<4?0:((i-4)%4)+1;
 const glow=i>=3?`<path d="M20 3l14 5v11c0 9-6 15-14 18C12 34 6 28 6 19V8z" fill="${c}" opacity=".12"/>`:'';
 let p='';for(let k=0;k<pip;k++){const x=20+(k-(pip-1)/2)*4.2;p+=`<circle cx="${x.toFixed(1)}" cy="35.2" r="1.1" fill="${c}"/>`;}
 return`<svg class="ti158" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">${glow}<path d="M20 3l14 5v11c0 9-6 15-14 18C12 34 6 28 6 19V8z" fill="rgba(16,13,11,.75)" stroke="${c}" stroke-width="1.6"/><path d="M20 6.2l11 4v8.6c0 7.2-4.6 12-11 14.6-6.4-2.6-11-7.4-11-14.6v-8.6z" fill="none" stroke="${c}" stroke-width=".6" opacity=".5"/>${motif158(m,c)}${p}</svg>`;}
function deco158(){try{const n=typeof TIERS!=='undefined'?TIERS.length:4;document.querySelectorAll('#panel [data-tier]').forEach(b=>{if(b.querySelector('.ti158'))return;const i=+b.dataset.tier;if(!(i>=0))return;
  b.classList.add('tc158');b.insertAdjacentHTML('afterbegin',svg158(i,n));});}catch(e){}}
{const _r=renderPanel;renderPanel=function(){const r=_r.apply(this,arguments);deco158();return r;};}
{const st=document.createElement('style');st.textContent=`#panel .tc158{display:grid!important;grid-template-columns:40px 1fr;column-gap:10px;align-items:center;text-align:left}
#panel .tc158>.ti158{grid-row:1 / span 4;width:40px;height:40px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}#panel .tc158>:not(.ti158){grid-column:2}
#panel .tc158[disabled]>.ti158{filter:grayscale(.85) brightness(.7)}
body.mob #panel .tc158{grid-template-columns:32px 1fr;column-gap:8px}body.mob #panel .tc158>.ti158{width:32px;height:32px}`;document.head.appendChild(st);}
