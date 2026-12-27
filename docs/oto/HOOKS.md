# Sarmalama zinciri haritası

Otomatik üretilir: `python3 tools/hooks.py`. Modüller dosya adı sırasıyla birleşir; listede **sonra gelen sarmalayıcı dışta** çalışır (önce o çağrılır).

596 fonksiyon sarılıyor, toplam 2380 sarmalayıcı.

## ⚠ Sarmalamadan üzerine yazma
Bu atamalar kendinden ÖNCEKİ sarmalayıcıları siler. "Silinen" sütunu boşsa zararsızdır (öncesinde sarmalayıcı yok).

| Fonksiyon | Tanım | Üzerine yazan | Silinen sarmalayıcılar |
|---|---|---|---|
| `accPut` | 72_account.js | 735_kayit_guvenligi.js | 81_online.js |
| `accSync` | 72_account.js | 735_kayit_guvenligi.js | — |
| `addLight` | 03_engine.js | 89_perf10.js | — |
| `al` | 705_nisan.js | 842_okunur.js | — |
| `anis10` | 99o_gfx10.js | 132_netlik.js | — |
| `bmusLoad` | 59b_bossmusic.js | 76_r1.js | — |
| `cmbFace23` | 99zzzzzzzzz_cmb23.js | 99zzzzzzzzzzzz_fix26.js | — |
| `dmusLoad` | 59_music.js | 76_r1.js | — |
| `dmusSync` | 59_music.js | 76_r1.js | — |
| `drsTick` | 12c_party.js | 69_fps.js, 99zzzzzzzzzzzz_fix26.js | — |
| `gBlocked` | 68_guard.js | 99zzzzzzzz_ui20.js | — |
| `gFmt11` | 99zz_econ11.js | 728_okunur_para.js | — |
| `gNode11` | 99zz_econ11.js | 728_okunur_para.js | — |
| `gText11` | 99zz_econ11.js | 728_okunur_para.js | — |
| `gWalk11` | 99zz_econ11.js | 728_okunur_para.js | — |
| `ghostVis` | 63_innov.js | 690_netlik.js | — |
| `hzBuild82` | 82_ortam.js | 764_tepkime.js | — |
| `kenar628` | 628_sanat.js | 772_dovus_okunur.js | — |
| `loadBgm` | 01b_samples.js | 99e_fix10.js | — |
| `loadSamples` | 01b_samples.js | 89_perf10.js | — |
| `lock138` | 138_kilit.js | 153_ipad.js | — |
| `mkPeer` | 12_net.js | 97_net10.js | — |
| `netOn31` | 31_net.js | 132_netlik.js | — |
| `openMap12` | 99zzz_ic12.js | 221_mahzen_odagi.js | — |
| `p2pWire` | 12b_room.js | 97_net10.js | — |
| `padStart` | 31_padnav.js | 32_kumanda.js | — |
| `pingTick` | 12c_party.js | 97_net10.js | — |
| `res6Offer` | 76_r1.js | 472_apk_panel.js | — |
| `rim10` | 88_look.js | 708_murekkep.js | — |
| `roomHost` | 12b_room.js | 81_online.js | — |
| `saRing` | 26_action.js | 99b_capstone10.js, 99h_ntf10.js | — |
| `setCounts` | 54_craft.js | 164_set6.js | — |
| `sil` | 704_parca.js | 1012_sade_sayfa.js | — |
| `snapAt` | 12c_party.js | 97_net10.js | — |
| `sus` | 736_diyar_muzigi.js | 754_akici_yukleme.js | — |
| `updateLights` | 03_engine.js | 89_perf10.js | — |
| `visFix16` | 99zzzzzz_fix16.js | 690_netlik.js | — |

## Kasıtlı üzerine yazma
Kodda `hooks:kasıtlı` işaretli; önceki sarmalayıcıları bilerek devre dışı bırakır.

- `dvCard8` · 99zzzzzzzzzzzz_fix26.js
- `dvHud8` · 99zzzzzzzzzzzz_fix26.js
- `layMob98` · 141_hudtek.js
- `layoutMobileHud10` · 141_hudtek.js
- `llFit` · 141_hudtek.js
- `mobHud9` · 141_hudtek.js
- `proStart10` · 99zzzzzzzzzzzzzz_intro27.js
- `sT9` · 141_hudtek.js

## ON olay dinleyicileri
Yeni kodda sarmalama yerine `ON.add(olay,fn,öncelik,kimlik)` (bkz. src/js/cekirdek/99zzzzzz_on.js). Öncelik büyük olan önce çalışır.

