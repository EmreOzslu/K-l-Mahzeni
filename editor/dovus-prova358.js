/* 358: original fantasy animation studies; no recorded weapon motions.
   Each row describes a game event and three authored anatomical silhouettes.
   [time, source time, chest, right arm/elbow, left arm/elbow, head], degrees.
   Base lower-body track is never changed in the workshop comparison. */
'use strict';
window.KMBattleStudies358=(()=>{
 const rows=[
 // Kül Şövalyesi
 ['sovalye','s_nara','Savaş Narası · nefes ve göğüs','alert',1.06,'Destek','Göğüs açılır; baş ve omuzlar nefesi farklı anlarda bırakır.',[
 [.20,.19,[-9,-6,2],[-6,1,6,23],[-5,0,-8,24],[12,2,1]],
 [.43,.51,[-14,3,-3],[16,-4,16,4],[12,6,-18,7],[-5,-1,2]],
 [.71,.75,[6,-2,1],[8,6,5,12],[6,-6,-5,15],[-6,0,-1]]]],
 ['sovalye','s_kalkan','Kalkan Hücumu · örtülü çıkış','dash',.85,'Yakın dövüş','Kalkan tarafı önce kapanır; baş kenardan görünür.',[
 [.17,.12,[9,-12,7],[-10,6,8,15],[-20,4,-20,44],[3,17,-7]],
 [.39,.48,[24,-10,12],[-6,1,9,12],[16,-8,-14,29],[-9,7,-6]],
 [.76,.79,[4,8,-4],[8,-9,7,13],[-7,2,-10,20],[3,-7,3]]]],
 ['sovalye','s_kasirga','Kasırga · dönüşten çıkış','turn_r',.94,'Hareket','Dönüşten sonra baş hedefi yakalar, ağırlık taşıyan gövde ancak sonra toparlanır.',[
 [.24,.18,[5,-15,-9],[-9,18,-11,11],[-11,-11,12,16],[-2,17,5]],
 [.52,.57,[14,21,10],[17,-19,10,26],[20,10,-8,25],[-8,-24,-3]],
 [.83,.85,[6,13,5],[-5,-12,10,14],[-8,13,-6,21],[-3,-10,-4]]]],
 ['sovalye','s_kiyamet','Kül Kıyameti · gökten yere işaret','sig_b',1.28,'Büyü','Yukarıdaki bakışla başlar, zemine kapanan uzun bir hareketle biter.',[
 [.29,.16,[-17,8,-7],[-26,16,22,16],[-19,-12,-19,23],[21,-8,6]],
 [.57,.58,[26,-3,8],[28,-13,13,19],[22,14,-9,25],[-18,7,-5]],
 [.81,.81,[14,0,5],[5,7,6,24],[-9,-6,-8,27],[-7,0,-3]]]],
 // Zincir Bekçisi
 ['bekci','z_cek','Kanca Çekişi · karşı ağırlık','counter',1.02,'Yakın dövüş','Çeken kol arkaya gelirken diğer omuz önde denge kurar.',[
 [.20,.17,[10,-14,-7],[-17,6,7,12],[-12,-11,-15,31],[2,15,6]],
 [.51,.55,[-13,25,11],[-24,-15,19,42],[18,8,-21,7],[6,-22,-7]],
 [.76,.81,[-2,11,5],[-7,6,7,28],[-8,-7,-9,16],[-3,-8,-2]]]],
 ['bekci','z_ceken','Çeken Girdap · çapraz toplama','sig_b',1.10,'Alan kontrolü','Dönecekmiş gibi açılır, iki omuz merkeze gelirken boyun geç toparlanır.',[
 [.23,.21,[-5,12,-13],[-19,-12,24,15],[-8,13,-28,10],[5,-9,8]],
 [.59,.56,[21,-11,6],[17,14,-9,38],[11,-20,8,33],[-12,10,-4]],
 [.82,.83,[11,-4,4],[-3,9,5,24],[-9,-4,-9,16],[-3,6,-2]]]],
 ['bekci','z_duvar','Zincir Duvarı · iki yükseklik','heavy',1.19,'Alan kontrolü','Gövde sabit yöne çökerken sağ ve sol kol farklı yüksekliklerde hattı kurar.',[
 [.19,.25,[-15,-5,5],[-27,7,11,16],[-14,-9,-9,17],[12,7,-2]],
 [.45,.51,[25,3,7],[29,-6,14,19],[-5,9,-21,30],[-9,-5,2]],
 [.79,.85,[6,-8,-2],[6,10,12,21],[21,-12,-16,13],[2,9,-4]]]],
 ['bekci','z_zirh','Zincir Zırh · omuzları kapat','guard',.99,'Destek','Arkadan gelen kollar dirsekleri içeride taşıyarak ağır, dar bir siluet kurar.',[
 [.21,.17,[-8,5,8],[-17,-13,18,11],[-8,12,-19,13],[7,2,-5]],
 [.56,.52,[11,-4,2],[8,15,-8,43],[10,-15,6,38],[-9,2,2]],
 [.86,.85,[3,2,-2],[0,6,3,16],[-7,-6,-4,16],[-2,0,0]]]],
 // Gölge Avcısı
 ['avci','a_yagmur','Ok Yağmuru · yukarı bakan siluet','sig_a',1.04,'Menzilli','Bakış yayı önce yukarı taşır, gövde salımdan sonra dengelenir.',[
 [.22,.17,[-10,10,8],[-16,-7,12,26],[-24,12,-18,6],[14,-8,-5]],
 [.56,.55,[-15,19,13],[-6,-16,18,34],[-31,4,-19,10],[22,-17,-8]],
 [.80,.79,[5,-8,-5],[14,10,6,17],[-7,12,-11,16],[-5,9,4]]]],
 ['avci','a_bicak','Bıçak Savurma · iki farklı kesik','light_b',.82,'Yakın dövüş','Biri alçak, öteki yüksek; ikinci vuruşta gövde diğer yöne kapanır.',[
 [.19,.20,[7,-16,10],[-13,11,12,20],[-23,-13,-18,14],[0,11,-5]],
 [.43,.48,[13,20,-8],[15,-18,4,13],[-8,12,-3,23],[-7,-14,4]],
 [.69,.70,[-6,-14,12],[-10,18,14,23],[21,-13,-16,6],[6,11,-9]]]],
 ['avci','a_tuzak','Diken Tuzağı · alçak yerleştiriş','sig_b',1.19,'Alan kontrolü','Bir kol zemine inerken serbest kol karşı ağırlık verir; bakış erken kalkar.',[
 [.24,.23,[14,5,-11],[-11,1,8,20],[-14,-9,-18,12],[-10,-6,6]],
 [.56,.62,[26,13,-14],[24,-8,15,28],[-20,4,-23,29],[-19,-10,6]],
 [.81,.82,[15,-8,-5],[10,10,10,23],[-5,-12,-14,15],[10,11,1]]]],
 ['avci','a_golge','Gölge Adımı · dar geçiş','evade_l',.77,'Hareket','Omuzlar daralır, hareket yönünü baş önden işaretler ve üst gövde alçakta çıkar.',[
 [.18,.21,[13,-20,7],[-20,10,4,19],[-15,-13,-7,18],[-4,18,-3]],
 [.47,.58,[23,14,-12],[16,-12,12,33],[0,11,-13,26],[-9,-6,8]],
 [.76,.85,[9,6,-6],[-9,4,9,12],[-6,-8,-12,10],[1,-10,4]]]],
 // Demir Arbaletçi
 ['arbalet','b_sacma','Saçma Atış · kısa geri tepme','light_b',.72,'Menzilli','Tek darbe göğüste okunur; baş ikinci kez sıçramaz.',[
 [.18,.19,[10,5,2],[-13,3,8,21],[-20,-6,-14,18],[5,-4,0]],
 [.44,.48,[-14,-9,-5],[-26,9,16,28],[-27,-13,-16,29],[8,6,3]],
 [.67,.70,[7,5,4],[6,-5,10,22],[7,5,-13,23],[-7,-6,-2]]]],
 ['arbalet','b_taret','Arbalet Tareti · zemine bırak','sig_b',1.10,'Alan kontrolü','İki taraf yükü önce ortak taşır; bırakıştan sonra bir el erken ayrılır.',[
 [.19,.16,[-9,9,-4],[-15,8,13,37],[-21,-6,-10,38],[7,0,2]],
 [.52,.56,[27,-3,5],[28,-10,9,19],[21,11,-12,21],[-19,1,-2]],
 [.79,.81,[14,12,-9],[-10,12,16,26],[12,-8,-13,10],[-4,-10,6]]]],
 ['arbalet','b_yagmur','Cıvata Yağmuru · yüksek taşıma','sig_a',1.12,'Menzilli','Yukarı taşıyan iki kol birlikte uzar, tepkinin ekseni dikey okunur.',[
 [.24,.28,[-11,2,-8],[-23,5,14,21],[-24,-6,-12,24],[12,-3,5]],
 [.51,.53,[-22,-4,-7],[-33,-3,11,27],[-34,5,-10,30],[20,4,4]],
 [.75,.81,[-6,3,-4],[-17,5,9,12],[-18,-7,-9,14],[-3,-4,2]]]],
 ['arbalet','b_isaret','Sökücü İşaret · tek kol emir','alert',.83,'Destek','Tek kol ilerlerken ikinci kol ekipmanı gövdeye yakın taşır.',[
 [.19,.18,[3,12,2],[-10,-14,15,29],[-13,12,-9,27],[1,-9,1]],
 [.44,.55,[14,-15,6],[25,14,6,10],[-16,-8,-12,32],[-8,12,-4]],
 [.73,.79,[7,-7,3],[9,8,10,26],[-10,-5,-14,23],[-4,5,-2]]]],
 // Kül Mızrakçısı
 ['rahibe','m_sicrama','Kartal Sıçrayışı · iniş gerginliği','dash',1.13,'Hareket','Göğüs havada açılır, inişte iki omuz aynı eksende yumuşar.',[
 [.22,.18,[-14,7,10],[-20,9,10,14],[-21,-8,-12,17],[9,-5,-5]],
 [.57,.65,[28,-3,-7],[23,-7,17,26],[25,9,-14,22],[-14,4,4]],
 [.83,.88,[15,6,2],[11,5,9,23],[9,-6,-14,22],[-7,-3,-1]]]],
 ['rahibe','m_yagmur','Mızrak Yağmuru · çağırış','sig_b',1.22,'Büyü','Ufka değil yukarıya çağırır; omuzlar asimetrik yükselir.',[
 [.23,.21,[-8,-9,-12],[-19,14,18,25],[-9,-11,-10,12],[14,7,8]],
 [.55,.51,[-17,13,10],[-34,-8,9,11],[-18,12,-22,30],[22,-8,-5]],
 [.81,.84,[5,4,-5],[8,6,7,21],[-12,-6,-15,24],[-6,-4,3]]]],
 ['rahibe','m_sancak','Sancak Dik · bastır, bırak','heavy',1.17,'Alan kontrolü','Dikey girişten sonra kollar yükü bırakır, göğüs geç kalkar.',[
 [.22,.18,[-8,-3,6],[-19,8,13,23],[-24,-9,-14,26],[10,2,-2]],
 [.52,.57,[25,3,-3],[24,-8,9,30],[25,7,-10,28],[-10,-1,3]],
 [.83,.82,[17,8,-7],[-10,9,18,15],[4,-11,-17,17],[2,-8,5]]]],
 ['rahibe','m_hucum','Falanks Hücumu · iki yan dengede','light_a',.89,'Yakın dövüş','Baş ve göğüs hedefte, iki taraf birbirinden kopmadan yükü öne taşır.',[
 [.18,.18,[7,-10,7],[-14,8,7,29],[-17,-8,-9,27],[6,7,-3]],
 [.42,.52,[24,8,-5],[18,-10,4,13],[20,9,-5,14],[-10,-7,3]],
 [.72,.78,[10,2,-1],[1,3,8,19],[-3,-5,-10,21],[1,-4,1]]]],
 // Ayna Dansçısı
 ['dansci','y_bicak','Yansıma Bıçakları · eksen açılışı','sig_b',1.03,'Büyü','Omuzlar yanlara açılır, iki dirsek farklı anda kapanır.',[
 [.22,.19,[8,13,9],[-17,-10,15,35],[-21,12,-13,39],[-3,-13,-4]],
 [.51,.55,[-10,-9,-8],[14,15,26,7],[11,-17,-27,12],[9,7,6]],
 [.75,.79,[6,11,3],[4,8,24,24],[-8,-9,-12,16],[-4,-10,-2]]]],
 ['dansci','y_kesik_kisa','Hilal Kesiği · ilk kısa karşılaşma','light_a',.65,'Yakın dövüş','İlk vuruşun tek önderi var; bitirişteki iki ritmi kullanmaz.',[
 [.17,.14,[3,-12,9],[-16,11,16,25],[-7,-13,-10,12],[1,7,-5]],
 [.39,.49,[13,16,-9],[23,-13,5,11],[-5,8,-17,25],[-8,-12,5]],
 [.63,.83,[6,6,-3],[1,6,9,30],[-14,-5,-12,22],[-2,-5,2]]]],
 ['dansci','y_ayna_cikis','Ayna Adımı · yansımadan çıkış','stop',.89,'Hareket','Dönüş provası değil: donuk başlangıçtan sonra baş ve omuzlar sırayla görünür.',[
 [.19,.24,[18,18,12],[-19,14,20,32],[-18,-10,-18,27],[-13,-7,-7]],
 [.46,.52,[-5,-18,-10],[10,-18,27,11],[13,16,-24,18],[10,18,7]],
 [.76,.81,[5,-6,3],[-5,10,7,14],[-10,-3,-10,23],[-3,5,-2]]]],
 ['dansci','y_blok','Ayna Dansçısı · çapraz savuşturma','block',.78,'Savunma','Çapraz kollar kısa süre yüzü örter; çıkış tek omuzdan açılır.',[
 [.16,.20,[9,-14,6],[-21,16,-6,38],[-24,-17,5,39],[2,9,-3]],
 [.41,.47,[16,9,-7],[-11,-13,-2,44],[-14,16,1,42],[-13,-7,5]],
 [.68,.76,[-6,11,9],[14,8,22,10],[-12,-9,-15,29],[7,-8,-6]]]],
 // Fırtına Cadısı
 ['cadi','c_atestopu','Ateş Topu · ovuşturan iki el','sig_a',.95,'Büyü','Yuvarlak, kapalı bir hazırlık ve tek yöne itilen açık siluet.',[
 [.24,.18,[10,-9,3],[-25,16,6,42],[-23,-15,-8,39],[-8,6,-1]],
 [.51,.52,[17,11,-7],[24,-13,17,14],[19,12,-15,18],[-10,-9,4]],
 [.76,.78,[2,5,4],[-4,4,9,25],[-12,-4,-10,27],[6,-5,-2]]]],
 ['cadi','c_zincir','Zincir Şimşek · iki yöne çağrı','light_c',1.03,'Büyü','Bakış ikinci yöne atlar; diğer omuz hareketin yankısını alır.',[
 [.20,.16,[-6,-15,-11],[-24,16,23,25],[-10,-8,-11,26],[2,19,7]],
 [.44,.45,[9,22,12],[19,-20,24,12],[-9,14,-19,28],[-6,-21,-8]],
 [.69,.76,[4,-19,-10],[5,14,9,24],[19,-15,-23,15],[8,20,7]]]],
 ['cadi','c_alevduvar','Alev Duvarı · çizerek kaldır','sig_b',1.16,'Alan kontrolü','Bir el zemini işaretlerken diğeri dik bir perdeyi yukarı çağırır.',[
 [.23,.20,[18,6,-7],[20,8,18,30],[-14,-10,-16,23],[-10,-6,4]],
 [.54,.60,[-17,-4,12],[-32,8,24,18],[14,11,-17,23],[18,4,-8]],
 [.83,.84,[0,10,3],[-15,-5,17,21],[-4,6,-12,15],[-3,-9,-3]]]],
 ['cadi','c_buzkalkan','Buz Kalkanı · omuzda kapanış','guard',1.12,'Savunma','Önce geniş olan kollar, serin ve kapalı bir koruyucu poza kilitlenir.',[
 [.22,.23,[-8,6,3],[-12,-13,25,14],[-15,12,-26,18],[6,-2,0]],
 [.48,.53,[14,-4,5],[-20,15,0,43],[-19,-18,0,42],[-11,4,-3]],
 [.80,.84,[7,3,1],[-4,5,12,24],[-9,-3,-13,22],[-3,0,1]]]],
 // Kan Rahibi
 ['rahip','r_golem','Kan Golemi · kalkış çağrısı','sig_b',1.30,'Çağırma','Kollar yükselirken göğüs gecikerek doğrulur; ses ve varlık bu provada yok.',[
 [.28,.23,[22,5,7],[16,12,15,12],[12,-14,-18,19],[-16,-3,-4]],
 [.61,.60,[-13,-4,-9],[-29,9,25,29],[-27,-8,-27,33],[11,5,4]],
 [.85,.87,[-4,4,6],[-16,-4,17,20],[-18,5,-19,22],[3,-3,-3]]]],
 ['rahip','r_hasat','Ruh Hasadı · çekişe kapanış','heavy',1.09,'Yakın dövüş','Dışarı savurma değil: geniş başlayıp göğse doğru ağır şekilde yaklaşır.',[
 [.24,.20,[-10,18,-12],[-19,-14,22,15],[-22,14,-18,20],[7,-14,6]],
 [.53,.58,[24,-19,9],[19,21,3,35],[17,-19,-4,32],[-15,14,-5]],
 [.82,.86,[11,-8,3],[7,9,6,21],[8,-9,-12,18],[-6,7,-2]]]],
 ['rahip','r_hapis','Kemik Hapishanesi · iki perdeyi kapat','sig_a',1.22,'Alan kontrolü','Kollar bir çerçeve açar; kısa, asimetrik kapanış hareketi alanı sınırlar.',[
 [.24,.21,[-10,-11,-7],[-23,4,25,15],[-20,-1,-22,16],[7,12,3]],
 [.53,.53,[17,13,8],[11,-8,-10,41],[16,9,4,23],[-12,-7,-5]],
 [.76,.80,[7,-8,-5],[-7,11,9,22],[5,-14,-10,37],[6,9,4]]]],
 ['rahip','r_curume','Çürüme Laneti · ağır işaret','alert',1.14,'Büyü','Hayali lanetin odağı bakışta. Kol hareketi gövdeye ve boyna sonradan ulaşır.',[
 [.23,.21,[2,-16,3],[-15,14,6,31],[-6,-9,-11,22],[-1,19,-4]],
 [.49,.52,[16,11,-10],[22,-11,12,16],[-15,12,-16,31],[-12,-11,6]],
 [.81,.83,[8,4,-4],[6,4,7,27],[-5,-7,-8,18],[4,-6,3]]]]
 ];
 const bank=new Map();
 for(const [c,key,ad,clip,sn,category,why,poses] of rows){
  const id='dovus358_'+key,beats=[[0,0],[...poses[0]],[...poses[1]],[...poses[2]],[1,1]]
   .map(([phase,p,ch=[],r=[],l=[],head=[]])=>[phase,clip,p,[0,0,0,...ch],r,l,head]);
  bank.set(id,{id,c,key,ad,clip,sn,category,why,skill:ad.split(' · ')[0],beats,loop:false,study:true});
 }
 return {items:c=>[...bank.values()].filter(x=>x.c===c),get:(id,c)=>bank.get(id)?.c===c?bank.get(id):null};
})();
