/* 1026 · Ses bekçisi: ses motoru oyuncunun ilk dokunuşuyla açılır. Ondan önce istenen ton ve gürültü 'currentTime' hatası yazıyor, hata defterini
   dolduruyordu (sağlık botunda açılışta 14 kez). Motor yokken istek sessizce düşer; motor varken davranış aynı. */
{const _t=tone;tone=function(){if(!AU.ctx||!AU.m)return;return _t.apply(this,arguments);};}
{const _n=nz;nz=function(){if(!AU.ctx||!AU.m||!AU.nb)return;return _n.apply(this,arguments);};}
