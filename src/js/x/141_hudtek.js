/* V7-35 · tek sabit HUD (baglayici). Konum/boyut: src/css/99_n141_hudtek.css (body.hud-pc | body.hud-mob). Burada: eski yerlesim yazicilari etkisiz,
   bildirim rozeti 99zzzzzzzzzzzz_ux26.js'de (1 sn aralikla, yalnizca deger degisince), Ayarlar penceresine kaldirilan duğmelerin kisayolu. */
{
 /* eski duzenlerin satir ici konum yazicilari: artik hicbir sey yazmaz (CSS tek kaynak) · hooks:kasıtlı */
 layoutMobileHud10=function(){};mobHud9=function(){};layMob98=function(){};sT9=function(){};llFit=function(){};pos135=function(){};
 try{if(typeof LLOG!=='undefined'&&LLOG)LLOG.style.display='flex';}catch(e){}
 /* kaldirilan simge duğmeleri (binek, tam ekran, parti, tum paneller) Ayarlar penceresinin basindan erisilir */
 {const _sh=setHTML;setHTML=function(){const h=_sh.apply(this,arguments);const b=(id,tr,en)=>`<button class="btn sm" data-hgq="${id}">${T16(tr,en)}</button>`;
  return h.replace('<div class="list">','<div class="list">'+`<div class="clw"><div class="row">${T16('Kısayollar','Shortcuts')} ${b('hub','Tüm paneller (B)','All panels (B)')} ${b('bMnt','Binek','Mount')} ${b('bNet','Parti','Party')} ${b('bFs','Tam ekran','Fullscreen')}</div></div>`);};}
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-hgq]');if(!t)return;const id=t.dataset.hgq;try{if(id==='hub'){hubToggle26();}else{const b=$('#'+id);if(b)b.click();}}catch(x){}});
}
/* V7-35c · mobil cekmece: tum panellere erisim (Ayarlar dugmesinin yerine) */
{const _di=drwItems10;drwItems10=function(){const a=_di.apply(this,arguments),c=id=>()=>{const b=document.getElementById(id);if(b)b.click();};a.unshift(['▦',T16('Tüm paneller','All panels'),()=>{try{hubToggle26();}catch(e){}}]);a.push(['♞',T16('Binek','Mount'),c('bMnt')],['⤢',T16('Tam ekran','Fullscreen'),c('bFs')]);return a;};}
/* Emre 2026-12-10: sağ üst başlıkta isim/rakip yazmasın (ad solda portrede zaten var) */
{const _ml=ml18;ml18=function(){const s=_ml.apply(this,arguments);return /class="r18"/.test(s||'')?'':s;};}
/* Emre 2026-12-10: karakterden hedefe giden nokta izi (ışık izi) kalktı, yalnız yön oku kalır */
try{Object.defineProperty(AR15,'trail',{get(){return 0;},set(v){},configurable:true});}catch(e){}
/* Emre 2026-12-11: karakterden kuyuya giden noktalı iz (NAV14 Points) da kalksın; yön oku yeter */
XTICK.push(()=>{try{for(const a of NAV14.items)if(a.pts){a.pts.visible=false;a.pts.material.opacity=0;}}catch(e){}});
