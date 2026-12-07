/* KUMANDA32 · Start = menü çekmecesi (envanter değil), çekmece kumandayla da gezilir.
 Share: menü çekmecesi. Kısa Start: Ayarlar. Uzun Start (450 ms+): komut menüsü.
 Çekmece açıkken: ↑↓ ya da sol analog = seç · ✕ = seçileni çalıştır · ○ ya da Share = kapat.
 Çekmece açıkken karakter hareket etmez. Çekmece dokunmatik ☰ ile de açılır (mobil), oradaki davranış değişmez. */
const KUM32={i:0,nav:0};
function drwPadOpen32(){DRW10.pad=1;KUM32.i=0;drwToggle10(true);drwHl32();}
function drwPadClose32(){drwToggle10(false);}
function drwHl32(){try{if(!DRW10.el)return;DRW10.el.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('pf32',i===KUM32.i));}catch(e){}}
/* drwToggle10'u sarmala: çekmece kapanınca kumanda kaynağı sıfırlanır (dokunmatik ☰ akışı bozulmaz) */
{const _dt=drwToggle10;drwToggle10=function(v){const r=_dt.apply(this,arguments);if(!DRW10.on)DRW10.pad=0;return r;};}
/* Start: kısa basış Ayarlar, uzun basış komut menüsü; çekmece açıkken kapatır */
padStart=function(held){const now=performance.now();
 if(held){if(!PST.h)PST.h=now;if(!PST.done&&now-PST.h>450){PST.done=1;if(DRW10.on)drwPadClose32();else cmdMenu();rumble(.4,.3,80);}}
 else if(PST.h){if(!PST.done){if(DRW10.on)drwPadClose32();else togglePanel('set');}PST.h=0;PST.done=0;}};
/* çekmece açıkken kumanda girdisi: updatePad bunu karakter hareketinden önce çağırır; true dönerse girdi tüketildi */
function drwPad32(B,down,lx,ly,dt){
 if(!DRW10.on)return false;
 const n=drwItems10().length;if(!n){drwPadClose32();return true;}
 KUM32.nav=(KUM32.nav||0)-dt;
 if(down(12)||down(14))KUM32.i=(KUM32.i-1+n)%n;
 else if(down(13)||down(15))KUM32.i=(KUM32.i+1)%n;
 else if(KUM32.nav<=0&&Math.abs(ly)>.55){KUM32.nav=.17;KUM32.i=(KUM32.i+(ly>0?1:-1)+n)%n;}
 if(down(0)){const it=drwItems10()[KUM32.i];drwPadClose32();try{sfx('ui_tab');}catch(e){}try{it[2]();}catch(e){console.warn('drw32',e);}}
 else if(down(1)||down(8))drwPadClose32();
 drwHl32();return true;}
