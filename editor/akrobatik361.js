/* Original fantasy blocking, playable only as a visual rehearsal.
   The game's named locomotion reel supplies all lower-body samples.
   References are pointers for silhouette/tempo, not copied trajectories. */
'use strict';
window.KMAkrobatik361=(()=>{
 const rows=[
 ['sovalye','agir_inis','Ağır iniş · omuzlar yere oturur','dash',1.08,'Female1_C20_RunToJumpToWalk','Kül Hamlesi’nin iniş adayı; havadaki açık göğüs, yere değince kapanır.',[
 [.21,.18,[-16,4,4],[-20,11,14,23],[-18,-8,-14,20],[12,-4,-2]],[.52,.56,[24,-7,5],[23,-7,17,33],[21,7,-14,31],[-15,6,-2]],[.78,.83,[12,-3,-3],[9,2,9,20],[6,-6,-9,22],[-6,3,3]]]],
 ['sovalye','yuvarlan_gard','Yuvarlanış · geniş gardla çıkış','roll',.98,'Male1_C26_RunToCrouch','Yuvarlanışta göğüs kapanır; çıkışta ön omuz gardı açar.',[
 [.16,.18,[17,8,4],[-13,12,1,32],[-23,-7,-17,39],[-11,-4,-2]],[.43,.49,[10,15,-10],[2,-12,11,30],[-12,11,-10,40],[-7,-11,6]],[.77,.81,[-10,-13,8],[14,12,19,7],[-5,-7,-16,18],[9,11,-4]]]],
 ['bekci','agir_savrul','Yan sıçrayış · ağırlığı frenle','evade_l',.96,'style_Heavyset_SR','Yan hareketten sonra gövde ve baş ayrı fren yapar.',[
 [.18,.14,[-6,12,10],[-8,-12,21,21],[-23,11,-17,12],[5,-9,-7]],[.47,.53,[18,-15,-14],[20,12,16,34],[-13,-8,-9,29],[-10,10,8]],[.76,.82,[8,8,-4],[-9,-7,12,20],[12,3,-15,16],[-2,-7,4]]]],
 ['bekci','alis_birak','Girdap çıkışı · gerilimi sırayla bırak','turn_r',1.07,'style_Balance_SR','Gövde dönmeye devam ederken bakış yeni yönü bulur.',[
 [.21,.19,[9,-19,-9],[-24,13,20,22],[-10,-9,-22,27],[-3,18,5]],[.49,.56,[-9,20,13],[14,-13,25,18],[20,11,-18,13],[8,-19,-7]],[.79,.83,[12,6,3],[0,5,14,26],[-12,-11,-15,31],[-8,-5,-2]]]],
 ['avci','sekme_topar','Yana sekme · havada daral','evade_r',.81,'Female1_C19_RunToHopToWalk','Avcı alçak ve dar bir siluetle yön değiştirip görsel gardına döner.',[
 [.18,.15,[12,10,-11],[-18,5,10,24],[-14,-5,-16,27],[-4,-9,8]],[.44,.48,[-11,-17,15],[9,-11,21,19],[-22,14,-18,9],[10,17,-13]],[.73,.82,[16,7,-5],[14,-5,7,25],[8,7,-8,24],[-9,-7,3]]]],
 ['avci','kalkis_golge','Alçak kalkış · gölgede hızlan','start',.76,'Female1_C27_CrouchToRun1','Baş ilk yönü bulur; kalkışa göğüs ve omuzlar sırayla katılır.',[
 [.17,.16,[20,-9,4],[-14,6,5,34],[-16,-8,-14,19],[-5,12,-2]],[.39,.49,[25,12,-7],[12,-11,11,25],[-24,10,-20,14],[-11,-12,5]],[.70,.80,[9,-13,8],[-15,9,13,13],[15,-8,-14,24],[3,10,-5]]]],
 ['arbalet','yan_inis_yuk','Yüklü iniş · kompakt yaylan','evade_l',1.00,'Male2_C19_RunToJumpToWalk','Ani yön değişiminde eller gövdeye yakın; inişte ağırlık yukarı sıçramaz.',[
 [.21,.19,[9,8,-6],[-16,-10,3,37],[-18,12,-3,35],[5,-7,2]],[.50,.56,[25,-7,12],[20,5,12,32],[16,-5,-13,31],[-11,9,-7]],[.79,.87,[13,0,-7],[3,6,4,22],[0,-6,-5,23],[-4,0,4]]]],
 ['arbalet','geri_toplan','Geri hareket · ağır silueti topla','back',.92,'style_Heavyset_BR','Geri giderken omuzlar dışarı açılmaz; kontrollü duruş hazırlığı.',[
 [.18,.16,[-10,5,-5],[-13,-9,8,36],[-19,7,-6,32],[8,-5,3]],[.44,.51,[6,-12,9],[10,14,2,40],[3,-13,-6,39],[-3,11,-5]],[.75,.80,[13,4,-4],[-5,-5,6,23],[-10,6,-12,19],[-7,-3,3]]]],
 ['rahibe','sirik_inis','Kartal İnişi · dengede kapanış','dash',1.10,'Male1_C20_Run2Jump2Walk','Göğüs havada açılır; yere doğru iki omuz bir eksene kapanır.',[
 [.23,.2,[-17,-8,8],[-22,10,15,19],[-25,-8,-14,20],[16,8,-5]],[.52,.56,[26,9,-7],[24,-12,6,31],[29,12,-7,29],[-15,-10,4]],[.80,.84,[13,2,2],[2,5,12,24],[7,-4,-10,20],[-5,-1,-1]]]],
 ['rahibe','donus_adim','Dönüş adımı · baş hedefe döner','turn_l',.87,'style_Balance_SW','Baş hareket yönünü erken bulur; kalça ve göğüs baz klibin dengesinde kalır.',[
 [.20,.16,[4,18,10],[-11,-9,20,21],[-9,13,-12,27],[-4,-21,-8]],[.46,.51,[15,-24,-8],[19,16,12,18],[23,-15,-11,21],[-10,22,6]],[.77,.80,[-5,-10,3],[-6,7,9,23],[-7,-8,-12,15],[5,8,-2]]]],
 ['dansci','yanki_sekme','Yankı sekmesi · kontra denge','evade_r',.80,'accad_cartwheel','Çember kaydından yalnız sağ-sol ağırlık fikri; çemberin açısı kopyalanmaz.',[
 [.20,.17,[-8,15,-13],[-21,-12,29,18],[-15,11,-21,16],[6,-13,8]],[.47,.52,[13,-23,17],[19,17,15,24],[-23,-16,-20,21],[-9,19,-10]],[.73,.87,[6,13,-9],[2,-8,24,16],[17,12,-12,10],[-4,-12,6]]]],
 ['dansci','ay_kanat','Yumuşak iniş · iki kol ayrı kapanır','roll',.86,'accad_handspring','El üstü kayıttan yalnız toplanıp açılma ritmi; takla kopyası değildir.',[
 [.16,.17,[16,-12,10],[-16,15,12,37],[-25,-12,-11,21],[-9,11,-7]],[.46,.49,[-10,17,-16],[19,-12,24,10],[-11,10,-24,30],[8,-14,11]],[.75,.79,[10,7,4],[-17,8,16,23],[23,-9,-10,15],[-9,-4,-1]]]],
 ['cadi','isik_kayis','Işınlanma çıkışı · alçak kayış','evade_l',.91,'style_GracefulArms_SR','Büyü sona ererken gerideki omuz takip eder, gövde küçük bir yay çizer.',[
 [.23,.18,[12,-8,13],[-12,12,13,28],[-23,-7,-26,18],[-5,9,-8]],[.50,.53,[-9,21,-15],[18,-15,24,14],[-17,10,-18,30],[7,-17,10]],[.78,.83,[15,-6,-3],[6,8,4,28],[15,-7,-15,20],[-9,6,3]]]],
 ['cadi','firtina_donus','Fırtına adımı · havayı söndür','turn_r',1.02,'Female1_B27_SkipToWalk1','Baş ve serbest kol dönüş bittiğinde gecikerek sakinleşir.',[
 [.18,.16,[-11,-13,-8],[-26,11,28,17],[-12,-10,-19,25],[10,13,6]],[.49,.54,[9,19,8],[11,-14,19,29],[21,17,-25,12],[-4,-19,-6]],[.75,.82,[5,-10,5],[-12,8,15,16],[-4,-12,-14,23],[-3,11,-3]]]],
 ['rahip','toparlan_golge','Gölgeden doğrul · ağır omuz','recover',1.31,'Male2_A10_LieToCrouch','Zemin sonrası baş kalkışı erken, diğer omuz ağır ve yavaş gelir.',[
 [.26,.22,[22,-11,-8],[17,12,13,28],[-15,-7,-17,26],[-11,10,6]],[.57,.56,[7,16,9],[-26,-14,19,28],[12,13,-24,15],[10,-12,-6]],[.86,.88,[-8,-4,2],[-11,6,12,17],[-7,-8,-11,21],[4,5,-1]]]],
 ['rahip','ayak_cekil','Alçak geri kaçış · örtülü siluet','back',1.04,'style_Crouched_BR','Lanet sonrası geri çıkış; kollar kapanırken baş bakışını korur.',[
 [.22,.17,[11,12,-7],[-19,-10,14,38],[-16,11,-14,31],[-2,-10,4]],[.52,.57,[22,-13,9],[22,12,5,29],[10,-12,-11,40],[-12,12,-4]],[.81,.85,[6,-3,3],[-8,5,8,22],[-12,-5,-14,20],[-4,3,-2]]]]
 ];
 const byClass=new Map(), map=new Map();
 for(const [c,key,ad,clip,sn,reference,why,accents] of rows){
  const id='acro_'+key, beats=[[0,0],...accents,[1,1]].map(([p,at,ch=[],r=[],l=[],h=[]])=>[p,clip,at,[0,0,0,...ch],r,l,h]);
  const m={id,c,ad,clip,sn,reference,why,beats,loop:false,study:true,category:'Akrobatik Dövüş',skill:'Hibrit prova'};
  if(!byClass.has(c))byClass.set(c,[]);byClass.get(c).push(m);map.set(id,m);
 }
 return {items:c=>byClass.get(c)||[],get:(id,c)=>map.get(id)?.c===c?map.get(id):null};
})();
