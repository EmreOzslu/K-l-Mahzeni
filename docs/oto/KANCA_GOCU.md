# Kanca göçü adayları (otomatik · tools/kanca_gocu.py)

Sınıf **sonra** = aslı çağrıldıktan sonra yalnız tepki: `ON.add(olay, …)` ile taşınabilir. **önce** = olay gerekiyor. **sarma** = elle.

| Fonksiyon | Toplam | sonra | önce | sarma | ON olayı |
|---|---:|---:|---:|---:|---|
| `killEnemy` | 74 | 60 | 9 | 5 | kill |
| `dealHit` | 63 | 11 | 44 | 8 | hit |
| `enterFloor` | 46 | 10 | 33 | 3 | floor |
| `renderPanel` | 51 | 48 | 2 | 1 | — |
| `enemyHitPlayer` | 29 | 4 | 24 | 1 | hurt |
| `useSkill` | 25 | 10 | 13 | 2 | skill |
| `spawnProj` | 1 | 1 | 0 | 0 | — |
| `switchZone` | 34 | 23 | 11 | 0 | — |

## Taşınabilir (sonra) · küçükten büyüğe

| Fonksiyon | Dosya:satır | Gövde |
|---|---|---:|
| `dealHit` | `src/js/gorsel/17_gfx.js:60` | 59 |
| `dealHit` | `src/js/paket/18_km2.js:216` | 61 |
| `dealHit` | `src/js/gorsel/17_gfx.js:45` | 75 |
| `dealHit` | `src/js/gorsel/99zzzzzzzz_fx18.js:40` | 92 |
| `dealHit` | `src/js/paket/16_fun.js:40` | 117 |
| `dealHit` | `src/js/oynanis/99u_train10.js:11` | 154 |
| `dealHit` | `src/js/oynanis/65_combat2.js:39` | 272 |
| `dealHit` | `src/js/gorsel/99zzz_en12.js:38` | 319 |
| `dealHit` | `src/js/oynanis/29_godhood.js:45` | 381 |
| `dealHit` | `src/js/gorsel/17_gfx.js:68` | 507 |
| `dealHit` | `src/js/paket/77_r2.js:20` | 1426 |
| `enemyHitPlayer` | `src/js/cekirdek/76_r1.js:121` | 99 |
| `enemyHitPlayer` | `src/js/paket/15_big.js:81` | 149 |
| `enemyHitPlayer` | `src/js/oynanis/46_lords.js:98` | 281 |
| `enemyHitPlayer` | `src/js/gorsel/99zzz_en12.js:31` | 483 |
| `enterFloor` | `src/js/cekirdek/70_perf.js:36` | 77 |
| `enterFloor` | `src/js/x/261_kanca.js:7` | 86 |
| `enterFloor` | `src/js/paket/77_r2.js:100` | 93 |
| `enterFloor` | `src/js/dunya/99zzzzzzzzzzz_cnt25.js:56` | 110 |
| `enterFloor` | `src/js/dunya/39_wave3.js:65` | 145 |
| `enterFloor` | `src/js/ag/78_r3.js:68` | 147 |
| `enterFloor` | `src/js/oynanis/99x_bal11.js:29` | 254 |
| `enterFloor` | `src/js/ag/86_net10.js:10` | 263 |
| `enterFloor` | `src/js/paket/77_r2.js:69` | 286 |
| `enterFloor` | `src/js/ag/78_r3.js:38` | 1245 |
| `killEnemy` | `src/js/paket/15_big.js:57` | 85 |
| `killEnemy` | `src/js/arayuz/56_flow.js:19` | 86 |
| `killEnemy` | `src/js/arayuz/31_padnav.js:63` | 88 |
| `killEnemy` | `src/js/gorsel/17_gfx.js:44` | 92 |
| `killEnemy` | `src/js/cekirdek/99zzzzzz_on.js:38` | 97 |
| `killEnemy` | `src/js/paket/18_km2.js:214` | 103 |
| `killEnemy` | `src/js/ag/52_sefer.js:21` | 110 |
| `killEnemy` | `src/js/paket/14_more.js:113` | 115 |
| `killEnemy` | `src/js/paket/15_big.js:158` | 117 |
| `killEnemy` | `src/js/ag/99r_coop10.js:28` | 117 |
| `killEnemy` | `src/js/paket/40_wave4.js:36` | 120 |
| `killEnemy` | `src/js/paket/90_flow10.js:10` | 126 |
| `killEnemy` | `src/js/paket/15_big.js:25` | 130 |
| `killEnemy` | `src/js/paket/99zzz_content12.js:42` | 133 |
| `killEnemy` | `src/js/ag/78_r3.js:65` | 148 |
| `killEnemy` | `src/js/dunya/45_town3.js:110` | 152 |
| `killEnemy` | `src/js/dunya/84_regions2.js:21` | 152 |
| `killEnemy` | `src/js/paket/15_big.js:146` | 157 |
| `killEnemy` | `src/js/paket/40_wave4.js:23` | 164 |
| `killEnemy` | `src/js/paket/77_r2.js:99` | 166 |
| `killEnemy` | `src/js/arayuz/99zzz_ic12.js:68` | 170 |
| `killEnemy` | `src/js/oynanis/65_combat2.js:24` | 173 |
| `killEnemy` | `src/js/paket/18_km2.js:234` | 176 |
| `killEnemy` | `src/js/ag/99zzzzzz_r5k8.js:35` | 199 |
| `killEnemy` | `src/js/dunya/98_town10.js:50` | 201 |
| `killEnemy` | `src/js/oynanis/99zzzzzzzzzzz_cmb25.js:71` | 206 |
| `killEnemy` | `src/js/paket/77_r2.js:108` | 209 |
| `killEnemy` | `src/js/paket/13_content.js:55` | 222 |
| `killEnemy` | `src/js/ses/99zzz_snd12.js:14` | 242 |
| `killEnemy` | `src/js/x/165_glif.js:8` | 259 |
| `killEnemy` | `src/js/gorsel/64_anim.js:51` | 264 |
| `killEnemy` | `src/js/oynanis/29_godhood.js:47` | 267 |
| `killEnemy` | `src/js/paket/77_r2.js:83` | 287 |
| `killEnemy` | `src/js/paket/18_km2.js:172` | 291 |
| `killEnemy` | `src/js/paket/18_km2.js:75` | 298 |
| `killEnemy` | `src/js/paket/99zzz_di15f.js:26` | 318 |
| `killEnemy` | `src/js/paket/38_wave2.js:16` | 323 |
| `killEnemy` | `src/js/oynanis/99l_ilahgate10.js:5` | 327 |
| `killEnemy` | `src/js/paket/15_big.js:100` | 342 |
| `killEnemy` | `src/js/cekirdek/76_r1.js:125` | 342 |
| `killEnemy` | `src/js/oynanis/63_innov.js:28` | 343 |
| `killEnemy` | `src/js/oynanis/63_innov.js:12` | 346 |
| `killEnemy` | `src/js/paket/18_km2.js:8` | 348 |
| `killEnemy` | `src/js/paket/50_season.js:18` | 409 |
| `killEnemy` | `src/js/paket/15_big.js:127` | 424 |
| `killEnemy` | `src/js/paket/99zzz_di15f.js:29` | 456 |
| `killEnemy` | `src/js/oynanis/46_lords.js:94` | 499 |
| `killEnemy` | `src/js/oynanis/65_combat2.js:16` | 554 |
| `killEnemy` | `src/js/oynanis/19_ascend.js:33` | 556 |
| `killEnemy` | `src/js/gorsel/99zzzzzzz_cls17.js:113` | 571 |
| `killEnemy` | `src/js/paket/18_km2.js:222` | 639 |
| `killEnemy` | `src/js/oynanis/54_craft.js:85` | 673 |
| `killEnemy` | `src/js/dunya/39_wave3.js:57` | 681 |
| `killEnemy` | `src/js/paket/18_km2.js:134` | 694 |
| `killEnemy` | `src/js/dunya/99zzzzzzzzzzz_cnt25.js:78` | 734 |
| `killEnemy` | `src/js/oynanis/20_mid.js:21` | 766 |
| `killEnemy` | `src/js/paket/21_fun2.js:63` | 1186 |
| `killEnemy` | `src/js/oynanis/46_lords.js:74` | 1285 |
| `killEnemy` | `src/js/paket/61_v15.js:35` | 1536 |
| `killEnemy` | `src/js/paket/21_fun2.js:24` | 1658 |
| `useSkill` | `src/js/cekirdek/99zzzzzz_on.js:37` | 69 |
| `useSkill` | `src/js/paket/99zzzzzzzzzzzz_fix26.js:11` | 145 |
| `useSkill` | `src/js/oynanis/54_craft.js:88` | 162 |
| `useSkill` | `src/js/paket/90_flow10.js:5` | 189 |
| `useSkill` | `src/js/paket/15_big.js:83` | 286 |
| `useSkill` | `src/js/oynanis/63_innov.js:16` | 300 |
| `useSkill` | `src/js/oynanis/62_impact.js:29` | 332 |
| `useSkill` | `src/js/oynanis/19_ascend.js:37` | 344 |
| `useSkill` | `src/js/oynanis/63_innov.js:31` | 638 |
| `useSkill` | `src/js/gorsel/64_anim.js:45` | 638 |