| Olay | Dinleyiciler (öncelik sırasıyla) |
|---|---|
| `bolge` | ortu1091 (50, 1091a_ortu) → tas1098 (30, 1098b_tas) → eser1100 (6, 1100b_eser) → divan1099 (5, 1099b_divan) → soy1130 (5, 1130a_soy) → kacak1101 (4, 1101b_yol) → yer1132 (4, 1132c_yer) → kansiz1133 (2, 1133b_eller) → iz1141 (2, 1141d_iz) → gece1103 (1, 1103b_gece) → salon1104 (1, 1104b_salon) → obur1106 (1, 1106b_sahne) → sondaj1136 (1, 1136b_sahne) → asagi1141 (1, 1141c_sokak) → kirk1142 (1, 1142b_inis) → btn606 (0, 606_fener_hud) → ara940 (0, 940_ara_kat) → ck1078 (0, 1078a_cekirdek) → kal1078 (0, 1078c_kale) → ses1078 (0, 1078k_icses) → bag1097 (0, 1097b_yer) → kalici1105 (0, 1105a_iz) → kent1110 (0, 1110_d_sehir) → yer1134 (-450, 1134d_yer) |
| `bolgeOnce` | ara940 (0, 940_ara_kat) → kalici1105 (0, 1105a_iz) → okunur67 (-100, 67_okunur) |
| `cost` | rahip711 (20, 711_kan_rahibi) → usul1134 (5, 1134b_usul) → n705c (2, 705_nisan) → yolk20 (0, 99zzzzzz_yolk20) |
| `dibe` | dip839 (0, 839_dipteki) |
| `die` | olta962 (9000, 962_kuyu_oltasi) → ruh987 (60, 987_ruhunla_don) → asagi1141 (50, 1141c_sokak) → rak1078 (40, 1078f_inisci) → son1140 (6, 1140c_otuz) → yolk20 (0, 99zzzzzz_yolk20) → faz5die (0, 80_faz5) → yol730 (0, 730_sonsuz_inis) → gizem956-olum (0, 956_gizemli_isaret) → kalinti957-olum (0, 957_yasayan_kalintilar) → kalici1105 (0, 1105a_iz) → soy1130 (-3, 1130a_soy) → yer1132 (-4, 1132c_yer) → bag971 (-5, 971_bagisla) → foto727 (-20, 727_fotograf) → autopsy522 (-50, 522_slop_gelistirme) → bk602 (-90, 602_tepkili_patron) → yz625d (-90, 625_yz_patron) → his590e (-200, 590_mobil_his) → tar1078 (-400, 1078g_murit) → ses1078 (-500, 1078k_icses) |
| `enemies` | day1081 (50, 1081_seckin_dayaniklilik) → hamle980g (20, 980_hamle) → manga766 (6, 766_az_dusman) → yz621 (5, 621_yz_temel) → yz622 (4, 622_yz_taktik) → yz623 (3, 623_yz_algi) → yz624 (2, 624_yz_uyum) → akil766 (2, 766_az_dusman) → yz625 (1, 625_yz_patron) → up19 (0, 99zzzzzz_up19) → dyz40 (0, 40_dyz) → gore437 (0, 437_dusman_tepkisi) → olta962 (0, 962_kuyu_oltasi) → eko1078 (0, 1078b_ekoloji) → cmb750e (-5, 750_cumbus) → olm751e (-20, 751_cumbus_olum) → bag971 (-20, 971_bagisla) → siper982 (-60, 982_canli_siper) → yz621j (-100, 621_yz_temel) → duello1077 (-120, 1077_seckin_duellosu) |
| `floor` | el713-temiz (999999, 713_on_kat) → ck1078 (300, 1078a_cekirdek) → mah865 (40, 865_mahkeme) → vit964 (5, 964_vitray_gunlugu) → duyu967 (4, 967_duyu_takasi) → derin267 (0, 267_derinlik) → donum268 (0, 268_donum) → din457 (0, 457_dinlenme_tasi) → kiv875 (0, 875_kivilcim) → kamp912 (0, 912_kamp) → ydk966 (0, 966_yanlis_kuyu) → tez968 (0, 968_kendi_tezgah) → yuz986 (0, 986_olunun_yuzu) → duello1077 (0, 1077_seckin_duellosu) → anit-1091 (0, 1091_anit) → kapi490 (-5, 490_gece) → kat499 (-10, 499_kat_tasarimi) → g518f (-10, 518_buyuk_gelistirme) → huy965 (-10, 965_huysuz_silah) → k519f (-12, 519_kasaba_hikaye) → law712 (-20, 712_diyar_yasalari) → yz625f (-30, 625_yz_patron) → el713 (-30, 713_on_kat) → desen767 (-31, 767_desen) → sir714 (-40, 714_gizli_patron) → manga766 (-40, 766_az_dusman) → egri1032 (-40, 1032_egri) → kavga717 (-50, 717_dusman_kavgasi) → soy716 (-60, 716_uc_soy) → sirt972 (-60, 972_dev_sirti) → fener952 (-70, 952_fener_kis) → kirik718 (-80, 718_kirilan_mahzen) → miras724 (-86, 724_miras) → yol723 (-88, 723_yoldas) → iki719 (-90, 719_iki_kotu) → hik722 (-90, 722_kapiyi_tutan) → olm751f (-90, 751_cumbus_olum) → tepkime764 (-90, 764_tepkime) → uz860f (-90, 860_kopan_uzuv) → av954 (-90, 954_buyuk_av) → eski955 (-92, 955_eski_kat) → insa720 (-95, 720_kale_insa) → ptr752f (-95, 752_cumbus_patron) → kanarya950 (-95, 950b_kanarya) → ip1093 (-95, 1093_ilk_yarim) → kal1078 (-100, 1078c_kale) → kafes765 (-119, 765_kafes) → yol730 (-120, 730_sonsuz_inis) → foto727 (-130, 727_fotograf) → olta962 (-140, 962_kuyu_oltasi) → eko1078 (-200, 1078b_ekoloji) → ekp1078 (-210, 1078e_ekip) → rak1078 (-220, 1078f_inisci) → tar1078 (-230, 1078g_murit) → tor1078 (-240, 1078h_tore) → dik1092 (-240, 1092a_et) → dil1093 (-250, 1093a_dil) → kalici1105 (-400, 1105a_iz) → obur1106 (-420, 1106c_son) → soy1130 (-430, 1130a_soy) → kale1130 (-440, 1130b_kale) → yer1132 (-450, 1132c_yer) → son1140f (-470, 1140c_otuz) → kor670-route (-670, 670_kor_baskisi) → kat1033b (-900, 1033_on_kat2) → tempo995 (-990, 995_tempo) → altin996 (-995, 996_altin) → gun959floor (-1000, 959_gelisim_gunlugu) → kafes765b (-5000, 765_kafes) |
| `havuz` | konuk1135 (10, 1135d_yaratiklar) → eko1078 (0, 1078b_ekoloji) |
| `hit` | kansiz1133 (999, 1133b_eller) → asagi1141 (999, 1141c_sokak) → lowpass (120, 753_cumbus_ses) → kafes941 (50, 941_kafes_pususu) → vagon944h (50, 944_vagon) → iz1141 (50, 1141d_iz) → elements594 (15, 594_ashfive) → yolk20 (0, 99zzzzzz_yolk20) → yarma17 (0, 99zzzzzzz_cls17) → an35 (0, 35_anim) → denge36 (0, 36_denge) → akis44 (0, 44_akis) → dovus62 (0, 62_dovus) → ortam82 (0, 82_ortam) → izi82h (0, 82_ortam) → reh96-contact (0, 96_rehber) → zincir436 (0, 436_ofke_zinciri) → gore437 (0, 437_dusman_tepkisi) → elem522 (0, 522_slop_gelistirme) → opt527-hit (0, 527_bugfix_opt) → g671 (0, 671_gorsel) → hasim677h (0, 677_hasim) → cehre678h (0, 678_cehre) → suret696 (0, 696_suret) → rahip711 (0, 711_kan_rahibi) → kavga717 (0, 717_dusman_kavgasi) → esya726 (0, 726_oynayis_esyasi) → zifiri942 (0, 942_zifiri) → ozet991 (0, 991_ganimet_yuz) → netlik1036 (0, 1036_netlik) → eser1100 (0, 1100b_eser) → kor182 (-1, 182_yedinci_kor) → vurus428 (-1, 428_vurus_agirligi) → imza216 (-2, 216_savas_imzasi) → korHatti273 (-2, 273_esya_imzasi) → darbe1149 (-2, 1149_darbe_izi) → darbe219 (-3, 219_darbe_sesi) → cadi452 (-3, 452_cadi_gok_isligi) → temas496 (-3, 496_temasin_iki_izi) → temas502 (-3, 502_kilic_ejder_temasi) → temas508 (-3, 508_hamle_yorunge_temasi) → temas510 (-3, 510_yarik_firtina_temasi) → temas513 (-3, 513_kasirga_isin_temasi) → temas516 (-3, 516_gok_kar_temasi) → temas517 (-3, 517_ezici_atestopu_temasi) → kor579 (-3, 579_kor_ofkesi) → isabet1036 (-3, 1036b_isabet) → sahne1150 (-3, 1150_dovus_sahnesi) → ses991 (-5, 991_ganimet_yuz) → hacim1131 (-6, 1131_kul_ortusu) → kat499faz (-20, 499_kat_tasarimi) → impact587 (-20, 587_momentum) → mocap588 (-20, 588_mocap_yuz) → tehdit621 (-20, 621_yz_temel) → foto727 (-20, 727_fotograf) → cmb750k (-20, 750_cumbus) → storm589 (-21, 589_storm) → yz623c (-21, 623_yz_algi) → combat740 (-27, 740_combat) → g518b (-30, 518_buyuk_gelistirme) → olm751u (-30, 751_cumbus_olum) → kem1135 (-35, 1135c_kopma) → p704 (-40, 704_parca) → tepkime764 (-40, 764_tepkime) → uz860h (-40, 860_kopan_uzuv) → n705h (-41, 705_nisan) → dik1092 (-45, 1092a_et) → his590b (-50, 590_mobil_his) → dil1093 (-50, 1093a_dil) → olm751b (-60, 751_cumbus_olum) → duel586 (-80, 586_duello) → ash580 (-90, 580_ashbelow_ses) → hasar262 (-100, 262_hasar) → yara604 (-100, 604_darbe_yarasi) → km603 (-120, 603_katmanli_muzik) → bot739 (-900, 739_oto_oyuncu) → dovus770 (-900, 770_dovus_kural) → day1081 (-900, 1081_seckin_dayaniklilik) → boss1154 (-900, 1154_boss_dovusu) → okunur772 (-950, 772_dovus_okunur) → dil773 (-960, 773_beceri_dili) → kiv875 (-970, 875_kivilcim) → cmb750b (-999, 750_cumbus) |
| `hurt` | rota260 (1000, 260_rota) → kor670-pve (350, 670_kor_baskisi) → yz624u (130, 624_yz_uyum) → kd599 (120, 599_karsi_durus) → nan527-hurt (99, 527_bugfix_opt) → avci710 (50, 710_golge_avcisi) → hamle980k (40, 980_hamle) → denge1093 (40, 1093_ilk_yarim) → siper982 (30, 982_canli_siper) → kansiz1133 (30, 1133b_eller) → miras724 (5, 724_miras) → yolk20 (0, 99zzzzzz_yolk20) → faz5hu (0, 80_faz5) → zincir436 (0, 436_ofke_zinciri) → law712 (0, 712_diyar_yasalari) → soy716 (0, 716_uc_soy) → iki719 (0, 719_iki_kotu) → insa720 (0, 720_kale_insa) → lanet730 (0, 730_sonsuz_inis) → tepkime764 (0, 764_tepkime) → mevsim39 (0, 1152_agir_denge) → g518h (-5, 518_buyuk_gelistirme) → ash_autopsy522 (-10, 522_slop_gelistirme) → duyu967 (-20, 967_duyu_takasi) → rota782 (-40, 782_kasif) → kanarya950 (-50, 950b_kanarya) → boss1154 (-54, 1154_boss_dovusu) → yz625h (-55, 625_yz_patron) → mocap588 (-60, 588_mocap_yuz) → yz624l (-60, 624_yz_uyum) → n705u (-60, 705_nisan) → fener952 (-60, 952_fener_kis) → egri1032h (-60, 1032_egri) → dik1092 (-60, 1092a_et) → usul1134 (-60, 1134b_usul) → eski955 (-70, 955_eski_kat) → dil1093 (-70, 1093a_dil) → ruh987 (-80, 987_ruhunla_don) → huy965 (-90, 965_huysuz_silah) → iz1095 (-90, 1095a_iz) → sahne1025 (-100, 1025_patron_sahnesi) → his590d (-200, 590_mobil_his) → bot739 (-900, 739_oto_oyuncu) → mah865 (-900, 865_mahkeme) → km603 (-999, 603_katmanli_muzik) |
| `hurtSon` | yon770 (0, 770_dovus_kural) → egri1032s (0, 1032_egri) → isabet1036 (0, 1036b_isabet) → ses1078 (0, 1078k_icses) → eser1100 (0, 1100b_eser) → kalici1105 (0, 1105a_iz) → soy1130 (-3, 1130a_soy) → yer1132 (-4, 1132c_yer) → hacim1131 (-6, 1131_kul_ortusu) → dik1092 (-60, 1092a_et) → dil1093 (-70, 1093a_dil) → iz1095 (-95, 1095a_iz) → ses1151 (-95, 1151_vurus_sesi) → sahne1025 (-100, 1025_patron_sahnesi) |
| `katTohum` | kalici1105 (0, 1105a_iz) |
| `katYerine` | ara940 (0, 940_ara_kat) |
| `kill` | lowpass (200, 436_ofke_zinciri) → fun16-kara (100, 261_kanca) → fun16-cagri (100, 261_kanca) → fun16-patlayan (100, 261_kanca) → fun16-lejyon (100, 261_kanca) → fun16-firtina (100, 261_kanca) → fun16-parali (100, 261_kanca) → fun16-evcil (100, 261_kanca) → fun16-seri (100, 261_kanca) → fun16-taklitci (100, 261_kanca) → km2-cagri (90, 1080_kanca_goc) → km2-kader (90, 1080_kanca_goc) → km2-tohum (90, 1080_kanca_goc) → sefer52 (90, 1080_kanca_goc) → more14 (90, 1080_kanca_goc) → coop10 (90, 1080_kanca_goc) → flow10 (90, 1080_kanca_goc) → content12 (90, 1080_kanca_goc) → town3 (90, 1080_kanca_goc) → regions2 (90, 1080_kanca_goc) → ic12 (90, 1080_kanca_goc) → r5k8 (90, 1080_kanca_goc) → cmb25 (90, 1080_kanca_goc) → bag971 (50, 971_bagisla) → uz860k (40, 860_kopan_uzuv) → ash_tac522 (10, 522_slop_gelistirme) → bolum43 (5, 43_bolum) → bolum485 (5, 485_bolum1) → big15-bk (5, 527_bugfix_opt) → sir714g (5, 714_gizli_patron) → kansiz1133 (4, 1133b_eller) → asagi1141 (4, 1141c_sokak) → weapon (3, 677_hasim) → yer1132 (3, 1132c_yer) → yol18 (0, 99zzzzzz_yol18) → yolk20 (0, 99zzzzzz_yolk20) → kamera34 (0, 34_v1) → denge36 (0, 36_denge) → akis44 (0, 44_akis) → glif165 (0, 165_glif) → donum268 (0, 268_donum) → y493kapi (0, 493_yemin) → big15-style (0, 527_bugfix_opt) → big15-seas (0, 527_bugfix_opt) → big15-gem (0, 527_bugfix_opt) → gfx17-sty (0, 527_bugfix_opt) → flw56-kill (0, 527_bugfix_opt) → cmb65-ofk (0, 527_bugfix_opt) → ash580 (0, 580_ashbelow_ses) → kul676 (0, 676_kul_yuku) → cehre678k (0, 678_cehre) → avci710 (0, 710_golge_avcisi) → rahip711 (0, 711_kan_rahibi) → law712 (0, 712_diyar_yasalari) → sir714 (0, 714_gizli_patron) → soy716 (0, 716_uc_soy) → halk721 (0, 721_yasayan_halk) → hik722 (0, 722_kapiyi_tutan) → lanet730 (0, 730_sonsuz_inis) → hafta732 (0, 732_haftalik_yasa) → koltuk733 (0, 733_saglam_parti) → manga766 (0, 766_az_dusman) → mah865 (0, 865_mahkeme) → av954 (0, 954_buyuk_av) → eski955 (0, 955_eski_kat) → ydk966 (0, 966_yanlis_kuyu) → kul983 (0, 983_kul_savur) → ozet991 (0, 991_ganimet_yuz) → eko1078 (0, 1078b_ekoloji) → rak1078 (0, 1078f_inisci) → tar1078 (0, 1078g_murit) → tor1078 (0, 1078h_tore) → ses1078 (0, 1078k_icses) → ip1093 (0, 1093_ilk_yarim) → tas1098 (0, 1098b_tas) → eser1100 (0, 1100b_eser) → kalici1105 (0, 1105a_iz) → obur1106 (0, 1106c_son) → agil1132 (0, 1132a_gen) → tel31 (0, 1152_agir_denge) → vurus428k (-1, 428_vurus_agirligi) → soy1130 (-3, 1130a_soy) → his681 (-5, 681_his) → hacim1131 (-6, 1131_kul_ortusu) → g518k (-10, 518_buyuk_gelistirme) → son730 (-10, 730_sonsuz_inis) → huy965 (-10, 965_huysuz_silah) → yuz986 (-10, 986_olunun_yuzu) → mocap588 (-20, 588_mocap_yuz) → foto727 (-20, 727_fotograf) → vit964 (-20, 964_vitray_gunlugu) → ruh987 (-20, 987_ruhunla_don) → kat1033 (-20, 1033_on_kat2) → biy1078 (-20, 1078l_esya) → yz622k (-25, 622_yz_taktik) → yz624k (-26, 624_yz_uyum) → yz625k (-27, 625_yz_patron) → kg600 (-40, 600_kadim_ganimet) → olm751k (-40, 751_cumbus_olum) → av782 (-40, 782_kasif) → usul1134 (-40, 1134b_usul) → n705k (-41, 705_nisan) → ptr752k (-50, 752_cumbus_patron) → sirt972 (-55, 972_dev_sirti) → bk602 (-60, 602_tepkili_patron) → iz835 (-60, 835_iz) → guc970 (-60, 970_guc_damari) → haskVictory597 (-68, 597_hask_odulu) → finish594 (-70, 594_ashfive) → uz861k (-70, 861_uzuv_silah) → dik1092 (-75, 1092a_et) → dil1093 (-80, 1093a_dil) → iz1095 (-95, 1095a_iz) → ses1151 (-95, 1151_vurus_sesi) → live583 (-99, 583_canli_ses) → son1140 (-460, 1140a_defter) → bot739 (-900, 739_oto_oyuncu) → gun959kill (-1000, 959_gelisim_gunlugu) |
| `panel` | panel626 (0, 626_panel_sade) → panel1093 (0, 1093c_panel) → panel1094 (0, 1094c_defter) → panel1095 (0, 1095c_pencere) → panel1096 (0, 1096c_masa) → panel1097 (0, 1097c_pencere) → panel1098 (0, 1098c_defter) → panel1099 (0, 1099c_pencere) → panel1100 (0, 1100c_pencere) → panel1101 (0, 1101c_pencere) → panel1102 (0, 1102c_tezgah) → kimlik (0, 1119_panel_olayi) → ilk1152 (0, 1152_agir_denge) |
| `postSkill` | akici439 (0, 439_akici_dovus) → silah498 (0, 498_silah_tarzi) → kiv875 (0, 875_kivilcim) |
| `preFloor` | el713-isaret (999999, 713_on_kat) → kafes765i (5000, 765_kafes) → bolum485 (50, 485_bolum1) → para728 (0, 728_okunur_para) → gizem956-temiz (0, 956_gizemli_isaret) → kalinti957-temiz (0, 957_yasayan_kalintilar) → kat499cfg (-50, 499_kat_tasarimi) → koltuk733 (-140, 733_saglam_parti) |
| `preHit` | kd599 (40, 599_karsi_durus) → bag971 (40, 971_bagisla) → iz1141 (40, 1141d_iz) → fener952 (14, 952_fener_kis) → kanarya950 (13, 950b_kanarya) → yz623h (12, 623_yz_algi) → yuz986 (12, 986_olunun_yuzu) → yz622h (10, 622_yz_taktik) → yz624b (8, 624_yz_uyum) → fener984 (8, 984_fener_firlat) → manga766 (7, 766_az_dusman) → dovus62 (5, 62_dovus) → elem522 (5, 522_slop_gelistirme) → p704a (4, 704_parca) → n705 (3, 705_nisan) → av954 (3, 954_buyuk_av) → soy1130 (2, 1130a_soy) → son1140 (2, 1140c_otuz) → yolk20 (0, 99zzzzzz_yolk20) → faz5ph (0, 80_faz5) → izi82p (0, 82_ortam) → zincir436 (0, 436_ofke_zinciri) → gore437 (0, 437_dusman_tepkisi) → hasim677 (0, 677_hasim) → avci710 (0, 710_golge_avcisi) → rahip711 (0, 711_kan_rahibi) → law712 (0, 712_diyar_yasalari) → sir714 (0, 714_gizli_patron) → sir714b (0, 714_gizli_patron) → iki719 (0, 719_iki_kotu) → esya726 (0, 726_oynayis_esyasi) → mah865 (0, 865_mahkeme) → eko1078 (0, 1078b_ekoloji) → eser1100 (0, 1100b_eser) → kat499vur (-20, 499_kat_tasarimi) → g518p (-20, 518_buyuk_gelistirme) → cmb750p (-30, 750_cumbus) → olm751p (-40, 751_cumbus_olum) → usul1134 (-40, 1134b_usul) → his590a (-50, 590_mobil_his) → soy716 (-50, 716_uc_soy) → duel586 (-80, 586_duello) → kor579 (-90, 579_kor_ofkesi) → ash580 (-90, 580_ashbelow_ses) → dik1092 (-997, 1092a_et) → uz860p (-998, 860_kopan_uzuv) → egri729 (-999, 729_zorluk_egrisi) → cmb750a (-999, 750_cumbus) → kansiz1133 (-999, 1133b_eller) → asagi1141 (-999, 1141c_sokak) → patron1031 (-1001, 1031_patron) → boss1154 (-1002, 1154_boss_dovusu) |
| `preSkill` | fener952 (60, 952_fener_kis) → uz861u (50, 861_uzuv_silah) → silah498 (10, 498_silah_tarzi) → akici439 (0, 439_akici_dovus) → sir714 (0, 714_gizli_patron) → mah865 (0, 865_mahkeme) → kiv875 (0, 875_kivilcim) → dikis870 (-900, 870_dikis) |
| `roll` | yolk20 (0, 99zzzzzz_yolk20) → tempo418 (0, 418_ganimet_temposu) → avci710 (0, 710_golge_avcisi) → law712 (0, 712_diyar_yasalari) → lanet730 (0, 730_sonsuz_inis) → mah865 (0, 865_mahkeme) → kanarya950 (0, 950b_kanarya) → siper982 (0, 982_canli_siper) → eser1100 (0, 1100b_eser) → usul1134 (0, 1134b_usul) → aynaYankisi273 (-2, 273_esya_imzasi) → hacim1131 (-6, 1131_kul_ortusu) → huy965 (-10, 965_huysuz_silah) → yz624r (-20, 624_yz_uyum) → n705r (-41, 705_nisan) → his590c (-50, 590_mobil_his) → dil1093 (-70, 1093a_dil) → sefer1070 (-80, 1070_sefer) |
| `skill` | yolk20 (0, 99zzzzzz_yolk20) → kor182 (0, 182_yedinci_kor) → imza216 (0, 216_savas_imzasi) → darbe219 (0, 219_darbe_sesi) → tempo418 (0, 418_ganimet_temposu) → zincir436 (0, 436_ofke_zinciri) → hareket438 (0, 438_hareket_canlisi) → his681s (0, 681_his) → law712 (0, 712_diyar_yasalari) → sir714 (0, 714_gizli_patron) → sir714c (0, 714_gizli_patron) → esya726 (0, 726_oynayis_esyasi) → dil773 (0, 773_beceri_dili) → mah865 (0, 865_mahkeme) → zifiri942s (0, 942_zifiri) → vagon944 (0, 944_vagon) → fener952 (0, 952_fener_kis) → tas1098 (0, 1098b_tas) → vurus428s (-1, 428_vurus_agirligi) → beceri435 (-1, 435_guclu_beceri) → kor579 (-3, 579_kor_ofkesi) → mocap588 (-5, 588_mocap_yuz) → cmb750s (-5, 750_cumbus) → tehdit621s (-20, 621_yz_temel) → yz623s (-20, 623_yz_algi) → vurus997 (-40, 997_sovalye_vurus) → n705s (-41, 705_nisan) → focusRelease589 (-42, 589_storm) → dik1092 (-45, 1092a_et) → his607 (-50, 590_mobil_his) → kg600 (-50, 600_kadim_ganimet) → ikiz985 (-50, 985_kul_ikizi) → dil1093 (-70, 1093a_dil) → sefer1070 (-80, 1070_sefer) → akici439 (-1000, 439_akici_dovus) → ko632 (-1000, 632_kare_olcum) |
| `skillYerine` | kansiz1133 (6, 1133b_eller) → kirk1142 (5, 1142b_inis) → obur1106 (4, 1106b_sahne) → ruh987 (3, 987_ruhunla_don) → siper982 (2, 982_canli_siper) → silah981 (1, 981_silah_cagir) → asagi1141 (-5, 1141c_sokak) |
| `wardenChestOpen` | haskDescent597 (0, 597_hask_odulu) |

