/* ================= CIMRI47 · Daha cimri ekonomi (altın ve para birimi akışı) =================
 Eşya düşüş oranını 44_akis (kademe ganimet çarpanı) zaten kısıyor; burada üst üste yığılmasın diye eşyaya dokunulmaz.
 Kısılan musluklar:
  • Yere düşen altın (düşman, sandık, patron, vazo…) ×0,65. Var olan çarpanlar (kasaba hazinesi, pet, harita, sezon) aynen üstüne biner.
  • Eşya satışı ×0,6 (tek tek, toplu sat, çöp sat, otomatik satış, kâhya, kale sandığı). "Sat (x)" etiketi gerçek değeri gösterir.
    Dükkân alış fiyatları kısılmaz: tüccar/dükkân stoğu işaretlenir ve tam değerden hesaplanır (alışlar ucuzlamaz).
  • Düşmandan düşen para birimi (orb/parşömen/kıymık) %30 daha seyrek; görev, sefer, başarım ödülleri dokunulmadan kalır.
 Kapatma: SET.cimri47=false. Oranlar oyun testiyle ayarlanmadı (ilk tahmin). ================= */
const CIM47={on:()=>!(typeof SET!=='undefined'&&SET.cimri47===false),gold:.65,sell:.6,cur:.7,buy:0,loot:0};
/* yerdeki altın */
{const _dg=dropGold;dropGold=function(n,x,z){if(CIM47.on()&&n>0)n=Math.max(1,n*CIM47.gold);return _dg.call(this,n,x,z);};}
/* satış değeri (dükkân stoğu hariç) */
{const _iv=itemValue;itemValue=function(it){const v=_iv.apply(this,arguments);if(!CIM47.on()||!it||it.shop47||CIM47.buy||!(v>0))return v;return Math.max(1,Math.round(v*CIM47.sell*(typeof DIKIS1092!=='undefined'?DIKIS1092.satis():1)));/* 1092: dikili uzuv taşıyana daha az verirler */};}
{const _mg=makeGear;makeGear=function(){const it=_mg.apply(this,arguments);if(CIM47.buy&&it)it.shop47=1;return it;};}
function buy47(f){return function(){CIM47.buy++;try{return f.apply(this,arguments);}finally{CIM47.buy--;}};}
if(typeof merchant16==='function')merchant16=buy47(merchant16);
if(typeof evSpawn7==='function')evSpawn7=buy47(evSpawn7);
/* düşmandan para birimi */
{const _dl=dropLoot;dropLoot=function(){CIM47.loot++;try{return _dl.apply(this,arguments);}finally{CIM47.loot--;}};}
{const _dc=dropCur;dropCur=function(){if(CIM47.on()&&CIM47.loot>0&&Math.random()>CIM47.cur)return;return _dc.apply(this,arguments);};}
