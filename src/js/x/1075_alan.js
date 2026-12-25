/* 1075 · Sakin alan efekti (Emre, 24 Ara: "her yerde patlama çatlama çok oluyor, %30 saydamlaştır").
   Alan patlamasının parçacık, duman ve parlaması ×ALAN03 opaklık (03_engine: telefon .7, masaüstü .5; ikisi de göze %30). Beceri biçimleri (773), alev/buz (267), Ateş Topu patlaması (456),
   Buz Halkası (458), Ezici (460) ve Deprem (461) çatlakları kendi dosyalarında aynı oranda kısıldı.
   Dokunulmayan: düşman uyarı halkaları, mermiler, şimşek gövdesi, küçük isabet parlaması (yarıçap < 1), ganimet parlaması, hasar, süre.
   Kare başına iş yok: opaklık doğuşta bir kez yazılır. Kapatma: SET.alan1075=false */
{
 const A=ALAN03;let ic=0,gan=0;
 const kis=(ps,a)=>{for(let k=a,n=0;k!==ps.i&&n<ps.n;k=(k+1)%ps.n,n++){ps.baseAlpha[k]*=A;ps.a[k]*=A;}};
 /* ömür boyu opaklığını kendi güncelleyen efekt: yalnız efektin yeni yazdığı değer kısılır, birikmez */
 const sar=f=>{const m=f.mesh&&f.mesh.material;if(!m||Array.isArray(m)||m.isShaderMaterial||!(m.opacity>=0))return;let w=m.opacity*=A;const u=f.upd;
  if(u)f.upd=function(o,k,dt){const r=u.call(this,o,k,dt);if(m.opacity!==w)w=m.opacity*=A;return r;};};
 const sakin=(fn,sart)=>function(){
  if(ic||gan||SET.alan1075===false||sart&&!sart.apply(null,arguments))return fn.apply(this,arguments);
  const a=PA.i,b=PN.i,son=fxl.length;ic=1;
  try{return fn.apply(this,arguments);}finally{ic=0;kis(PA,a);kis(PN,b);for(let i=son;i<fxl.length;i++)sar(fxl[i]);}};
 {const _f=fireBurst;fireBurst=sakin(_f);}
 {const _f=frostBurst;frostBurst=sakin(_f);}
 {const _f=elBurst;elBurst=sakin(_f);}
 {const _f=flashFx;flashFx=sakin(_f,(x,y,z,c,r)=>r>=1);}
 {const _d=dropItem;dropItem=function(){gan++;try{return _d.apply(this,arguments);}finally{gan--;}};}
}
