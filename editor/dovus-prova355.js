/* Eight classes, three explicit game-animation auditions each. Workshop only.
   Existing authored class clips provide the timing and lower body. The new
   poses are fictional upper-body acting; not captured combat manoeuvres. */
'use strict';
window.KMBattleStudies355=(()=>{
 const bank={},families={};
 // Rows: clip id, visible name, base, class skill or context, duration,
 // preparation/verb/recovery phase timings, pitch/yaw/roll, both arm poses
 // and one comparison cue. Upper-only offsets are intentionally distinct.
 const define=(c,id,ad,clip,skill,sn,beats,why)=>{
  const m={id:'dovus_'+id,c,ad,clip,skill,sn,beats,why,loop:false,study:true};
  bank[m.id]=m;(families[c]??=[]).push(m);
 };
 // Phase, time within the class's source clip, chest XYZ, right arm XYZ + elbow,
 // left arm XYZ + elbow, head XYZ. Angles in degrees. No hip/ankle tracks are added.
 define('sovalye','s_yarma_agir','Yarma · ağır son vuruş','light_c','Yarma · son kombo',.87,[
 [0,.02],[.23,.17,[5,-16,-7],[-18,12,-8,-19],[-13,-9,7,-17],[-4,10,0]],
 [.44,.48,[-8,13,4],[13,-14,7,10],[12,8,-7,11],[5,-7,-1]],
 [.67,.68,[11,20,8],[-4,-8,-4,18],[-7,5,3,15],[-5,-11,-3]],
 [.88,.9,[3,-5,2],[-6,0,0,6],[-6,0,0,6]], [1,1]],'Omuz yükü önce görünür; son vuruştan sonra iki kol birlikte kontrollü gard alır.');
 define('sovalye','s_ezici_buyuk','Ezici Darbe · iki elle ağır iniş','heavy','Ezici Darbe · kılıç/büyük kılıç',1.06,[
 [0,.03],[.28,.22,[-14,-7,-3],[-28,6,-9,-12],[-26,-5,9,-13],[8,2,0]],
 [.47,.51,[19,4,2],[25,-4,-1,12],[24,4,1,12],[-11,-2,0]],
 [.66,.70,[15,2,3],[11,-2,-3,16],[12,3,3,15],[-8,-1,0]],[.88,.90,[3,0,0],[-6,0,-3,7],[-5,0,2,6]],[1,1]],'Ağır yükseliş ve iniş ayrı okunur; destek kolu simetrik korunur.');
 define('sovalye','s_hamle_toparlan','Kül Hamlesi · inişte garda dönüş','dash','Kül Hamlesi · iniş provası',.97,[
 [0,.03],[.22,.25,[4,-7,4],[-7,5,3,10],[-4,-2,-3,9],[-3,2,0]],
 [.48,.50,[17,4,-4],[18,-3,2,17],[12,5,-2,13],[-12,-3,2]],
 [.70,.75,[9,16,4],[-12,-3,-5,15],[-14,5,4,12],[-6,-10,-3]],
 [1,1]],'İnişin üst gövde hazırlığı; gerçek zıplama yolu ve taban teması oyunda ayrıca doğrulanır.');
 define('bekci','z_savur_yuk','Savur · zincirin ağırlığı','light_b','Zincir Gardiyanı · Savur',.86,[
 [0,.0],[.26,.19,[6,-23,-4],[-17,14,13,8],[-7,-8,-9,18],[0,13,3]],
 [.47,.49,[7,12,4],[15,-16,16,-2],[4,12,-5,5],[-3,-7,-4]],
 [.66,.67,[-3,21,11],[7,-5,20,15],[-8,5,-4,21],[1,-11,-8]],
 [.88,.87,[4,3,1],[-6,0,0,8],[-3,0,0,7]],[1,1]],'Zincir fikri bir gecikme olarak okunur, gövde koldan hemen dönmez.');
 define('bekci','z_cakma_agir','Yere Çakma · ağır gövde kapanışı','heavy','Yere Çakma · zincir gürzü',1.15,[
 [0,.02],[.27,.21,[-11,-11,-7],[-28,14,5,-11],[-17,-10,-6,8],[6,5,3]],
 [.48,.51,[19,3,8],[28,-9,-4,17],[8,5,-4,17],[-12,0,-5]],
 [.63,.71,[23,6,5],[16,-8,0,12],[3,4,-1,16],[-10,-6,-4]],
 [.87,.89,[6,-5,4],[-8,0,4,15],[-9,0,-2,10]],[1,1]],'Hazırlık asimetrik, yere geldikten sonra düşük ve ağır toparlanma.');
 define('bekci','z_karsi_gard','Karşı duruş · omuz kapanışı','block','Zincir Bekçisi · gard',.78,[
 [0,.04],[.20,.21,[6,-9,12],[-9,11,22,33],[-14,-5,-15,29],[7,5,-4]],
 [.43,.45,[9,10,5],[-12,-9,16,24],[-8,6,-9,13],[4,-8,-3]],
 [.70,.71,[-4,14,-6],[-7,-11,4,17],[-5,6,-5,18],[-3,-9,5]],[1,1]],'Sol ve sağ taraf gardı aynı anda bırakmaz.');
 define('avci','a_hizli_cizgi','Hızlı Ok · kısa çekiş ve dönüş','light_a','Gölge Avcısı · Hızlı Ok',.66,[
 [0,.04],[.23,.17,[-4,-17,-2],[-12,16,4,24],[-22,-8,-8,4],[-3,11,0]],
 [.44,.46,[-6,-9,3],[-15,10,3,22],[-18,-7,-6,-4],[-3,9,-2]],
 [.59,.59,[5,9,4],[-4,-13,2,13],[-7,1,-4,11],[4,-8,-3]],
 [.82,.83,[3,3,1],[-2,-2,0,6],[-4,2,0,8]],[1,1]],'Hafif bırakış; baş hedefte kalır, çekiş tarafı daha geç toparlanır.');
 define('avci','a_coklu_aci','Çoklu Atış · açılan gövde','sig_a','Çoklu Atış · geniş açılı prova',.92,[
 [0,.04],[.24,.21,[7,-15,-5],[-22,18,6,26],[-14,-9,-12,5],[-5,12,3]],
 [.48,.51,[-9,-12,1],[-15,8,3,21],[-22,-3,-6,-6],[-3,9,-2]],
 [.65,.70,[6,15,7],[7,-16,-9,13],[-8,8,-13,17],[3,-12,-4]],
 [.90,.92,[1,4,2],[-1,-3,-4,4],[-5,1,-3,5]],[1,1]],'Hızlı Ok’tan daha geniş gövde açıklığı; baş ve kollar ayrı tempo kullanır.');
 define('avci','a_geri_cikis','Geri Takla Atışı · açılma ve kapanış','evade_l','Geri Takla Atışı · duruş provası',1.09,[
 [0,.01],[.18,.23,[10,-8,8],[-9,15,17,27],[-18,-6,-8,19],[-4,9,-3]],
 [.43,.51,[-15,17,-11],[-28,-3,22,18],[-14,10,-27,23],[8,-12,4]],
 [.66,.72,[21,-5,4],[-13,8,13,31],[-10,-13,-10,30],[-12,6,-3]],
 [.89,.9,[6,2,2],[-7,0,3,13],[-6,0,-3,10]],[1,1]],'Akrobatik hazırlık ve toparlanma. Taklanın oyun içi inişi değil.');
 define('arbalet','b_atis_destek','Atış · destek omzu sabit','light_a','Demir Arbaletçi · Atış',.70,[
 [0,.01],[.21,.20,[-4,9,3],[-14,0,4,15],[-13,-2,-5,14],[3,-7,0]],
 [.45,.48,[5,-2,1],[10,-4,2,12],[-6,2,-3,9],[1,3,0]],
 [.59,.64,[-8,3,3],[-4,-4,4,18],[-9,-1,-4,13],[6,-2,-2]],
 [.86,.87,[3,1,1],[-4,1,2,6],[-6,-1,-3,7]],[1,1]],'Kısa tepkiden sonra omuz hemen sönümlenir; Zıpkın kadar ağır değil.');
 define('arbalet','b_harpun_tok','Zıpkın · gövdeyle emilen tek tepki','heavy','Zıpkın · ağır bırakış',1.04,[
 [0,.02],[.23,.20,[8,-10,-5],[-18,7,5,22],[-16,-4,-5,18],[-6,8,2]],
 [.44,.43,[-9,6,2],[-12,-5,4,20],[-16,4,-4,19],[3,-2,-1]],
 [.61,.60,[-16,8,6],[6,-7,10,20],[-9,6,-10,18],[9,-7,-4]],
 [.79,.77,[8,-6,-4],[-8,1,6,15],[-10,2,-7,18],[-6,5,3]],[1,1]],'Silah eklenmeden önce kurulum provası; canlıdaki destek noktası ayrıca korunur.');
 define('arbalet','b_topla','Toparla · ağır donanım ritmi','recover','Arbalet · atış sonrası toparlanma',1.20,[
 [0,.06],[.22,.27,[12,-17,9],[-6,8,11,45],[-17,-6,-8,27],[13,6,-5]],
 [.47,.51,[7,-7,4],[-16,10,5,34],[-17,-6,-15,28],[9,5,-4]],
 [.71,.74,[-6,8,-3],[-22,-7,8,21],[-15,5,-11,23],[-3,-7,2]],[1,1]],'Ağır bir eşya varmış gibi iki omuzu ayrı ritimde toplar.');
 define('rahibe','m_durtus_nokta','Dürtüş · kısa giriş ve çekilme','light_a','Kül Mızrakçısı · Dürtüş',.74,[
 [0,.0],[.23,.21,[-5,-16,-3],[-11,14,4,24],[-13,-7,-2,13],[3,12,0]],
 [.46,.49,[12,12,6],[21,-12,4,-8],[-2,5,-4,19],[-7,-6,-2]],
 [.66,.69,[10,10,2],[9,2,-4,11],[-12,-5,-3,13],[-5,-8,0]],
 [.87,.88,[-3,-3,3],[-5,1,3,17],[-6,-1,-4,10]],[1,1]],'Doğrusal ve kısa bir siluet; ağır kılıçla aynı yay çizilmez.');
 define('rahibe','m_yay_geri','Uzun siluet · yay çizip dön','sig_a','Kül Mızrakçısı · geniş hareket',1.02,[
 [0,.02],[.26,.25,[4,-24,10],[-19,21,4,37],[-11,-13,-4,17],[-4,14,-4]],
 [.47,.52,[7,17,-7],[17,-19,14,8],[-3,8,-12,16],[-4,-10,4]],
 [.65,.72,[12,23,-11],[13,-4,6,13],[-11,11,-16,24],[-8,-12,8]],
 [.90,.92,[4,3,-3],[-6,2,3,6],[-7,-2,-5,9]],[1,1]],'Geniş hareketin ritmi dürtüşten farklı; omuz çok daha geç kapanır.');
 define('rahibe','m_gard_adim','Garda geri toplan','guard','Kül Mızrakçısı · yeniden konumlanma',.88,[
 [0,.03],[.23,.21,[11,-8,9],[-16,10,7,29],[-8,-7,-6,18],[5,11,-5]],
 [.47,.47,[-2,12,2],[2,-8,5,18],[-14,6,-5,22],[-3,-7,0]],
 [.73,.70,[-5,6,-7],[-13,-9,3,21],[-9,8,-6,26],[3,-5,6]],[1,1]],'Ayakların mevcut ritmi korunur; ileri savrulmadan önce gövde toplanır.');
 define('dansci','y_kesik_cift','Hilal Kesiği · iki kol iki ritim','light_b','Ayna Dansçısı · Hilal Kesiği',.77,[
 [0,.0],[.19,.15,[5,-17,10],[-8,10,12,21],[-22,-13,-15,11],[1,9,-5]],
 [.43,.46,[3,18,-9],[20,-15,12,23],[-6,6,-7,10],[-3,-13,6]],
 [.58,.63,[10,8,-3],[-5,4,6,21],[15,-8,-7,19],[-7,-5,3]],
 [.81,.82,[-3,-8,5],[-14,8,5,12],[-5,-5,-4,19],[3,3,-4]],[1,1]],'İki kol bir blok gibi dönmez; ikinci taraf toparlanmayı devralır.');
 define('dansci','y_yay_akis','Ay Yayı · çapraz açılış','sig_a','Ay Yayı · çift kol provası',.84,[
 [0,.02],[.22,.21,[8,-16,10],[-13,14,14,16],[-11,-11,-16,26],[-4,12,-8]],
 [.41,.46,[-8,19,-13],[14,-18,18,19],[-24,10,-10,17],[7,-15,8]],
 [.65,.69,[8,10,-8],[-6,9,10,24],[21,-12,-18,15],[-4,-8,6]],
 [.89,.89,[4,0,-2],[-6,1,5,7],[-11,-3,-8,8]],[1,1]],'Kesişten farklı: güçlü açılmadan sonra ikinci kol çizgiyi bitirir.');
 define('dansci','y_adim_topla','Ayna Adımı · dönüşte denge','evade_r','Ayna Adımı · toparlanma',1.0,[
 [0,.03],[.22,.25,[12,-8,12],[-19,9,14,23],[-8,-8,-18,15],[-7,9,-9]],
 [.47,.51,[-8,17,-11],[-8,-14,18,5],[-23,12,-16,17],[7,-12,7]],
 [.72,.73,[16,5,-4],[-16,7,8,28],[-13,-3,-8,26],[-11,-4,4]],
 [1,1]],'Çıkışta göğüs aşağı gelir; kamera, taşınma ve hasar burada simüle edilmez.');
 define('cadi','c_kivilcim_bak','Kıvılcım Oku · bakış eli çağırır','light_a','Fırtına Cadısı · Kıvılcım Oku',.67,[
 [0,.02],[.19,.19,[4,-7,-3],[-8,6,7,18],[-15,-5,-9,14],[-2,17,2]],
 [.42,.47,[10,11,5],[27,-4,9,6],[-9,4,-5,17],[-7,-6,-3]],
 [.61,.63,[7,8,1],[9,-7,7,18],[-11,8,-7,15],[-4,-8,1]],
 [.86,.87,[1,-2,1],[-4,2,3,9],[-5,-1,-3,7]],[1,1]],'Önce bakış, sonra omuz; hareket bileğe sıkışmaz.');
 define('cadi','c_ejder_asa','Ejder Nefesi · asa ve gövde','sig_a','Ejder Nefesi · asa kuşanılı',1.10,[
 [0,.01],[.23,.18,[-10,12,7],[-27,17,12,24],[-29,-13,-13,21],[7,-12,-4]],
 [.46,.48,[19,9,-6],[25,-15,13,24],[-26,10,-7,18],[-13,-8,4]],
 [.70,.72,[14,-11,-5],[7,-9,9,20],[-9,4,-16,22],[-8,7,3]],
 [.90,.94,[3,-3,-2],[-7,2,7,12],[-9,-5,-7,11]],[1,1]],'Daha uzun yüklenme, alev atışından sonra kontrollü gard. Alev çizilmez.');
 define('cadi','c_buz_kapan','Buz Halkası · içe topla, aç','sig_b','Buz Halkası · çevresel büyü',.98,[
 [0,.03],[.26,.22,[14,6,8],[-28,16,18,40],[-26,-15,-17,35],[-1,-6,-4]],
 [.50,.52,[-14,-5,-8],[17,-20,26,4],[16,19,-26,2],[10,1,6]],
 [.69,.69,[-7,6,-4],[6,5,14,12],[8,-5,-14,14],[7,-4,4]],
 [.92,.93,[4,1,1],[-7,2,6,6],[-8,-1,-6,6]],[1,1]],'İçe kapanan küçük hazırlığın ardından dairesel açılma; Ejder siluetiyle aynı değil.');
 define('rahip','r_kesik_son','Tırpan · ağırlıkla biten kesik','light_c','Kan Rahibi · son kesik',1.06,[
 [0,.01],[.27,.22,[8,23,-7],[-17,-18,-11,29],[-22,14,11,24],[-4,-13,3]],
 [.48,.54,[17,-25,10],[24,22,-12,17],[21,-17,12,14],[-11,15,-4]],
 [.68,.69,[18,-16,7],[11,7,-7,26],[12,-9,8,23],[-12,10,-4]],
 [.91,.91,[3,3,1],[-5,-3,-3,9],[-6,2,3,11]],[1,1]],'Ağır tırpan gövdeyi sonuna kadar götürür, boyun biraz sonra toplanır.');
 define('rahip','r_dalga_topla','Kan Dalgası · iki kol toplayıp bırak','sig_a','Kan Dalgası · büyü',1.11,[
 [0,.02],[.24,.21,[15,-5,7],[-33,19,16,42],[-29,-17,-13,38],[10,1,-4]],
 [.48,.51,[6,14,4],[-17,-7,23,26],[-13,8,-19,22],[-4,-11,-3]],
 [.66,.70,[-12,-8,-7],[15,-11,28,8],[11,10,-28,9],[9,7,5]],
 [.89,.9,[3,-2,1],[-8,2,5,10],[-9,-1,-5,11]],[1,1]],'Toplama anı uzun, dışarı açılma tok ve kısa.');
 define('rahip','r_mizrak_ritim','Kan Mızrakları · asimetrik son','sig_b','Kan Mızrakları · üçlü büyü',1.00,[
 [0,.01],[.24,.17,[-7,-13,-9],[-23,18,13,35],[-19,-8,-4,25],[4,12,6]],
 [.45,.49,[12,19,8],[23,-19,6,2],[-9,4,-3,34],[-6,-13,-4]],
 [.62,.67,[11,11,5],[9,-7,8,15],[10,11,-18,11],[-6,-6,-3]],
 [.85,.84,[5,-4,4],[-10,5,6,18],[-5,-7,-10,14],[-2,3,-2]],[1,1]],'Öncü ve destek tarafı birbirinden ayrılır; dalga büyüsüne benzememeli.');
 function convert(m){
  const beats=m.beats.map(([phase,p,ch=[],r=[],l=[],head=[]])=>[phase,m.clip,p,[0,0,0,...ch],r,l,head]);
  return {...m,beats};
 }
 const all=Object.fromEntries(Object.entries(bank).map(([k,m])=>[k,convert(m)]));
 return {items:c=>(families[c]||[]).map(x=>all[x.id]),get:(id,c)=>all[id]?.c===c?all[id]:null};
})();
