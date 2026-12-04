/* ================= FIX28 · Online parti mahzene inemiyordu =================
   Neden: kale21'in kafes asansörü sinematiği enterFloor'u 2,4 sn ERTELİYOR. Erteleme sırasında NET.lock (misafir: "lider götürdü")
   ve NET.rcGo (oda sahibi: "herkes hazır") bayrakları sıfırlanmış oluyor; ertelenmiş çağrı bu yüzden
   - misafirde yeniden "lidere iniş isteği" gönderip kasabada kalıyor,
   - oda sahibinde yeniden hazır-mısın sorusu açıp sonsuz döngüye giriyor.
   Çözüm: online iken sinematik atlanır, iniş anında ve bayraklar yerindeyken olur (çevrimdışı tek oyuncuda sinematik aynen). ================= */
{const _ef=enterFloor;enterFloor=function(){if(!(NET&&NET.on)||typeof K21==='undefined')return _ef.apply(this,arguments);const g=K21.go;K21.go=1;
 try{return _ef.apply(this,arguments);}finally{K21.go=g;}};}
