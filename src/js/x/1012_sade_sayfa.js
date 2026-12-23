/* 1012 · Dövüşte sayfa işi (V10-A2). Hasar sayısı WebGL'de çizilir (99zzz_perf12 drawDn12); 09_ui yine de her vuruşta sayfaya görünmez bir .dn ekleyip siliyordu.
   Gövde bir kez :has çapası sayıldığından sayfaya giren her öğe ~280 öğenin stilini yeniden hesaplatır: ölçüm (4× yavaş işlemci, 70 düşman) kare başına 40 ms.
   Artık öğe sayfaya girmez; ömrünü sprite'a bildirmek için bağlı görünür, remove() ile düşer. SET.dnGL12=false (sayılar DOM'da) eski yolu kullanır.
   Kapatma: ?c1012=0 */
const SADE1012=(()=>{
 const S={off:/[?&]c1012=0\b/.test(location.search),n:0};if(S.off||typeof LBL==='undefined'||!LBL)return S;
 const ek=LBL.appendChild,bagli={get(){return this._b1012;},configurable:true};
 const sil=function(){if(this._b1012)this._b1012=false;else Element.prototype.remove.call(this);};
 LBL.appendChild=function(el){if(!el||el.className!=='dn'||SET.dnGL12===false)return ek.apply(this,arguments);
  el._b1012=true;Object.defineProperty(el,'isConnected',bagli);el.remove=sil;S.n++;return el;};
 return S;
})();
