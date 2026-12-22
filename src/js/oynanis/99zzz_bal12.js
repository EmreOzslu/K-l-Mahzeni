/* ================= Alfa 1.2 · Denge düzeltmeleri (denetim betiğiyle ölçüldü)
   1) Bölge testere dişi: her bölgenin (50 kat) içinde derinlik 1,022^(kat-1) × (25. kattan sonra 1+0,1·(kat-25)) birikip 50. katta ×10'a çıkıyor,
      sonraki bölgenin 1. katında ×1'e düşüyordu (ölçüm: 45. kat ort. düşman canı 7221 → 60. kat 879). Artık genel kat sayısına bağlı, kesintisiz ve monoton:
      bölge başına ×1,6 taban, bölge içinde en çok ×1,6 (sonraki bölgenin başlangıcına eşit)'e yumuşak artış. Patron katları eskisi gibi (patron dengesi korunur).
   2) Haftalık/uber ve diğer sistemlerin ortak yardımcıları ================= */
function oldDepth12(ff){return Math.pow(1.022,ff-1)*(ff>25?1+.1*(ff-25):1);}
function newDepth12(f){const act=floorAct(f),ff=floorFF(f);return Math.pow(1.6,act)*(1+.6*smooth(clamp((ff-1)/49,0,1)));}
{const _zm=zoneMul;zoneMul=function(z){const m=_zm.apply(this,arguments);try{if(m&&typeof m==='object'&&z&&realFloor(z)&&!z.boss&&z.ff>0&&z.floor>0&&!z.world){
  const n=newDepth12(z.floor),od=Math.pow(1.022,z.ff-1),o=od;/* denge-15 · 14: 20_mid'in +%10/kat çarpanı artık sıradan katlara girmiyor, burada bölmek de gerekmiyor */const odm=Math.pow(od,.62);
  m.hp*=n/o;m.dmg*=Math.pow(n,.7)/odm;}}catch(e){}return m;};}
