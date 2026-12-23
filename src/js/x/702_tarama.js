/* 702 · Birleştirme taraması: 17'nin 2,5 saniyede bir yaptığı tam sahne taraması (kasabada ~13 ms) yalnız sahneye yeni kök parça
   eklendiyse çalışır. Kat girişindeki taramalar aynen kalır. Web paketi bu taramayı zaten kaldırır; bu, kaynak ve Android içindir.
   (99zzzzzzz_fps17.js metni paketleyici çapasıdır, bu yüzden dışarıdan sarılır.) Kapatma: ?c702=0 */
if(!/[?&]c702=0\b/.test(location.search)&&typeof dec17==='function'){const _d=dec17;let z0=null,n0=-1,t0=0;
 dec17=function(z){if(!z||!z.group)return _d.apply(this,arguments);
  const n=z.group.children.length-(z.decals?z.decals.length:0),t=performance.now();
  if(z===z0&&n<=n0&&t-t0>9000&&t-t0<40000){n0=n;return;}
  if(z!==z0||t-t0>=40000)t0=t;z0=z;n0=n;return _d.apply(this,arguments);};}
