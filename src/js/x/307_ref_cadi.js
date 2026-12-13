/* 307 · Cadı. Yalnız kayıtlı üst gövde pozlarını yükleme anında işler.
   Satırlar: salımdan önce, hemen sonra ve garda dönerken. Birim: 0,01 rad.
   İlk/son gard, salım anahtarı, süre, ayaklar ve büyü verisi aynen kalır. */
{
 const fields=['aR','aL','aRz','aLz','chX','chY','chZ','hd'];
 function shape(key,load,cast,rest){
  const q=SKILLPOSE279.find('cadi',SKILLS[key]);
  if(!q||q.mode!=='pose'||q.keys!==ANIMS[q.id])return;
  const keys=q.keys,i=keys.findIndex(([t])=>Math.abs(t-q.cue)<1e-6);
  if(i<2||i+2>=keys.length-1)return;
  function offset(j,delta){
   const pose=keys[j][1];
   for(let f=0;f<fields.length;f++){
    const k=fields[f];pose[k]=(pose[k]||0)+delta[f]/100;
   }
  }
  offset(i-1,load);offset(i+1,cast);offset(keys.length-2,rest);
 }
 // C10: önce açık el, atış bitince odağı öteki kol devralır.
 shape('c_atestopu',[16,-19,-13,6,-6,9,4,4],[-17,16,-11,12,5,-6,-3,-3],[8,-17,2,7,2,-4,-2,-1]);
 // C09: iki yay dar bir düğümde buluşur. Zincirin sıçramalarında yeni atış yok.
 shape('c_zincir',[-5,-29,24,-10,5,-12,-6,-2],[-21,9,-18,6,-2,11,5,2],[13,-9,-6,4,-3,5,3,2]);
 // C02: eksene kapan, doğrultuyu koru, yardımcı eli önce çöz.
 shape('c_buzmizrak',[9,8,-22,18,-9,3,4,4],[-6,23,-3,-7,8,4,-1,-5],[-17,13,1,-6,5,-3,-1,-3]);
 // C05: alçaktan topla, öndeki omuzla duvarı yerden kaldır.
 shape('c_alevduvar',[10,21,5,8,11,-9,-3,-6],[-19,15,-13,6,-5,9,4,3],[-14,9,7,-8,-2,-8,-1,2]);
 // C04: dar bir çıkış, varışta ters omzun açılması.
 shape('c_isin',[14,-12,9,-11,7,13,-4,-4],[-14,19,-12,14,-4,-14,4,3],[12,-11,6,7,6,-9,3,-4]);
 // C06: toplandıktan sonra asayı enine yatır. Kökü döndürme.
 shape('c_kar',[25,8,-23,4,10,-12,-5,-6],[-16,23,-17,12,-6,14,4,4],[9,-18,-16,6,-4,9,3,3]);
 // C03: kürelerin çevresinde karşıt ve gecikmeli iki yay.
 shape('c_yorunge',[15,-22,-8,14,-7,-13,-3,4],[-23,19,-16,12,2,17,6,-2],[-11,15,2,-8,5,12,3,-3]);
 // C08: önce işaret, sonra alçak el geri gelir. Düşüşte ikinci hamle yok.
 shape('c_goktasi',[14,-26,8,-14,-4,9,5,3],[-35,10,-8,-5,6,-5,2,-6],[-12,15,-8,6,-3,-4,1,2]);
 // C07: nefesi topla, göğüs yetişirken öne uzan.
 shape('c_ejder',[-11,19,-17,8,-9,12,6,5],[-19,15,2,14,8,-8,-3,-4],[12,-7,6,10,4,5,-2,-2]);
 // C01: dışarıda kalan destek eli ve içte korunan odak.
 shape('c_buzkalkan',[12,-25,6,8,7,9,4,-5],[19,-17,5,13,8,-5,-4,-4],[7,-21,10,4,4,-6,1,-2]);
 // C05/C09: yukarıdan bastır, öteki kol dikilen kuleyi işaret etsin.
 shape('c_tesla',[-24,11,-12,16,-6,8,3,4],[9,-17,11,-5,8,-12,-4,-5],[14,-19,-4,-10,3,-9,-4,-1]);
 // C06/C09: karın çift kolundan farklı, tek yüksek iletken.
 shape('c_yildirim',[16,-16,-17,-7,7,9,2,-4],[-13,26,-11,16,-7,-12,-4,4],[-18,8,-5,11,-4,8,3,3]);
 // C04: göğse çapraz kilit, sonra çember bir taraftan çözülür.
 shape('c_sifir',[11,-13,14,-17,8,-9,-4,-4],[22,-23,13,3,-6,12,4,5],[20,-20,9,14,-3,9,3,2]);
}
