# DOKU PAKETİ · üretim listesi, prompt şablonu, 600 paket planı

Amaç: dış bir görsel modelle (AI resim üretici) çok sayıda küçük, dikişsiz (tileable) doku üretip oyuna eklemek.
Bu belge: (1) hangi doku türleri lazım, (2) her biri için prompt şablonu, (3) 600 paketin nasıl bölüneceği.

## 0 · Mevcut durum (repo, 2026-12-03)
- `assets/tex/` içinde **249 dosya**, yaklaşık 85 doku adı. Her doku üç harita: `_diff` (renk), `_nor` (normal), `_rough` (pürüzlülük). Biçim `.webp`.
- Oyunda `pbr(ad, tür)` ile çağrılır; `tür` yön/kullanım bilgisini taşır. Yeni dokular aynı adlandırmayla eklenirse kod değişmeden alınır.
- Efekt dokuları (`fx_*_diff`) yalnız renk haritası; toplamsal karışımla kullanılıyor (ör. `fx_ember_0`, Alfa 1.8).
- Önek kuralları (mevcut): `em_` (dış mekân/zemin), `nc_` (canlı: deri, kemik, pul, kürk), `nf_` (zemin/kaya), `nh_` (metal/kumaş), `ni_` (deri/zincir/kumaş), `nr_` (ahşap/kaya), `nw_` (tuğla/taş), `sx_` (kale/mağara kaya), `tw_` (tuğla/bayrak/parke), `fx_` (efekt).
- **Yeni dosyalar bu önekleri kullanmalı**, böylece kod tarafında yeni bir eşleme gerekmez.

## 1 · Doku türleri (kategori listesi)
Her satırda: **ad önerisi** · kullanım yeri · ✓ = repoda zaten var (yeni varyant ya da yaşlanmış hali yapılabilir).

### A · Zeminler (kat ve dış alan)
| Ad | Kullanım | |
|---|---|---|
| `flr_stone_cut` | kale, saray zemini | |
| `flr_cobble_wet` | sokak, kasaba yolu | ✓ `cobblestone_floor_04` |
| `flr_dirt_packed` | kır, köy yolu | ✓ `dirt_floor` |
| `flr_mud` | bataklık, yağmur sonrası | ✓ `brown_mud_leaves_01` |
| `flr_sand` | çöl, kıyı | |
| `flr_snow` | kar bölgesi | |
| `flr_ash` | yanmış alan, kül bölgesi (oyunun adıyla ilgili: kül yağmuru) | |
| `flr_ice` | buz zindanı | |
| `flr_marble_cracked` | tapınak, saray | |
| `flr_tile_mosaic` | Kül Kalesi mozaik zemin | ✓ `nf_mosaic_0` |
| `flr_planks_old` | ahşap kat | ✓ `old_planks_02` |
| `flr_carpet_red` | taht odası | ✓ `dirty_carpet` (temiz versiyon yok) |
| `flr_straw` | ahır, kulübe | |
| `flr_gravel` | yol kenarı, mağara girişi | |
| `flr_bones_scatter` | ölü alan, zindan | |
| `flr_blood_soaked` | savaş sonrası | |
| `flr_lava_crust` | lav bölgesi | ✓ `em_lavarock` (kabuk versiyonu yok) |
| `flr_moss_forest` | orman tabanı | ✓ `forest_ground_04` |

### B · Duvarlar ve yapılar
| Ad | Kullanım | |
|---|---|---|
| `wal_castle_block` | kale duvarı | ✓ `castle_wall_varriation`, `sx_castle_wall_1` |
| `wal_brick_red` | kasaba evleri | ✓ `nw_brick_0` |
| `wal_ruin_brick` | yıkık yapılar | ✓ `em_ruinbrick` |
| `wal_dungeon_block` | zindan duvarı | ✓ `medieval_blocks_05` |
| `wal_plaster_cracked` | iç mekân sıvası | |
| `wal_wet_stone` | su sızan mahzen | |
| `wal_mossy` | nemli duvar | ✓ `mossy_cobblestone` |
| `wal_tapestry` | saray duvarı, bayrak | ✓ `tw_flag_0`, `tw_flag_1` |
| `wal_damask_wall` | soylu oda | ✓ `nh_damask_0` |
| `wal_wood_panel` | soylu iç | ✓ `nh_wood_0` |
| `wal_fresco` | tapınak, eski resim | |
| `wal_iron_gate` | kapı, parmaklık | |
| `wal_grime_bars` | zindan parmaklığı, kir | |

