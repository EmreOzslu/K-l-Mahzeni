/* ================= POSE24 · Karakter yan yatma koruması =================
   Belirti: kombatta hareket ederken karakter yan yatmış kalıyor.
   Neden: takla (yuvarlanma) gövdeyi X ekseninde döndürür; sıfırlama yalnız P.roll sayacı bittiğinde çalışır.
   Sayaç takılırsa gövde döndüğü hâlde kalır.
   Önlem (her kare, ucuz): yuvarlanma 1,2 sn'den uzun sürerse zorla bitir; yuvarlanmada değilken gövde eğimini sıfırla.
   Ayrıca gövde/göğüs/kök yana eğimi her karede sınırlanır (gövde ±0,2, göğüs ±0,3). Kare maliyeti: birkaç karşılaştırma; yeni nesne yok. */
const PO24={t0:0};
XTICK.push(()=>{try{if(!P||!P.rig||P.dead)return;const now=performance.now();
 if(P.roll>0){if(!PO24.t0)PO24.t0=now;else if(now-PO24.t0>1200){P.roll=0;PO24.t0=0;}}else PO24.t0=0;
 if(!(P.roll>0)&&!P.leap){const R=P.rig,B=R.body,C=R.chest;if(B){if(B.rotation.x)B.rotation.x=0;if(B.scale.x!==1||B.scale.y!==1)B.scale.set(1,1,1);if(Math.abs(B.rotation.z)>.2)B.rotation.z=Math.sign(B.rotation.z)*.2;}
  if(C&&Math.abs(C.rotation.z)>.3)C.rotation.z=Math.sign(C.rotation.z)*.3;
  if(R.root&&(R.root.rotation.x||R.root.rotation.z)){R.root.rotation.x=0;R.root.rotation.z=0;}}}catch(e){}});
/* Ön eğilme sınırı (kahraman): animasyonlarda chX 0,85'e (zemin/balyoz/yere vuruş) ve duruş tabanı 0,45 üstüne eklendiğinde
   üst gövde ~60° öne yatıyordu; tepeden bakan kamerada karakter yatmış görünüyordu. Asıl neden (ölçüldü): kalça yan açısı (hips.z) yalnız boştayken sıfırlanıyordu; vuruşta r2 D55 'sway' += ile her kare ekleyip 33°'ye biriktiriyordu (91_rig10'da düzeltildi).
   Buradaki sınırlar yalnız güvenlik ağı: göğüs öne ±0,6, büküm ±1, yan ±0,3; kalça yan ±0,15, öne ±0,2. */
{const _ar=animRig;animRig=function(r,dt,s){const ret=_ar.apply(this,arguments);try{if(r&&r.hero10&&r.chest){const c=r.chest.rotation,cl=(v,m)=>v>m?m:v<-m?-m:v;c.x=cl(c.x,.6);c.y=cl(c.y,1);c.z=cl(c.z,.3);if(r.hips){const h=r.hips.rotation;h.z=cl(h.z,.15);h.x=cl(h.x,.2);}}}catch(e){}return ret;};}
