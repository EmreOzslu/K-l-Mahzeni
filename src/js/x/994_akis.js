/* 994 · Akış: zaman, sarsıntı ve çarpanlar için ortak bütçe (Emre, 23 Ara: "ekstra mekanik yok, daha akan daha rahat").
   Yirmiden fazla modül aynı vuruşta kendi duraklamasını, ağır çekimini ve sarsıntısını yazıyordu. Tek tek kısa, üst üste gelince dövüşün
   %11–35'i yavaşlamış geçiyordu (sınama: tools/tests/ferah994.cjs, otomatik oyuncu). Hiçbir an silinmedi; yalnız sıraya girdiler.
   • Ağır çekim: küçük anlar (kırılma, bitirici, kıl payı, nihai) ortak kovadan harcar; kova boşsa an görüntüsüyle geçer, zaman akar.
     Büyük anlar (patron ölümü, diz çökme, kat lordu, ruhunla dönüş) tam oynar; iki büyük an arasında 5 sn. Takla ve yeni beceri küçük ağır çekimi keser.
   • Duraklama: ilk temaslar tam ağırlığında, kalabalıkta art arda gelenler incelir.
   • Kamera: küçük sarsıntılar toplamda .5'i, itişler .6'yı geçmez; büyükler eskisi gibi.
   • YUM994: patron, seçkin ve bekçide bütün fırsat çarpanlarının (karşı vuruş ×2, zayıf nokta ×3, sersem, infaz ×4…) çarpımı ×4'e kadar aynen,
     üstünün onda biri, en çok ×8. 729'un aynı işi yalnız ON kancasındakileri görüyordu; eski dealHit katmanları dışarıda kalıyor ve ×100'ü aşıyordu
     (Vorh'un canının iki, üç katı tek vuruş). Tek başına her fırsat yazdığı kadar vurur.
   Bunların dışında oynanış ve kayıt değişmez. Kapatma: ?c994=0 */
const AKIS994=(()=>{
 const AK=acik710(994),K={yav:.34,yavD:.06,dur:.13,durD:.065,buyuk:.55,ara:5000,son:1,tam:4,ust:8},S={k:K.yav,h:K.dur,sl:0,hs:0,b:-1e9,bh:-1e9,t:0,n:0,kis:0};
 if(AK){
  XTICK.push(()=>{const now=performance.now(),dr=Math.min(.05,Math.max(0,(now-S.t)/1000));S.t=now;S.k=Math.min(K.yav,S.k+dr*K.yavD);S.h=Math.min(K.dur,S.h+dr*K.durD);
   {const e=Math.max(0,S.sl),a=SLOW-e;if(a>.004){S.n++;
     if(SLOW>=K.buyuk){if(SLOW>=K.son||now-S.b>K.ara)S.b=now;else{SLOW=Math.max(e,.18);S.kis++;}}
     else{const z=S.k<.07?0:Math.min(a,S.k);S.k-=z;if(z<a){SLOW=e+z;S.kis++;}}}}
   {const e=Math.max(0,S.hs),a=HS-e;if(a>.002){
     if(HS>=.25){if(now-S.bh>2500||HS>=.4)S.bh=now;else HS=Math.max(e,.1);}
     else{const z=S.h<.012?0:Math.min(a,S.h);S.h-=z;if(z<a)HS=e+z;}}}
   S.sl=SLOW;S.hs=HS;
   const l=Math.hypot(cam.px,cam.pz);if(l>.6&&now-S.b>1500){cam.px*=.6/l;cam.pz*=.6/l;}});
  const kes=t=>{if(SLOW>t&&performance.now()-S.b>1600)SLOW=S.sl=t;};
  ON.add('roll',()=>kes(0),1e5,'akis994');ON.add('skill',()=>kes(.05),1e5,'akis994');
  {const _s=shake;shake=function(a){if(a<.45&&SET.shake!==false&&cam.shake+a>.5)a=Math.max(0,.5-cam.shake);return a>0?_s.call(this,a):undefined;};}
 }
 return{AK,K,S};})();
/* 14_more (en içteki dealHit katmanı) çağırır; ilk çarpanı ON (99zzzzzz_on) yığına bırakır */
function YUM994(e,s,m){if(!AKIS994.AK||!e||!s||!s.key||!(e.boss||e.lord||e.mid||e.guard||e.rar>=2)||e.pvp!=null||!e.ail||!(m>0))return m;
 let i=ON.yd-1;while(i>=0&&!(ON.yE[i]===e&&ON.yS[i]===s))i--;if(i<0)return m;const m0=ON.yM[i];ON.yE[i]=null;if(!(m0>0))return m;
 const K=AKIS994.K,k=m/m0*EGRI729.durum(e),v=DAY1079.tavan(e);/* 1079: seçkin ve bekçide daha alçak tavan */if(v)return(k>v[0]?m*Math.min(v[1],v[0]+(k-v[0])*DAY1079.K.egim)/k:m)*DAY1079.yorgun(e);return k>K.tam?m*Math.min(K.ust,K.tam+(k-K.tam)*.1)/k:m;}
/* Kritik Fırtınası (65_combat2, Sv 35) "+%60 kritik hasarı" yerine çarpana 60 ekliyordu: 4 sn boyunca kritikler ×61 vuruyor, Vorh tek darbede ölüyordu. critM birimi çarpandır (1,5 = %150) */
if(AKIS994.AK){const _c=calcStats;calcStats=function(){const r=_c.apply(this,arguments);if(ST&&P&&P.buff&&P.buff.kfirtina>0&&ST.critM>=60)ST.critM-=59.4;return r;};}