### C · Kaya, toprak, doğa
| Ad | Kullanım | |
|---|---|---|
| `rck_cliff` | uçurum, dağ | ✓ `em_cliff` |
| `rck_cave` | mağara | ✓ `em_caverock` |
| `rck_crack` | çatlak kaya | ✓ `em_crackstone` |
| `rck_basalt` | volkanik | ✓ `nf_volc_0`, `nf_volc_1` |
| `rck_obsidian` | cam kayaç, büyü bölgesi | |
| `rck_crystal_ore` | değerli taş damarı (ganimet) | |
| `rck_moss_boulder` | kaya kümesi | |
| `bar_bark_dead` | ölü ağaç | ✓ `bark_brown_02`, `nr_wood_0` |
| `bar_birch` | açık renk ağaç | |
| `bar_root_tangle` | kök | |
| `lef_leaves_autumn` | sonbahar yaprağı | ✓ `em_leaves` |
| `lef_leaves_dead` | ölü yaprak | |
| `lef_grass_dry` | kuru çayır | ✓ `leafy_grass`, `grass_path_3` |
| `fng_mushroom_skin` | mantar, zindan | |
| `fng_coral_dark` | sualtı / bataklık | |

### D · Metal
| Ad | Kullanım | |
|---|---|---|
| `met_steel_clean` | silah, zırh | ✓ `nh_steel_0`, `nh_steel_1` |
| `met_steel_worn` | yıpranmış zırh | |
| `met_rust_light` | eski demir | ✓ `rusty_metal` |
| `met_rust_heavy` | çok paslı | ✓ `rusty_metal_02`, `rusty_metal_04` |
| `met_bronze` | süs, tapınak | |
| `met_gold_leaf` | altın yaprak, süs | |
| `met_silver` | büyü eşyası | |
| `met_copper_patina` | eski bakır | |
| `met_dark_iron` | büyülü demir | |
| `met_chain` | zincir (kaplama) | ✓ `ni_chain_0` |
| `met_plate_engraved` | gravürlü plaka | ✓ `metal_plate`, `metal_plate_02` |
| `met_enamel_blue` | mineli süs | |

### E · Deri, kumaş, lif
| Ad | Kullanım | |
|---|---|---|
| `lea_brown_worn` | çanta, koşu | ✓ `brown_leather`, `ni_leather_0` |
| `lea_black` | zırh, kılıf | ✓ `ni_leather_1` |
| `lea_suede` | iç astar | |
| `vel_red` | soylu kumaş, taht | ✓ `velour_velvet` |
| `vel_black` | cenaze, büyücü | |
| `lin_linen` | gömlek | ✓ `rough_linen` |
| `bur_burlap` | çuval, köylü | |
| `sil_silk` | soylu, büyü | |
| `cld_chainmail_cloth` | zırh altı | ✓ `ni_cloth_0` |
| `bnr_torn_banner` | yırtık sancak | ✓ `tw_flag_0` (yırtık değil) |
| `fur_grey` | kürk | ✓ `nc_fur_0` |
| `fur_brown` | kürk | ✓ `nc_fur_1` |
| `wol_boucle` | yün | ✓ `wool_boucle` |
| `hes_sack` | çuval | ✓ `hessian_230` |

### F · Canlı ve yaratık
| Ad | Kullanım | |
|---|---|---|
| `scl_dragon` | ejderha, büyük yaratık | ✓ `nc_scale_0` |
| `scl_lizard` | kertenkele, mağara | ✓ `nc_scale_1` |
| `chi_insect` | böcek kabuğu | |
| `flsh_raw` | et, yaralı yaratık | ✓ `nc_skin_0` |
| `flsh_pale` | ölü ten | ✓ `nc_pale_0` |
| `bon_bone` | kemik, iskelet | ✓ `nc_bone_0`, `nc_bone_1` |
| `bon_bone_cracked` | kırık kemik | |
| `slm_green` | jöle, yaratık | |
| `vis_tissue` | göz, organ | |
| `fea_feather` | tüy | |
| `hid_hide_treated` | işlenmiş post | |

