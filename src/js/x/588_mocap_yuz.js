/* 588 · Kül Şövalyesi ve Fırtına Cadısı için 100'er hareket kaydı: 70 dövüş, 30 diğer.
   Emre: "mocap animasyonları bulup … %70 dövüş %30 diğer olacak şekilde 100 şövalyeye 100 büyücüye … uygula".
   Kaynaklar (yalnız ticari oyunda kullanımı açıkça serbest olanlar, ayrıntı docs/telif/mocap-yuz588.md):
    CMU Graphics Lab Motion Capture Database, mocap.cs.cmu.edu ("free for use in research and commercial projects").
     The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from
     NSF EIA-0196217. BVH dönüşümü: B. Hahne (cgspeed). Gerçek optik hareket kaydı.
    Mesh2Motion insan animasyon kütüphanesi, CC0 (github.com/Mesh2Motion/mesh2motion-app).
   tools/mocap_yuz588.py her klibi oyunun kendi iskeletine (sovalye.glb, cadi.glb) 455'in yöntemiyle yeniden hedefler:
   omurga, boyun, baş, köprücük, kol, el. Leğen, bacak, kök, hasar, yön, hız ve zamanlama oyunun kendisinde kalır.
   Ham kayıt depoda yok; yalnız int16 dönüşler assets/hareket/mocap588.bin içinde (ilk kullanımda bir kez yüklenir).
   15 Ara (Emre: "cadı combatta geriye çok bükülüyor"): kaynağın kalça eğimi artık omurgaya aktarılır (oyunda leğen dik
   kaldığından göğüs ortalama 45° geriye kıvrılıyordu), göğüs/baş/köprücük/dirsek/bilek doğal sınırda tutulur ve vuruşu
   silahın durduğu el (iskelette hand_l) yapar; eskiden iş boş eldeydi. Aynı düzeltme 455'in klipleri için de geçerli.
   Dövüş (70): her silah türünün her vuruş adımına ayrı klip (498), her beceriye ayrı klip, darbe alma (hafif, ağır,
   arkadan, baştan, seri), takladan toparlanma, öldürüş ve kritik sonrası, düşman yakınken hazır duruş, meydan okuma,
   can azken yorgunluk, ilk karşılaşma. Diğer (30): kasaba ve zindan beklemesi, iksir, sandık, NPC selamı, seviye,
   boss zaferi, bölgeye giriş. Aynı yuvada birden çok klip varsa sırayla, tekrar etmeden karışık oynar.
   Beceri ve vuruş klipleri 455'in zamanında (gerçek beceri süresi, vuruş durması dahil) oynar; tepki ve bekleme
   katmanı eylem yokken, yumuşak giriş ve çıkışla oynar, takla, ölüm, binek, dinlenme taşı ve 455 eylemi onu keser.
   Kare başına ayırma yok, yeni ışık yok, LOW kalitede ve azaltılmış hareket tercihinde tepki katmanı kapalı.
   Kapatma: SET.mocap588=false (455 ve 498 eski klipleriyle çalışır). */
