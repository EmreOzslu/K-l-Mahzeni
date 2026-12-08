# Sarmalama zinciri haritası

Otomatik üretilir: `python3 tools/hooks.py`. Modüller dosya adı sırasıyla birleşir; listede **sonra gelen sarmalayıcı dışta** çalışır (önce o çağrılır).

321 fonksiyon sarılıyor, toplam 1172 sarmalayıcı.

## ⚠ Sarmalamadan üzerine yazma
Bu atamalar kendinden ÖNCEKİ sarmalayıcıları siler. "Silinen" sütunu boşsa zararsızdır (öncesinde sarmalayıcı yok).

| Fonksiyon | Tanım | Üzerine yazan | Silinen sarmalayıcılar |
|---|---|---|---|
| `a11yApply12` | 99zzz_a11y12.js | 109_okunur.js | — |
| `addLight` | 03_engine.js | 89_perf10.js | — |
| `anis10` | 99o_gfx10.js | 132_netlik.js | — |
| `bmusLoad` | 59b_bossmusic.js | 76_r1.js | — |
| `cellHTML` | 09_ui.js | 120_arama.js | — |
| `cmbFace23` | 99zzzzzzzzz_cmb23.js | 99zzzzzzzzzzzz_fix26.js | — |
| `dmgNum` | 09_ui.js | 109_okunur.js | — |
| `dmusLoad` | 59_music.js | 76_r1.js | — |
| `dmusSync` | 59_music.js | 76_r1.js | — |
| `dropCur` | 08_events.js | 99zzzzzz_dov16.js | 47_cimri.js |
| `dropItem` | 08_events.js | 99zzzzzz_dov16.js | 13_content.js, 15_big.js, 16_fun.js, 18_km2.js, 18_km2.js, 38_wave2.js, 53_design.js, 60_final.js, 99h_ntf10.js, 99x_bal11.js, 34_v1.js, 44_akis.js, 66_ganimet.js, 76_faz1.js |
| `dropOrb` | 08_events.js | 99zzzzzz_dov16.js | — |
| `drsTick` | 12c_party.js | 69_fps.js, 99zzzzzzzzzzzz_fix26.js | — |
| `drwPadOpen32` | 32_kumanda.js | 119_padmenu.js | — |
| `dvCard8` | 78_r3.js | 99zzzzzzzzzzzz_fix26.js | 63_inis.js |
| `dvHud8` | 78_r3.js | 99zzzzzzzzzzzz_fix26.js | — |
| `flashFx` | 03_engine.js | 110_efekt.js | — |
| `focusables` | 11_pad.js | 119_padmenu.js | — |
| `gBlocked` | 68_guard.js | 99zzzzzzzz_ui20.js | — |
| `kdxUy19` | 99zzzzzz_zkdx19.js | 112_yolipucu.js | — |
| `lfHide` | 18_km2.js | 117_ganimet.js | — |
| `loadBgm` | 01b_samples.js | 99e_fix10.js | — |
| `loadSamples` | 01b_samples.js | 89_perf10.js | — |
| `mkPeer` | 12_net.js | 97_net10.js | — |
| `netOn31` | 31_net.js | 132_netlik.js | — |
| `netRecv` | 12_net.js | 122_mesaj.js | — |
| `npcHTML` | 09_ui.js | 116_istasyon.js | — |
| `openX` | 13_content.js | 119_padmenu.js | — |
| `p2pWire` | 12b_room.js | 97_net10.js | — |
| `padStart` | 31_padnav.js | 32_kumanda.js | — |
| `pickup` | 08_events.js | 121_ozet.js | — |
| `pingTick` | 12c_party.js | 97_net10.js | — |
| `proStart10` | 99k_prolog10.js | 99zzzzzzzzzzzzzz_intro27.js | 99p_sfx10.js, 99zzz_content12.js, 99zzz_v12.js |
| `qTracker` | 14_more.js | 115_takip.js | — |
| `renderPanel` | 09_ui.js | 109_okunur.js, 109_okunur.js, 110_efekt.js, 113_okyon.js, 120_arama.js | 107_panel.js, 108_vitrin.js |
| `roomHost` | 12b_room.js | 81_online.js | — |
| `saRing` | 26_action.js | 99b_capstone10.js, 99h_ntf10.js, 122_mesaj.js | — |
| `setHTML` | 09_ui.js | 109_okunur.js, 110_efekt.js, 113_okyon.js | — |
| `showTitle` | 10_main.js | 121_ozet.js | — |
| `snapAt` | 12c_party.js | 97_net10.js | — |
| `spr13` | 99zzz_fx13.js | 110_efekt.js | — |
| `startGame` | 10_main.js | 121_ozet.js | — |
| `switchZone` | 10_main.js | 117_ganimet.js | — |
| `trNode12` | 99zzz_i18n12.js | 111_ceviri.js | — |
| `trStr12` | 99zzz_i18n12.js | 111_ceviri.js | — |
| `updateLights` | 03_engine.js | 89_perf10.js | — |
| `weaponMesh` | 04_rig.js | 72_varlik.js | 22_assets.js |
| `yolCard18` | 99zzzzzz_yol18.js | 112_yolipucu.js | — |
| `yolInfo18` | 99zzzzzz_yol18.js | 112_yolipucu.js | — |

## ON olay dinleyicileri
Yeni kodda sarmalama yerine `ON.add(olay,fn,öncelik,kimlik)` (bkz. src/js/cekirdek/99zzzzzz_on.js). Öncelik büyük olan önce çalışır.