### G · Efekt ve büyü (tileable ya da toplamsal)
| Ad | Kullanım | |
|---|---|---|
| `fx_fire_flow` | ateş akışı | ✓ `fx_ember_0` |
| `fx_ice_crystal` | buz | ✓ `fx_frost_0`, `fx_frost_1` |
| `fx_poison_bubble` | zehir | ✓ `fx_poison_0` |
| `fx_void_swirl` | boşluk, karanlık büyü | |
| `fx_holy_light` | kutsal ışık | |
| `fx_lightning_arc` | yıldırım | ✓ `fx_bolt_0` |
| `fx_blood_splat` | kan sıçraması | ✓ `fx_blood_0`, `fx_blood_1` |
| `fx_smoke_wisp` | duman | ✓ `fx_smoke_0` |
| `fx_rune_circle` | rün halkası | ✓ `fx_rune_0` |
| `fx_glyph_arcane` | büyü yazısı | |
| `fx_water_ripple` | su | ✓ `fx_water_0` |
| `fx_scorch_mark` | yanık iz | ✓ `TEX.scorch` (kod içi) |

### H · Eşya ve süs
| Ad | Kullanım | |
|---|---|---|
| `prc_parchment` | harita, not | |
| `prc_paper_old` | kitap, belge | |
| `prc_ceramic_glaze` | vazo, kap | |
| `prc_glass_stained` | kilise camı | |
| `prc_pottery_plain` | çömlek | |
| `wd_rotten` | çürük ahşap | |
| `wd_burnt` | yanmış ahşap | |
| `cob_web` | örümcek ağı | ✓ `TEX.web` (kod içi) |
| `alt_stone_carved` | sunak, oyma taş | |
| `sar_sarcophagus` | lahit | |

### I · Arayüz dokuları (ayrı klasör, ayrı kural: 9-dilim, dikişli kenar)
| Ad | Kullanım | |
|---|---|---|
| `ui_parchment_panel` | panel arka planı | |
| `ui_dark_glass` | panel cam | |
| `ui_gold_filigree` | çerçeve | |
| `ui_stone_button` | düğme | |
| `ui_wax_seal` | mühür | |
| `ui_ornate_border` | süslü kenar | |

**Toplam:** yaklaşık 150 ad. Her biri 3 aşınma seviyesi × 4 varyant ile çarpıldığında 1800 dosya eder; 600 pakete bunu sığdırmak için aşağıdaki §3 planı kullanılır.

## 2 · Prompt şablonu

Model başına çıktı tek görsel olduğu için **her doku için üç ayrı üretim** öneriyoruz: renk, yükseklik (`height`), ve yüzey pürüzlülüğü. Normal harita yükseklikten türetilir (bkz. §4).

### 2a · Renk (diffuse) — ana şablon (İngilizce; modeller bunda daha tutarlı)
```
Seamless tileable {MATERIAL} texture, top-down orthographic view, flat even lighting,
no shadows, no highlights, no perspective, no objects, no border, fills the entire square.
Dark fantasy style, hand-painted realism, {WEAR}, {PALETTE}, {DETAIL}.
Edges must match perfectly so the texture repeats seamlessly in all directions.
Resolution 1024x1024, PBR albedo map.
```

Değişkenler:
- `{MATERIAL}`: örn. `weathered castle stone blocks`, `wet cobblestone`, `rusted iron plate`.
- `{WEAR}`: `clean` · `worn` · `heavily damaged` (3 aşınma seviyesi).
- `{PALETTE}`: oyunun renk dili. Sıcak kahve-altın tonu: `warm brown and ochre palette, desaturated`. Soğuk zindan: `cold grey-blue palette`. Kül/ateş: `ash grey with ember orange accents`.
- `{DETAIL}`: `fine grain`, `large chunks`, `cracks and pits`, `dust in crevices`.

**Olumsuz istem (negative prompt), destekleyen modellerde:**
```
text, letters, watermark, signature, perspective, vignette, shadows cast, objects, people,
seams, border, frame, blurry, low resolution, 3d render, lighting gradient, glare
```

### 2b · Yükseklik (height) — normal haritası için
```
Seamless tileable height map of {MATERIAL}, grayscale, white is high, black is low,
top-down orthographic, no color, no lighting, same layout as the albedo {MATERIAL} texture.
1024x1024, edges match for seamless repetition.
```

### 2c · Pürüzlülük (roughness) — gri tonlu
```
Seamless tileable roughness map of {MATERIAL}, grayscale, black is glossy and white is matte,
top-down orthographic, no color, no lighting. Wet or polished areas dark, dry dusty areas bright.
1024x1024, edges match.
```