// <588-veri> tools/mocap_yuz588.py yaz ile üretildi; elle düzenleme
// sütunlar: kimlik, yuva, oyundaki süre (sn), harman ağırlığı, anahtar sayısı, int16 ofseti, kaynak (c: CMU, m: Mesh2Motion)
const MOCAP588_BIN={url:"assets/hareket/mocap588.bin",v:"be197571f7",bytes:483392};
const MOCAP588_IDX={"sovalye":[["a_sword_0_0","a:sword:0",0.5,0.88,12,0,"m:sword-regular-a"],["a_sword_1_0","a:sword:1",1.56,0.88,24,624,"m:sword-attack"],["a_sword_2_0","a:sword:2",2.96,0.88,45,1872,"m:sword-regular-combo"],["a_great_0_0","a:great:0",0.8,0.88,13,4212,"c:02_07"],["a_great_1_0","a:great:1",0.8,0.88,13,4888,"c:02_07"],["a_great_2_0","a:great:2",1.31,0.88,21,5564,"m:sword-attack-air-vertical"],["a_axe_0_0","a:axe:0",0.8,0.88,13,6656,"c:02_08"],["a_axe_1_0","a:axe:1",0.8,0.88,13,7332,"c:02_08"],["a_axe_2_0","a:axe:2",2.22,0.88,34,8008,"m:jump-attack"],["a_mace_0_0","a:mace:0",0.8,0.88,13,9776,"c:02_09"],["a_mace_1_0","a:mace:1",0.8,0.88,13,10452,"c:02_09"],["a_mace_2_0","a:mace:2",0.8,0.88,13,11128,"c:135_05"],["a_hammer_0_0","a:hammer:0",0.8,0.88,13,11804,"c:02_05"],["a_hammer_1_0","a:hammer:1",0.8,0.88,13,12480,"c:02_05"],["a_spear_0_0","a:spear:0",0.95,0.88,15,13156,"m:spear-thrust"],["a_spear_1_0","a:spear:1",0.8,0.88,13,13936,"c:135_09"],["a_spear_2_0","a:spear:2",0.8,0.88,13,14612,"c:144_17"],["a_spear_3_0","a:spear:3",0.8,0.88,13,15288,"c:144_17"],["a_blades_0_0","a:blades:0",2.21,0.88,34,15964,"m:dual-wield-combo"],["a_blades_1_0","a:blades:1",1.51,0.88,24,17732,"m:dual-wield-cross-slash"],["a_blades_2_0","a:blades:2",1.01,0.88,16,18980,"m:dagger-stab"],["a_blades_3_0","a:blades:3",0.8,0.88,13,19812,"c:141_14"],["a_blades_4_0","a:blades:4",0.8,0.88,13,20488,"c:76_02"],["a_blades_5_0","a:blades:5",0.8,0.88,13,21164,"c:13_17"],["a_flail_0_0","a:flail:0",0.8,0.88,13,21840,"c:135_01"],["a_flail_1_0","a:flail:1",0.8,0.88,13,22516,"c:135_01"],["a_flail_2_0","a:flail:2",0.5,0.88,12,23192,"m:melee-hook"],["a_flail_3_0","a:flail:3",0.8,0.88,13,23816,"c:135_02"],["s_s_yarma_0","s:s_yarma",0.8,0.85,13,24492,"c:02_07"],["s_s_ezici_0","s:s_ezici",0.8,0.85,13,25168,"c:76_01"],["s_s_nara_0","s:s_nara",0.8,0.85,13,25844,"c:79_94"],["s_s_hamle_0","s:s_hamle",1.26,0.85,20,26520,"m:sword-dash-rm"],["s_s_kasirga_0","s:s_kasirga",0.8,0.85,13,27560,"c:144_15"],["s_s_alev_0","s:s_alev",0.8,0.85,13,28236,"c:02_08"],["s_s_kalkan_0","s:s_kalkan",0.8,0.85,13,28912,"c:86_01"],["s_s_deprem_0","s:s_deprem",0.8,0.85,13,29588,"c:56_03"],["s_s_kanli_0","s:s_kanli",0.8,0.85,13,30264,"c:02_09"],["s_s_demir_0","s:s_demir",0.8,0.85,13,30940,"c:76_04"],["s_s_kilic_0","s:s_kilic",0.8,0.85,13,31616,"c:111_33"],["s_s_yeryarigi_0","s:s_yeryarigi",0.8,0.85,13,32292,"c:135_05"],["s_s_totem_0","s:s_totem",1.62,0.85,25,32968,"m:chop-wood"],["s_s_gok_0","s:s_gok",0.8,0.85,13,34268,"c:76_02"],["s_s_zincir_0","s:s_zincir",0.8,0.85,13,34944,"c:143_20"],["s_s_kiyamet_0","s:s_kiyamet",0.8,0.85,13,35620,"c:80_10"],["h_hafif_0","h:hafif",0.5,0.8,12,36296,"m:hit-chest"],["h_hafif_1","h:hafif",0.8,0.8,13,36920,"c:76_03"],["h_bas_0","h:bas",0.5,0.8,12,37596,"m:hit-head"],["h_agir_0","h:agir",0.79,0.8,13,38220,"m:hit-knockback"],["h_agir_1","h:agir",2.06,0.8,32,38896,"m:death-a"],["h_arka_0","h:arka",0.8,0.8,13,40560,"c:77_09"],["h_seri_0","h:seri",1.19,0.8,19,41236,"m:dizzy"],["h_seri_1","h:seri",1.62,0.8,25,42224,"m:idle-hurt"],["r_toparlan_0","r:toparlan",0.99,0.8,16,43524,"m:land-three-point"],["r_toparlan_1","r:toparlan",1.21,0.8,19,44356,"m:ninjajump-land"],["k_bitir_0","k:bitir",0.92,0.8,15,45344,"m:sword-regular-a-rec"],["k_bitir_1","k:bitir",0.93,0.8,15,46124,"m:sword-regular-b-rec"],["k_bitir_2","k:bitir",0.58,0.8,12,46904,"m:melee-hook-rec"],["k_bitir_3","k:bitir",0.8,0.8,13,47528,"c:02_07"],["k_kritik_0","k:kritik",0.8,0.8,13,48204,"c:79_08"],["k_kritik_1","k:kritik",0.8,0.8,13,48880,"c:14_01"],["c_hazir_0","c:hazir",1.62,0.8,25,49556,"m:fighting-idle"],["c_hazir_1","c:hazir",2.58,0.8,40,50856,"m:one-hand-weapon-idle"],["c_hazir_2","c:hazir",2.8,0.8,43,52936,"c:77_03"],["c_hazir_3","c:hazir",2.8,0.8,43,55172,"c:144_07"],["c_hazir_4","c:hazir",2.8,0.8,43,57408,"c:144_08"],["c_meydan_0","c:meydan",2.63,0.8,40,59644,"m:insult"],["c_meydan_1","c:meydan",0.75,0.8,12,61724,"m:angry"],["c_meydan_2","c:meydan",2.8,0.8,43,62348,"c:80_48"],["c_yorgun_0","c:yorgun",0.75,0.8,12,64584,"m:tired-kneeling"],["c_cek_0","c:cek",1.4,0.8,22,65208,"m:weapon-block"],["i_kasaba_0","i:kasaba",2.8,0.75,43,66352,"c:77_01"],["i_kasaba_1","i:kasaba",2.51,0.75,39,68588,"c:141_20"],["i_kasaba_2","i:kasaba",2.8,0.75,43,70616,"c:111_32"],["i_kasaba_3","i:kasaba",2.8,0.75,43,72852,"c:113_16"],["i_kasaba_4","i:kasaba",2.04,0.75,32,75088,"m:idle-sword"],["i_kasaba_5","i:kasaba",2.46,0.75,38,76752,"m:idle-foldarms"],["i_kasaba_6","i:kasaba",2.8,0.75,43,78728,"c:77_21"],["i_kasaba_7","i:kasaba",2.51,0.75,39,80964,"c:74_12"],["i_zindan_0","i:zindan",2.8,0.75,43,82992,"c:77_04"],["i_zindan_1","i:zindan",2.73,0.75,42,85228,"c:74_10"],["i_zindan_2","i:zindan",2.8,0.75,43,87412,"c:77_06"],["i_zindan_3","i:zindan",1.54,0.75,24,89648,"m:idle-torch"],["o_iksir_0","o:iksir",2.07,0.75,32,90896,"c:13_09"],["o_iksir_1","o:iksir",2.61,0.75,40,92560,"c:79_33"],["o_iksir_2","o:iksir",1.29,0.75,20,94640,"m:consume"],["o_sandik_0","o:sandik",1.77,0.75,27,95680,"c:80_08"],["o_sandik_1","o:sandik",2.8,0.75,43,97084,"c:77_08"],["o_sandik_2","o:sandik",2.33,0.75,36,99320,"m:pick-up"],["o_npc_0","o:npc",1.87,0.75,29,101192,"c:141_16"],["o_npc_1","o:npc",2.08,0.75,32,102700,"c:79_06"],["o_npc_2","o:npc",2.8,0.75,43,104364,"c:111_02"],["o_npc_3","o:npc",3.6,0.75,48,106600,"m:salute"],["o_seviye_0","o:seviye",2.8,0.75,43,109096,"c:79_69"],["o_seviye_1","o:seviye",1.63,0.75,25,111332,"m:victory-fist-pump"],["o_zafer_0","o:zafer",1.31,0.75,21,112632,"m:victory"],["o_zafer_1","o:zafer",1.87,0.75,29,113724,"c:80_43"],["o_zafer_2","o:zafer",1.57,0.75,25,115232,"m:cheer-two-arms"],["o_giris_0","o:giris",1.47,0.75,23,116532,"m:weapon-draw"],["o_giris_1","o:giris",1.62,0.75,25,117728,"m:idle-listening"],["o_giris_2","o:giris",2.8,0.75,43,119028,"c:143_29"]],"cadi":[["a_wand_0_0","a:wand:0",0.87,0.88,14,121264,"m:knife-throw"],["a_wand_1_0","a:wand:1",0.8,0.88,13,121992,"c:13_27"],["a_wand_2_0","a:wand:2",0.8,0.88,13,122668,"c:13_27"],["a_twand_0_0","a:twand:0",0.8,0.88,13,123344,"c:144_20"],["a_twand_1_0","a:twand:1",0.8,0.88,13,124020,"c:144_20"],["a_twand_2_0","a:twand:2",0.8,0.88,13,124696,"c:144_21"],["a_twand_3_0","a:twand:3",0.8,0.88,13,125372,"c:144_21"],["a_twand_4_0","a:twand:4",0.8,0.88,13,126048,"c:14_02"],["a_twand_5_0","a:twand:5",0.8,0.88,13,126724,"c:15_13"],["a_staff_0_0","a:staff:0",2.06,0.88,32,127400,"m:staff-combo"],["a_staff_1_0","a:staff:1",0.8,0.88,13,129064,"c:135_03"],["a_staff_2_0","a:staff:2",0.8,0.88,13,129740,"c:135_06"],["a_lstaff_0_0","a:lstaff:0",0.8,0.88,13,130416,"c:144_16"],["a_lstaff_1_0","a:lstaff:1",0.8,0.88,13,131092,"c:144_28"],["a_orb_0_0","a:orb:0",0.8,0.88,13,131768,"c:144_22"],["a_orb_1_0","a:orb:1",0.8,0.88,13,132444,"c:144_24"],["a_orb_2_0","a:orb:2",0.8,0.88,13,133120,"c:144_24"],["a_orb_3_0","a:orb:3",0.8,0.88,13,133796,"c:15_08"],["a_tome_0_0","a:tome:0",0.8,0.88,13,134472,"c:15_11"],["a_tome_1_0","a:tome:1",0.8,0.88,13,135148,"c:15_11"],["a_tome_2_0","a:tome:2",0.8,0.88,13,135824,"c:79_86"],["a_scepter_0_0","a:scepter:0",1.69,0.88,26,136500,"m:grenade-throw"],["a_scepter_1_0","a:scepter:1",1.29,0.88,20,137852,"m:overhandthrow"],["a_athame_0_0","a:athame:0",0.8,0.88,13,138892,"c:143_23"],["a_athame_1_0","a:athame:1",0.8,0.88,13,139568,"c:143_23"],["a_athame_2_0","a:athame:2",0.8,0.88,13,140244,"c:14_03"],["a_athame_3_0","a:athame:3",0.8,0.88,13,140920,"c:17_10"],["s_c_kivilcim_0","s:c_kivilcim",0.9,0.85,15,141596,"m:throw-ball"],["s_c_atestopu_0","s:c_atestopu",0.8,0.85,13,142376,"c:113_24"],["s_c_buzhalka_0","s:c_buzhalka",0.8,0.85,13,143052,"c:144_30"],["s_c_zincir_0","s:c_zincir",0.8,0.85,13,143728,"c:144_29"],["s_c_buzmizrak_0","s:c_buzmizrak",0.8,0.85,13,144404,"c:79_86"],["s_c_alevduvar_0","s:c_alevduvar",0.8,0.85,13,145080,"c:135_06"],["s_c_isin_0","s:c_isin",0.72,0.85,12,145756,"c:13_10"],["s_c_kar_0","s:c_kar",0.8,0.85,13,146380,"c:15_11"],["s_c_yorunge_0","s:c_yorunge",0.8,0.85,13,147056,"c:15_08"],["s_c_goktasi_0","s:c_goktasi",0.8,0.85,13,147732,"c:144_13"],["s_c_ejder_0","s:c_ejder",0.8,0.85,13,148408,"c:13_18"],["s_c_buzkalkan_0","s:c_buzkalkan",0.8,0.85,13,149084,"c:135_10"],["s_c_tesla_0","s:c_tesla",0.8,0.85,13,149760,"c:144_26"],["s_c_yildirim_0","s:c_yildirim",0.8,0.85,13,150436,"c:144_27"],["s_c_atesyag_0","s:c_atesyag",0.8,0.85,13,151112,"c:56_03"],["s_c_sifir_0","s:c_sifir",0.8,0.85,13,151788,"c:144_14"],["h_hafif_0","h:hafif",0.8,0.8,13,152464,"c:79_73"],["h_hafif_1","h:hafif",0.8,0.8,13,153140,"c:76_03"],["h_bas_0","h:bas",0.8,0.8,13,153816,"m:death-b"],["h_agir_0","h:agir",1.0,0.8,16,154492,"m:death-c"],["h_agir_1","h:agir",0.87,0.8,14,155324,"m:death-d"],["h_arka_0","h:arka",0.8,0.8,13,156052,"c:77_09"],["h_seri_0","h:seri",1.19,0.8,19,156728,"m:dizzy"],["h_seri_1","h:seri",0.8,0.8,13,157716,"c:79_88"],["r_toparlan_0","r:toparlan",1.56,0.8,24,158392,"m:jump-land"],["r_toparlan_1","r:toparlan",0.5,0.8,12,159640,"c:76_03"],["k_bitir_0","k:bitir",0.5,0.8,12,160264,"m:spell-simple-exit"],["k_bitir_1","k:bitir",0.8,0.8,13,160888,"c:15_08"],["k_bitir_2","k:bitir",0.8,0.8,13,161564,"c:135_10"],["k_bitir_3","k:bitir",0.8,0.8,13,162240,"c:144_22"],["k_kritik_0","k:kritik",0.8,0.8,13,162916,"c:144_13"],["k_kritik_1","k:kritik",0.8,0.8,13,163592,"c:144_14"],["c_hazir_0","c:hazir",2.58,0.8,40,164268,"m:polearm-idle"],["c_hazir_1","c:hazir",1.31,0.8,21,166348,"c:76_04"],["c_hazir_2","c:hazir",2.8,0.8,43,167440,"c:77_03"],["c_hazir_3","c:hazir",2.8,0.8,43,169676,"c:15_08"],["c_hazir_4","c:hazir",0.92,0.8,15,171912,"m:defend"],["c_meydan_0","c:meydan",3.21,0.8,48,172692,"m:reject"],["c_meydan_1","c:meydan",1.83,0.8,28,175188,"c:143_23"],["c_meydan_2","c:meydan",2.23,0.8,34,176644,"c:141_21"],["c_yorgun_0","c:yorgun",0.96,0.8,15,178412,"m:tired-hunched"],["c_yorgun_1","c:yorgun",2.8,0.8,43,179192,"c:79_71"],["c_cek_0","c:cek",2.8,0.8,43,181428,"c:56_03"],["i_kasaba_0","i:kasaba",2.52,0.75,39,183664,"c:141_13"],["i_kasaba_1","i:kasaba",1.7,0.75,26,185692,"c:143_30"],["i_kasaba_2","i:kasaba",2.54,0.75,39,187044,"m:idle-subtle"],["i_kasaba_3","i:kasaba",3.6,0.75,48,189072,"m:idle-talking"],["i_kasaba_4","i:kasaba",2.61,0.75,40,191568,"c:79_70"],["i_kasaba_5","i:kasaba",2.62,0.75,40,193648,"m:spell-simple-idle"],["i_kasaba_6","i:kasaba",2.8,0.75,43,195728,"c:15_11"],["i_kasaba_7","i:kasaba",3.08,0.75,47,197964,"m:idle-a"],["i_zindan_0","i:zindan",2.8,0.75,43,200408,"c:15_08"],["i_zindan_1","i:zindan",1.92,0.75,30,202644,"m:levitate-idle"],["i_zindan_2","i:zindan",2.61,0.75,40,204204,"c:79_68"],["i_zindan_3","i:zindan",2.8,0.75,43,206284,"c:76_05"],["o_iksir_0","o:iksir",2.42,0.75,37,208520,"c:79_38"],["o_iksir_1","o:iksir",3.6,0.75,48,210444,"m:consume-powerup"],["o_iksir_2","o:iksir",2.8,0.75,43,212940,"c:13_09"],["o_sandik_0","o:sandik",2.46,0.75,38,215176,"m:interact"],["o_sandik_1","o:sandik",1.23,0.75,19,217152,"c:77_08"],["o_sandik_2","o:sandik",2.8,0.75,43,218140,"c:80_06"],["o_npc_0","o:npc",2.8,0.75,43,220376,"c:143_25"],["o_npc_1","o:npc",2.31,0.75,36,222612,"c:113_02"],["o_npc_2","o:npc",1.8,0.75,28,224484,"c:80_01"],["o_npc_3","o:npc",3.6,0.75,48,225940,"m:greeting"],["o_seviye_0","o:seviye",2.15,0.75,33,228436,"m:cheer-one-arms"],["o_seviye_1","o:seviye",0.67,0.75,12,230152,"m:power-up"],["o_zafer_0","o:zafer",2.8,0.75,43,230776,"c:13_14"],["o_zafer_1","o:zafer",1.46,0.75,23,233012,"m:clapping"],["o_zafer_2","o:zafer",1.64,0.75,26,234208,"c:141_22"],["o_giris_0","o:giris",2.8,0.75,43,235560,"c:13_27"],["o_giris_1","o:giris",2.8,0.75,43,237796,"c:80_14"],["o_giris_2","o:giris",2.04,0.75,32,240032,"c:79_16"]]};
// kaynak sha256 (ilk 16): {"m2m:sword-regular-a":"e260588d6d9ca65d","m2m:sword-attack":"228f86e32a61f292","m2m:sword-regular-combo":"a44b2e15ca30d7b8","cmu:02_07":"40999e80d85823b2","m2m:sword-attack-air-vertical":"bf0d330bd6102220","cmu:02_08":"6b0e2dfc0d3f5085","m2m:jump-attack":"e1a44257111d9533","cmu:02_09":"a3a4b23537931c50","cmu:135_05":"1c38b80035dd4907","cmu:02_05":"19e935a336e06981","m2m:spear-thrust":"0e95ec00cdde9eb8","cmu:135_09":"2987e899a16c4d32","cmu:144_17":"3fd710ece753116b","m2m:dual-wield-combo":"b533fae4c654b830","m2m:dual-wield-cross-slash":"f63a46d952a5b766","m2m:dagger-stab":"58f1214a39a170d5","cmu:141_14":"7103a940b905348b","cmu:76_02":"4e19ac3279758f2b","cmu:13_17":"5eba9811c5031d66","cmu:135_01":"a351786e15b58f9e","m2m:melee-hook":"8d41fdc3c67cde6b","cmu:135_02":"63435cb532eeb34e","cmu:76_01":"e3960bfa65f2b416","cmu:79_94":"8c5491728c268073","m2m:sword-dash-rm":"391a983f37c8bfbc","cmu:144_15":"4c4b175e9d1f1f97","cmu:86_01":"b8da3c3efed50b1c","cmu:56_03":"6b8347ad311834d6","cmu:76_04":"d27e9f73ef5925e8","cmu:111_33":"51da8c633a24b371","m2m:chop-wood":"8e4f6b2b8d749cb5","cmu:143_20":"dcfdb7c556b1d6cc","cmu:80_10":"1cef12acac57a075","m2m:hit-chest":"7051f57eeb32dd6a","cmu:76_03":"ee3c4f559ad2fde9","m2m:hit-head":"2bd5669b94073ddf","m2m:hit-knockback":"16c6d0f6f4a99ea2","m2m:death-a":"b2cd811cf25dd0d6","cmu:77_09":"6e71a29196ca8de2","m2m:dizzy":"257f3f1115e2109e","m2m:idle-hurt":"61f4364b3673d762","m2m:land-three-point":"a69e0a003e653571","m2m:ninjajump-land":"34a2d9e08172e2f6","m2m:sword-regular-a-rec":"8e8b763f963cc3aa","m2m:sword-regular-b-rec":"c5a82b2cd40a7c5a","m2m:melee-hook-rec":"01d56d988dca0bb7","cmu:79_08":"b0ffb20f6029b7ef","cmu:14_01":"8eb8626892235ec6","m2m:fighting-idle":"ab21876f3ee73618","m2m:one-hand-weapon-idle":"555123e6fc998d75","cmu:77_03":"c639c5515f8b0c97","cmu:144_07":"f5861729e56fa5e9","cmu:144_08":"a097767a7e6ed909","m2m:insult":"fc6b8c537db43d89","m2m:angry":"978b28846a2ca7fa","cmu:80_48":"eb1f870c3eaa54c3","m2m:tired-kneeling":"936b27b69bdcac05","m2m:weapon-block":"2066e2e1c1a263b8","cmu:77_01":"12ac3c51f3c5d341","cmu:141_20":"2389be1626ccf21e","cmu:111_32":"92df8d8ced5d00ca","cmu:113_16":"02245662c71767e7","m2m:idle-sword":"54e2d11bdfe8f4b1","m2m:idle-foldarms":"cf2633678d94edad","cmu:77_21":"65d37c539be7dca4","cmu:74_12":"b4119093cf951ebd","cmu:77_04":"7d93254818acbc49","cmu:74_10":"3a53d8c13edcfa81","cmu:77_06":"177c0be505af13e4","m2m:idle-torch":"2aa21f331d9186d2","cmu:13_09":"d17eb6e1088323b4","cmu:79_33":"ef5246d52c3cb97f","m2m:consume":"93ff67295f91ade0","cmu:80_08":"e72c5894a867e629","cmu:77_08":"d7868a2679bb4c6f","m2m:pick-up":"e7cce9330a8402d7","cmu:141_16":"d428d2c4fa8873d0","cmu:79_06":"4f5e953201f49e2b","cmu:111_02":"a6af93afd07ec627","m2m:salute":"2f78093d832aecd5","cmu:79_69":"35c5a46c0d1042b4","m2m:victory-fist-pump":"9241e35c368c17d7","m2m:victory":"660f7b607d0b396a","cmu:80_43":"66784174fa035b2e","m2m:cheer-two-arms":"ee355b7a9722b0fa","m2m:weapon-draw":"45ac84d7ab76dfa4","m2m:idle-listening":"baf99e376c145322","cmu:143_29":"c3d32986241012a9","m2m:knife-throw":"09ca347c272895d4","cmu:13_27":"a39a336da6aedd37","cmu:144_20":"d8e4025891f8ffc9","cmu:144_21":"7f68c6c5b62e3b56","cmu:14_02":"ec705327a1442b3e","cmu:15_13":"580f9f3b0ac0f373","m2m:staff-combo":"7c43a4bea89c98af","cmu:135_03":"b1da1d0320e1f2f4","cmu:135_06":"b46fba1e5d01886f","cmu:144_16":"85cb043fe53fc798","cmu:144_28":"369aa792e933e398","cmu:144_22":"8c766beea73f9db9","cmu:144_24":"843d3b643c4c2e6e","cmu:15_08":"2278ff8fd818f78d","cmu:15_11":"267e7fa0fc629178","cmu:79_86":"fabe071c2c3fb0a6","m2m:grenade-throw":"db9ba8b39a0d5487","m2m:overhandthrow":"e80f559a2921afad","cmu:143_23":"718db7ec0e356968","cmu:14_03":"12df6b36b2432a39","cmu:17_10":"e37994992995df7d","m2m:throw-ball":"2405f53a9c571f9d","cmu:113_24":"32442be34ca31bda","cmu:144_30":"1ed9aa4d8ceaec05","cmu:144_29":"c7d06c7ed6f7899a","cmu:13_10":"0cae88c2ae622232","cmu:144_13":"0cc6d4bd771970fa","cmu:13_18":"24efe49cc97292cb","cmu:135_10":"434a4d47eb32359e","cmu:144_26":"f567566f023914c5","cmu:144_27":"615b299789fee63a","cmu:144_14":"f3d252fa5e218640","cmu:79_73":"78f51b188603e2eb","m2m:death-b":"ed3c28b7e5404e99","m2m:death-c":"50679ba0248f8d2f","m2m:death-d":"7ff7e8336a622405","cmu:79_88":"e4704069f9515350","m2m:jump-land":"38a417280d96aa01","m2m:spell-simple-exit":"ad79e275b642acc4","m2m:polearm-idle":"901862bd829af2f8","m2m:defend":"b4c21c0947e7b677","m2m:reject":"27a4ea946e5ee0f8","cmu:141_21":"b1ce1db002a79b24","m2m:tired-hunched":"6993e4d924b2efbf","cmu:79_71":"a74d9effc9cfc947","cmu:141_13":"0a8c44e0b03a8eb0","cmu:143_30":"1fe2ef354edb6341","m2m:idle-subtle":"847e794048950496","m2m:idle-talking":"d955f598b772c2de","cmu:79_70":"99e96a6645d49479","m2m:spell-simple-idle":"7a68d23ecae4976b","m2m:idle-a":"87b14d162867d644","m2m:levitate-idle":"72856cb0f6ce0d2f","cmu:79_68":"e0a6259d2301a707","cmu:76_05":"a2e47b6b296d3f20","cmu:79_38":"ba49954cb42ff35b","m2m:consume-powerup":"27a069f2928ec64f","m2m:interact":"9091ffa013fccc28","cmu:80_06":"a305df964c469915","cmu:143_25":"4e2e283ff5fc9029","cmu:113_02":"ec649ab14591024b","cmu:80_01":"38e5cec4dfe58f00","m2m:greeting":"abf286fad0374970","m2m:cheer-one-arms":"9907b43132c15b57","m2m:power-up":"1fab392445f12ee8","cmu:13_14":"743dd4e8f497df33","m2m:clapping":"4d603cf8b90b1099","cmu:141_22":"f826369117c4591f","cmu:80_14":"f311836d7549ad2d","cmu:79_16":"dae3edf7a552050b"}
// </588-veri>
const MOCAP588={
 st:0,raw:null,by:{},bag:{},mx:{},err:false,
 L:{d:null,t:0,dur:0,w:0,y:'',pri:0},       // tepki/bekleme katmanı
 pend:null,pendT:0,pendP:0,
 qa:new THREE.Quaternion(),qb:new THREE.Quaternion(),
 S:{stand:0,zone:null,zoneT:0,roll:0,hurtT:-9,kills:[0,0,0],kq:0,nearD:99,scan:0,cek:false,yorT:-99,hazT:-99,idT:-99,meyT:-99,bitT:-99,krT:-99,tpT:-99,boss:false},
 cls(){return P&&(P.cls==='sovalye'||P.cls==='cadi')?P.cls:null;},
 on(){return SET.mocap588!==false&&!LOW&&MODE==='play'&&!!this.cls();},
 lay(){return this.on()&&!(typeof KOR182!=='undefined'&&KOR182.reduce&&KOR182.reduce.matches);},
 load(){
  if(this.st)return;this.st=1;
  fetch(MOCAP588_BIN.url+'?v='+MOCAP588_BIN.v).then(r=>{if(!r.ok)throw Error('588 '+r.status);return r.arrayBuffer();})
   .then(b=>{if(b.byteLength!==MOCAP588_BIN.bytes)throw Error('588 boy');this.raw=new Int16Array(b);
    for(const c in MOCAP588_IDX){const Y=this.by[c]={};for(const r of MOCAP588_IDX[c]){(Y[r[1]]||(Y[r[1]]=[])).push(r);this.mx[c+r[1]]=Math.max(this.mx[c+r[1]]||0,r[2]);}}this.st=2;})
   .catch(()=>{this.err=true;this.st=3;});
 },
 // klip verisi bir kez Float32'ye açılır
 clip(r){
  if(r.d)return r.d;const n=r[4],m=MOCAP455_DATA.bones.length,o=r[5],f=new Float32Array(n*m*4),R=this.raw;
  for(let i=0;i<f.length;i++)f[i]=R[o+i]/32767;
  return r.d={f,w:r[3],k:'588:'+r[0],n,dur:r[2]};
 },
 has(y){const c=this.cls();return this.st===2&&!!(c&&this.by[c][y]);},
 // yuvadan karışık, tekrarsız seçim
 pick(y){
  const c=this.cls(),L=c&&this.st===2&&this.by[c][y];if(!L)return null;
  let b=this.bag[c+y];if(!b||!b.length){b=this.bag[c+y]=L.map((_,i)=>i);for(let i=b.length-1;i>0;i--){const j=Math.random()*(i+1)|0,t=b[i];b[i]=b[j];b[j]=t;}}
  return this.clip(L[b.pop()]);
 },
 /* eylem klibi: 498'in vuruş adımı ya da becerinin kendisi; 455'in oynatıcısına verilir */
 act(idx){
  if(!this.on()||this.st!==2||typeof MOCAP455==='undefined'||!MOCAP455.on())return;
  const id=P.load?.[idx],sk=SKILLS[id];if(!sk||!P.act||P.actSk!==sk||P.act==='rollstrike')return;
  const W=typeof SILAH498!=='undefined'?SILAH498.S?.cur:null;
  const d=(W&&W.key===id&&this.pick('a:'+W.m+':'+W.k))||this.pick('s:'+id);if(!d)return;
  const M=MOCAP455,e=P.cls==='cadi'&&typeof OZGUN441!=='undefined'&&OZGUN441.el[sk.el];
  const k=M.cast;
  if(!(k&&k.stamp===P.actStamp&&k.skill===sk&&k.rig===P.rig))M.cast={player:P,rig:P.rig,zone:Z,stamp:P.actStamp,skill:sk,tempo:e?(1-e[0])*1.5:0};
  M.cur=d;M.last=d.k;
  if(sk.cost>0&&typeof BECERI435!=='undefined')BECERI435.row=null;
 },
 /* tepki katmanı */
 play(y,pri,delay){
  if(!this.lay()||!this.has(y))return false;
  const L=this.L;if(L.d&&L.pri>pri)return false;
  if(delay){if(!this.pend||pri>=this.pendP){this.pend=y;this.pendP=pri;this.pendT=delay;}return true;}
  const d=this.pick(y);if(!d)return false;
  L.d=d;L.t=0;L.dur=d.dur;L.y=y;L.pri=pri;return true;
 },
 stop(){this.L.d=null;this.L.w=0;this.pend=null;},
 busy(){
  return !P||P.dead||P.roll>0||P.riding||!!P.act||(typeof DIN457!=='undefined'&&DIN457.st>0)||
   !!(typeof MOCAP455!=='undefined'&&MOCAP455.cur);
 },
 // 4 Hz düşman taraması: en yakın canlı düşman uzaklığı ve boss
 scan(){
  let best=99,boss=false;const E=Z&&Z.enemies;
  if(E)for(let i=0;i<E.length;i++){const e=E[i];if(!e||e.dead||e.owner||e.summon)continue;
   const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<best)best=d;if(e.boss&&d<16)boss=true;}
  this.S.nearD=best;this.S.boss=boss;
 },
 // 382 (şövalye bakışı, 6,8 sn) ve 566 (cadı bakışı, 2,8 sn sonra 7,4 sn, 19 sn'de bir) ile çakışmasın
 idleOk(s,dur){
  if(P.cls==='sovalye'){if(s<2.2)return false;if(s<6.6)return s+dur<6.6;return s>9.2;}
  if(s<2.6)return false;if(s<2.8)return false;const r=(s-2.8)%19;return r>7.8&&r+dur<18.6;
 },
 tick(dt){
  if(!this.on()){if(this.L.d)this.stop();return;}
  if(this.st===0)this.load();if(this.st!==2)return;
  const S=this.S,L=this.L,now=performance.now()*.001;
  if(Z!==S.zone){S.zone=Z;S.zoneT=0;S.cek=false;S.stand=0;this.stop();if(Z&&MODE==='play')this.play('o:giris',2,.9);}
  S.zoneT+=dt;
  const moving=(P.moving||0)>.18;
  S.stand=moving||P.act||P.roll>0?0:S.stand+dt;
  if(S.roll>0&&!(P.roll>0)&&!P.dead&&now-S.tpT>3.5&&Math.random()<.55){S.tpT=now;this.play('r:toparlan',3,.02);}
  S.roll=P.roll||0;
  if((S.scan-=dt)<=0){S.scan=.25;this.scan();}
  if(P.dead||P.riding||(typeof DIN457!=='undefined'&&DIN457.st>0)){this.stop();return;}
  // bekleyen tepki eylem bitince başlar
  if(this.pend){this.pendT-=dt;if(this.pendT<=0&&!this.busy()){const y=this.pend;this.pend=null;this.play(y,this.pendP,0);}
   else if(this.pendT<-1.4)this.pend=null;}
  const town=Z&&Z.kind==='town',dun=!town&&!!Z,near=S.nearD;
  if(near<12){if(L.d&&(L.y[0]==='i'||L.y==='o:giris'))this.stop();if(this.pend==='o:giris')this.pend=null;}  // düşman gelince bekleme ve giriş biter
  if(!L.d&&!this.busy()&&!this.pend){
   if(dun&&!S.cek&&near<12){S.cek=true;this.play('c:cek',2);}
   else if(dun&&near<9&&P.hp<ST.maxHp*.3&&S.stand>.5&&now-S.yorT>14){S.yorT=now;this.play('c:yorgun',2);}
   else if(dun&&near<9&&S.stand>.6&&now-S.hazT>5.5){S.hazT=now;this.play('c:hazir',1);}
   else if(near>14&&!moving){
    const y=town?'i:kasaba':'i:zindan',d=this.mx[P.cls+y];
    if(d&&now-S.idT>(town?6.5:8)&&this.idleOk(S.stand,d)){S.idT=now;this.play(y,0);}
   }
  }
  if(!L.d)return;
  if(this.busy()&&!(L.pri>=3&&!P.act&&!(P.roll>0))){this.stop();return;}
  // bekleme yürüyünce biter; tepki yürürken hafifçe sürer
  if(moving&&L.y[0]==='i'){this.stop();return;}
  L.t+=dt;const u=L.t/L.dur;if(u>=1){this.stop();return;}
  const s=v=>v*v*(3-2*v),fi=Math.min(.2,L.dur*.25),fo=Math.min(.3,L.dur*.3);
  L.w=L.d.w*s(Math.min(1,L.t/fi))*s(Math.min(1,(L.dur-L.t)/fo))*(moving?.55:1);
 },
 draw(K){
  const L=this.L,d=L.d;if(!d||!(L.w>0))return;
  const B=MOCAP455.bones(K),m=B.length;if(!m)return;
  const n=d.n,f=d.f,x=Math.min(1,L.t/L.dur)*(n-1),i=Math.min(n-2,x|0),t=x-i,w=L.w;
  for(let j=0;j<m;j++){
   const a=(i*m+j)*4,b=a+m*4;
   this.qa.set(f[a],f[a+1],f[a+2],f[a+3]);this.qb.set(f[b],f[b+1],f[b+2],f[b+3]);
   this.qa.slerp(this.qb,t);B[j].quaternion.slerp(this.qa,w);
  }
  K.s.updateMatrixWorld(true);
 },
 hurt(dmg,src){
  if(!this.lay()||!(dmg>0)||!P||P.dead||P.hp-dmg<=0)return;
  const S=this.S,now=performance.now()*.001;if(now-S.hurtT<.35)return;
  const seri=now-S.hurtT<.9;S.hurtT=now;
  let y='h:hafif';
  if(dmg>ST.maxHp*.15)y='h:agir';
  else if(src&&src.x!=null){const dx=src.x-P.x,dz=src.z-P.z,l=Math.hypot(dx,dz)||1;
   if((dx*Math.sin(P.face)+dz*Math.cos(P.face))/l<-.35)y='h:arka';else if(seri)y='h:seri';else if(Math.random()<.25)y='h:bas';}
  else if(seri)y='h:seri';
  if(P.act)this.play(y,4,.05);else this.play(y,4);
 },
 kill(e){
  if(!this.lay()||!e||e.owner||e.summon)return;
  const S=this.S,now=performance.now()*.001,k=S.kills;k[S.kq++%3]=now;
  if(e.boss){this.play('o:zafer',3,.5);return;}
  if(now-Math.min(k[0],k[1],k[2])<3&&now-S.meyT>12){S.meyT=now;this.play('c:meydan',2,.25);return;}
  if(now-S.bitT>4&&Math.random()<.4){S.bitT=now;this.play('k:bitir',2,.05);}
 },
 crit(){const S=this.S,now=performance.now()*.001;if(!this.lay()||now-S.krT<5||Math.random()>.35)return;S.krT=now;this.play('k:kritik',2,.05);}
};
ON.add('skill',idx=>{try{MOCAP588.act(idx);}catch(e){}},-5,'mocap588');
ON.add('hurt',(dmg,src)=>{try{MOCAP588.hurt(dmg,src);}catch(e){}return undefined;},-60,'mocap588');
ON.add('kill',e=>{try{MOCAP588.kill(e);}catch(_){}},-20,'mocap588');
ON.add('hit',(e,s,dmg,crit)=>{if(crit)try{MOCAP588.crit();}catch(_){}},-20,'mocap588');
XTICK.push(dt=>{try{MOCAP588.tick(Math.min(dt,.1));}catch(e){MOCAP588.stop();}});
{const _f=flask;flask=function(i){const n=P&&P.fl?P.fl[i]:0,out=_f.apply(this,arguments);
 try{if(P&&P.fl&&P.fl[i]<n)MOCAP588.play('o:iksir',3);}catch(e){}return out;};}
{const _c=openChest;openChest=function(it){const out=_c.apply(this,arguments);try{MOCAP588.play('o:sandik',3);}catch(e){}return out;};}
{const _n=openNpc;openNpc=function(k){const out=_n.apply(this,arguments);try{MOCAP588.play('o:npc',3);}catch(e){}return out;};}
{const _g=gainXp;gainXp=function(n){const l=P?P.lvl:0,out=_g.apply(this,arguments);try{if(P&&P.lvl>l)MOCAP588.play('o:seviye',3,.3);}catch(e){}return out;};}
{const _s=applyStance180;applyStance180=function(r,K,p=P){
 const out=_s.apply(this,arguments);
 try{if(MOCAP588.L.d&&r&&K?.s&&p===P&&r===P.rig&&!(typeof MOCAP455!=='undefined'&&MOCAP455.cur))MOCAP588.draw(K);}catch(e){MOCAP588.stop();}
 return out;};}
