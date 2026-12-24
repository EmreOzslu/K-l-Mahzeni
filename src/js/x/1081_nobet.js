/* 1081 · Tarama nöbeti: sahneyi baştan sona gezen dönemsel işler (fix16 görünürlük, kale21 yerleşim, 671 malzeme, 674 ısıtma, 678 geç sis) kendi saatleriyle
   koşuyordu; tek tek 2-4 ms, ama ara sıra üçü dördü aynı kareye düşünce 16 ms aşılıyordu ("rastgele takılma"). Artık bir karede en çok biri koşar, sırası gelmeyen
   sonraki kareyi bekler. Kare çizilmiyorsa (perde, kare bekçisi) 120 ms sonra yine izin verilir: hiçbir iş aç kalmaz.
   var1081: her karede sorulan "açık pencere var mı" araması 100 ms saklanır (yeni oyuncuda oyun yükünün ~%10'uydu). İşlev bildirimleri yukarı taşınır: durum kendi üstlerinde. */
function nobet1081(){const f=renderer.info.render.frame,t=performance.now(),N=nobet1081;if(N.f===f&&t-(N.t||0)<120){N.b=(N.b||0)+1;return false;}N.f=f;N.t=t;N.v=(N.v||0)+1;return true;}
function var1081(sec){const M=var1081.m||(var1081.m=new Map()),t=performance.now();let q=M.get(sec);if(!q)M.set(sec,q={t:-1e9,v:false});if(t-q.t>=100){q.t=t;q.v=!!document.querySelector(sec);}return q.v;}
