/* 1030 · V10-B1 · Ganimetin değeri: efsanevi ve üstü eşya, düştüğü katın gelirine göre para eder ve sıradan nadirden belirgin güçlü düşer.
   Değer : her mahzen eşyası düştüğü katı taşır (it.kt). Demirci fiyatı = o katın geliri (728) × nadirlik payı; eski formülün altına hiç inmez.
           Kumar, işçilik, gezgin tüccar ve kasaba ödülü kat taşımaz, eski fiyatla satılır: al-sat döngüsü olmaz.
   Güç   : mahzende düşen Efsanevi, kat seviyesinin 1,25; Eşsiz 1,4 katının 2 fazlasından gelir. Ölçümde efsanevi, nadirden sık yükseltme değildi.
   Kapatma: ?c1030=0 */
const DEGER1030=(()=>{
 const AK=acik710(1030),PAY=[.0015,.004,.012,.13,.3,2,6],GUC=[1,1,1,1.25,1.4,1,1];/* paylar satış kesintisinden (47, 728) öncedir; ele yaklaşık yarısı geçer */
 const kat=it=>it&&it.kind==='gear'&&it.kt>0?Math.min(it.kt,Math.max(1,P&&P.maxFloor||1)):0;
 const taban=it=>{const f=kat(it);return f?Math.round(PARA728.gelir(f)*(PAY[it.rar]||0)):0;};
 const mahzen=()=>!!(Z&&Z.floor>0&&Z.kind==='dungeon'&&realFloor(Z)&&!PANEL&&!CIM47.buy);
 if(AK){
  /* satış kesintileri (47 cimri, 720 çarşı, 728 Konsey payı) aynı zincirden geçsin diye taban, o fiyatı veren düz bir eşya olarak sorulur */
  {const _iv=itemValue;itemValue=function(it){let v=_iv.apply(this,arguments);if(!it||it.kind!=='gear')return v;if(!(v>=0))v=0;const t=Math.max(taban(it),it.rar===6?4000:0);
   return t>0?Math.max(v,_iv.call(this,{kind:'gear',rar:4,il:(t/30-1)*4,shop47:it.shop47})):v;};}
  {const _mg=makeGear;makeGear=function(il,rar,slot){if(!P||!mahzen())return _mg.apply(this,arguments);const it=_mg.call(this,Math.round(il*(GUC[rar]||1))+(rar===3||rar===4?2:0),rar,slot);if(it)it.kt=Z.floor;return it;};}
  {const _tf=tipFull;tipFull=function(S){const h=_tf.apply(this,arguments);const it=S&&S.it;if(!it||S.src!=='inv'||!(it.rar>=3)||it.unid||!kat(it))return h;const v=itemValue(it),y=Math.max(1,Math.round(v/PARA728.gelir(kat(it))*100));
   return h+`<div class="cor" style="color:#d8b86a">${T16('Satarsan','Sells for')} ${v} ${T16('altın','gold')} · ${T16(`${kat(it)}. kat gelirinin %${y} kadarı`,`about ${y}% of floor ${kat(it)} income`)}</div>`;};}
 }
 return{AK,PAY,GUC,kat,taban,mahzen};
})();