## En çok sarılanlar

| Fonksiyon | Tanım | Sarmalayıcı sayısı | Zincir (içten dışa) |
|---|---|---|---|
| `setHTML` | 09_ui.js | 75 | 18_km2 → 51_cloud → 56_flow → 61_v15 → 62_impact → 76_r1 → 78_r3 → 80_mobile → 89_perf10 → 99_vfx10 → 99i_safe10 → 99v_vol10 → 99zzz_a11y12 → 99zzz_body12 → 99zzz_fx13 → 99zzz_i18n12 → 99zzz_perf12 → 99zzz_tex12 → 99zzz_v12 → 99zzzz_set14 → 99zzzzzzzzzzz_net25 → 99zzzzzzzzzzz_prf25 → 99zzzzzzzzzzz_ui25 → 99zzzzzzzzzzzzzz_gate27 → 31_net → 73_atolye → 76_faz1 → 77_faz2 → 95_studyo → 109_okunur → 110_efekt → 113_okyon → 132_netlik → 138_kilit → 141_hudtek → 260_rota → 262_hasar → 263_kayit → 269_para → 437_dusman_tepkisi → 439_akici_dovus → 486_fps60 → 493_yemin → 499_kat_tasarimi → 584_mobil_rahat → 590_mobil_his → 591_ilk3 → 593_duzen → 599_karsi_durus → 601_kul_unutus → 602_tepkili_patron → 603_katmanli_muzik → 613_mobile_skill_shades → 620_mobile_scene_grade → 722_kapiyi_tutan → 727_fotograf → 730_sonsuz_inis → 734_pazar → 738_ses_ve_dil → 750_cumbus → 765_kafes → 766_az_dusman → 830_ortak → 860_kopan_uzuv → 900_sinema → 902_gok → 940_ara_kat → 950a_ortak → 965_ses_yonu → 980_hamle → 1050_cihaz_raporu → 1076_ipucu → 1077_seckin_duellosu → 1083_soguk_gece → 1112_kalite |
| `renderPanel` | 09_ui.js | 74 | 47_fix → 49_kahya → 53_design → 54_craft → 54_craft → 55_qol → 65_combat2 → 76_r1 → 99zz_econ11 → 99zzz_di15c → 99zzz_di15e → 99zzz_ic12 → 99zzz_rk17 → 99zzzzz_inv14 → 99zzzzz_set15 → 99zzzzz_set15 → 99zzzzzz_fix16 → 99zzzzzz_r2 → 99zzzzzz_r3 → 99zzzzzz_r3 → 99zzzzzz_r3 → 99zzzzzz_r3 → 99zzzzzz_r3 → 99zzzzzz_yol18 → 99zzzzzzzzzzz_ui25 → 99zzzzzzzzzzzz_ux26 → 99zzzzzzzzzzzzzz_gate27 → 33_ayar → 36_denge → 42_yuks → 44_akis → 64_hz → 66_ganimet → 67_okunur → 69_erisim → 70_kutu → 76_faz1 → 77_faz2 → 80_faz5 → 83_vitrin → 107_panel → 109_okunur → 110_efekt → 113_okyon → 120_arama → 126_cila → 129_kisa → 130_klipayar → 149_npccol → 156_mucevher → 158_tierikon → 159_efsmuc → 173_hareket → 181_web_yenile → 233_npc_diyalog → 416_sovalye_talim → 530_demirci_katalog → 537_ayarlar_paneli → 550_mucevher_tuketim → 605_koz_arsivi → 615_inventory_clarity → 616_settings_quick_start → 618_skill_panel_layers → 626_ash_well_route → 636_hud_panel_atolye → 637_canta_karar → 786_forge_appraisal → 787_combat_atlas → 932_konfor → 958_ekipman_setleri → 995_panel → 1050_cihaz_raporu → 1072_dil → 1119_panel_olayi |
| `dealHit` | 07_combat.js | 69 | 14_more → 15_big → 16_fun → 16_fun → 17_gfx → 17_gfx → 17_gfx → 17_gfx → 18_km2 → 18_km2 → 18_km2 → 18_km2 → 19_ascend → 29_godhood → 31_padnav → 32_more → 34_mobclean → 36_auto → 46_lords → 46_lords → 52_sefer → 53_design → 54_craft → 55_qol → 60_final → 61_v15 → 61_v15 → 62_impact → 63_innov → 63_innov → 64_anim → 65_combat2 → 65_combat2 → 65_combat2 → 66_combat3 → 66_combat3 → 66_combat3 → 66_combat3 → 66_combat3 → 66_combat3 → 66_combat3 → 66_combat3 → 77_r2 → 77_r2 → 85_feel → 86_net10 → 95_col10 → 99u_train10 → 99x_bal11 → 99z_boss11 → 99zzz_di15b → 99zzz_di15c → 99zzz_di15e → 99zzz_di15f → 99zzz_di15f → 99zzz_en12 → 99zzz_fx13 → 99zzz_v12 → 99zzzzzz_on → 99zzzzzzzz_fx18 → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzz_cnt25 → 67_okunur → 257_dusman_darbe_tepkisi → 454_kivilcim_temasi → 458_buz_halkasi → 557_el_mahzen → 634_darbe_boyut |
| `applyStance180` | 180_oyun_hareket.js | 57 | 310_savas_yon_gecisi → 314_bekci_zincir_hatti → 318_cadi_salim → 319_sovalye_durus → 323_mizrak_destek → 342_avci_basisi → 349_avci_mocap_pickup → 371_kul_gecis → 375_sovalye_tam_durus → 377_sovalye_yuruyus_klip → 379_sovalye_tam_kosu → 380_sovalye_elden_alma → 381_sovalye_gecis → 382_sovalye_bakin → 384_sovalye_yon_gecisi → 385_sovalye_omuz_yuruyus → 386_sovalye_yurukosu → 387_sovalye_kosu_fren → 396_sovalye_yarma → 398_sovalye_kosudan_yuruyuse → 399_sovalye_durustan_kosu → 402_sovalye_dikdonus → 405_sovalye_yarma_acilis → 410_sovalye_ezici → 413_kul_hamlesi_inis → 414_kul_hamlesi_gard → 416_sovalye_talim → 417_sovalye_kosu_donus → 420_sovalye_nara → 426_omuz_kusagi → 427_cadi_durus → 428_vurus_agirligi → 429_mobil_online → 432_cadi_yuruyus → 434_akrobatik_vurgu → 434_akrobatik_vurgu → 435_guclu_beceri → 446_sovalye_donus → 455_mocap_beceri → 457_dinlenme_tasi → 465_sovalye_taban → 466_cadi_agirlik → 467_sovalye_garda_gecis → 566_cadi_bakis → 572_sovalye_nobet → 576_cadi_gecis → 579_kor_ofkesi → 585_ashengine → 587_momentum → 588_mocap_yuz → 589_storm → 675_motionstudy → 687_sovalye_yuruyus → 750_cumbus → 852_hareket_yuku → 980_hamle → 997_sovalye_vurus |
| `killEnemy` | 07_combat.js | 55 | 13_content → 15_big → 15_big → 18_km2 → 18_km2 → 18_km2 → 18_km2 → 19_ascend → 20_mid → 21_fun2 → 21_fun2 → 21_fun2 → 29_godhood → 38_wave2 → 39_wave3 → 40_wave4 → 40_wave4 → 46_lords → 46_lords → 50_season → 54_craft → 55_qol → 61_v15 → 63_innov → 63_innov → 64_anim → 65_combat2 → 76_r1 → 77_r2 → 77_r2 → 77_r2 → 77_r2 → 78_r3 → 89_perf10 → 90_flow10 → 98_town10 → 99l_ilahgate10 → 99u_train10 → 99u_train10 → 99x_bal11 → 99zzz_di15b → 99zzz_di15e → 99zzz_di15f → 99zzz_di15f → 99zzz_di15f → 99zzz_en12 → 99zzz_fx13 → 99zzz_snd12 → 99zzz_v12 → 99zzzzzz_on → 99zzzzzzz_cls17 → 99zzzzzzzzzzz_cnt25 → 415_ganimet_orani → 836_ucurma → 1152_agir_denge |
| `animRig` | 04_rig.js | 50 | 23_hero → 64_anim → 70_perf → 77_r2 → 88_look → 91_rig10 → 93_anim10 → 94_grip10 → 98_town10 → 98_town10 → 99p_sfx10 → 99q_netfx10 → 99x_bal11 → 99zzz_body12 → 99zzzzz_grip15 → 99zzzzzz_fix16 → 99zzzzzz_r2 → 99zzzzzz_r2 → 99zzzzzz_y16 → 99zzzzzzz_cls17 → 99zzzzzzz_cls17 → 99zzzzzzz_dus35 → 99zzzzzzzzzz_pose24 → 99zzzzzzzzzzzzz_kale21 → 38_suslem → 99_beden → 99_canli → 99_canli → 99_canli → 99_patron → 102_dusman → 103_dort → 105_kahraman → 125_klip → 168_duru → 168_duru → 168_duru → 171_yuruyus → 172_boy → 215_savas_pozu → 257_dusman_darbe_tepkisi → 354_npc_mocap → 357_npc_myrwen → 589_storm → 635_bestiyar_modelleri → 760_yontu → 860_kopan_uzuv → 993_sahne → 1015_saglik → 1147c_oynat |
| `render` | 10_main.js | 49 | 03_engine → 62_impact → 69_fps → 70_perf → 85_feel → 86_net10 → 88_look → 89_perf10 → 89_perf10 → 99e_fix10 → 99f_light10 → 99j_terrain10 → 99zzz_perf12 → 99zzzzzzz_fps17 → 99zzzzzzzzzzzzz_kale21 → 99zzzzzzzzzzzzzz_intro27 → 70_kutu → 71_suru → 73_atolye → 138_kilit → 174_secim_resim → 176_gemi_acilis → 269_savas_sahnesi → 393_isabet → 499_kat_tasarimi → 604_darbe_yarasi → 607_su_rotasi → 632_kare_olcum → 698_canli_menu → 706_akicilik → 754_akici_yukleme → 771_dovus_cikis → 804_kuyunun_nefesi → 831_golge → 835_iz → 836_ucurma → 875_kivilcim → 900_sinema → 932_konfor → 993_sahne → 995_panel → 1010_kalabalik → 1011_toplu_govde → 1014_kare_bekcisi → 1015_saglik → 1106b_sahne → 1110_e_liman → 1112_kalite → 1142b_inis |
| `enterFloor` | 10_main.js | 48 | 13_content → 13_content → 14_more → 15_big → 15_big → 16_fun → 18_km2 → 18_km2 → 20_mid → 21_fun2 → 24_layouts → 24b_regions → 37_wave1 → 38_wave2 → 39_wave3 → 39_wave3 → 40_wave4 → 41_props → 43_world2 → 46_lords → 61_v15 → 63_innov → 63_innov → 66_combat3 → 70_perf → 77_r2 → 77_r2 → 78_r3 → 78_r3 → 78_r3 → 84_regions2 → 86_net10 → 95_col10 → 98_town10 → 99r_coop10 → 99x_bal11 → 99zzzzzz_r5k8 → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzzzz_kale21 → 99zzzzzzzzzzzzzzz_fix28 → 63_inis → 151_kuyu2 → 152_decal → 154_isik → 261_kanca → 297_yukleme → 628_sanat |
| `switchZone` | 10_main.js | 43 | 10b_click → 13_content → 15_big → 16_fun → 21_fun2 → 25_world → 43_world2 → 56_flow → 99zzz_perf12 → 99zzz_rk17 → 99zzz_tex12 → 99zzz_tex13 → 99zzzzz_nav14 → 99zzzzzz_fix16 → 99zzzzzzz_fps17 → 99zzzzzzz_fps17 → 99zzzzzzzz_fx18 → 99zzzzzzzzz_ui18 → 99zzzzzzzzzzz_rk18 → 99zzzzzzzzzzzzz_kale21 → 76_faz1 → 76_faz1 → 77_faz2 → 78_faz3 → 80_faz5 → 80_faz5 → 80_faz5 → 80_faz5 → 80_faz5 → 82_ortam → 95_studyo → 117_ganimet → 145_sehir → 146_kuyu → 154_isik → 499_kat_tasarimi → 580_ashbelow_ses → 583_canli_ses → 597_hask_odulu → 604_darbe_yarasi → 608_touch_sprint → 690_netlik → 832_ucurum |
| `spawnEnemy` | 07_combat.js | 42 | 16_fun → 18_km2 → 20_mid → 32_more → 39_wave3 → 67_balance → 77_r2 → 78_r3 → 78_r3 → 78_r3 → 88_look → 99x_bal11 → 99zzz_a11y12 → 99zzz_content12 → 99zzz_di15f → 99zzz_di15f → 99zzz_end12 → 99zzz_net12 → 99zzz_v12 → 99zzzzzz_dov16 → 99zzzzzzz_dus35 → 99zzzzzzzzzzz_cnt25 → 35_anim → 36_denge → 44_akis → 63_inis → 72_varlik → 99_patron → 102_dusman → 103_dort → 172_boy → 518_buyuk_gelistirme → 544_mahzen_yaratiklari → 545_mahzen_yaratiklari → 611_mobile_combat_read → 625_yz_patron → 628_sanat → 635_bestiyar_modelleri → 754_akici_yukleme → 1014_kare_bekcisi → 1135d_yaratiklar → 1152_agir_denge |
| `v` | 223_yeni_zirh.js | 42 | 262_hasar → 433_fare_kilit → 451_sovalye_ocak → 499_kat_tasarimi → 530_demirci_katalog → 590_mobil_his → 599_karsi_durus → 600_kadim_ganimet → 607_su_rotasi → 613_mobile_skill_shades → 632_kare_olcum → 671_gorsel → 679_ikon → 684_panel → 705_nisan → 723_yoldas → 728_okunur_para → 739_oto_oyuncu → 740_combat → 750_cumbus → 751_cumbus_olum → 772_dovus_okunur → 875_kivilcim → 941_kafes_pususu → 950a_ortak → 952_fener_kis → 954_buyuk_av → 961_kuyu_basi → 971_bagisla → 1021_bas_isik → 1025_patron_sahnesi → 1031_patron → 1090d_esnaf → 1096a_motor → 1101b_yol → 1103b_gece → 1106a_akil → 1106b_sahne → 1136b_sahne → 1142b_inis → 1147a_kopma → 1151_vurus_sesi |
| `enemyHitPlayer` | 07_combat.js | 32 | 13_content → 13_content → 14_more → 15_big → 16_fun → 17_gfx → 17_gfx → 18_km2 → 29_godhood → 39_wave3 → 46_lords → 54_craft → 55_qol → 61_v15 → 64_anim → 65_combat2 → 66_combat3 → 76_r1 → 85_feel → 95_col10 → 97_net10 → 99zzz_en12 → 99zzzzzz_on → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzz_cnt25 → 62_dovus → 164_set6 → 297_yukleme → 580_ashbelow_ses → 628_sanat → 850_hamle_ongorusu → 1152_agir_denge |
| `useSkill` | 07_combat.js | 27 | 15_big → 15_big → 18_km2 → 19_ascend → 54_craft → 56_flow → 60_final → 62_impact → 63_innov → 63_innov → 64_anim → 90_flow10 → 94_grip10 → 99b_capstone10 → 99zzz_di15b → 99zzz_di15e → 99zzz_di15f → 99zzz_fx13 → 99zzzzzz_on → 99zzzzzz_r2 → 99zzzzzz_yol18 → 99zzzzzzz_cls17 → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzzz_fix26 → 99zzzzzzzzzzzzzz_intro27 → 35_anim → 583_canli_ses |
| `buildRig` | 04_rig.js | 25 | 04_rig → 17_gfx → 23_hero → 30_tex → 74_alpha → 76_r1 → 88_look → 91_rig10 → 91_rig10 → 99m_taper10 → 99zzz_body12 → 99zzz_body12 → 99zzz_tex13 → 99zzzzz_nav14 → 99zzzzzzz_dus35 → 99zzzzzzz_fps17 → 40_dyz → 72_varlik → 95_studyo → 99_beden → 99_canli → 100_deri → 101_malzeme → 102_dusman → 103_dort |
| `position` | 76_r1.js | 24 | 154_isik → 175_gemi_sahne → 225_ilk_kiyafet → 594_ashfive → 619_mobile_prop_focus → 672_gorsel_beden → 689_zirh_ihtisam → 692_ucurum → 696_suret → 697_islak_tas → 698_canli_menu → 704_parca → 708_murekkep → 812_kul_bocekleri → 837_kuyu → 840_kul → 841_et → 970_guc_damari → 972_dev_sirti → 1017_siluet → 1074_kutsal → 1095b_yuzey → 1110_b_gemi → 1149_darbe_izi |
| `tipHTML` | 05_items.js | 23 | 13_content → 15_big → 18_km2 → 77_r2 → 99zzz_di15c → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzz_ui25 → 156_mucevher → 160_guclendir → 164_set6 → 273_esya_imzasi → 493_yemin → 498_silah_tarzi → 523_item_uretim → 600_kadim_ganimet → 725_guc_muhru → 786_forge_appraisal → 963_orste_ritim → 965_huysuz_silah → 1074_kutsal → 1078l_esya → 1095c_pencere → 1102b_namlu |
| `playerDie` | 10_main.js | 23 | 13_content → 14_more → 16_fun → 18_km2 → 18_km2 → 31_padnav → 52_sefer → 55_qol → 61_v15 → 63_innov → 76_r1 → 78_r3 → 78_r3 → 85_feel → 99zzz_snd12 → 99zzzzzz_on → 99zzzzzzzzzzz_cnt25 → 63_inis → 96_rehber → 518_buyuk_gelistirme → 597_hask_odulu → 1093a_dil → 1152_agir_denge |
| `applyBody180` | 180_oyun_hareket.js | 22 | 264_donus → 320_avci_toparlanma → 321_rahip_cagri → 322_arbalet_yuk → 324_sovalye_iska → 325_ayna_yay → 326_avci_inis → 327_kan_dalgasi → 328_buz_taci → 329_supurge_gardi → 331_zincir_gardi → 337_kivilcim_durusu → 341_avci_geris → 348_mocap_kasaba → 352_ejder_nefesi → 356_hilal_ritmi → 363_oyuncu_ritmi → 369_sovalye_durus_kosu → 370_sovalye_yuruyus → 379_sovalye_tam_kosu → 429_mobil_online → 672_gorsel_beden |
| `dropItem` | 08_events.js | 21 | 08_events → 13_content → 15_big → 18_km2 → 18_km2 → 38_wave2 → 53_design → 60_final → 99h_ntf10 → 99zzzzzz_dov16 → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzzz_fix26 → 34_v1 → 44_akis → 66_ganimet → 76_faz1 → 493_yemin → 518_buyuk_gelistirme → 971_bagisla → 1075_alan → 1152_agir_denge |
| `uCast` | 07d_extra.js | 21 | 13_content → 15_big → 186_kiyamet_asasi → 187_kiyamet_arbaleti → 189_ejder_mizragi → 190_golge_yayi → 194_ruh_kuresi → 195_kan_degnegi → 196_agir_arbalet → 197_kiyamet_disi → 198_falanks_kargisi → 201_kuzgun_yayi → 202_firtina_degnegi → 204_kul_mizragi → 205_ay_kanatlari → 206_cifte_arbalet → 207_kizil_gonder → 208_km20_silah_a → 209_km20_silah_b → 216_savas_imzasi → 219_darbe_sesi |
| `calcStats` | 05_items.js | 20 | 53_design → 54_craft → 65_combat2 → 65_combat2 → 66_combat3 → 99zzz_di15c → 99zzz_en12 → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzz_cnt25 → 159_efsmuc → 164_set6 → 225_ilk_kiyafet → 436_ofke_zinciri → 522_slop_gelistirme → 711_kan_rahibi → 729_zorluk_egrisi → 770_dovus_kural → 994_akis → 1152_agir_denge |
| `closePanel` | 09_ui.js | 18 | 99c_wpboss10 → 99zzz_di15c → 99zzz_v12 → 99zzzzz_inv14 → 99zzzzzz_r3 → 99zzzzzzzzzzzz_ux26 → 68_katman → 127_odak → 149_npccol → 537_ayarlar_paneli → 616_settings_quick_start → 617_clear_game_home → 626_ash_well_route → 637_canta_karar → 765_kafes → 786_forge_appraisal → 932_konfor → 1076_ipucu |
| `eq170` | 170_sovalye.js | 18 | 183_kiyamet → 213_pelerin_akisi → 223_yeni_zirh → 225_ilk_kiyafet → 424_esya_kademesi → 429_mobil_online → 451_sovalye_ocak → 452_cadi_gok_isligi → 520_bes_emanet → 531_koleksiyon_kusan → 539_zirh_oturusu → 540_migfer_uyumu → 546_alt_kusanis → 553_kusanilan_gorunum → 628_sanat → 686_yeni_beden → 689_zirh_ihtisam → 1074_kutsal |
| `sfx` | 01_util.js | 17 | 47_fix → 49_kahya → 90_flow10 → 99p_sfx10 → 99zzz_di15 → 99zzz_snd12 → 99zzzzzz_fix16 → 99zzzzzz_r2 → 97_studyo → 580_ashbelow_ses → 583_canli_ses → 592_ses_miks → 628_sanat → 629_mahzen_adim → 770_dovus_kural → 875_kivilcim → 995_panel |
| `gainXp` | 07_combat.js | 16 | 15_big → 17_gfx → 18_km2 → 21_fun2 → 99r_coop10 → 99zzz_di15b → 99zzz_di15f → 99zzzzzzzzzzzz_fix26 → 99zzzzzzzzzzzzzz_gate27 → 36_denge → 76_faz1 → 80_faz5 → 155_yuva → 583_canli_ses → 588_mocap_yuz → 1152_agir_denge |
| `dropGold` | 08_events.js | 15 | 13_content → 15_big → 16_fun → 16_fun → 18_km2 → 21_fun2 → 39_wave3 → 99zzz_v12 → 99zzzzzz_dov16 → 99zzzzzzzzzzzz_fix26 → 47_cimri → 66_ganimet → 730_sonsuz_inis → 971_bagisla → 1152_agir_denge |
| `netRecv` | 12_net.js | 15 | 86_net10 → 97_net10 → 99h_ntf10 → 99q_netfx10 → 99r_coop10 → 99zzz_net12 → 99zzzzzzzzzzz_net25 → 99zzzzzzzzzzz_rk18 → 39_arena → 122_mesaj → 436_ofke_zinciri → 499_kat_tasarimi → 621_yz_temel → 733_saglam_parti → 767_desen |
| `updateCamera` | 03_engine.js | 15 | 90_flow10 → 99zzz_di15f → 99zzzzzz_up19 → 99zzzzzzzzzzzzzz_intro27 → 34_v1 → 34_v1 → 151_kuyu2 → 457_dinlenme_tasi → 727_fotograf → 817_saglam_konum → 838_arena → 972_dev_sirti → 1110_e_liman → 1150_dovus_sahnesi → 1157_patron_kadraj |
| `breakProp` | 08_events.js | 14 | 16_fun → 37_wave1 → 99zzzzzz_dov16 → 499_kat_tasarimi → 580_ashbelow_ses → 583_canli_ses → 712_diyar_yasalari → 713_on_kat → 718_kirilan_mahzen → 764_tepkime → 813_devrilen_sutun → 950b_kanarya → 970_guc_damari → 972_dev_sirti |
| `setWeapon` | 04_rig.js | 14 | 22_assets → 94_grip10 → 99w_cls10 → 99zzz_tex13 → 38_suslem → 72_varlik → 191_tutulma_ciftesi → 199_hilal_bicaklari → 205_ay_kanatlari → 208_km20_silah_a → 224_yeni_silahlar → 498_silah_tarzi → 531_koleksiyon_kusan → 553_kusanilan_gorunum |
| `buildTiles` | 06_world.js | 14 | 25_world → 30_tex → 75_biomes → 84_regions2 → 90_flow10 → 99j_terrain10 → 99yk_kasaba148 → 99zzz_perf12 → 99zzzzzz_r4b → 134_kk → 692_ucurum → 832_ucurum → 834_mimari → 950b_kanarya |
| `startGame` | 10_main.js | 14 | 40_wave4 → 42_vo → 99zzz_a11y12 → 99zzzzzzzzzzzzzz_intro27 → 121_ozet → 155_yuva → 156_mucevher → 176_gemi_acilis → 225_ilk_kiyafet → 297_yukleme → 527_bugfix_opt → 724_miras → 1110_g_akis → 1152_agir_denge |
| `dropLoot` | 08_events.js | 13 | 13_content → 15_big → 18_km2 → 28_balance → 39_wave3 → 45_town3 → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzzz_fix26 → 44_akis → 47_cimri → 66_ganimet → 76_faz1 → 415_ganimet_orani |
| `tipFull` | 09_ui.js | 13 | 13_content → 14_more → 15_big → 54_craft → 497_isci_rotasi → 518_buyuk_gelistirme → 520_bes_emanet → 531_koleksiyon_kusan → 539_zirh_oturusu → 540_migfer_uyumu → 546_alt_kusanis → 628_sanat → 1030_deger |
| `makeGear` | 05_items.js | 13 | 18_km2 → 54_craft → 55_qol → 99zzz_di15c → 99zzz_end12 → 47_cimri → 66_ganimet → 156_mucevher → 222_yeni_ganimet → 418_ganimet_temposu → 452_cadi_gok_isligi → 542_kalip_dengesi → 1030_deger |
| `dmgNum` | 09_ui.js | 13 | 56_flow → 61_v15 → 65_combat2 → 70_perf → 77_r2 → 99zzz_di15b → 99zzz_di15e → 99zzz_v12 → 99zzzzzz_on → 67_okunur → 76_faz1 → 772_dovus_okunur → 932_konfor |
| `u170` | 170_sovalye.js | 13 | 213_pelerin_akisi → 214_silah_tutus → 386_sovalye_yurukosu → 388_sovalye_sirt_kalkani → 407_sovalye_pelerin → 416_sovalye_talim → 417_sovalye_kosu_donus → 422_sovalye_kalkan → 498_silah_tarzi → 577_sovalye_gecit → 589_storm → 852_hareket_yuku → 997_sovalye_vurus |
| `descend` | 10_main.js | 12 | 13_content → 18_km2 → 18_km2 → 20_mid → 21_fun2 → 45_town3 → 46_lords → 52_sefer → 99zzzzzzzzzzz_cnt25 → 485_bolum1 → 730_sonsuz_inis → 1093_ilk_yarim |
| `basicAI` | 07_combat.js | 12 | 99zzzzzz_dov16 → 40_dyz → 545_mahzen_yaratiklari → 557_el_mahzen → 621_yz_temel → 621_yz_temel → 622_yz_taktik → 623_yz_algi → 624_yz_uyum → 766_az_dusman → 980_hamle → 1154_boss_dovusu |
| `updatePad` | 11_pad.js | 11 | 09b_hud → 69_fps → 79_input → 99zzz_v12 → 99zzzzzz_fix16 → 99zzzzzz_fix16 → 99zzzzzzzzzzz_net25 → 131_odak → 131_odak → 980_hamle → 1073_kontrol |
| `xhud` | 14_more.js | 11 | 16_fun → 18_km2 → 20_mid → 21_fun2 → 32_more → 39_wave3 → 40_wave4 → 45_town3 → 46_lords → 712_diyar_yasalari → 950b_kanarya |
| `tele` | 07_combat.js | 11 | 61_v15 → 99zzz_fx13 → 99zzzzzz_r2 → 99zzzzzz_r2 → 217_tehlike_isareti → 265_uyari → 580_ashbelow_ses → 583_canli_ses → 611_mobile_combat_read → 773_beceri_dili → 967_duyu_takasi |
| `show29` | 29_halk.js | 11 | 233_npc_diyalog → 721_yasayan_halk → 1094b_yer → 1096c_masa → 1097c_pencere → 1103c_defter → 1136d_tas → 1140b_songun → 1140c_otuz → 1141d_iz → 1142c_son |
| `updatePlayerVisual` | 10_main.js | 11 | 238_ilah_kusagi → 251_kumas_esneme → 264_donus → 301_ref_sovalye → 306_ref_dansci → 310_savas_yon_gecisi → 417_sovalye_kosu_donus → 577_sovalye_gecit → 607_su_rotasi → 852_hareket_yuku → 980_hamle |
| `flask` | 10_main.js | 10 | 40_wave4 → 56_flow → 583_canli_ses → 584_mobil_rahat → 588_mocap_yuz → 590_mobil_his → 602_tepkili_patron → 714_gizli_patron → 724_miras → 1093a_dil |
| `dlgNext` | 13_content.js | 10 | 42_vo → 99zzzzzz_r3 → 28_soz → 127_odak → 131_odak → 146_kuyu → 149_npccol → 233_npc_diyalog → 738_ses_ve_dil → 1071_dinle |
| `msg` | 09_ui.js | 10 | 47_fix → 48_ui2 → 49_kahya → 128_ilkadim → 270_ilk15 → 485_bolum1 → 638_mobil_bildirim → 739_oto_oyuncu → 754_akici_yukleme → 994_ferah |
| `gatherStats` | 05_items.js | 10 | 54_craft → 77_r2 → 78_r3 → 99zzzzzz_r5k8 → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzz_cnt25 → 36_denge → 164_set6 → 523_item_uretim → 770_dovus_kural |
| `spawnZone` | 07_combat.js | 10 | 67_balance → 84_regions2 → 89_perf10 → 99x_bal11 → 499_kat_tasarimi → 545_mahzen_yaratiklari → 557_el_mahzen → 635_bestiyar_modelleri → 713_on_kat → 766_az_dusman |
| `showTitle` | 10_main.js | 10 | 73_front → 89_perf10 → 96_rehber → 121_ozet → 150_karakter → 211_ux_baslangic → 235_ilk_yukseltme → 540_migfer_uyumu → 553_kusanilan_gorunum → 597_hask_odulu |
| `hud` | 09b_hud.js | 9 | 13_content → 18_km2 → 18_km2 → 76_r1 → 99zz_econ11 → 96_rehber → 146_kuyu → 235_ilk_yukseltme → 850_hamle_ongorusu |
| `doRoll` | 07_combat.js | 9 | 16_fun → 19_ascend → 90_flow10 → 99zzz_di15e → 99zzzzzz_on → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzzzzz_intro27 → 987_ruhunla_don → 1152_agir_denge |
| `shake` | 03_engine.js | 9 | 18_km2 → 56_flow → 99zzz_v12 → 99zzzzzz_yol18 → 39_arena → 67_okunur → 932_konfor → 994_akis → 1087_kamera_yonetmen |
| `genDungeon` | 06_world.js | 9 | 24_layouts → 24b_regions → 67_balance → 75_biomes → 46_genis → 499_kat_tasarimi → 557_el_mahzen → 713_on_kat → 733_saglam_parti |
| `hudLayout` | 09b_hud.js | 9 | 47_fix → 80_mobile → 80_mobile → 87_portrait → 39_arena → 430_masaustu_hud → 593_duzen → 606_fener_hud → 1073_kontrol |
| `flashFx` | 03_engine.js | 9 | 65_combat2 → 99_vfx10 → 99zzz_a11y12 → 99zzz_fx13 → 99zzzzzz_r4b → 76_faz1 → 110_efekt → 835_iz → 1075_alan |
| `disposeRig` | 04_rig.js | 9 | 76_r1 → 99q_netfx10 → 99zzzzzzz_fps17 → 37_imza → 170_sovalye → 546_alt_kusanis → 553_kusanilan_gorunum → 594_ashfive → 760_yontu |
| `drawMap` | 09b_hud.js | 9 | 77_r2 → 99y_nav11 → 99zzzzzzz_mmic16 → 99zzzzzzzzzzzzz_kale21 → 30_son → 782_kasif → 854_kartografya → 932_konfor → 951_savas_renk_dili |
| `npcHTML` | 09_ui.js | 9 | 78_r3 → 99c_wpboss10 → 43_bolum → 116_istasyon → 485_bolum1 → 499_kat_tasarimi → 765_kafes → 871_dikis_ocak → 963_orste_ritim |
| `fgApply` | 69_fps.js | 9 | 99o_gfx10 → 31_net → 132_netlik → 138_kilit → 145_sehir → 674_perf_akis → 674_perf_akis → 706_akicilik → 995_panel |
| `banner` | 09_ui.js | 9 | 80_faz5 → 142_zarif → 472_apk_panel → 485_bolum1 → 638_mobil_bildirim → 754_akici_yukleme → 971_bagisla → 994_ferah → 1155_sessiz_serit |
| `T16` | 99zzzzzz_fix16.js | 9 | 597_hask_odulu → 616_settings_quick_start → 637_canta_karar → 841_et → 910_rituel → 1070_sefer → 1071_dinle → 1072_dil → 1073_kontrol |
| `openPanel` | 09_ui.js | 8 | 10b_click → 99zzzzzzzzzzzz_ux26 → 68_katman → 69_erisim → 127_odak → 608_touch_sprint → 684_panel → 1050_cihaz_raporu |
| `eqLook` | 10_main.js | 8 | 13_content → 18_km2 → 23_hero → 99zzzzzz_yol18 → 35_gear → 36_zirh → 38_suslem → 225_ilk_kiyafet |
| `pickup` | 08_events.js | 8 | 47_fix → 63_inis → 121_ozet → 349_avci_mocap_pickup → 380_sovalye_elden_alma → 566_cadi_bakis → 583_canli_ses → 723_yoldas |
| `ringFx` | 03_engine.js | 8 | 65_combat2 → 28_sakin → 76_faz1 → 773_beceri_dili → 773_beceri_dili → 812_kul_bocekleri → 813_devrilen_sutun → 842_okunur |
| `loop` | 10_main.js | 8 | 69_fps → 99zzzzz_set15 → 64_hz → 297_yukleme → 632_kare_olcum → 633_motor_dayanim → 1014_kare_bekcisi → 1112_kalite |
| `killFX` | 07b_skills.js | 8 | 437_dusman_tepkisi → 604_darbe_yarasi → 806_kesik → 807_son_darbe → 971_bagisla → 1015_saglik → 1135c_kopma → 1147c_oynat |
| `now` | 592_ses_miks.js | 8 | 594_ashfive → 698_canli_menu → 733_saglam_parti → 752_cumbus_patron → 807_son_darbe → 1014_kare_bekcisi → 1073_kontrol → 1149_darbe_izi |
| `modal` | 16_fun.js | 7 | 10b_click → 99zzzz_set14 → 68_katman → 127_odak → 906_kaos → 1025_patron_sahnesi → 1155_sessiz_serit |
| `updateEnemies` | 07_combat.js | 7 | 13_content → 34_mobclean → 76_r1 → 99zzzzzz_on → 35_anim → 95_studyo → 1147c_oynat |
| `zoneMul` | 07_combat.js | 7 | 15_big → 20_mid → 28_balance → 99x_bal11 → 99zzz_bal12 → 729_zorluk_egrisi → 730_sonsuz_inis |
| `salvage` | 09_ui.js | 7 | 15_big → 35_sfxhooks → 45_town3 → 99zzzzzzzzzzz_cmb25 → 523_item_uretim → 527_bugfix_opt → 1102b_namlu |
| `bigMsg` | 16_fun.js | 7 | 34_mobclean → 34_mobclean → 61_v15 → 66_combat3 → 67_okunur → 76_faz1 → 472_apk_panel |
| `say` | 13_content.js | 7 | 42_vo → 42_vo → 42_vo → 99zzzzzz_r3 → 99zzzzzzzzzzzzzz_intro27 → 149_npccol → 994_ferah |
| `mSpeed` | 07c_mastery.js | 7 | 56_flow → 94_grip10 → 99zzz_di15b → 99zzz_di15e → 670_kor_baskisi → 751_cumbus_olum → 980_hamle |
| `playS` | 01b_samples.js | 7 | 56_flow → 90_flow10 → 431_kadin_sesi → 494_kadin_ses → 580_ashbelow_ses → 592_ses_miks → 1071_dinle |
| `lordSpawn` | 46_lords.js | 7 | 57_bossroom → 488_slop → 518_buyuk_gelistirme → 714_gizli_patron → 972_dev_sirti → 1022_malzeme_isik → 1135e_patronlar |
| `loadSave` | 10_main.js | 7 | 99i_safe10 → 99w_cls10 → 99zzz_di15f → 99zzzzzzzzzzz_net25 → 263_kayit → 735_kayit_guvenligi → 870_dikis |
| `buildPlayerRig` | 10_main.js | 7 | 37_imza → 37_imza → 79_faz4 → 105_kahraman → 170_sovalye → 172_boy → 754_akici_yukleme |
| `bindPanel` | 09_ui.js | 7 | 520_bes_emanet → 531_koleksiyon_kusan → 539_zirh_oturusu → 540_migfer_uyumu → 546_alt_kusanis → 548_esya_portre → 977_esya_islem_guvenligi |
| `rcRecv` | 12c_party.js | 6 | 13_content → 18_km2 → 86_net10 → 99zzzzzz_r5k8 → 99zzzzzz_r5k8 → 733_saglam_parti |
| `cellHTML` | 09_ui.js | 6 | 14_more → 15_big → 99zzzzzz_r3 → 120_arama → 160_guclendir → 556_yeni_esya_resimleri |
| `rollRarity` | 05_items.js | 6 | 15_big → 17_gfx → 28_balance → 99zzzzzz_dov16 → 522_slop_gelistirme → 1152_agir_denge |
| `aimTarget` | 07_combat.js | 6 | 56_flow → 60_final → 99zzz_di15b → 99zzzzzzzz_rot21 → 433_fare_kilit → 439_akici_dovus |
| `llPush` | 47_fix.js | 6 | 76_r1 → 80_mobile → 99zzz_di15f → 99zzzzzz_r3 → 68_katman → 1155_sessiz_serit |
| `disposeZone` | 10_main.js | 6 | 99y_nav11 → 99zzz_perf12 → 99zzz_tex13 → 33_ayar → 633_motor_dayanim → 838_arena |
| `dprBase10` | 69_fps.js | 6 | 99zzz_rk17 → 31_net → 138_kilit → 153_ipad → 474_android_netlik → 674_perf_akis |
| `openNpc` | 09_ui.js | 6 | 99zzz_v12 → 221_mahzen_odagi → 583_canli_ses → 588_mocap_yuz → 765_kafes → 1093_ilk_yarim |
| `netBuildRemote` | 12_net.js | 6 | 99zzzzzz_yol18 → 99zzzzzzzzzzz_rk18 → 37_imza → 37_imza → 105_kahraman → 429_mobil_online |
| `w1Title` | 37_wave1.js | 6 | 142_zarif → 518_buyuk_gelistirme → 940_ara_kat → 971_bagisla → 1025_patron_sahnesi → 1155_sessiz_serit |
| `normal` | 694_pelerin.js | 6 | 696_suret → 698_canli_menu → 708_murekkep → 1074_kutsal → 1110_b_gemi → 1155_kuyu_icinde |
| `uEffOf` | 07d_extra.js | 5 | 13_content → 15_big → 77_r2 → 99zzzzzzzzzzz_cmb25 → 725_guc_muhru |
| `eqSig` | 10_main.js | 5 | 13_content → 99zzzzzz_yol18 → 36_zirh → 38_suslem → 225_ilk_kiyafet |
| `renderCreate` | 10_main.js | 5 | 18_km2 → 73_front → 28_kayd → 173_hareket → 178_yolcu_kaydi |
| `godCall` | 16_fun.js | 5 | 18_km2 → 99x_bal11 → 696_suret → 750_cumbus → 952_fener_kis |
| `bossDefeated` | 07_combat.js | 5 | 21_fun2 → 99zzz_di15e → 99zzz_di15f → 99zzz_end12 → 43_bolum |
| `propMesh` | 06_world.js | 5 | 22_assets → 95_col10 → 72_varlik → 76_faz1 → 1155_kuyu_icinde |
| `decorate` | 06_world.js | 5 | 22_assets → 72_varlik → 557_el_mahzen → 713_on_kat → 1155_kuyu_icinde |
| `enterWorld` | 25_world.js | 5 | 32_more → 41_props → 95_col10 → 99t_world10 → 99zzz_net12 |
| `w4Intro` | 40_wave4.js | 5 | 42_vo → 99k_prolog10 → 99zzzzzzzzzzzzzz_intro27 → 176_gemi_acilis → 1087_kamera_yonetmen |
| `aggro` | 07_combat.js | 5 | 78_r3 → 499_kat_tasarimi → 580_ashbelow_ses → 623_yz_algi → 980_hamle |
| `build21` | 99zzzzzzzzzzzzz_kale21.js | 5 | 99yk_kasaba148 → 157_kuyu3 → 220_kuyu_isaret → 519_kasaba_hikaye → 1091_anit |
| `spawnProj` | 07_combat.js | 5 | 99zzz_fx13 → 337_kivilcim_durusu → 437_dusman_tepkisi → 456_ates_topu → 589_storm |
| `openX` | 13_content.js | 5 | 99zzz_v12 → 99zzzzzzzzzzzz_ux26 → 99zzzzzzzzzzzzzz_gate27 → 119_padmenu → 221_mahzen_odagi |
| `kmNews` | 27_v103.js | 5 | 99zzzzzz_yol18 → 701_yenilik → 841_et → 920_yenilik → 979_ozgun25_haber |
| `nearestInter` | 08_events.js | 5 | 99zzzzzzzzzzzzz_kale21 → 126_cila → 149_npccol → 952_akilli_etkilesim → 961_kuyu_basi |
| `makeMythic` | 07g_mythic.js | 5 | 44_akis → 222_yeni_ganimet → 452_cadi_gok_isligi → 542_kalip_dengesi → 1074_kutsal |
| `itemValue` | 05_items.js | 5 | 47_cimri → 720_kale_insa → 728_okunur_para → 1030_deger → 1102b_namlu |
| `pose29` | 29_halk.js | 5 | 95_studyo → 362_npc_devriye → 519_kasaba_hikaye → 578_kasaba_kayitlari → 1090c_giydir |
| `killProj` | 07_combat.js | 5 | 456_ates_topu → 493_yemin → 739_oto_oyuncu → 773_beceri_dili → 870_dikis |
| `explode` | 07_combat.js | 5 | 456_ates_topu → 493_yemin → 580_ashbelow_ses → 764_tepkime → 835_iz |
| `skillInst` | 05_items.js | 5 | 493_yemin → 498_silah_tarzi → 579_kor_ofkesi → 787_combat_atlas → 870_dikis |
| `skillsHTML` | 09_ui.js | 4 | 13_content → 39_wave3 → 586_duello → 871_dikis_ocak |
| `enterKuyu` | 13_content.js | 4 | 14_more → 21_fun2 → 99zzzzzz_r5k8 → 485_bolum1 |
| `respawn` | 10_main.js | 4 | 14_more → 35_sfxhooks → 57_bossroom → 99zzzzzz_fix16 |
| `openChest` | 08_events.js | 4 | 16_fun → 577_sovalye_gecit → 583_canli_ses → 588_mocap_yuz |
| `weaponMesh` | 04_rig.js | 4 | 22_assets → 99w_cls10 → 72_varlik → 182_yedinci_kor |
| `moveEnt` | 06_world.js | 4 | 56_flow → 95_col10 → 78_faz3 → 817_saglam_konum |
| `hitstop` | 03_engine.js | 4 | 56_flow → 85_feel → 99zzz_v12 → 39_arena |
| `goTown` | 10_main.js | 4 | 59_music → 78_r3 → 99zzz_end12 → 297_yukleme |
| `sparks` | 03_engine.js | 4 | 60_final → 70_perf → 99_vfx10 → 994_ipek |
| `save` | 10_main.js | 4 | 70_perf → 99zzzzzz_fix16 → 735_kayit_guvenligi → 958_ekipman_setleri |
| `bcast` | 12_net.js | 4 | 99q_netfx10 → 99zzzzzzzzzz_net18 → 99zzzzzzzzzzz_rk18 → 498_silah_tarzi |
| `boltFx` | 03_engine.js | 4 | 99zzz_fx13 → 99zzz_v12 → 771_dovus_cikis → 773_beceri_dili |
| `addFx` | 03_engine.js | 4 | 99zzzzzz_r2 → 99zzzzzz_r4b → 690_netlik → 773_beceri_dili |
| `decal` | 03_engine.js | 4 | 99zzzzzzz_fps17 → 596_kafes_isciligi → 628_sanat → 835_iz |
| `drwItems10` | 99n_drawer10.js | 4 | 99zzzzzzzzzzz_net25 → 99zzzzzzzzzzzz_ux26 → 141_hudtek → 1078j_panel |
| `hubOpen26` | 99zzzzzzzzzzzz_ux26.js | 4 | 99zzzzzzzzzzzzzz_gate27 → 42_yuks → 61_defter → 765_kafes |
| `prfShow25` | 99zzzzzzzzzzz_prf25.js | 4 | 99zzzzzzzzzzzzzz_olcum27 → 260_rota → 260_rota → 581_mobil_olcum |
| `rig29` | 29_halk.js | 4 | 35_town → 95_studyo → 99_beden → 1090c_giydir |
| `trStr12` | 99zzz_i18n12.js | 4 | 111_ceviri → 738_ses_ve_dil → 1072_dil → 1116_dil_kalinti |
| `talk29` | 29_halk.js | 4 | 519_kasaba_hikaye → 583_canli_ses → 721_yasayan_halk → 738_ses_ve_dil |
| `stepSnd7` | 77_r2.js | 4 | 583_canli_ses → 628_sanat → 629_mahzen_adim → 991_ganimet_yuz |
| `color` | 596_kafes_isciligi.js | 4 | 689_zirh_ihtisam → 698_canli_menu → 972_dev_sirti → 1074_kutsal |
| `nz` | 01_util.js | 3 | 09b_hud → 592_ses_miks → 1026_ses_bekcisi |
| `uActive` | 07d_extra.js | 3 | 15_big → 18_km2 → 725_guc_muhru |
| `applyEnv` | 10_main.js | 3 | 18_km2 → 24_layouts → 99f_light10 |
| `newPlayer` | 10_main.js | 3 | 18_km2 → 1110_g_akis → 1152_agir_denge |
| `actMats` | 06_world.js | 3 | 22_assets → 30_tex → 99o_gfx10 |
| `focusables` | 11_pad.js | 3 | 31_padnav → 99zzz_i18n12 → 119_padmenu |
| `padClick` | 11_pad.js | 3 | 31_padnav → 99zzzzzz_fix16 → 99zzzzzz_fix16 |
| `rumble` | 11_pad.js | 3 | 33_android → 74_alpha → 590_mobil_his |
| `applyCurrency` | 05_items.js | 3 | 45_town3 → 583_canli_ses → 977_esya_islem_guvenligi |
| `padMark` | 11_pad.js | 3 | 47_fix → 99zzzzzz_r3 → 131_odak |
| `smoke` | 03_engine.js | 3 | 60_final → 99_vfx10 → 994_ipek |
| `previewTick` | 10_main.js | 3 | 73_front → 99zzzzzz_r3 → 34_v1 |
| `rm9Reconnect` | 81_online.js | 3 | 81_online → 99s_mig10 → 77_faz2 |
| `netPS` | 12_net.js | 3 | 86_net10 → 99q_netfx10 → 99zzzzzzzzzzz_rk18 |
| `arenaEnter` | 18_km2.js | 3 | 86_net10 → 99zzzzzz_fix16 → 221_mahzen_odagi |
| `setupComposer` | 03_engine.js | 3 | 99o_gfx10 → 31_net → 138_kilit |
| `proStart10` | 99k_prolog10.js | 3 | 99p_sfx10 → 99zzz_content12 → 99zzz_v12 |
| `drwToggle10` | 99n_drawer10.js | 3 | 99p_sfx10 → 32_kumanda → 617_clear_game_home |
| `critFlash` | 07c_mastery.js | 3 | 99zzz_a11y12 → 99zzzzzzzzzzz_cmb25 → 67_okunur |
| `buildTown` | 10_main.js | 3 | 99zzz_body12 → 99zzzzzzzzzzzzz_kale21 → 221_mahzen_odagi |
| `dmusWant` | 59_music.js | 3 | 99zzz_snd12 → 457_dinlenme_tasi → 603_katmanli_muzik |
| `killAlly` | 07b_skills.js | 3 | 99zzzzzz_dov16 → 710_golge_avcisi → 723_yoldas |
| `dropCur` | 08_events.js | 3 | 99zzzzzz_dov16 → 47_cimri → 971_bagisla |
| `bossPhase` | 07_combat.js | 3 | 99zzzzzz_r2 → 580_ashbelow_ses → 625_yz_patron |
| `mOnCombo` | 07c_mastery.js | 3 | 99zzzzzz_yol18 → 99zzzzzzz_cls17 → 182_yedinci_kor |
| `mesh35` | 99zzzzzzz_dus35.js | 3 | 99zzzzzzz_dus35 → 35_town → 40_dyz |
| `outline` | 17_gfx.js | 3 | 99zzzzzzz_fps17 → 708_murekkep → 760_yontu |
| `barkLine10` | 98_town10.js | 3 | 28_soz → 29_halk → 677_hasim |
| `heroBuild` | 23_hero.js | 3 | 35_gear → 36_zirh → 38_suslem |
| `terGen10` | 99j_terrain10.js | 3 | 65_arazi → 557_el_mahzen → 713_on_kat |
| `loadGLB` | 22_assets.js | 3 | 72_varlik → 522_slop_gelistirme → 754_akici_yukleme |
| `pick28` | 28_soz.js | 3 | 74_rivayet → 75_soz_j → 738_ses_ve_dil |
| `bars17` | 99zzzzzzz_fps17.js | 3 | 99_canli → 856_savas_tamponu → 998_ferah_sahne |
| `on138` | 138_kilit.js | 3 | 153_ipad → 474_android_netlik → 706_akicilik |
| `updateTele` | 07_combat.js | 3 | 217_tehlike_isareti → 752_cumbus_patron → 850_hamle_ongorusu |
| `mapOpen114` | 114_harita.js | 3 | 221_mahzen_odagi → 782_kasif → 854_kartografya |
| `makeChase` | 54_craft.js | 3 | 222_yeni_ganimet → 452_cadi_gok_isligi → 542_kalip_dengesi |
| `look170` | 170_sovalye.js | 3 | 225_ilk_kiyafet → 686_yeni_beden → 1095b_yuzey |
| `gmEnemy` | 04d_models.js | 3 | 257_dusman_darbe_tepkisi → 544_mahzen_yaratiklari → 594_ashfive |
| `active` | 07_combat.js | 3 | 259_temas → 415_ganimet_orani → 539_zirh_oturusu |
| `prfStart25` | 99zzzzzzzzzzz_prf25.js | 3 | 260_rota → 338_kare_tampon → 581_mobil_olcum |
| `prfText25` | 99zzzzzzzzzzz_prf25.js | 3 | 260_rota → 338_kare_tampon → 581_mobil_olcum |
| `auInit` | 01_util.js | 3 | 265_kayitli_darbe_sesi → 580_ashbelow_ses → 583_canli_ses |
| `doPattern` | 07_combat.js | 3 | 270_patron_hamle_silueti → 625_yz_patron → 860_kopan_uzuv |
| `pickAll` | 09c_icons.js | 3 | 380_sovalye_elden_alma → 566_cadi_bakis → 583_canli_ses |
| `makeUnique` | 05_items.js | 3 | 418_ganimet_temposu → 493_yemin → 726_oynayis_esyasi |
| `hzPick64` | 64_hz.js | 3 | 486_fps60 → 706_akicilik → 995_kalibrasyon |
| `useShrine` | 08_events.js | 3 | 577_sovalye_gecit → 583_canli_ses → 1152_agir_denge |
| `bindSet` | 09_ui.js | 3 | 583_canli_ses → 613_mobile_skill_shades → 620_mobile_scene_grade |
| `rehTick96` | 96_rehber.js | 3 | 591_ilk3 → 1070_sefer → 1093_ilk_yarim |
| `openGuardChest` | 08_events.js | 2 | 13_content → 583_canli_ses |
| `invHTML` | 09_ui.js | 2 | 15_big → 99zzzzzz_r3 |
| `clrTick` | 14_more.js | 2 | 16_fun → 99zzzzzzzzz_ui18 |
| `netHTML` | 12_net.js | 2 | 18_km2 → 81_online |
| `propMats` | 06_world.js | 2 | 22_assets → 99zzz_tex13 |
| `saCast` | 26_action.js | 2 | 40_wave4 → 99q_netfx10 |
| `addRandMod` | 05_items.js | 2 | 53_design → 600_kadim_ganimet |
| `returnToDungeon` | 10_main.js | 2 | 59_music → 297_yukleme |
| `labelText` | 08_events.js | 2 | 60_final → 99zzz_i18n12 |
| `enemyAct` | 07_combat.js | 2 | 64_anim → 66_combat3 |
| `biomeOf` | 75_biomes.js | 2 | 77_r2 → 499_kat_tasarimi |
| `bossCard` | 57_bossroom.js | 2 | 78_r3 → 1025_patron_sahnesi |
| `updateRemotes` | 12_net.js | 2 | 86_net10 → 99q_netfx10 |
| `updateHaz` | 07_combat.js | 2 | 90_flow10 → 95_studyo |
| `brazier` | 06_world.js | 2 | 95_col10 → 998_ferah_sahne |
| `snapPush` | 12c_party.js | 2 | 97_net10 → 99zzzzzzzzzz_net18 |
| `updateLights` | 03_engine.js | 2 | 99j_terrain10 → 804_kuyunun_nefesi |
| `qgTalk10` | 98_town10.js | 2 | 99p_sfx10 → 583_canli_ses |
| `evRoll` | 13_content.js | 2 | 99r_coop10 → 99zzzzzz_dov16 |
| `castSpear` | 16_fun.js | 2 | 99x_bal11 → 952_fener_kis |
| `updateLabels` | 08_events.js | 2 | 99zz_perf11 → 99zzzz_set14 |
| `genTown` | 06_world.js | 2 | 99zzz_body12 → 99zzzzzzzzzzzzz_kale21 |
| `proGate10` | 99k_prolog10.js | 2 | 99zzz_content12 → 99zzz_v12 |
| `tzDone` | 54_craft.js | 2 | 99zzz_content12 → 163_secerek |
| `intro11` | 99z_boss11.js | 2 | 99zzz_ic12 → 744_gorsel_ikon |
| `netRevived` | 13_content.js | 2 | 99zzz_snd12 → 99zzzzzz_fix16 |
| `hMat` | 23_hero.js | 2 | 99zzz_tex12 → 100_deri |
| `dropOrb` | 08_events.js | 2 | 99zzzzzz_dov16 → 1152_agir_denge |
| `upd` | ? | 2 | 99zzzzzz_r2 → 99zzzzzz_r4b |
| `updateAllies` | 07b_skills.js | 2 | 99zzzzzz_r2 → 40_dyz |
| `dthRecap` | 55_qol.js | 2 | 99zzzzzz_r4b → 99zzzzzzzzzzz_cmb25 |
| `enterUber12` | 99zzz_end12.js | 2 | 99zzzzzz_r5k8 → 485_bolum1 |
| `pasHTML` | 09_ui.js | 2 | 99zzzzzz_yol18 → 43_bolum |
| `netLook` | 12_net.js | 2 | 99zzzzzz_yol18 → 429_mobil_online |
| `yolCard18` | 99zzzzzz_yol18.js | 2 | 99zzzzzz_yolk20 → 112_yolipucu |
| `yolInfo18` | 99zzzzzz_yol18.js | 2 | 99zzzzzz_yolk20 → 112_yolipucu |
| `ghostOf` | 07c_mastery.js | 2 | 99zzzzzzz_fps17 → 170_sovalye |
| `pay` | 09_ui.js | 2 | 99zzzzzzzzzzz_cnt25 → 583_canli_ses |
| `barkShow10` | 98_town10.js | 2 | 28_soz → 738_ses_ve_dil |
| `tlBuild10` | 98_town10.js | 2 | 29_halk → 145_sehir |
| `tlStep10` | 98_town10.js | 2 | 29_halk → 35_town |
| `netSkill` | 12_net.js | 2 | 39_arena → 498_silah_tarzi |
| `layoutMobileHud10` | 87_portrait.js | 2 | 39_arena → 98_mobilyay |
| `addAlly` | 07b_skills.js | 2 | 40_dyz → 710_golge_avcisi |
| `makeDivine` | 18_km2.js | 2 | 44_akis → 1074_kutsal |
| `lordSetup` | 46_lords.js | 2 | 45_duzelt → 1135e_patronlar |
| `skip27` | 99zzzzzzzzzzzzzz_intro27.js | 2 | 60_ilk → 1110_e_liman |
| `gY10` | 99j_terrain10.js | 2 | 65_arazi → 152_decal |
| `dropMat` | 08_events.js | 2 | 66_ganimet → 971_bagisla |
| `modalClose` | 16_fun.js | 2 | 68_katman → 127_odak |
| `start28` | 28_soz.js | 2 | 74_rivayet → 738_ses_ve_dil |
| `navGoal11` | 99y_nav11.js | 2 | 96_rehber → 733_saglam_parti |
| `ctBtn63` | 63_inis.js | 2 | 98_mobilyay → 765_kafes |
| `warmRig17` | 99zzzzzzz_fps17.js | 2 | 102_dusman → 754_akici_yukleme |
| `padGet` | 11_pad.js | 2 | 131_odak → 490_gece |
| `achToast` | 61_v15.js | 2 | 142_zarif → 1155_sessiz_serit |
| `updateZoneAnim` | 06_world.js | 2 | 145_sehir → 752_cumbus_patron |
| `cageTick21` | 99zzzzzzzzzzzzz_kale21.js | 2 | 151_kuyu2 → 583_canli_ses |
| `skPre` | 13_content.js | 2 | 159_efsmuc → 164_set6 |
| `gemGive` | 15_big.js | 2 | 159_efsmuc → 159_efsmuc |
| `showCreate` | 10_main.js | 2 | 211_ux_baslangic → 1110_g_akis |
| `shipShow176` | 176_gemi_acilis.js | 2 | 211_ux_baslangic → 233_npc_diyalog |
| `upToast` | 09c_icons.js | 2 | 235_ilk_yukseltme → 1155_sessiz_serit |
| `prfFrame25` | 99zzzzzzzzzzz_prf25.js | 2 | 260_rota → 338_kare_tampon |
| `tip424` | 05_items.js | 2 | 451_sovalye_ocak → 452_cadi_gok_isligi |
| `storyHTML` | 15_big.js | 2 | 453_ostrel_kronigi → 522_slop_gelistirme |
| `syncCtx146` | 146_kuyu.js | 2 | 472_apk_panel → 780_muhur |
| `btApply77` | 77_faz2.js | 2 | 474_telefon_hud → 606_fener_hud |
| `step` | 310_savas_yon_gecisi.js | 2 | 545_mahzen_yaratiklari → 782_kasif |
| `w3Ledge` | 39_wave3.js | 2 | 557_el_mahzen → 713_on_kat |
| `clock` | 270_patron_hamle_silueti.js | 2 | 579_kor_ofkesi → 594_ashfive |
| `itemAction` | 09_ui.js | 2 | 583_canli_ses → 977_esya_islem_guvenligi |
| `gateShow27` | 99zzzzzzzzzzzzzz_gate27.js | 2 | 583_canli_ses → 994_ferah |
| `quickAct` | 09c_icons.js | 2 | 583_canli_ses → 977_esya_islem_guvenligi |
| `bossSeal` | 57_bossroom.js | 2 | 583_canli_ses → 838_arena |
| `weight` | 585_ashengine.js | 2 | 589_storm → 965_ses_yonu |
| `levelUpFx` | 07c_mastery.js | 2 | 590_mobil_his → 752_cumbus_patron |
| `rehBox96` | 96_rehber.js | 2 | 591_ilk3 → 1070_sefer |
| `tone` | 01_util.js | 2 | 592_ses_miks → 1026_ses_bekcisi |
| `volApply10` | 99v_vol10.js | 2 | 592_ses_miks → 967_duyu_takasi |
| `pickTarget` | 07_combat.js | 2 | 621_yz_temel → 717_dusman_kavgasi |
| `bossAI` | 07_combat.js | 2 | 625_yz_patron → 1154_boss_dovusu |
| `warm17` | 99zzzzzzz_fps17.js | 2 | 674_perf_akis → 754_akici_yukleme |
| `clone170` | 170_sovalye.js | 2 | 686_yeni_beden → 1095b_yuzey |
| `parca672` | 672_gorsel_beden.js | 2 | 689_zirh_ihtisam → 1074_kutsal |
| `kare` | 01d_gorsel744.js | 2 | 694_pelerin → 833_ates |
| `dec17` | 99zzzzzzz_fps17.js | 2 | 702_tarama → 754_akici_yukleme |
| `glObj76` | 76_faz1.js | 2 | 708_murekkep → 1090d_esnaf |
| `netLeave` | 12_net.js | 2 | 733_saglam_parti → 733_saglam_parti |
| `key` | 609_social_top.js | 2 | 733_saglam_parti → 780_muhur |
| `fireBurst` | 03_engine.js | 2 | 750_cumbus → 1075_alan |
| `mapClose114` | 114_harita.js | 2 | 782_kasif → 854_kartografya |
| `mapDraw114` | 114_harita.js | 2 | 782_kasif → 854_kartografya |
| `autoLoad` | 09b_hud.js | 2 | 870_dikis → 1152_agir_denge |
| `id` | 554_boyali_esya.js | 2 | 961_kuyu_basi → 964_vitray_gunlugu |
| `step27` | 99zzzzzzzzzzzzzz_intro27.js | 2 | 1110_e_liman → 1110_g_akis |
| `mUpdate` | 07c_mastery.js | 1 | 13_content |
| `uStats` | 07d_extra.js | 1 | 13_content |
| `netTick` | 12_net.js | 1 | 13_content |
| `skillBtnHTML` | 09b_hud.js | 1 | 14_more |
| `qReward` | 13_content.js | 1 | 15_big |
| `xOnKill` | 13_content.js | 1 | 16_fun |
| `myFxOf` | 07g_mythic.js | 1 | 18_km2 |
| `wantAuto` | 08_events.js | 1 | 18_km2 |
| `dismount` | 07b_skills.js | 1 | 18_km2 |
| `enterHeart` | 15_big.js | 1 | 18_km2 |
| `masteryLevelUp` | 07c_mastery.js | 1 | 19_ascend |
| `ilahUp` | 07f_ilah.js | 1 | 19_ascend |
| `w4Story` | 40_wave4.js | 1 | 42_vo |
| `w6Npcs` | 45_town3.js | 1 | 49_kahya |
| `rollAff` | 05_items.js | 1 | 53_design |
| `portalAct` | 08_events.js | 1 | 59_music |
| `fadeMat` | 03_engine.js | 1 | 70_perf |
| `setSlot` | 10_main.js | 1 | 70_perf |
| `vPlay` | 64_anim.js | 1 | 79_input |
| `llFit` | 47_fix.js | 1 | 80_mobile |
| `roomJoin` | 12b_room.js | 1 | 81_online |
| `roomLost` | 12b_room.js | 1 | 81_online |
| `togglePanel` | 09_ui.js | 1 | 81_online |
| `accPut` | 72_account.js | 1 | 81_online |
| `pvpHurt` | 18_km2.js | 1 | 85_feel |
| `pvpFx9` | 18_km2.js | 1 | 86_net10 |
| `arenaApply` | 18_km2.js | 1 | 86_net10 |
| `p2Put` | 41_props.js | 1 | 95_col10 |
| `sendP` | 12_net.js | 1 | 97_net10 |
| `saList` | 26_action.js | 1 | 99b_capstone10 |
| `ilahXp` | 07f_ilah.js | 1 | 99l_ilahgate10 |
| `pbr` | 22_assets.js | 1 | 99o_gfx10 |
| `proEnd10` | 99k_prolog10.js | 1 | 99p_sfx10 |
| `newZone` | 06_world.js | 1 | 99t_world10 |
| `seeded` | 12_net.js | 1 | 99t_world10 |
| `enterTrain10` | 99u_train10.js | 1 | 99u_train10 |
| `houseRoofs21` | 99zzzzzzzzzzzzz_kale21.js | 1 | 99yk_kasaba148 |
| `shell21` | 99zzzzzzzzzzzzz_kale21.js | 1 | 99yk_kasaba148 |
| `ashRain11` | 99z_boss11.js | 1 | 99zz_perf11 |
| `coopMob10` | 99r_coop10.js | 1 | 99zz_perf11 |
| `optApply` | 18_km2.js | 1 | 99zzz_a11y12 |
| `qgSpawn10` | 98_town10.js | 1 | 99zzz_body12 |
| `gather11` | 99zzz_base11.js | 1 | 99zzz_content12 |
| `v5Floor` | 61_v15.js | 1 | 99zzz_di15f |
| `kdxRows15` | 99zzz_di15d.js | 1 | 99zzz_di15f |
| `qIcon10` | 98_town10.js | 1 | 99zzz_ic12 |
| `zoneKey` | 12_net.js | 1 | 99zzz_net12 |
| `enterDir10` | 99t_world10.js | 1 | 99zzz_net12 |
| `accPanelRender` | 73_front.js | 1 | 99zzz_net12 |
| `clothTex` | 01_util.js | 1 | 99zzz_perf12 |
| `txZone12` | 99zzz_tex12.js | 1 | 99zzz_tex12 |
| `camPunch` | 03_engine.js | 1 | 99zzz_v12 |
| `enemyModel` | 04d_models.js | 1 | 99zzzzzz_dov16 |
| `gmFlash` | 04d_models.js | 1 | 99zzzzzz_dov16 |
| `bWork11` | 99zzz_base11.js | 1 | 99zzzzzz_fix16 |
| `errPush10` | 99i_safe10.js | 1 | 99zzzzzz_fix16 |
| `payCost` | 07_combat.js | 1 | 99zzzzzz_on |
| `ntfMid10` | 99h_ntf10.js | 1 | 99zzzzzz_r3 |
| `mergeGeos6` | 76_r1.js | 1 | 99zzzzzz_r4b |
| `openUber12` | 99zzz_end12.js | 1 | 99zzzzzz_r5k8 |
| `baseOpen11` | 99zzz_base11.js | 1 | 99zzzzzz_r5k8 |
| `rcGo` | 12c_party.js | 1 | 99zzzzzz_r5k8 |
| `rcTitle` | 12c_party.js | 1 | 99zzzzzz_r5k8 |
| `vfxLv10` | 99_vfx10.js | 1 | 99zzzzzz_yol18 |
| `yolFinale18` | 99zzzzzz_yol18.js | 1 | 99zzzzzz_yol18 |
| `kdxOpen15` | 99zzz_di15d.js | 1 | 99zzzzzz_zkdx19 |
| `hg` | 23_hero.js | 1 | 99zzzzzzz_fps17 |
| `pfMark16` | 99zzzzzz_fix16.js | 1 | 99zzzzzzz_hud16 |
| `doorOffer` | 16_fun.js | 1 | 99zzzzzzzzz_ui18 |
| `snapAt` | 12c_party.js | 1 | 99zzzzzzzzzz_net18 |
| `netES` | 12_net.js | 1 | 99zzzzzzzzzz_net18 |
| `puppetStep` | 12_net.js | 1 | 99zzzzzzzzzz_net18 |
| `netHz10` | 12_net.js | 1 | 99zzzzzzzzzz_net18 |
| `partyFrames` | 12c_party.js | 1 | 99zzzzzzzzzzz_rk18 |
| `dpFetch17` | 99zzz_rk17.js | 1 | 99zzzzzzzzzzz_rk18 |
| `rkHTML17` | 99zzz_rk17.js | 1 | 99zzzzzzzzzzz_rk18 |
| `furn21` | 99zzzzzzzzzzzzz_kale21.js | 1 | 99zzzzzzzzzzzzz_kale21 |
| `clickSteer` | 10b_click.js | 1 | 99zzzzzzzzzzzzzz_intro27 |
| `wbTick25` | 99zzzzzzzzzzz_net25.js | 1 | 30_son |
| `tlMk10` | 98_town10.js | 1 | 35_town |
| `after` | 07_combat.js | 1 | 39_arena |
| `netOnSpawn` | 12_net.js | 1 | 39_arena |
| `badges26` | 99zzzzzzzzzzzz_ux26.js | 1 | 42_yuks |
| `midArena` | 20_mid.js | 1 | 45_duzelt |
| `busy14` | 99zzzz_set14.js | 1 | 60_ilk |
| `intro27Start` | 99zzzzzzzzzzzzzz_intro27.js | 1 | 60_ilk |
| `dvCard8` | 78_r3.js | 1 | 63_inis |
| `terEdges10` | 99j_terrain10.js | 1 | 65_arazi |
| `comboPop` | 07d_extra.js | 1 | 67_okunur |
| `placeGLB` | 22_assets.js | 1 | 72_varlik |
| `F` | 21_fun2.js | 1 | 73_atolye |
| `end28` | 28_soz.js | 1 | 74_rivayet |
| `inter` | 21_fun2.js | 1 | 76_faz1 |
| `shrineMesh` | 06_world.js | 1 | 76_faz1 |
| `lairPlace15` | 99zzz_di15f.js | 1 | 76_faz1 |
| `updateProj` | 07_combat.js | 1 | 95_studyo |
| `step29` | 29_halk.js | 1 | 95_studyo |
| `merge29` | 29_halk.js | 1 | 99_beden |
| `body99` | 99_beden.js | 1 | 99_donat |
| `sk17` | 99zzzzzzz_fps17.js | 1 | 102_dusman |
| `uiRight73` | 73_atolye.js | 1 | 104_anatomi |
| `partSer73` | 73_atolye.js | 1 | 104_anatomi |
| `loadDoc73` | 73_atolye.js | 1 | 104_anatomi |
| `snapDoc73` | 73_atolye.js | 1 | 104_anatomi |
| `apply73` | 73_atolye.js | 1 | 104_anatomi |
| `pushU73` | 73_atolye.js | 1 | 104_anatomi |
| `oyun73` | 73_atolye.js | 1 | 104_anatomi |
| `close73` | 73_atolye.js | 1 | 104_anatomi |
| `bake73` | 73_atolye.js | 1 | 104_anatomi |
| `thumb73` | 73_atolye.js | 1 | 104_anatomi |
| `pick73` | 73_atolye.js | 1 | 104_anatomi |
| `save73` | 73_atolye.js | 1 | 104_anatomi |
| `dene73` | 73_atolye.js | 1 | 104_anatomi |
| `yeniModal73` | 73_atolye.js | 1 | 104_anatomi |
| `init73` | 73_atolye.js | 1 | 104_anatomi |
| `render95` | 95_studyo.js | 1 | 104_anatomi |
| `chDl95` | 95_studyo.js | 1 | 104_anatomi |
| `imzaGeo37` | 37_imza.js | 1 | 105_kahraman |
| `imza37` | 37_imza.js | 1 | 105_kahraman |
| `a11yApply12` | 99zzz_a11y12.js | 1 | 109_okunur |
| `okApply109` | 109_okunur.js | 1 | 109_okunur |
| `spr13` | 99zzz_fx13.js | 1 | 110_efekt |
| `trNode12` | 99zzz_i18n12.js | 1 | 111_ceviri |
| `kdxUy19` | 99zzzzzz_zkdx19.js | 1 | 112_yolipucu |
| `qTracker` | 14_more.js | 1 | 115_takip |
| `lfHide` | 18_km2.js | 1 | 117_ganimet |
| `drwPadOpen32` | 32_kumanda.js | 1 | 119_padmenu |
| `saRing` | 26_action.js | 1 | 122_mesaj |
| `cuText14` | 99zzzzzz_r3.js | 1 | 123_kure |
| `dev131set` | 131_odak.js | 1 | 131_odak |
| `natDpr31` | 31_net.js | 1 | 132_netlik |
| `netInit31` | 31_net.js | 1 | 138_kilit |
| `ml18` | 99zzzzzzzzzzz_rk18.js | 1 | 141_hudtek |
| `inv5Toast` | 63_innov.js | 1 | 142_zarif |
| `init29` | 29_halk.js | 1 | 145_sehir |
| `tlActorCount10` | 98_town10.js | 1 | 145_sehir |
| `begin29` | 29_halk.js | 1 | 145_sehir |
| `doorAsk18` | 99zzzzzzzzz_ui18.js | 1 | 146_kuyu |
| `cine` | 10_main.js | 1 | 146_kuyu |
| `townPortal` | 10_main.js | 1 | 149_npccol |
| `drsTick` | 12c_party.js | 1 | 153_ipad |
| `wellGlow78` | 78_faz3.js | 1 | 157_kuyu3 |
| `beamAt11` | 99y_nav11.js | 1 | 157_kuyu3 |
| `parAdd25` | 99zzzzzzzzzzz_cmb25.js | 1 | 165_glif |
| `imzaDef37` | 37_imza.js | 1 | 168_duru |
| `gmPlayer` | 04d_models.js | 1 | 170_sovalye |
| `text173` | 173_hareket.js | 1 | 173_hareket |
| `wOrn38` | 38_suslem.js | 1 | 182_yedinci_kor |
| `poseAt` | 04b_anim.js | 1 | 215_savas_pozu |
| `attack180` | 180_oyun_hareket.js | 1 | 215_savas_pozu |
| `finish17` | 99zzzzzzz_cls17.js | 1 | 216_savas_imzasi |
| `enterSea` | 18_km2.js | 1 | 221_mahzen_odagi |
| `soonOpen221` | 221_mahzen_odagi.js | 1 | 221_mahzen_odagi |
| `primary` | 215_savas_pozu.js | 1 | 265_kayitli_darbe_sesi |
| `pwarp` | 59_music.js | 1 | 297_yukleme |
| `shootAct10` | 94_grip10.js | 1 | 341_avci_geris |
| `scan` | 99zzz_perf12.js | 1 | 354_npc_mocap |
| `spine` | 256_esnek_darbe.js | 1 | 452_cadi_gok_isligi |
| `ailTick` | 07_combat.js | 1 | 458_buz_halkasi |
| `tip` | 15_big.js | 1 | 472_apk_panel |
| `labelPlace08` | 08_events.js | 1 | 472_apk_panel |
| `netOn31` | 31_net.js | 1 | 474_android_netlik |
| `kuyuOpen` | 13_content.js | 1 | 485_bolum1 |
| `openMap` | 10_main.js | 1 | 485_bolum1 |
| `bounceProj` | 07_combat.js | 1 | 493_yemin |
| `updateOrbits` | 07b_skills.js | 1 | 493_yemin |
| `wpnW10` | 85_feel.js | 1 | 498_silah_tarzi |
| `queue` | 297_yukleme.js | 1 | 499_kat_tasarimi |
| `news29` | 29_halk.js | 1 | 519_kasaba_hikaye |
| `nameItem` | 05_items.js | 1 | 522_slop_gelistirme |
| `stGam116` | 116_istasyon.js | 1 | 522_slop_gelistirme |
| `open` | 335_hud_sure.js | 1 | 522_slop_gelistirme |
| `gao13` | 99zzz_tex12.js | 1 | 524_ocak_isigi |
| `draw` | 60_final.js | 1 | 530_demirci_katalog |
| `w4FirstFloor` | 40_wave4.js | 1 | 557_el_mahzen |
| `w3Crack` | 39_wave3.js | 1 | 557_el_mahzen |
| `w3Secrets` | 39_wave3.js | 1 | 557_el_mahzen |
| `w3Seal` | 39_wave3.js | 1 | 557_el_mahzen |
| `refreshSkillBtns` | 09b_hud.js | 1 | 580_ashbelow_ses |
| `gateMsg27` | 99zzzzzzzzzzzzzz_gate27.js | 1 | 583_canli_ses |
| `bindNpc` | 09_ui.js | 1 | 583_canli_ses |
| `strike21` | 99zzzzzzzzzzzzz_kale21.js | 1 | 583_canli_ses |
| `tlSfx10` | 98_town10.js | 1 | 583_canli_ses |
| `smartEquip` | 09c_icons.js | 1 | 583_canli_ses |
| `sellJunk` | 09c_icons.js | 1 | 583_canli_ses |
| `qgEvent10` | 98_town10.js | 1 | 583_canli_ses |
| `K3qCheck` | 45_town3.js | 1 | 583_canli_ses |
| `K3selviTalk` | 45_town3.js | 1 | 583_canli_ses |
| `openVault` | 08_events.js | 1 | 583_canli_ses |
| `bossRoomEnter` | 57_bossroom.js | 1 | 583_canli_ses |
| `bossUnseal` | 57_bossroom.js | 1 | 583_canli_ses |
| `answer29` | 29_halk.js | 1 | 583_canli_ses |
| `greet21` | 99zzzzzzzzzzzzz_kale21.js | 1 | 583_canli_ses |
| `line28` | 28_soz.js | 1 | 583_canli_ses |
| `voPlay` | 42_vo.js | 1 | 583_canli_ses |
| `toll557` | 557_el_mahzen.js | 1 | 583_canli_ses |
| `openGate557` | 557_el_mahzen.js | 1 | 583_canli_ses |
| `stage` | 436_ofke_zinciri.js | 1 | 589_storm |
| `item` | 589_storm.js | 1 | 589_storm |
| `perfect62` | 62_dovus.js | 1 | 590_mobil_his |
| `updateDN` | 09_ui.js | 1 | 594_ashfive |
| `state` | 261_dogal_postur.js | 1 | 594_ashfive |
| `cage557` | 557_el_mahzen.js | 1 | 596_kafes_isciligi |
| `shaft557` | 557_el_mahzen.js | 1 | 596_kafes_isciligi |
| `bell557` | 557_el_mahzen.js | 1 | 596_kafes_isciligi |
| `d1_557` | 557_el_mahzen.js | 1 | 596_kafes_isciligi |
| `live` | 252_hareket_sesi.js | 1 | 597_hask_odulu |
| `fevRoll` | 21_fun2.js | 1 | 598_kafes_ritmi |
| `mmX` | 14_more.js | 1 | 607_su_rotasi |
| `resetTransient9` | 79_input.js | 1 | 608_touch_sprint |
| `setFind26` | 99zzzzzzzzzzzz_ux26.js | 1 | 616_settings_quick_start |
| `hubToggle26` | 99zzzzzzzzzzzz_ux26.js | 1 | 617_clear_game_home |
| `nearestPlayerFor` | 12_net.js | 1 | 621_yz_temel |
| `setToast20` | 99zzzzzzzz_ui20.js | 1 | 626_panel_sade |
| `mode132` | 132_netlik.js | 1 | 627_fps_kokten |
| `updatePlayer` | 10_main.js | 1 | 629_mahzen_adim |
| `play` | 252_hareket_sesi.js | 1 | 629_mahzen_adim |
| `run` | 608_touch_sprint.js | 1 | 632_kare_olcum |
| `geo17` | 99zzzzzzz_fps17.js | 1 | 633_motor_dayanim |
| `clearTransient` | 10_main.js | 1 | 633_motor_dayanim |
| `guard557` | 557_el_mahzen.js | 1 | 635_bestiyar_modelleri |
| `bossAcc99` | 99_patron.js | 1 | 635_bestiyar_modelleri |
| `bone` | 223_yeni_zirh.js | 1 | 635_bestiyar_modelleri |
| `bark` | 635_bestiyar_modelleri.js | 1 | 635_bestiyar_modelleri |
| `face` | 75_biomes.js | 1 | 635_bestiyar_modelleri |
| `kenarE628` | 628_sanat.js | 1 | 671_gorsel |
| `hzLadder64` | 64_hz.js | 1 | 674_perf_akis |
| `hzDown64` | 64_hz.js | 1 | 674_perf_akis |
| `lock138` | 138_kilit.js | 1 | 674_perf_akis |
| `arcFx` | 07b_skills.js | 1 | 678_cehre |
| `bindPas` | 09_ui.js | 1 | 684_panel |
| `load170` | 170_sovalye.js | 1 | 686_yeni_beden |
| `att170` | 170_sovalye.js | 1 | 686_yeni_beden |
| `hero673` | 673_yatay_ui.js | 1 | 688_canta_poz |
| `on628` | 628_sanat.js | 1 | 689_zirh_ihtisam |
| `ashPixelRatio` | ? | 1 | 706_akicilik |
| `pathHTML` | 15_big.js | 1 | 710_golge_avcisi |
| `hitTarget` | 07_combat.js | 1 | 717_dusman_kavgasi |
| `rec269` | 269_para.js | 1 | 728_okunur_para |
| `paraOpen269` | 269_para.js | 1 | 728_okunur_para |
| `w5Dress` | 43_world2.js | 1 | 733_saglam_parti |
| `onPeerOpen` | 12_net.js | 1 | 733_saglam_parti |
| `peerGone` | 12_net.js | 1 | 733_saglam_parti |
| `mekan29` | 29_halk.js | 1 | 738_ses_ve_dil |
| `bark29` | 29_halk.js | 1 | 738_ses_ve_dil |
| `etek672` | 672_gorsel_beden.js | 1 | 739_oto_oyuncu |
| `carp08` | 08_events.js | 1 | 752_cumbus_patron |
| `yayla08` | 08_events.js | 1 | 752_cumbus_patron |
| `isit674` | 674_perf_akis.js | 1 | 754_akici_yukleme |
| `hitArea` | 07b_skills.js | 1 | 764_tepkime |
| `hazard` | 07_combat.js | 1 | 764_tepkime |
| `gateName27` | 99zzzzzzzzzzzzzz_gate27.js | 1 | 765_kafes |
| `floorStart25` | 99zzzzzzzzzzz_cnt25.js | 1 | 765_kafes |
| `sfStart` | 52_sefer.js | 1 | 765_kafes |
| `enemyLoot08` | 08_events.js | 1 | 766_az_dusman |
| `cache` | 434_akrobatik_vurgu.js | 1 | 771_dovus_cikis |
| `dropStrike` | 07b_skills.js | 1 | 773_beceri_dili |
| `once` | 253_darbe_yuzeyi.js | 1 | 773_beceri_dili |
| `target` | 418_ganimet_temposu.js | 1 | 782_kasif |
| `kenar628` | 628_sanat.js | 1 | 841_et |
| `mapBuild114` | 114_harita.js | 1 | 854_kartografya |
| `mapGo114` | 114_harita.js | 1 | 854_kartografya |
| `down` | 723_yoldas.js | 1 | 854_kartografya |
| `haskChoose557` | 557_el_mahzen.js | 1 | 860_kopan_uzuv |
| `drop557` | 557_el_mahzen.js | 1 | 860_kopan_uzuv |
| `gisli557` | 557_el_mahzen.js | 1 | 860_kopan_uzuv |
| `runesHTML` | 13_content.js | 1 | 871_dikis_ocak |
| `data` | 577_sovalye_gecit.js | 1 | 932_konfor |
| `realFloor` | 20_mid.js | 1 | 940_ara_kat |
| `deathCheckpoint470` | 10_main.js | 1 | 940_ara_kat |
| `bas` | 696_suret.js | 1 | 942_zifiri |
| `at` | 61_v15.js | 1 | 957_yasayan_kalintilar |
| `raw` | 603_katmanli_muzik.js | 1 | 964_ozellik_avcisi |
| `snap14` | 99zzzzz_inv14.js | 1 | 977_esya_islem_guvenligi |
| `undoBar14` | 99zzzzz_inv14.js | 1 | 977_esya_islem_guvenligi |
| `undo14` | 99zzzzz_inv14.js | 1 | 977_esya_islem_guvenligi |
| `vcurStep` | 11_pad.js | 1 | 994_ferah |
| `inside` | 583_canli_ses.js | 1 | 994_ipek |
| `burst` | 594_ashfive.js | 1 | 994_ipek |
| `haze` | 994_ipek.js | 1 | 994_ipek |
| `slashFx` | 07e_vfx.js | 1 | 997_sovalye_vurus |
| `sndDecode10` | 89_perf10.js | 1 | 1005_perf45_ses |
| `spawnDebris` | 07b_skills.js | 1 | 1015_saglik |
| `tlFill10` | 98_town10.js | 1 | 1015_saglik |
| `ntfCrit10` | 99h_ntf10.js | 1 | 1025_patron_sahnesi |
| `q142` | 142_zarif.js | 1 | 1025_patron_sahnesi |
| `teleHits` | 07_combat.js | 1 | 1025_patron_sahnesi |
| `lbPush` | 13_content.js | 1 | 1034_yonetici |
| `guide` | 782_kasif.js | 1 | 1070_sefer |
| `btEdit77` | 77_faz2.js | 1 | 1073_kontrol |
| `boy` | 963_orste_ritim.js | 1 | 1074_kutsal |
| `son` | 865_mahkeme.js | 1 | 1075_alan |
| `frostBurst` | 03_engine.js | 1 | 1075_alan |
| `elBurst` | 07b_skills.js | 1 | 1075_alan |
| `sonra` | 626_panel_sade.js | 1 | 1078k_icses |
| `nobet1084` | 1084_nobet.js | 1 | 1084_nobet |
| `plan29` | 29_halk.js | 1 | 1097b_yer |
| `curSeg29` | 29_halk.js | 1 | 1097b_yer |
| `rvFit74` | 74_rivayet.js | 1 | 1103a_anlati |
| `rvPick74` | 74_rivayet.js | 1 | 1103a_anlati |
| `zw148` | 99yk_kasaba148.js | 1 | 1110_d_sehir |
| `hdoor29` | 29_halk.js | 1 | 1110_d_sehir |
| `lxHalo154` | 154_isik.js | 1 | 1110_d_sehir |
| `build78` | 78_faz3.js | 1 | 1110_d_sehir |
| `geri` | 734_pazar.js | 1 | 1110_f_senet |
| `shipFinish176` | 176_gemi_acilis.js | 1 | 1110_g_akis |
| `shipRender176` | 176_gemi_acilis.js | 1 | 1110_g_akis |
| `shipScene175` | 175_gemi_sahne.js | 1 | 1110_g_akis |
| `uygula` | 770_dovus_kural.js | 1 | 1112_kalite |
| `trEnemy12` | 99zzz_i18n12.js | 1 | 1116_dil_kalinti |
| `errReport10` | 99i_safe10.js | 1 | 1118_saglam |
| `gnMin66` | 66_ganimet.js | 1 | 1152_agir_denge |
| `placeGrave` | 14_more.js | 1 | 1152_agir_denge |
| `offerBoons` | 07d_extra.js | 1 | 1152_agir_denge |
| `achCheck` | 13_content.js | 1 | 1155_sessiz_serit |
