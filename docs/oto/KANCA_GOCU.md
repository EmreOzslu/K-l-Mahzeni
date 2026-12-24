# Kanca göçü adayları (otomatik · tools/kanca_gocu.py)

Sınıf **sonra** = aslı çağrıldıktan sonra yalnız tepki: `ON.add(olay, …)` ile taşınabilir. **önce** = olay gerekiyor. **sarma** = elle.

| Fonksiyon | Toplam | sonra | önce | sarma | ON olayı |
|---|---:|---:|---:|---:|---|
| `killEnemy` | 67 | 52 | 10 | 5 | kill |
| `dealHit` | 60 | 8 | 44 | 8 | hit |
| `enterFloor` | 46 | 9 | 34 | 3 | floor |
| `renderPanel` | 51 | 46 | 4 | 1 | — |
| `enemyHitPlayer` | 29 | 4 | 24 | 1 | hurt |
| `useSkill` | 25 | 9 | 13 | 3 | skill |
| `spawnProj` | 1 | 1 | 0 | 0 | — |
| `switchZone` | 34 | 23 | 11 | 0 | — |

## Taşınabilir (sonra) · küçükten büyüğe

| Fonksiyon | Dosya:satır | Gövde |
|---|---|---:|
| `dealHit` | `src/js/paket/18_km2.js:214` | 61 |
| `dealHit` | `src/js/gorsel/99zzzzzzzz_fx18.js:40` | 92 |
| `dealHit` | `src/js/paket/16_fun.js:40` | 117 |
| `dealHit` | `src/js/oynanis/99u_train10.js:11` | 154 |
| `dealHit` | `src/js/gorsel/99zzz_en12.js:38` | 319 |
| `dealHit` | `src/js/oynanis/29_godhood.js:45` | 381 |
| `dealHit` | `src/js/gorsel/17_gfx.js:68` | 507 |
| `dealHit` | `src/js/paket/77_r2.js:20` | 1426 |
| `enemyHitPlayer` | `src/js/cekirdek/76_r1.js:121` | 99 |
| `enemyHitPlayer` | `src/js/paket/15_big.js:81` | 149 |
| `enemyHitPlayer` | `src/js/oynanis/46_lords.js:125` | 281 |
| `enemyHitPlayer` | `src/js/gorsel/99zzz_en12.js:31` | 483 |
| `enterFloor` | `src/js/cekirdek/70_perf.js:63` | 77 |
| `enterFloor` | `src/js/paket/77_r2.js:100` | 93 |
| `enterFloor` | `src/js/dunya/99zzzzzzzzzzz_cnt25.js:56` | 110 |
| `enterFloor` | `src/js/dunya/39_wave3.js:65` | 145 |
| `enterFloor` | `src/js/ag/78_r3.js:107` | 147 |
| `enterFloor` | `src/js/oynanis/99x_bal11.js:29` | 254 |
| `enterFloor` | `src/js/ag/86_net10.js:10` | 263 |
| `enterFloor` | `src/js/paket/77_r2.js:69` | 334 |
| `enterFloor` | `src/js/ag/78_r3.js:52` | 1245 |
| `killEnemy` | `src/js/paket/18_km2.js:133` | 70 |
| `killEnemy` | `src/js/arayuz/31_padnav.js:97` | 88 |
| `killEnemy` | `src/js/cekirdek/99zzzzzz_on.js:45` | 97 |
| `killEnemy` | `src/js/paket/18_km2.js:212` | 103 |
| `killEnemy` | `src/js/ag/52_sefer.js:21` | 110 |
| `killEnemy` | `src/js/paket/14_more.js:113` | 115 |
| `killEnemy` | `src/js/ag/99r_coop10.js:28` | 117 |
| `killEnemy` | `src/js/paket/40_wave4.js:36` | 120 |
| `killEnemy` | `src/js/paket/90_flow10.js:10` | 126 |
| `killEnemy` | `src/js/paket/99zzz_content12.js:42` | 133 |
| `killEnemy` | `src/js/ag/78_r3.js:104` | 148 |
| `killEnemy` | `src/js/dunya/45_town3.js:110` | 152 |
| `killEnemy` | `src/js/dunya/84_regions2.js:21` | 152 |
| `killEnemy` | `src/js/paket/40_wave4.js:23` | 164 |
| `killEnemy` | `src/js/paket/77_r2.js:99` | 166 |
| `killEnemy` | `src/js/arayuz/99zzz_ic12.js:69` | 170 |
| `killEnemy` | `src/js/paket/18_km2.js:232` | 176 |
| `killEnemy` | `src/js/ag/99zzzzzz_r5k8.js:35` | 199 |
| `killEnemy` | `src/js/dunya/98_town10.js:50` | 201 |
| `killEnemy` | `src/js/oynanis/99zzzzzzzzzzz_cmb25.js:71` | 206 |
| `killEnemy` | `src/js/paket/77_r2.js:108` | 209 |
| `killEnemy` | `src/js/paket/13_content.js:59` | 222 |
| `killEnemy` | `src/js/ses/99zzz_snd12.js:14` | 242 |
| `killEnemy` | `src/js/gorsel/64_anim.js:51` | 264 |
| `killEnemy` | `src/js/oynanis/29_godhood.js:47` | 267 |
| `killEnemy` | `src/js/paket/77_r2.js:83` | 287 |
| `killEnemy` | `src/js/paket/18_km2.js:170` | 291 |
| `killEnemy` | `src/js/paket/18_km2.js:75` | 298 |
| `killEnemy` | `src/js/paket/99zzz_di15f.js:26` | 318 |
| `killEnemy` | `src/js/paket/38_wave2.js:16` | 324 |
| `killEnemy` | `src/js/oynanis/99l_ilahgate10.js:5` | 327 |
| `killEnemy` | `src/js/paket/15_big.js:100` | 342 |
| `killEnemy` | `src/js/cekirdek/76_r1.js:125` | 342 |
| `killEnemy` | `src/js/oynanis/63_innov.js:28` | 343 |
| `killEnemy` | `src/js/oynanis/63_innov.js:12` | 346 |
| `killEnemy` | `src/js/paket/18_km2.js:8` | 348 |
| `killEnemy` | `src/js/paket/50_season.js:18` | 409 |
| `killEnemy` | `src/js/paket/15_big.js:127` | 424 |
| `killEnemy` | `src/js/paket/99zzz_di15f.js:29` | 456 |
| `killEnemy` | `src/js/oynanis/46_lords.js:121` | 499 |
| `killEnemy` | `src/js/oynanis/65_combat2.js:16` | 554 |
| `killEnemy` | `src/js/oynanis/19_ascend.js:33` | 556 |
| `killEnemy` | `src/js/gorsel/99zzzzzzz_cls17.js:113` | 571 |
| `killEnemy` | `src/js/paket/18_km2.js:220` | 639 |
| `killEnemy` | `src/js/dunya/39_wave3.js:57` | 681 |
| `killEnemy` | `src/js/oynanis/54_craft.js:86` | 684 |
| `killEnemy` | `src/js/dunya/99zzzzzzzzzzz_cnt25.js:78` | 734 |
| `killEnemy` | `src/js/oynanis/20_mid.js:21` | 841 |
| `killEnemy` | `src/js/paket/21_fun2.js:114` | 1186 |
| `killEnemy` | `src/js/oynanis/46_lords.js:101` | 1296 |
| `killEnemy` | `src/js/paket/61_v15.js:40` | 1536 |
| `killEnemy` | `src/js/paket/21_fun2.js:73` | 1658 |
| `useSkill` | `src/js/paket/99zzzzzzzzzzzz_fix26.js:11` | 145 |
| `useSkill` | `src/js/oynanis/54_craft.js:89` | 162 |
| `useSkill` | `src/js/paket/90_flow10.js:5` | 189 |
| `useSkill` | `src/js/paket/15_big.js:83` | 286 |
| `useSkill` | `src/js/oynanis/63_innov.js:16` | 300 |
| `useSkill` | `src/js/oynanis/19_ascend.js:37` | 344 |
| `useSkill` | `src/js/oynanis/62_impact.js:37` | 349 |
| `useSkill` | `src/js/oynanis/63_innov.js:31` | 638 |
| `useSkill` | `src/js/gorsel/64_anim.js:45` | 638 |
