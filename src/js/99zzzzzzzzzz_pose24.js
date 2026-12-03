/* ================= POSE24 · Karakter yan yatma koruması =================
   Belirti: kombatta hareket ederken karakter yan yatmış kalıyor.
   Neden: takla (yuvarlanma) gövdeyi X ekseninde döndürür; sıfırlama yalnız P.roll sayacı bittiğinde çalışır.
   Sayaç takılırsa gövde döndüğü hâlde kalır.
   Önlem (her kare, ucuz): yuvarlanma 1,2 sn'den uzun sürerse zorla bitir; yuvarlanmada değilken gövde eğimini sıfırla.
   Kare maliyeti: iki karşılaştırma; yeni nesne yok. */
const PO24={t0:0};
XTICK.push(()=>{try{if(!P||!P.rig||P.dead)return;const now=performance.now();
 if(P.roll>0){if(!PO24.t0)PO24.t0=now;else if(now-PO24.t0>1200){P.roll=0;PO24.t0=0;}}else PO24.t0=0;
 if(!(P.roll>0)&&!P.leap){const B=P.rig.body;if(B){if(B.rotation.x)B.rotation.x=0;if(B.scale.x!==1||B.scale.y!==1)B.scale.set(1,1,1);}}}catch(e){}});
