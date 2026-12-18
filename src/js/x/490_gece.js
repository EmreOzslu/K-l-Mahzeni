/* ================= 490 · Gece turu 1: iyileştirme, hata temizliği, kolaylık =================
 Emre'nin gece döngüsü isteği (14 Ara). Her madde ayrı bayrakla kapanır; hepsi birden SET.gece490=false.
 O1 Kumanda okuma önbelleği: padGet karede ~12 kez navigator.getGamepads() çağırıyordu (kumanda takılı değilken de).
    Aynı kare içinde (4 ms) ilk sonucu döndürür. Kenar algılama ayrı durumda tutulduğu için davranış aynı. SET.pad490=false kapatır.
 Kare başına yeni iş yok; sarmalayıcılar sıcak fonksiyonlara değil. Cihazda ölçülmedi. ================= */
const G490={get on(){return !(typeof SET!=='undefined'&&SET&&SET.gece490===false);},f(k){return this.on&&!(SET&&SET[k]===false);}};
/* O1 · padGet kare önbelleği */
if(typeof padGet==='function'){const _pg=padGet;let t=-1,v=null;
 padGet=function(){if(!G490.f('pad490'))return _pg.apply(this,arguments);const n=performance.now();if(n-t<4&&n>=t)return v;t=n;v=_pg.apply(this,arguments);return v;};
 addEventListener('gamepadconnected',()=>{t=-1;});addEventListener('gamepaddisconnected',()=>{t=-1;});}
/* K1 · Kat çıkışında sonraki katın ganimet payı (V8-08 kalanı): "Alt kata in" yazısı, derinlik serisi sürerse ne kazanılacağını söyler.
   Yalnız 267 derinlik serisi açıkken ve yazı hâlâ özgün haldeyken değişir. SET.kapi490=false kapatır. */
ON.add('floor',()=>{try{if(!G490.f('kapi490')||typeof bonus267!=='function'||typeof on267!=='function'||!on267()||!Z||!Z.inter)return;
 const nx=bonus267((DRN267.seri||0)+1);if(nx<=0)return;
 for(const it of Z.inter)if(it&&it.kind==='portal'&&it.pk==='exit'&&(it.label==='Alt kata in'||it._l490)){it._l490=1;it.label=T16(`Alt kata in · ganimet +%${nx}`,`Descend · loot +${nx}%`);}
}catch(e){}},-5,'kapi490');
