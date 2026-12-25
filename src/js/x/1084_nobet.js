/* 1084 · Tarama nöbeti: sahneyi baştan sona gezen dönemsel işler (fix16 görünürlük, kale21 yerleşim, 671 malzeme, 674 ısıtma, 678 geç sis) kendi saatleriyle
   koşuyordu; tek tek 2-4 ms, ama ara sıra üçü dördü aynı kareye düşünce 16 ms aşılıyordu ("rastgele takılma"). Artık bir karede en çok biri koşar, sırası gelmeyen
   sonraki kareyi bekler. Kare çizilmiyorsa (perde, kare bekçisi) 120 ms sonra yine izin verilir: hiçbir iş aç kalmaz. */
function nobet1084(){const f=renderer.info.render.frame,t=performance.now(),N=nobet1084;if(N.f===f&&t-(N.t||0)<120){N.b=(N.b||0)+1;return false;}N.f=f;N.t=t;N.v=(N.v||0)+1;return true;}
