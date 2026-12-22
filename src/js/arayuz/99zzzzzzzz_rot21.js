/* ================= ROT21 · Dokunmatikte (Android) karakterin hedefler arasında fırıl fırıl dönmesi
   Masaüstünde nişanı fare belirler; dokunmatikte otomatik nişan zinciri çalışır (56_flow yapışkanlık → di15b öncelik).
   di15b'nin öncelik seçimi 3 birimden uzak yapışkan hedefi her vuruşta değiştirebiliyordu.
   Burada en dış katmanda tek bir yapışkan hedef tutulur: son hedef 1,5 sn içinde menzildeyse korunur; yalnız belirgin yakın (2,5 birim)
   ya da patron olan yeni hedefe geçilir. Oyuncunun açık seçimleri (fare, kumanda nişanı, kilit, yönlü atış) hiç değiştirilmez. ================= */
const ROT21={e:null,t:0};
function rotOk21(o){return o&&!o.dead&&!o.ally&&o.rig&&o.rig.root&&o.rig.root.visible&&Z&&Z.enemies.indexOf(o)>=0;}
{const _at=aimTarget;aimTarget=function(range){const r=_at.apply(this,arguments);try{
  if((INP.mouse&&INP.mAim)||INP.padAim||(INP.lockE&&!INP.lockE.dead)||(typeof AIMO!=='undefined'&&AIMO.fire))return r;
  const now=performance.now(),o=ROT21.e;
  if(rotOk21(o)&&now-ROT21.t<1500&&(!r||r.e!==o)){const od=dist(o.x,o.z,P.x,P.z);if(od<=(range||8)*1.15){const n=r&&r.e,nd=n?dist(n.x,n.z,P.x,P.z):1e9;
    if(!(n&&((n.boss&&!o.boss)||nd<od-2.5))){ROT21.t=now;return{x:o.x,z:o.z,e:o};}}}
  if(r&&r.e){ROT21.e=r.e;ROT21.t=now;}}catch(e){}return r;};}