| Olay | Dinleyiciler (öncelik sırasıyla) |
|---|---|
| `cost` | yolk20 (0, 99zzzzzz_yolk20) |
| `die` | yolk20 (0, 99zzzzzz_yolk20) → faz5die (0, 80_faz5) |
| `enemies` | up19 (0, 99zzzzzz_up19) → dyz40 (0, 40_dyz) |
| `hit` | yolk20 (0, 99zzzzzz_yolk20) → an35 (0, 35_anim) → denge36 (0, 36_denge) → akis44 (0, 44_akis) → dovus62 (0, 62_dovus) → ortam82 (0, 82_ortam) → izi82h (0, 82_ortam) |
| `hurt` | yolk20 (0, 99zzzzzz_yolk20) → faz5hu (0, 80_faz5) |
| `kill` | bolum43 (5, 43_bolum) → yol18 (0, 99zzzzzz_yol18) → yolk20 (0, 99zzzzzz_yolk20) → kamera34 (0, 34_v1) → denge36 (0, 36_denge) → akis44 (0, 44_akis) |
| `preHit` | dovus62 (5, 62_dovus) → yolk20 (0, 99zzzzzz_yolk20) → faz5ph (0, 80_faz5) → izi82p (0, 82_ortam) |
| `roll` | yolk20 (0, 99zzzzzz_yolk20) |
| `skill` | yolk20 (0, 99zzzzzz_yolk20) |

## En çok sarılanlar