### 2d · Tutarlılık için: stil çapası
Her partiye aynı başlangıç resmini ver (bir kez üretilmiş "stil referansı"). Modelin destekliyorsa referans görselle üret, böylece 600 doku aynı çizim diline sahip olur. Referans yoksa şablondaki `dark fantasy style, hand-painted realism` cümlesi aynen kullanılmalı; cümle değiştirilirse paketler birbirinden kopar.

## 3 · 600 paket planı
- **40 temel doku** × **3 aşınma** × **5 varyant** = **600 paket**. Her paket: `albedo` + `height` + `rough` (üç dosya, 1024²).
- Önerilen 40 temel doku: §1'den seçilmiş, her kategoriden en çok kullanılacaklar (zemin 8, duvar 8, kaya/doğa 6, metal 5, deri/kumaş 5, canlı 3, efekt 3, eşya/süs 2). Liste istenirse ayrı bir tablo olarak hazırlanır.
- **Dağıtım:** her paketi `assets/tex/<ad>_<aşınma>_<varyant>_{diff,nor,rough}.webp` yoluyla yaz. Oyun şu an `<ad>_{diff,nor,rough}` bekliyor; **varyant ve aşınma desteği için küçük bir yükleyici eklenmesi gerekir** (ayrı görev).
- **Sıra:** önce 40 temel × 1 varyant (40 paket) üret, oyunda dene, stili onayla. Sonra kalan varyantları üret. Böylece stil bozuksa 600'lük ürün boşa gitmez.

## 4 · Teknik kurallar (kabul ölçütleri)
1. **Dikişsizlik:** dört kenar ve köşeler eşleşmeli. Üretim sonrası kontrol: `python3 tools/texpack.py denetle` (dikiş puanı, ✘ belirgin / ? sınırda) ve `onizle AD` (2×2 döşeme); dikişli doku `onar AD --yaz` ile en az hata kesimiyle dikişsizleşir (sw.js önbellek listesi kendiliğinden güncellenir).
2. **Gölge ve ışık yok** (albedo). Gölge gerçek ışıkla oyunda oluşur; boyanmış gölge çift karartma yapar.
3. **Çözünürlük:** 1024². Mobilde 512 kullanılabilir; kalite governor `TX12.q` ile küçültme zaten var.
4. **Dosya boyutu:** webp, albedo başına hedef ≤ 150 KB. 600 paket × 3 harita ≈ 1800 dosya; toplam hedef ≤ 150 MB (asset klasörü ve paket boyutu için). Bu sınır aşılırsa `TX12` ile düşük kademe.
5. **Normal haritası:** yükseklikten türetilir: `python3 tools/texpack.py yap KLASÖR` (yükseklik yoksa renkten; sarmalı Sobel, dikişsiz; pürüzlülük de türetilir; webp kalitesi KB hedefine göre). Modelin doğrudan normal üretmesi tutarsız olabilir, kullanma.
6. **Telif ve lisans:** üretilen dokular AI çıktısıdır. Kullanılan modelin ticari kullanım şartları kontrol edilmeli ve `assets/CREDITS.md`'ye model adı ile şart yazılmalı. Bu kontrol henüz yapılmadı.
7. **Gerçek cihaz:** doku kalitesi ve performansı gerçek cihazda ölçülmedi.

## 5 · Gelecek için (ilk pakette olmayanlar)
- Animasyonlu dokular (ateş, su akışı): kare dizisi yerine kaydırmalı tek doku. Shader işi, FPS etkisi ölçülmeden eklenmez.
- Örtü haritaları (decal): kan, çamur, kır lekeleri. Ayrı katman, tek tek tekil nesneye bağlanır.
- Yerel çevre dokuları: biyom başına dokular (Kül, Buz, Bataklık) — Paket 2'nin atmosfer işiyle birlikte.
- Üç boyutlu yüzey tarama (photogrammetry) tabanlı yüksek kalite zemin: lisanslı kaynak gerekir; Emre karar verir.

## 6 · Kararlar bekleniyor
1. Hangi model kullanılacak ve ticari şartı ne? (Kararı verince §4.6 kontrolü yapılır.)
2. 600 paket mi, yoksa önce 40 paket mi? (Önerim: önce 40, stil onayı sonrası geri kalan.)
3. Normal ve pürüzlülük türetme aracını ben mi yazayım, yoksa dış araç mı kullanılsın?
