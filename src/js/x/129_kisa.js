/* V7-19 · panel düğmeleri: kısa etiket (≤2 kelime) + tek renk simge + ipucu (title, mobilde uzun basış). Yalnız panel çizilince çalışır, kare başına iş yok.
   İSTİSNA (bilerek uzun): simya takas satırları ("3 Dönüşüm → 1 Simya"), "Satın al/Buy: Eşya + fiyat" satırları (eşya adı + fiyat verisi), zorluk kademesi kartları. */
const IC129={up:'<path d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/>',pick:'<path d="M8 2.5v8M4 7l4 4 4-4M3 13.5h10"/>',home:'<path d="M2.5 8 8 3l5.5 5M4 7v6h8V7"/>',gauge:'<path d="M2.5 12a5.5 5.5 0 1 1 11 0M8 12l2.6-3.6"/>',eye:'<path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z"/><circle cx="8" cy="8" r="2"/>',tools:'<path d="M3 12.5 9 6.5M9.5 3.5a3 3 0 0 0 3 3l-1 1-3-3zM2.5 13.5l1-1"/>',out:'<path d="M9 3h4v4M13 3 7 9M11 10v3H3V5h3"/>',reset:'<path d="M3 8a5 5 0 1 0 1.6-3.7M3 2.5v3h3"/>',tag:'<path d="M2.5 8.5 8.5 2.5h5v5l-6 6-5-5zM11 5h.01"/>',flame:'<path d="M8 2.5c.5 2.5 3.5 3.5 3.5 7a3.5 3.5 0 0 1-7 0c0-1.5.8-2.3 1.5-3 .2 1 .6 1.4 1 1.5C7 6.5 7.5 4.5 8 2.5z"/>',cam:'<path d="M2 5h2.5l1-1.5h5L11.5 5H14v7.5H2zM8 10.8a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z"/>',box:'<path d="M2.5 5 8 2.5 13.5 5v6L8 13.5 2.5 11zM2.5 5 8 7.5 13.5 5M8 7.5v6"/>'};
const KS129=[ /* [TR tam, EN tam, TR kısa, EN kısa, simge] */
['Sadece yükseltmeleri göster','Show upgrades only','Yükseltmeler','Upgrades','up'],
['Sadece daha iyileri topla','Only pick up upgrades','İyileri topla','Pick better','pick'],
['Sadece daha iyiler','Only better','Daha iyi','Better','pick'],
['Ana menüye dön','Back to main menu','Ana menü','Main menu','home'],
['Yüksek (güçlü ekran kartı)','High (strong graphics card)','Yüksek','High','gauge'],
['İleri görüş kamerası','Look-ahead camera','Kamera','Camera','eye'],
['Performans katmanı (F3)','Performance overlay (F3)','Performans (F3)','Perf (F3)','gauge'],
['Varlık Atölyesi (F9)','Asset Workshop (F9)','Atölye (F9)','Workshop (F9)','tools'],
['Ayrı sayfada aç ↗','Open in new page ↗','Ayrı sayfa','New page','out'],
['Geliştirici Stüdyosu (F8)','Developer Studio (F8)','Stüdyo (F8)','Studio (F8)','tools'],
['Tanımlı nadirleri sat','Sell identified rares','Nadirleri sat','Sell rares','tag'],
['Kopya eşsizleri erit (+3 Kehanet)','Melt duplicate uniques (+3 Omen)','Kopyaları erit','Melt copies','flame']];
const KM129=new Map();for(const r of KS129){KM129.set(r[0],r);KM129.set(r[1],r);}
try{Object.assign(EN12D.ui,{'Yükseltmeler':'Upgrades','İyileri topla':'Pick better','Daha iyi':'Better','Ana menü':'Main menu','Yüksek':'High','Kamera':'Camera','Performans (F3)':'Perf (F3)','Atölye (F9)':'Workshop (F9)','Ayrı sayfa':'New page','Stüdyo (F8)':'Studio (F8)','Nadirleri sat':'Sell rares','Kopyaları erit':'Melt copies','Sıfırla':'Reset'});}catch(e){}
function kisa129(){const p=document.getElementById('panel');if(!p)return;
for(const e of p.querySelectorAll('button.btn,a.btn')){if(e.dataset.k129)continue;
if(e.children.length&&!(e.children.length===1&&e.firstElementChild.tagName==='svg'))continue;
let t=(e.textContent||'').trim();if(t.length<8||t.length>48)continue;
t=t.replace(/^[▲⇣◫✦ϟ⚗⇩◎⇄]+\s*/,'');
let suf='',m=t.match(/^(.*?)(: (?:açık|kapalı|on|off))$/);if(m){t=m[1];suf=m[2];}
const en=typeof LANG12!=='undefined'&&LANG12==='en';suf=suf.replace(/açık|on/,en?'on':'açık').replace(/kapalı|off/,en?'off':'kapalı');
let r=KM129.get(t),ic,s,tip=t+suf;
if(r){tip=(en?r[1]:r[0])+suf;s=T16(r[2],r[3]);ic=r[4];}
else if(m=t.match(/^(?:Tümünü sıfırla|Reset all) \((.*)\)$/)){s=T16('Sıfırla','Reset');ic='reset';tip=en?'Reset all ('+m[1].replace('ücretsiz','free').replace('altın','gold')+')':'Tümünü sıfırla ('+m[1]+')';}
else continue;
e.dataset.k129='1';e.title=tip;e.dataset.tp129=tip;e.setAttribute('aria-label',tip);
e.innerHTML='<svg class="ic129" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">'+IC129[ic]+'</svg>'+s+suf;}}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{kisa129()}catch(e){}return r;};}
/* dokunmatikte ipucu: 450 ms basılı tut → küçük etiket (opaklık geçişi; kare başına iş yok) */
{
 let hold,expiry,active,start;
 function hide(){
  clearTimeout(hold);clearTimeout(expiry);active=null;start=null;
  document.getElementById('tp129')?.classList.remove('on');
 }
 function reset(){
  hide();
  const tip=document.getElementById('xtip');
  if(tip){clearTimeout(tip._t);tip.classList.remove('on','q60');}
 }
 for(const n of ['resize','blur','pagehide'])window.addEventListener(n,reset);
 for(const n of ['resize','scroll'])window.visualViewport?.addEventListener(n,hide);
 document.addEventListener('visibilitychange',reset);
 const panel=document.getElementById('panel');
 if(panel)new MutationObserver(reset).observe(panel,{attributes:true,attributeFilter:['class','data-k02']});
 document.addEventListener('touchstart',ev=>{
  hide();
  const b=ev.target.closest?.('[data-tp129]');
  if(!b||ev.touches.length!==1)return;
  const t=ev.touches[0];start={x:t.clientX,y:t.clientY,id:t.identifier};
  hold=setTimeout(()=>{
   if(!b.isConnected||!b.getClientRects().length)return;
   const r=b.getBoundingClientRect();
   let x=document.getElementById('tp129');
   if(!x){x=document.createElement('div');x.id='tp129';x.role='tooltip';document.body.appendChild(x);}
   const v=window.visualViewport, vx=v?.offsetLeft||0,vy=v?.offsetTop||0,
     vw=v?.width||innerWidth,vh=v?.height||innerHeight;
   x.textContent=b.dataset.tp129;x.style.maxWidth=Math.max(1,Math.min(vw-16,260))+'px';
   const w=x.offsetWidth,h=x.offsetHeight;
   const left=Math.max(vx+8,Math.min(vx+vw-w-8,r.left+(r.width-w)/2));
   const anchorTop=r.top>=vy+h+14?r.top-h-6:r.bottom+6;
   const top=Math.max(vy+8,Math.min(vy+vh-h-8,anchorTop));
   x.style.transform='translate('+Math.round(left)+'px,'+Math.round(top)+'px)';
   active=b;x.classList.add('on');expiry=setTimeout(hide,3500);
  },450);
 },{passive:true,capture:true});
 for(const n of ['touchcancel','scroll'])document.addEventListener(n,hide,{passive:true,capture:true});
 document.addEventListener('touchmove',ev=>{
  const t=ev.touches[0];
  if(start&&(!t||ev.touches.length!==1||t.identifier!==start.id||Math.hypot(t.clientX-start.x,t.clientY-start.y)>8))hide();
 },{passive:true,capture:true});
 document.addEventListener('touchend',()=>{
  clearTimeout(hold);start=null;if(active){clearTimeout(expiry);expiry=setTimeout(hide,1100);}
 },true);
 document.addEventListener('click',ev=>{
  if(active&&ev.target.closest?.('[data-tp129]')===active){ev.stopPropagation();ev.preventDefault();active=null;return;}
  hide();
 },true);
}
