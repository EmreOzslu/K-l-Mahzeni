/* 1119 · 'panel' olayı: pencere çizildikten sonra tepki verenler için tek sarmalayıcı. 626 ve 1093–1102'nin on bir ayrı renderPanel halkası buraya bağlandı;
   sıraları eski zincirdeki gibidir (kayıt sırası). Yeni sekme ya da düğme ekleyecek modül: ON.add('panel',()=>{…},0,'kimlik') */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);ON.emit('panel');return r;};}
