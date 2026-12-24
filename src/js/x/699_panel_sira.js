/* 699 · Panel sırası: aynı anda iki seçim penceresi üst üste binmez. Üstte bir pencere (.modal) varken ruh seçimi sırasını bekler.
   Pencere açıkken sosyal düğmesi ve saat başlığın üstünde yüzmez. Saniyede 4 kez, yalnız değişince sınıf yazar. */
{let v=false;const c=document.createElement('style');c.textContent=`html:root body.sira699 #boonO#boonO{visibility:hidden!important}
html:root body.km-odak :is(#social609#social609,#kmBrorestRoster#kmBrorestRoster,#clk584#clk584){visibility:hidden!important}`;document.head.appendChild(c);
 const tick=()=>{const m=MODE==='play'&&typeof BOON_OPEN!=='undefined'&&BOON_OPEN?[...document.querySelectorAll('#rcO,.modal')].some(e=>e.id!=='boonO'&&e.getClientRects().length>0):false;if(m!==v){v=m;document.body.classList.toggle('sira699',m);}};let timer=null,away=false;
 const sync=()=>{if(away||document.hidden){if(timer!==null){clearInterval(timer);timer=null;}}else if(timer===null)timer=setInterval(tick,250);};
 document.addEventListener('visibilitychange',sync);addEventListener('pagehide',()=>{away=true;sync();});addEventListener('pageshow',()=>{away=false;sync();});sync();}