| Fonksiyon | Tanım | Sarmalayıcı sayısı | Zincir (içten dışa) |
|---|---|---|---|
| `killEnemy` | 07_combat.js | 82 | 13_content → 14_more → 15_big → 15_big → 15_big → 15_big → 15_big → 15_big → 16_fun → 16_fun → 16_fun → 16_fun → 16_fun → 16_fun → 16_fun → 16_fun → 16_fun → 17_gfx → 18_km2 → 18_km2 → 18_km2 → 18_km2 → 18_km2 → 18_km2 → 18_km2 → 19_ascend → 20_mid → 21_fun2 → 21_fun2 → 21_fun2 → 29_godhood → 31_padnav → 38_wave2 → 39_wave3 → 40_wave4 → 40_wave4 → 45_town3 → 46_lords → 46_lords → 50_season → 52_sefer → 54_craft → 55_qol → 56_flow → 61_v15 → 63_innov → 63_innov → 64_anim → 65_combat2 → 65_combat2 → 76_r1 → 77_r2 → 77_r2 → 77_r2 → 77_r2 → 78_r3 → 84_regions2 → 89_perf10 → 90_flow10 → 90_flow10 → 98_town10 → 99l_ilahgate10 → 99r_coop10 → 99u_train10 → 99u_train10 → 99x_bal11 → 99zzz_content12 → 99zzz_di15b → 99zzz_di15e → 99zzz_di15f → 99zzz_di15f → 99zzz_di15f → 99zzz_en12 → 99zzz_fx13 → 99zzz_ic12 → 99zzz_snd12 → 99zzz_v12 → 99zzzzzz_on → 99zzzzzz_r5k8 → 99zzzzzzz_cls17 → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzz_cnt25 |
| `dealHit` | 07_combat.js | 66 | 14_more → 15_big → 16_fun → 16_fun → 17_gfx → 17_gfx → 17_gfx → 17_gfx → 17_gfx → 17_gfx → 18_km2 → 18_km2 → 18_km2 → 18_km2 → 19_ascend → 29_godhood → 31_padnav → 32_more → 34_mobclean → 36_auto → 46_lords → 46_lords → 52_sefer → 53_design → 54_craft → 55_qol → 60_final → 61_v15 → 61_v15 → 62_impact → 63_innov → 63_innov → 64_anim → 65_combat2 → 65_combat2 → 65_combat2 → 65_combat2 → 66_combat3 → 66_combat3 → 66_combat3 → 66_combat3 → 66_combat3 → 66_combat3 → 66_combat3 → 66_combat3 → 77_r2 → 77_r2 → 85_feel → 86_net10 → 95_col10 → 99u_train10 → 99x_bal11 → 99z_boss11 → 99zzz_di15b → 99zzz_di15c → 99zzz_di15e → 99zzz_di15f → 99zzz_di15f → 99zzz_en12 → 99zzz_fx13 → 99zzz_v12 → 99zzzzzz_on → 99zzzzzzzz_fx18 → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzz_cnt25 |
| `renderPanel` | 09_ui.js | 46 | 47_fix → 49_kahya → 53_design → 54_craft → 54_craft → 55_qol → 65_combat2 → 76_r1 → 99zz_econ11 → 99zzz_di15c → 99zzz_di15d → 99zzz_di15e → 99zzz_ic12 → 99zzz_rk17 → 99zzzzz_inv14 → 99zzzzz_set15 → 99zzzzz_set15 → 99zzzzzz_fix16 → 99zzzzzz_r2 → 99zzzzzz_r3 → 99zzzzzz_r3 → 99zzzzzz_r3 → 99zzzzzz_r3 → 99zzzzzz_r3 → 99zzzzzz_yol18 → 99zzzzzzzzzzz_ui25 → 99zzzzzzzzzzzz_ux26 → 99zzzzzzzzzzzzzz_gate27 → 33_ayar → 36_denge → 42_yuks → 44_akis → 64_hz → 66_ganimet → 67_okunur → 69_erisim → 70_kutu → 76_faz1 → 77_faz2 → 80_faz5 → 83_vitrin → 107_panel → 108_vitrin → 126_cila → 129_kisa → 130_klipayar |
| `enterFloor` | 10_main.js | 42 | 13_content → 13_content → 14_more → 15_big → 15_big → 16_fun → 18_km2 → 18_km2 → 20_mid → 21_fun2 → 24_layouts → 24b_regions → 37_wave1 → 38_wave2 → 39_wave3 → 39_wave3 → 40_wave4 → 41_props → 43_world2 → 46_lords → 61_v15 → 63_innov → 63_innov → 66_combat3 → 70_perf → 77_r2 → 77_r2 → 78_r3 → 78_r3 → 78_r3 → 84_regions2 → 86_net10 → 95_col10 → 98_town10 → 99r_coop10 → 99x_bal11 → 99zzzzzz_r5k8 → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzzzz_kale21 → 99zzzzzzzzzzzzzzz_fix28 → 63_inis |
| `animRig` | 04_rig.js | 34 | 23_hero → 64_anim → 70_perf → 77_r2 → 88_look → 91_rig10 → 93_anim10 → 94_grip10 → 98_town10 → 98_town10 → 99p_sfx10 → 99q_netfx10 → 99x_bal11 → 99zzz_body12 → 99zzzzz_grip15 → 99zzzzzz_fix16 → 99zzzzzz_r2 → 99zzzzzz_r2 → 99zzzzzz_y16 → 99zzzzzzz_cls17 → 99zzzzzzz_cls17 → 99zzzzzzz_dus35 → 99zzzzzzzzzz_pose24 → 99zzzzzzzzzzzzz_kale21 → 38_suslem → 99_beden → 99_canli → 99_canli → 99_canli → 99_patron → 102_dusman → 103_dort → 105_kahraman → 125_klip |
| `switchZone` | 10_main.js | 32 | 13_content → 15_big → 16_fun → 21_fun2 → 25_world → 43_world2 → 56_flow → 99y_nav11 → 99zzz_di15d → 99zzz_perf12 → 99zzz_rk17 → 99zzz_tex12 → 99zzz_tex13 → 99zzzzz_nav14 → 99zzzzzz_fix16 → 99zzzzzzz_fps17 → 99zzzzzzz_fps17 → 99zzzzzzzz_fx18 → 99zzzzzzzzz_ui18 → 99zzzzzzzzzzz_rk18 → 99zzzzzzzzzzzzz_kale21 → 76_faz1 → 76_faz1 → 77_faz2 → 78_faz3 → 80_faz5 → 80_faz5 → 80_faz5 → 80_faz5 → 80_faz5 → 82_ortam → 95_studyo |
| `setHTML` | 09_ui.js | 32 | 18_km2 → 51_cloud → 56_flow → 61_v15 → 62_impact → 76_r1 → 78_r3 → 80_mobile → 87_portrait → 89_perf10 → 99_vfx10 → 99i_safe10 → 99v_vol10 → 99zzz_a11y12 → 99zzz_body12 → 99zzz_fx13 → 99zzz_i18n12 → 99zzz_ic12 → 99zzz_perf12 → 99zzz_tex12 → 99zzz_v12 → 99zzzz_set14 → 99zzzzzzzzzzz_net25 → 99zzzzzzzzzzz_prf25 → 99zzzzzzzzzzz_ui25 → 99zzzzzzzzzzzzzz_gate27 → 31_net → 73_atolye → 76_faz1 → 77_faz2 → 95_studyo → 132_netlik |
| `spawnEnemy` | 07_combat.js | 30 | 16_fun → 18_km2 → 20_mid → 32_more → 39_wave3 → 67_balance → 77_r2 → 78_r3 → 78_r3 → 78_r3 → 88_look → 99x_bal11 → 99zzz_a11y12 → 99zzz_content12 → 99zzz_di15f → 99zzz_di15f → 99zzz_end12 → 99zzz_net12 → 99zzz_v12 → 99zzzzzz_dov16 → 99zzzzzzz_dus35 → 99zzzzzzzzzzz_cnt25 → 35_anim → 36_denge → 44_akis → 63_inis → 72_varlik → 99_patron → 102_dusman → 103_dort |
| `enemyHitPlayer` | 07_combat.js | 28 | 13_content → 13_content → 14_more → 15_big → 16_fun → 17_gfx → 17_gfx → 18_km2 → 18_km2 → 29_godhood → 39_wave3 → 39_wave3 → 46_lords → 54_craft → 55_qol → 61_v15 → 64_anim → 65_combat2 → 66_combat3 → 76_r1 → 85_feel → 95_col10 → 97_net10 → 99zzz_en12 → 99zzzzzz_on → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzz_cnt25 → 62_dovus |
| `useSkill` | 07_combat.js | 26 | 15_big → 15_big → 18_km2 → 19_ascend → 54_craft → 56_flow → 62_impact → 63_innov → 63_innov → 64_anim → 90_flow10 → 94_grip10 → 99b_capstone10 → 99zzz_di15b → 99zzz_di15e → 99zzz_di15f → 99zzz_fx13 → 99zzzzzz_on → 99zzzzzz_r2 → 99zzzzzz_yol18 → 99zzzzzzz_cls17 → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzzz_fix26 → 99zzzzzzzzzzzzzz_intro27 → 35_anim |
| `buildRig` | 04_rig.js | 24 | 17_gfx → 23_hero → 30_tex → 74_alpha → 76_r1 → 88_look → 91_rig10 → 91_rig10 → 99m_taper10 → 99zzz_body12 → 99zzz_body12 → 99zzz_tex13 → 99zzzzz_nav14 → 99zzzzzzz_dus35 → 99zzzzzzz_fps17 → 40_dyz → 72_varlik → 95_studyo → 99_beden → 99_canli → 100_deri → 101_malzeme → 102_dusman → 103_dort |
| `render` | 10_main.js | 19 | 03_engine → 62_impact → 70_perf → 85_feel → 86_net10 → 88_look → 89_perf10 → 89_perf10 → 99e_fix10 → 99f_light10 → 99j_terrain10 → 99zzz_perf12 → 99zzzzzzz_fps17 → 99zzzzzzzzzzzzz_kale21 → 99zzzzzzzzzzzzzz_intro27 → 70_kutu → 71_suru → 73_atolye → 108_vitrin |
| `playerDie` | 10_main.js | 18 | 13_content → 14_more → 16_fun → 18_km2 → 18_km2 → 31_padnav → 52_sefer → 55_qol → 61_v15 → 63_innov → 76_r1 → 78_r3 → 78_r3 → 85_feel → 99zzz_snd12 → 99zzzzzz_on → 99zzzzzzzzzzz_cnt25 → 63_inis |
| `dropItem` | 08_events.js | 16 | 13_content → 15_big → 16_fun → 18_km2 → 18_km2 → 38_wave2 → 53_design → 60_final → 99h_ntf10 → 99x_bal11 → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzzz_fix26 → 34_v1 → 44_akis → 66_ganimet → 76_faz1 |
| `dmgNum` | 09_ui.js | 14 | 34_mobclean → 34_mobclean → 56_flow → 61_v15 → 65_combat2 → 70_perf → 77_r2 → 99zzz_di15b → 99zzz_di15e → 99zzz_perf12 → 99zzz_v12 → 99zzzzzz_on → 67_okunur → 76_faz1 |
| `dropLoot` | 08_events.js | 12 | 13_content → 15_big → 18_km2 → 28_balance → 39_wave3 → 45_town3 → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzzz_fix26 → 44_akis → 47_cimri → 66_ganimet → 76_faz1 |
| `dropGold` | 08_events.js | 12 | 13_content → 15_big → 16_fun → 16_fun → 18_km2 → 21_fun2 → 39_wave3 → 99zzz_v12 → 99zzzzzz_dov16 → 99zzzzzzzzzzzz_fix26 → 47_cimri → 66_ganimet |
| `gainXp` | 07_combat.js | 12 | 15_big → 17_gfx → 18_km2 → 21_fun2 → 99r_coop10 → 99zzz_di15b → 99zzz_di15f → 99zzzzzzzzzzzz_fix26 → 99zzzzzzzzzzzzzz_gate27 → 36_denge → 76_faz1 → 80_faz5 |
| `calcStats` | 05_items.js | 10 | 53_design → 54_craft → 65_combat2 → 65_combat2 → 66_combat3 → 99zzz_di15c → 99zzz_en12 → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzz_cnt25 |
| `descend` | 10_main.js | 9 | 13_content → 18_km2 → 18_km2 → 20_mid → 21_fun2 → 45_town3 → 46_lords → 52_sefer → 99zzzzzzzzzzz_cnt25 |
| `xhud` | 14_more.js | 9 | 16_fun → 18_km2 → 20_mid → 21_fun2 → 32_more → 39_wave3 → 40_wave4 → 45_town3 → 46_lords |
| `netRecv` | 12_net.js | 9 | 86_net10 → 97_net10 → 99h_ntf10 → 99q_netfx10 → 99r_coop10 → 99zzz_net12 → 99zzzzzzzzzzz_net25 → 99zzzzzzzzzzz_rk18 → 39_arena |
| `doRoll` | 07_combat.js | 8 | 16_fun → 19_ascend → 90_flow10 → 99zzz_di15e → 99zzzzzz_on → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzz_cnt25 → 99zzzzzzzzzzzzzz_intro27 |
| `buildTiles` | 06_world.js | 8 | 25_world → 30_tex → 75_biomes → 84_regions2 → 90_flow10 → 99j_terrain10 → 99zzz_perf12 → 99zzzzzz_r4b |
| `updateCamera` | 03_engine.js | 8 | 87_portrait → 90_flow10 → 99zzz_di15f → 99zzzzzz_up19 → 99zzzzzzzzzzzzzz_intro27 → 34_v1 → 34_v1 → 96_rehber |
| `tipHTML` | 05_items.js | 7 | 13_content → 15_big → 18_km2 → 77_r2 → 99zzz_di15c → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzz_ui25 |
| `eqLook` | 10_main.js | 7 | 13_content → 18_km2 → 23_hero → 99zzzzzz_yol18 → 35_gear → 36_zirh → 38_suslem |
| `makeGear` | 05_items.js | 7 | 18_km2 → 54_craft → 55_qol → 99zzz_di15c → 99zzz_end12 → 47_cimri → 66_ganimet |
| `gatherStats` | 05_items.js | 7 | 54_craft → 77_r2 → 78_r3 → 99zzzzzz_r5k8 → 99zzzzzzzzzzz_cmb25 → 99zzzzzzzzzzz_cnt25 → 36_denge |
| `closePanel` | 09_ui.js | 7 | 99c_wpboss10 → 99zzz_v12 → 99zzzzz_inv14 → 99zzzzzz_r3 → 99zzzzzzzzzzzz_ux26 → 68_katman → 127_odak |
| `updateEnemies` | 07_combat.js | 6 | 13_content → 34_mobclean → 76_r1 → 99zzzzzz_on → 35_anim → 95_studyo |
| `shake` | 03_engine.js | 6 | 18_km2 → 56_flow → 99zzz_v12 → 99zzzzzz_yol18 → 39_arena → 67_okunur |
| `bossDefeated` | 07_combat.js | 6 | 21_fun2 → 99zzz_di15d → 99zzz_di15e → 99zzz_di15f → 99zzz_end12 → 43_bolum |
| `setWeapon` | 04_rig.js | 6 | 22_assets → 94_grip10 → 99w_cls10 → 99zzz_tex13 → 38_suslem → 72_varlik |
| `bigMsg` | 16_fun.js | 6 | 34_mobclean → 34_mobclean → 61_v15 → 66_combat3 → 67_okunur → 76_faz1 |
| `hudLayout` | 09b_hud.js | 6 | 47_fix → 48_ui2 → 80_mobile → 80_mobile → 87_portrait → 39_arena |
| `flashFx` | 03_engine.js | 6 | 65_combat2 → 99_vfx10 → 99zzz_a11y12 → 99zzz_fx13 → 99zzzzzz_r4b → 76_faz1 |
| `updatePad` | 11_pad.js | 6 | 79_input → 99zzz_v12 → 99zzzzzz_fix16 → 99zzzzzz_fix16 → 99zzzzzzzzzzz_net25 → 131_odak |
| `rcRecv` | 12c_party.js | 5 | 13_content → 18_km2 → 86_net10 → 99zzzzzz_r5k8 → 99zzzzzz_r5k8 |
| `hud` | 09b_hud.js | 5 | 13_content → 18_km2 → 18_km2 → 76_r1 → 99zz_econ11 |
| `genDungeon` | 06_world.js | 5 | 24_layouts → 24b_regions → 67_balance → 75_biomes → 46_genis |
| `enterWorld` | 25_world.js | 5 | 32_more → 41_props → 95_col10 → 99t_world10 → 99zzz_net12 |
| `say` | 13_content.js | 5 | 42_vo → 42_vo → 42_vo → 99zzzzzz_r3 → 99zzzzzzzzzzzzzz_intro27 |
| `dlgNext` | 13_content.js | 5 | 42_vo → 99zzzzzz_r3 → 28_soz → 127_odak → 131_odak |
| `aimTarget` | 07_combat.js | 5 | 56_flow → 60_final → 80_mobile → 99zzz_di15b → 99zzzzzzzz_rot21 |
| `llPush` | 47_fix.js | 5 | 76_r1 → 80_mobile → 99zzz_di15f → 99zzzzzz_r3 → 68_katman |
| `drawMap` | 09b_hud.js | 5 | 77_r2 → 99y_nav11 → 99zzzzzzz_mmic16 → 99zzzzzzzzzzzzz_kale21 → 30_son |
| `sfx` | 01_util.js | 5 | 90_flow10 → 99p_sfx10 → 99zzz_snd12 → 99zzzzzz_r2 → 97_studyo |
| `netBuildRemote` | 12_net.js | 5 | 99zzzzzz_yol18 → 99zzzzzzzzzzz_rk18 → 37_imza → 37_imza → 105_kahraman |
| `openPanel` | 09_ui.js | 5 | 99zzzzzzzzzzzz_ux26 → 68_katman → 69_erisim → 127_odak → 135_menu |
| `uEffOf` | 07d_extra.js | 4 | 13_content → 15_big → 77_r2 → 99zzzzzzzzzzz_cmb25 |
| `tipFull` | 09_ui.js | 4 | 13_content → 14_more → 15_big → 54_craft |
| `eqSig` | 10_main.js | 4 | 13_content → 99zzzzzz_yol18 → 36_zirh → 38_suslem |
| `respawn` | 10_main.js | 4 | 14_more → 35_sfxhooks → 57_bossroom → 99zzzzzz_fix16 |
| `rollRarity` | 05_items.js | 4 | 15_big → 17_gfx → 28_balance → 99zzzzzz_dov16 |
| `zoneMul` | 07_combat.js | 4 | 15_big → 20_mid → 28_balance → 99zzz_bal12 |
| `salvage` | 09_ui.js | 4 | 15_big → 35_sfxhooks → 45_town3 → 99zzzzzzzzzzz_cmb25 |
| `propMesh` | 06_world.js | 4 | 22_assets → 95_col10 → 72_varlik → 76_faz1 |
| `startGame` | 10_main.js | 4 | 40_wave4 → 42_vo → 99zzz_a11y12 → 99zzzzzzzzzzzzzz_intro27 |
| `mSpeed` | 07c_mastery.js | 4 | 56_flow → 94_grip10 → 99zzz_di15b → 99zzz_di15e |
| `hitstop` | 03_engine.js | 4 | 56_flow → 85_feel → 99zzz_v12 → 39_arena |
| `tele` | 07_combat.js | 4 | 61_v15 → 99zzz_fx13 → 99zzzzzz_r2 → 99zzzzzz_r2 |
| `spawnZone` | 07_combat.js | 4 | 67_balance → 84_regions2 → 89_perf10 → 99x_bal11 |
| `previewTick` | 10_main.js | 4 | 73_front → 99zzzzzz_r3 → 28_kayd → 34_v1 |
| `loadSave` | 10_main.js | 4 | 99i_safe10 → 99w_cls10 → 99zzz_di15f → 99zzzzzzzzzzz_net25 |
| `buildPlayerRig` | 10_main.js | 4 | 37_imza → 37_imza → 79_faz4 → 105_kahraman |
| `cellHTML` | 09_ui.js | 3 | 14_more → 15_big → 99zzzzzz_r3 |
| `enterKuyu` | 13_content.js | 3 | 14_more → 21_fun2 → 99zzzzzz_r5k8 |
| `breakProp` | 08_events.js | 3 | 16_fun → 37_wave1 → 99zzzzzz_dov16 |
| `applyEnv` | 10_main.js | 3 | 18_km2 → 24_layouts → 99f_light10 |
| `renderCreate` | 10_main.js | 3 | 18_km2 → 73_front → 28_kayd |
| `actMats` | 06_world.js | 3 | 22_assets → 30_tex → 99o_gfx10 |
| `padClick` | 11_pad.js | 3 | 31_padnav → 99zzzzzz_fix16 → 99zzzzzz_fix16 |
| `flask` | 10_main.js | 3 | 40_wave4 → 56_flow → 99zzzzzzzzzzz_cnt25 |
| `w4Intro` | 40_wave4.js | 3 | 42_vo → 99k_prolog10 → 99zzzzzzzzzzzzzz_intro27 |
| `msg` | 09_ui.js | 3 | 47_fix → 48_ui2 → 128_ilkadim |
| `padMark` | 11_pad.js | 3 | 47_fix → 99zzzzzz_r3 → 131_odak |
| `moveEnt` | 06_world.js | 3 | 56_flow → 95_col10 → 78_faz3 |
| `goTown` | 10_main.js | 3 | 59_music → 78_r3 → 99zzz_end12 |
| `sparks` | 03_engine.js | 3 | 60_final → 70_perf → 99_vfx10 |
| `ringFx` | 03_engine.js | 3 | 65_combat2 → 28_sakin → 76_faz1 |
| `loop` | 10_main.js | 3 | 69_fps → 99zzzzz_set15 → 64_hz |
| `disposeRig` | 04_rig.js | 3 | 76_r1 → 99zzzzzzz_fps17 → 37_imza |
| `npcHTML` | 09_ui.js | 3 | 78_r3 → 99c_wpboss10 → 43_bolum |
| `rm9Reconnect` | 81_online.js | 3 | 81_online → 99s_mig10 → 77_faz2 |
| `netPS` | 12_net.js | 3 | 86_net10 → 99q_netfx10 → 99zzzzzzzzzzz_rk18 |
| `fgApply` | 69_fps.js | 3 | 99o_gfx10 → 31_net → 132_netlik |
| `proStart10` | 99k_prolog10.js | 3 | 99p_sfx10 → 99zzz_content12 → 99zzz_v12 |
| `bcast` | 12_net.js | 3 | 99q_netfx10 → 99zzzzzzzzzz_net18 → 99zzzzzzzzzzz_rk18 |
| `critFlash` | 07c_mastery.js | 3 | 99zzz_a11y12 → 99zzzzzzzzzzz_cmb25 → 67_okunur |
| `openX` | 13_content.js | 3 | 99zzz_v12 → 99zzzzzzzzzzzz_ux26 → 99zzzzzzzzzzzzzz_gate27 |
| `modal` | 16_fun.js | 3 | 99zzzz_set14 → 68_katman → 127_odak |
| `hubOpen26` | 99zzzzzzzzzzzz_ux26.js | 3 | 99zzzzzzzzzzzzzz_gate27 → 42_yuks → 61_defter |
| `heroBuild` | 23_hero.js | 3 | 35_gear → 36_zirh → 38_suslem |
| `rig29` | 29_halk.js | 3 | 35_town → 95_studyo → 99_beden |
| `uCast` | 07d_extra.js | 2 | 13_content → 15_big |
| `skillsHTML` | 09_ui.js | 2 | 13_content → 39_wave3 |
| `invHTML` | 09_ui.js | 2 | 15_big → 99zzzzzz_r3 |
| `uActive` | 07d_extra.js | 2 | 15_big → 18_km2 |
| `clrTick` | 14_more.js | 2 | 16_fun → 99zzzzzzzzz_ui18 |
| `netHTML` | 12_net.js | 2 | 18_km2 → 81_online |
| `godCall` | 16_fun.js | 2 | 18_km2 → 99x_bal11 |
| `propMats` | 06_world.js | 2 | 22_assets → 99zzz_tex13 |
| `weaponMesh` | 04_rig.js | 2 | 22_assets → 99w_cls10 |
| `decorate` | 06_world.js | 2 | 22_assets → 72_varlik |
| `focusables` | 11_pad.js | 2 | 31_padnav → 99zzz_i18n12 |
| `rumble` | 11_pad.js | 2 | 33_android → 74_alpha |
| `saCast` | 26_action.js | 2 | 40_wave4 → 99q_netfx10 |
| `pickup` | 08_events.js | 2 | 47_fix → 63_inis |
| `playS` | 01b_samples.js | 2 | 56_flow → 90_flow10 |
| `smoke` | 03_engine.js | 2 | 60_final → 99_vfx10 |
| `labelText` | 08_events.js | 2 | 60_final → 99zzz_i18n12 |
| `enemyAct` | 07_combat.js | 2 | 64_anim → 66_combat3 |
| `save` | 10_main.js | 2 | 70_perf → 99zzzzzz_fix16 |
| `showTitle` | 10_main.js | 2 | 73_front → 89_perf10 |
| `arenaEnter` | 18_km2.js | 2 | 86_net10 → 99zzzzzz_fix16 |
| `snapPush` | 12c_party.js | 2 | 97_net10 → 99zzzzzzzzzz_net18 |
| `setupComposer` | 03_engine.js | 2 | 99o_gfx10 → 31_net |
| `drwToggle10` | 99n_drawer10.js | 2 | 99p_sfx10 → 32_kumanda |
| `evRoll` | 13_content.js | 2 | 99r_coop10 → 99zzzzzz_dov16 |
| `updateLabels` | 08_events.js | 2 | 99zz_perf11 → 99zzzz_set14 |
| `genTown` | 06_world.js | 2 | 99zzz_body12 → 99zzzzzzzzzzzzz_kale21 |
| `buildTown` | 10_main.js | 2 | 99zzz_body12 → 99zzzzzzzzzzzzz_kale21 |
| `proGate10` | 99k_prolog10.js | 2 | 99zzz_content12 → 99zzz_v12 |
| `boltFx` | 03_engine.js | 2 | 99zzz_fx13 → 99zzz_v12 |
| `disposeZone` | 10_main.js | 2 | 99zzz_perf12 → 33_ayar |
| `dprBase10` | 69_fps.js | 2 | 99zzz_rk17 → 31_net |
| `netRevived` | 13_content.js | 2 | 99zzz_snd12 → 99zzzzzz_fix16 |
| `hMat` | 23_hero.js | 2 | 99zzz_tex12 → 100_deri |
| `basicAI` | 07_combat.js | 2 | 99zzzzzz_dov16 → 40_dyz |
| `addFx` | 03_engine.js | 2 | 99zzzzzz_r2 → 99zzzzzz_r4b |
| `upd` | ? | 2 | 99zzzzzz_r2 → 99zzzzzz_r4b |
| `updateAllies` | 07b_skills.js | 2 | 99zzzzzz_r2 → 40_dyz |
| `dthRecap` | 55_qol.js | 2 | 99zzzzzz_r4b → 99zzzzzzzzzzz_cmb25 |
| `pasHTML` | 09_ui.js | 2 | 99zzzzzz_yol18 → 43_bolum |
| `drwItems10` | 99n_drawer10.js | 2 | 99zzzzzzzzzzz_net25 → 99zzzzzzzzzzzz_ux26 |
| `barkLine10` | 98_town10.js | 2 | 28_soz → 29_halk |
| `tlStep10` | 98_town10.js | 2 | 29_halk → 35_town |
| `layoutMobileHud10` | 87_portrait.js | 2 | 39_arena → 98_mobilyay |
| `modalClose` | 16_fun.js | 2 | 68_katman → 127_odak |
| `pick28` | 28_soz.js | 2 | 74_rivayet → 75_soz_j |
| `mUpdate` | 07c_mastery.js | 1 | 13_content |
| `uStats` | 07d_extra.js | 1 | 13_content |
| `openGuardChest` | 08_events.js | 1 | 13_content |
| `netTick` | 12_net.js | 1 | 13_content |
| `skillBtnHTML` | 09b_hud.js | 1 | 14_more |
| `mmX` | 14_more.js | 1 | 15_big |
| `qReward` | 13_content.js | 1 | 15_big |
| `xOnKill` | 13_content.js | 1 | 16_fun |
| `openChest` | 08_events.js | 1 | 16_fun |
| `myFxOf` | 07g_mythic.js | 1 | 18_km2 |
| `wantAuto` | 08_events.js | 1 | 18_km2 |
| `newPlayer` | 10_main.js | 1 | 18_km2 |
| `dismount` | 07b_skills.js | 1 | 18_km2 |
| `enterHeart` | 15_big.js | 1 | 18_km2 |
| `requestAnimationFrame` | ? | 1 | 18_km2 |
| `masteryLevelUp` | 07c_mastery.js | 1 | 19_ascend |
| `ilahUp` | 07f_ilah.js | 1 | 19_ascend |
| `w4Story` | 40_wave4.js | 1 | 42_vo |
| `applyCurrency` | 05_items.js | 1 | 45_town3 |
| `w6Npcs` | 45_town3.js | 1 | 49_kahya |
| `addRandMod` | 05_items.js | 1 | 53_design |
| `rollAff` | 05_items.js | 1 | 53_design |
| `lordSpawn` | 46_lords.js | 1 | 57_bossroom |
| `portalAct` | 08_events.js | 1 | 59_music |
| `returnToDungeon` | 10_main.js | 1 | 59_music |
| `fadeMat` | 03_engine.js | 1 | 70_perf |
| `setSlot` | 10_main.js | 1 | 70_perf |
| `biomeOf` | 75_biomes.js | 1 | 77_r2 |
| `aggro` | 07_combat.js | 1 | 78_r3 |
| `bossCard` | 57_bossroom.js | 1 | 78_r3 |
| `vPlay` | 64_anim.js | 1 | 79_input |
| `llFit` | 47_fix.js | 1 | 80_mobile |
| `roomJoin` | 12b_room.js | 1 | 81_online |
| `roomLost` | 12b_room.js | 1 | 81_online |
| `togglePanel` | 09_ui.js | 1 | 81_online |
| `accPut` | 72_account.js | 1 | 81_online |
| `pvpHurt` | 18_km2.js | 1 | 85_feel |
| `updateRemotes` | 12_net.js | 1 | 86_net10 |
| `pvpFx9` | 18_km2.js | 1 | 86_net10 |
| `arenaApply` | 18_km2.js | 1 | 86_net10 |
| `mel6` | 76_r1.js | 1 | 89_perf10 |
| `brazier` | 06_world.js | 1 | 95_col10 |
| `p2Put` | 41_props.js | 1 | 95_col10 |
| `sendP` | 12_net.js | 1 | 97_net10 |
| `saList` | 26_action.js | 1 | 99b_capstone10 |
| `updateLights` | 03_engine.js | 1 | 99j_terrain10 |
| `ilahXp` | 07f_ilah.js | 1 | 99l_ilahgate10 |
| `pbr` | 22_assets.js | 1 | 99o_gfx10 |
| `qgTalk10` | 98_town10.js | 1 | 99p_sfx10 |
| `proEnd10` | 99k_prolog10.js | 1 | 99p_sfx10 |
| `newZone` | 06_world.js | 1 | 99t_world10 |
| `seeded` | 12_net.js | 1 | 99t_world10 |
| `enterTrain10` | 99u_train10.js | 1 | 99u_train10 |
| `castSpear` | 16_fun.js | 1 | 99x_bal11 |
| `ashRain11` | 99z_boss11.js | 1 | 99zz_perf11 |
| `coopMob10` | 99r_coop10.js | 1 | 99zz_perf11 |
| `optApply` | 18_km2.js | 1 | 99zzz_a11y12 |
| `qgSpawn10` | 98_town10.js | 1 | 99zzz_body12 |
| `gather11` | 99zzz_base11.js | 1 | 99zzz_content12 |
| `tzDone` | 54_craft.js | 1 | 99zzz_content12 |
| `v5Floor` | 61_v15.js | 1 | 99zzz_di15f |
| `kdxRows15` | 99zzz_di15d.js | 1 | 99zzz_di15f |
| `spawnProj` | 07_combat.js | 1 | 99zzz_fx13 |
| `iconSVG` | 09c_icons.js | 1 | 99zzz_ic12 |
| `qIcon10` | 98_town10.js | 1 | 99zzz_ic12 |
| `intro11` | 99z_boss11.js | 1 | 99zzz_ic12 |
| `zoneKey` | 12_net.js | 1 | 99zzz_net12 |
| `enterDir10` | 99t_world10.js | 1 | 99zzz_net12 |
| `accPanelRender` | 73_front.js | 1 | 99zzz_net12 |
| `clothTex` | 01_util.js | 1 | 99zzz_perf12 |
| `dmusWant` | 59_music.js | 1 | 99zzz_snd12 |
| `txZone12` | 99zzz_tex12.js | 1 | 99zzz_tex12 |
| `camPunch` | 03_engine.js | 1 | 99zzz_v12 |
| `openNpc` | 09_ui.js | 1 | 99zzz_v12 |
| `enemyModel` | 04d_models.js | 1 | 99zzzzzz_dov16 |
| `gmFlash` | 04d_models.js | 1 | 99zzzzzz_dov16 |
| `killAlly` | 07b_skills.js | 1 | 99zzzzzz_dov16 |
| `bWork11` | 99zzz_base11.js | 1 | 99zzzzzz_fix16 |
| `errPush10` | 99i_safe10.js | 1 | 99zzzzzz_fix16 |
| `payCost` | 07_combat.js | 1 | 99zzzzzz_on |
| `bossPhase` | 07_combat.js | 1 | 99zzzzzz_r2 |
| `ntfMid10` | 99h_ntf10.js | 1 | 99zzzzzz_r3 |
| `mergeGeos6` | 76_r1.js | 1 | 99zzzzzz_r4b |
| `openUber12` | 99zzz_end12.js | 1 | 99zzzzzz_r5k8 |
| `baseOpen11` | 99zzz_base11.js | 1 | 99zzzzzz_r5k8 |
| `enterUber12` | 99zzz_end12.js | 1 | 99zzzzzz_r5k8 |
| `rcGo` | 12c_party.js | 1 | 99zzzzzz_r5k8 |
| `rcTitle` | 12c_party.js | 1 | 99zzzzzz_r5k8 |
| `mOnCombo` | 07c_mastery.js | 1 | 99zzzzzz_yol18 |
| `vfxLv10` | 99_vfx10.js | 1 | 99zzzzzz_yol18 |
| `netLook` | 12_net.js | 1 | 99zzzzzz_yol18 |
| `yolFinale18` | 99zzzzzz_yol18.js | 1 | 99zzzzzz_yol18 |
| `kmNews` | 27_v103.js | 1 | 99zzzzzz_yol18 |
| `yolCard18` | 99zzzzzz_yol18.js | 1 | 99zzzzzz_yolk20 |
| `yolInfo18` | 99zzzzzz_yol18.js | 1 | 99zzzzzz_yolk20 |
| `kdxOpen15` | 99zzz_di15d.js | 1 | 99zzzzzz_zkdx19 |
| `outline` | 17_gfx.js | 1 | 99zzzzzzz_fps17 |
| `ghostOf` | 07c_mastery.js | 1 | 99zzzzzzz_fps17 |
| `decal` | 03_engine.js | 1 | 99zzzzzzz_fps17 |
| `hg` | 23_hero.js | 1 | 99zzzzzzz_fps17 |
| `au9Pick` | 80_mobile.js | 1 | 99zzzzzzzz_rot21 |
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
| `prfShow25` | 99zzzzzzzzzzz_prf25.js | 1 | 99zzzzzzzzzzzzzz_olcum27 |
| `barkShow10` | 98_town10.js | 1 | 28_soz |
| `tlBuild10` | 98_town10.js | 1 | 29_halk |
| `wbTick25` | 99zzzzzzzzzzz_net25.js | 1 | 30_son |
| `tlMk10` | 98_town10.js | 1 | 35_town |
| `netSkill` | 12_net.js | 1 | 39_arena |
| `after` | 07_combat.js | 1 | 39_arena |
| `netOnSpawn` | 12_net.js | 1 | 39_arena |
| `addAlly` | 07b_skills.js | 1 | 40_dyz |
| `badges26` | 99zzzzzzzzzzzz_ux26.js | 1 | 42_yuks |
| `makeMythic` | 07g_mythic.js | 1 | 44_akis |
| `makeDivine` | 18_km2.js | 1 | 44_akis |
| `lordSetup` | 46_lords.js | 1 | 45_duzelt |
| `midArena` | 20_mid.js | 1 | 45_duzelt |
| `itemValue` | 05_items.js | 1 | 47_cimri |
| `dropCur` | 08_events.js | 1 | 47_cimri |
| `busy14` | 99zzzz_set14.js | 1 | 60_ilk |
| `skip27` | 99zzzzzzzzzzzzzz_intro27.js | 1 | 60_ilk |
| `intro27Start` | 99zzzzzzzzzzzzzz_intro27.js | 1 | 60_ilk |
| `dvCard8` | 78_r3.js | 1 | 63_inis |
| `terGen10` | 99j_terrain10.js | 1 | 65_arazi |
| `gY10` | 99j_terrain10.js | 1 | 65_arazi |
| `terEdges10` | 99j_terrain10.js | 1 | 65_arazi |
| `dropMat` | 08_events.js | 1 | 66_ganimet |
| `comboPop` | 07d_extra.js | 1 | 67_okunur |
| `placeGLB` | 22_assets.js | 1 | 72_varlik |
| `loadGLB` | 22_assets.js | 1 | 72_varlik |
| `start28` | 28_soz.js | 1 | 74_rivayet |
| `end28` | 28_soz.js | 1 | 74_rivayet |
| `inter` | 21_fun2.js | 1 | 76_faz1 |
| `shrineMesh` | 06_world.js | 1 | 76_faz1 |
| `lairPlace15` | 99zzz_di15f.js | 1 | 76_faz1 |
| `banner` | 09_ui.js | 1 | 80_faz5 |
| `pose29` | 29_halk.js | 1 | 95_studyo |
| `updateProj` | 07_combat.js | 1 | 95_studyo |
| `updateHaz` | 07_combat.js | 1 | 95_studyo |
| `step29` | 29_halk.js | 1 | 95_studyo |
| `navGoal11` | 99y_nav11.js | 1 | 96_rehber |
| `ctBtn63` | 63_inis.js | 1 | 98_mobilyay |
| `merge29` | 29_halk.js | 1 | 99_beden |
| `bars17` | 99zzzzzzz_fps17.js | 1 | 99_canli |
| `body99` | 99_beden.js | 1 | 99_donat |
| `sk17` | 99zzzzzzz_fps17.js | 1 | 102_dusman |
| `warmRig17` | 99zzzzzzz_fps17.js | 1 | 102_dusman |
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
| `cuText14` | 99zzzzzz_r3.js | 1 | 123_kure |
| `nearestInter` | 08_events.js | 1 | 126_cila |
| `padGet` | 11_pad.js | 1 | 131_odak |
| `natDpr31` | 31_net.js | 1 | 132_netlik |
| `odak127` | 127_odak.js | 1 | 135_menu |
| `ctx131` | 131_odak.js | 1 | 135_menu |
