/* 729 · V9-B19 · Birinci bölümün zorluk eğrisi. tools/tests/ad729.py ile ölçüldü (beklenen seviye, 4 sınıf × 3 takım).
   Önce : 50. kat sıradan düşmanı komşularının 5 katı dayanıyor, Vorh 217 sn sürüyor ve vuruş başına canın %37'sini alıyordu; 20–49 ise 2. kattan üç kat yumuşaktı.
   Sonra: 50. kat ×0,25 can, ×0,33 hasar. 12–49 arasına yumuşak artış (en çok ×1,35 can, ×1,25 hasar). 1. kat ×0,72 can.
   Tavan: "sersemlemişe / savunmasıza daha fazla hasar" özellikleri eşya seviyesiyle %176'ya çıkıyor, ikisi çarpılınca duruşu kırılan patron 1 sn'de ölüyordu
          (200 rastgele Sv 42 takımı: ortanca ×3,6, onda biri ×10). Her birinin toplamı en çok %100; eşya yazısında da söylenir.
   V10-B2: 2. bölge de kendi katsayısını buradan alır.
   Yalnız 1. ve 2. bölge, gerçek katlar. Kapatma: ?c729=0 */
const EGRI729=(()=>{
 const AK=acik710(729);
 const kat=(ff,boss,a)=>{if(a===1){/* V10-B2: 2. bölüm 49. katın kaldığı yerden sürer; ölçümde can kaybı katta 0,2 iken 1. bölümün sonu 0,8 idi */if(boss&&ff>=50)return[1,1];const k=clamp(ff/50,0,1);return[1.15+.25*k,2+.5*k];}if(boss&&ff>=50)return[.40,.45];if(ff<=1)return[.72,1];const k=smooth(clamp((ff-12)/37,0,1));return[1+.5*k,1+.6*k];/* denge-15 · 2 ve 10: önce [.25,.33] ve 1+.35k / 1+.25k */};
 if(AK){const _z=zoneMul;zoneMul=function(z){const m=_z.apply(this,arguments);if(m&&typeof m==='object'&&z&&(z.act||0)<2&&z.ff>0&&realFloor(z)&&!z.world&&!z.pvp&&!z.train&&!z.prolog10){const k=kat(z.ff,z.boss,z.act||0);m.hp*=k[0];m.dmg*=k[1];}return m;};}
 const TAVAN=100;
 if(AK){const _c=calcStats;calcStats=function(){const r=_c.apply(this,arguments);if(ST){if(ST.vsStun>TAVAN)ST.vsStun=TAVAN;if(ST.vsVuln>TAVAN)ST.vsVuln=TAVAN;}return r;};
  const ek=T16(' (toplam en çok %100)',' (100% total at most)');for(const a of AFF)if((a.k==='vsStun'||a.k==='vsVuln')&&a.t)a.t+=ek;}
 /* patrona karşı durum çarpanları ve kanca çarpanları (kırıldı, karşı vuruş, infaz…) üst üste ×17'yi buluyordu: çarpım ×2'ye kadar aynen, üstünün onda biri. En son çalışan kancadır */
 const yum=k=>k>2?2+(k-2)*.1:k,durum=e=>{const A=e.ail;return(A.shock>0?1.2:1)*(A.curse>0?1.25:1)*(A.vuln>0?1.2*(1+(ST.vsVuln||0)/100):1)*(A.stunned>0?1.3*(1+(ST.vsStun||0)/100):1)*(A.frozen>0?1+(ST.vsFrozen||0)/100:1)*(A.ign>0?1+(ST.vsIgnited||0)/100:1);};
 if(AK)ON.add('preHit',(e,s,C)=>{if(!e||!(e.boss||e.rar===2||e.guard)||!C||e.pvp!=null||(s&&s.cosm)||!e.ail)return;const k=durum(e)*Math.max(1,C.m);if(k>2)C.m*=yum(k)/k;},-999,'egri729');
 return{kat,TAVAN,durum,yum};
})();
