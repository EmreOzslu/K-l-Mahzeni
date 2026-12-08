/* ================= ROT21 · Dokunmatikte (Android) karakterin hedefler arasında fırıl fırıl dönmesi
   Masaüstünde nişanı fare belirler; dokunmatikte otomatik nişan zinciri çalışır (56_flow yapışkanlık → di15b öncelik → mobil oto-savaş).
   di15b'nin öncelik seçimi 3 birimden uzak yapışkan hedefi her vuruşta değiştirebiliyordu; oto-savaşın au9Pick seçicisinde yapışkanlık yoktu.
   Burada en dış katmanda tek bir yapışkan hedef tutulur: son hedef 1,5 sn içinde menzildeyse korunur; yalnız belirgin yakın (2,5 birim)
   ya da patron olan yeni hedefe geçilir. Oyuncunun açık seçimleri (fare, kumanda nişanı, kilit, yönlü atış) hiç değiştirilmez. ================= */
const ROT21={e:null,t:0,au:null,aut:0};
function rotOk21(o){return o&&!o.dead&&!o.ally&&o.rig&&o.rig.root&&o.rig.root.visible&&Z&&Z.enemies.indexOf(o)>=0;}
{const _at=aimTarget;aimTarget=function(range){const r=_at.apply(this,arguments);try{
  if((INP.mouse&&INP.mAim)||INP.padAim||(INP.lockE&&!INP.lockE.dead)||(typeof AIMO!=='undefined'&&AIMO.fire)||(typeof AU9!=='undefined'&&AU9.aim))return r;
  const now=performance.now(),o=ROT21.e;
  if(rotOk21(o)&&now-ROT21.t<1500&&(!r||r.e!==o)){const od=dist(o.x,o.z,P.x,P.z);if(od<=(range||8)*1.15){const n=r&&r.e,nd=n?dist(n.x,n.z,P.x,P.z):1e9;
    if(!(n&&((n.boss&&!o.boss)||nd<od-2.5))){ROT21.t=now;return{x:o.x,z:o.z,e:o};}}}
  if(r&&r.e){ROT21.e=r.e;ROT21.t=now;}}catch(e){}return r;};}
{const _p=au9Pick;au9Pick=function(L){const b=_p.apply(this,arguments);try{const now=performance.now(),o=ROT21.au;
  if(b!==o&&rotOk21(o)&&now-ROT21.aut<2000){const it=L.find(x=>x[0]===o);if(it&&it[1]<=9){const nd=b?dist(b.x,b.z,P.x,P.z):1e9;if(!(b&&((b.boss&&!o.boss)||nd<it[1]-2.5))){ROT21.aut=now;return o;}}}
  if(b){ROT21.au=b;ROT21.aut=now;}}catch(e){}return b;};}
