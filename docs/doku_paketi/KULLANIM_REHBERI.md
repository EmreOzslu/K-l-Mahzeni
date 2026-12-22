# Kül Mahzeni · Eksik Doku Paketi (Dalga 1 · 11/63 PNG + Tam Kullanım Kataloğu)

Bu klasör (`docs/doku_paketi/`), [`docs/fikir/DOKU_PAKET.md`](../fikir/DOKU_PAKET.md) kataloğunda **henüz karşılığı olmayan 63 eksik doku** için **Nano Banana 3** (`gemini-nano-banana-3`) ile üretilmiş `1024×1024` **PNG** dosyalarını ve oyunun kodundaki tam entegrasyon yerlerini içerir.

> **Kota ve Dalga Durumu:** Dalga 1 kapsamında **Kategori A (Zeminler) — 11/12 doku** gerçek PNG olarak üretildi, `tools/texpack.py` algoritmasıyla dikişsizlik puanları ve `TX12.avg` RGB ortalamaları hesaplandı. 12. dokuda (`flr_gravel`) modelin ~5 saatlik kullanım kotası dolduğu için kalan **52 eksik doku** (A'dan 1, B–I kategorilerinin tamamı) sahte/prosedürel dokuyla doldurulmadı; bunun yerine her birinin oyundaki tam kullanım yeri, `MAT08` uyumu ve kilitli Nano Banana 3 promptu Dalga 2+ için aşağıda haritalandı.

## Paket Özeti

| Özellik | Değer |
|---|---|
| **Üretilen PNG (Dalga 1)** | **11 / 63** (`1024×1024` RGB kayıpsız PNG — `A_zeminler/`) |
| **Kalan (Dalga 2+)** | **52 / 63** (A: 1 · B: 5 · C: 8 · D: 7 · E: 5 · F: 6 · G: 4 · H: 10 · I: 6) |
| **Makine İndeksi** | [`manifest.json`](manifest.json) |
| **2×2 Önizleme Tablosu** | [`onizleme_2x2_tablo.png`](onizleme_2x2_tablo.png) |
| **Dikişsizlik Sonucu** | 7 doku doğrudan **dikişsiz** (`<= 1.30`), 4 doku **sınırda** (`1.31–1.68`), 0 doku ağır dikişli |

---

## 2×2 Dikişsizlik Kontrol Tablosu

![2x2 Dikiş Önizleme Tablosu](onizleme_2x2_tablo.png)

---

## Bölüm 1 · Üretilen 11 PNG Doku ve Oyun İçi Kullanım Rehberi

> **Oyun içine alma kuralı (`tools/texpack.py` & `src/js/x/101_malzeme.js`):**
> Oyundaki otomatik malzeme sınıfı algılayıcısı (`MAT08.re`), doku adındaki kelimelere bakar: `metal|chain|steel|hammer|damask|iron` → **metal**, `leather|wrap|hide` → **deri**, `linen|wool|velvet|velour|hessian|cloth|carpet|silk` → **kumaş**, `bone` → **kemik**, `volc|crack|rock|stone|slate|clay|brick|cobble|flag|marble` → **taş**, `wood|plank|bark` → **ahşap**. Aşağıdaki önerilen `assets/tex/` hedef adları bu kuralla tam uyumludur.

### 1. [`flr_ash`](A_zeminler/flr_ash.png) — Kül ve Kurum Zemini
- **Dosya:** [`A_zeminler/flr_ash.png`](A_zeminler/flr_ash.png) (`1024×1024`, `2160.1 KB`)
- **Dikiş Puanı:** Yatay `1.20` · Dikey `1.18` · Bant `1.11` → **Dikişsiz**
- **Oyunda Nerede Kullanılabilir?**
  - **V1-12 Kül Biyomu Pilotu (`src/js/dunya/75_biomes.js`):** Oyunun adıyla birebir örtüşen kül/kurum zemini. Şu an yalnızca `128×128` prosedürel kanvas lekesi (`decalTex('ash')`) bulunuyor.
  - **V4-04 Kül Seli Olayı (`50_season.js`, `99zzz_end12.js`):** Kızıl kül fırtınası sırasında dış alan ve zindan ikinci zemin dokusu (`map2_12`).
  - **Bölge 3 & Kuzey Açık Dünya (`TX12.dun[3]`, `TX12.world.kuzey` — `99zzz_tex12.js`):** `burned_ground_01` yanında kül birikintisi leke katmanı olarak.
  - **`BIOMES[4]` Demir Dökümhane & `BIOMES[6]` Obsidyen Uçurum:** Kenar ve zemin karışımı.
- **Önerilen `assets/tex/` Adı & Komut:** `nf_ash_0` (`TX12.avg`: `[0.402, 0.398, 0.374]`)
  ```bash
  python3 tools/texpack.py yap docs/doku_paketi/A_zeminler/flr_ash.png --ad nf_ash_0 --boyut 1024 --isik
  ```

### 2. [`flr_ice`](A_zeminler/flr_ice.png) — Buz Mahzeni Çatlak Buz Zemini
- **Dosya:** [`A_zeminler/flr_ice.png`](A_zeminler/flr_ice.png) (`1024×1024`, `1887.6 KB`)
- **Dikiş Puanı:** Yatay `1.37` · Dikey `1.57` · Bant `0.92` → **Sınırda** (`--dikis` ile daha yumuşak döşenir)
- **Oyunda Nerede Kullanılabilir?**
  - **`BIOMES[5]` Buz Mahzeni (`src/js/dunya/75_biomes.js`):** Ana zemin (`map` — şu an mavi tonlu taş + kanvas `frost` çıkartması kullanılıyor). Altındaki taş bloklarla derin çatlaklı gerçek buz hissi verir.
  - **`THEMES9[3]` Derin Mağara (`src/js/dunya/24b_regions.js` — `bio:[1,2,5]`):** Buzlu mağara katları.
- **Önerilen `assets/tex/` Adı & Komut:** `nf_ice_0` (`TX12.avg`: `[0.423, 0.474, 0.496]`)
  ```bash
  python3 tools/texpack.py yap docs/doku_paketi/A_zeminler/flr_ice.png --ad nf_ice_0 --boyut 1024 --isik --dikis
  ```

### 3. [`flr_snow`](A_zeminler/flr_snow.png) — Küllü Kar ve Donmuş Zemin
- **Dosya:** [`A_zeminler/flr_snow.png`](A_zeminler/flr_snow.png) (`1024×1024`, `1957.5 KB`)
- **Dikiş Puanı:** Yatay `1.48` · Dikey `1.39` · Bant `1.16` → **Sınırda** (`--dikis` önerilir)
- **Oyunda Nerede Kullanılabilir?**
  - **Eksik `nf_ashsnow_0` Yuvası:** `assets/tex/n13_avg.json` içinde `nf_ashsnow_0` / `nf_ashsnow_1` renk ortalamaları kayıtlı olmasına rağmen `.webp` dosyaları depoda mevcut değil; bu PNG o yuvayı doğrudan doldurur.
  - **`BIOMES[5]` Buz Mahzeni (`99zzz_tex12.js`):** İkinci zemin karışımı (`map2_12`) olarak buz kırıklarıyla harmanlanır (`st12` shader'ı üzerinden).
  - **Kuzey / Yüksek Rakım Açık Alanları:** Kül serpintili kirli kar dokusu olarak `grass_path_3` yerine veya yanında kullanılabilir.
- **Önerilen `assets/tex/` Adı & Komut:** `nf_ashsnow_0` (`TX12.avg`: `[0.673, 0.667, 0.643]`)
  ```bash
  python3 tools/texpack.py yap docs/doku_paketi/A_zeminler/flr_snow.png --ad nf_ashsnow_0 --boyut 1024 --isik --dikis
  ```

### 4. [`flr_sand`](A_zeminler/flr_sand.png) — Tapınak ve Çöl Kumu
- **Dosya:** [`A_zeminler/flr_sand.png`](A_zeminler/flr_sand.png) (`1024×1024`, `1873.0 KB`)
- **Dikiş Puanı:** Yatay `1.05` · Dikey `1.22` · Bant `1.17` → **Dikişsiz**
- **Oyunda Nerede Kullanılabilir?**
  - **Eksik `nf_sand_0` Yuvası:** `n13_avg.json` içinde adı bulunup `assets/tex/` altında dosyası olmayan `nf_sand_0` yuvasını doldurur.
  - **`BIOMES[8]` Taş Teraslar (`75_biomes.js`):** `dec:['sand','mosaic']` biyomunda gerçek PBR kum zemini (şu an yalnızca `128px` kanvas `sand` decal var).
  - **`THEMES9[0]` Yıkık Tapınak & `THEMES9[11]` Göbek Sarayı (`24b_regions.js`):** Kum basmış tapınak avluları.
  - **`TX12.world.dogu` (`99zzz_tex12.js`):** Doğu açık dünya bölgesi (`dirt_floor` + `nf_sand_0` karışımı).
- **Önerilen `assets/tex/` Adı & Komut:** `nf_sand_0` (`TX12.avg`: `[0.655, 0.55, 0.417]`)
  ```bash
  python3 tools/texpack.py yap docs/doku_paketi/A_zeminler/flr_sand.png --ad nf_sand_0 --boyut 1024 --isik
  ```

### 5. [`flr_marble_cracked`](A_zeminler/flr_marble_cracked.png) — Çatlak Katedral Mermeri
- **Dosya:** [`A_zeminler/flr_marble_cracked.png`](A_zeminler/flr_marble_cracked.png) (`1024×1024`, `1846.4 KB`)
- **Dikiş Puanı:** Yatay `1.62` · Dikey `1.68` · Bant `1.28` → **Sınırda** (karo çizgileri kenara yakın olduğu için `--dikis` ile kesim önerilir)
- **Oyunda Nerede Kullanılabilir?**
  - **`BIOMES[0]` Çökmüş Katedral (`75_biomes.js`):** Asıl katedral zemini (`nf_mosaic_0` ile karıştırıldığında kırık kutsal zemin hissi çok güçlenir).
  - **`THEMES9[0]` Yıkık Tapınak, `THEMES9[6]` Sütunlu Manastır & `THEMES9[11]` Göbek Sarayı (`24b_regions.js`):** `bio:[0,8]` ve `bio:[8,0]` haritaları.
  - **`TX12.dun[4]` (Bölge 5):** Son bölüm tapınak/saray katları.
  - **`MAT08` (`101_malzeme.js`):** Adındaki `marble` kelimesi otomatik olarak **taş** aşınma sınıfına eşlenir.
- **Önerilen `assets/tex/` Adı & Komut:** `nf_marble_0` (`TX12.avg`: `[0.67, 0.649, 0.589]`)
  ```bash
  python3 tools/texpack.py yap docs/doku_paketi/A_zeminler/flr_marble_cracked.png --ad nf_marble_0 --boyut 1024 --isik --dikis
  ```

### 6. [`flr_stone_cut`](A_zeminler/flr_stone_cut.png) — Kesme Kale Taşı Döşemesi
- **Dosya:** [`A_zeminler/flr_stone_cut.png`](A_zeminler/flr_stone_cut.png) (`1024×1024`, `1812.4 KB`)
- **Dikiş Puanı:** Yatay `1.12` · Dikey `1.23` · Bant `1.56` → **Dikişsiz**
- **Oyunda Nerede Kullanılabilir?**
  - **`TX12.dun.town` (`99zzz_tex12.js`):** Kül Kalesi kasaba shader'ındaki (`uR12 > 0.5`) avlu, meydan ve soylu mahalle taş döşemesi için üçüncü/ek döşeme varyantı (`tw_flag_0` / `tw_flag_1` yanına).
  - **`THEMES9[6]` Sütunlu Manastır & `TX12.dun[0]`:** Düzenli kesme taş mahzen koridorları.
  - **`75_biomes.js` `dais5` Kürsüler:** Patron/sunak platformlarının üst yüzey kaplaması.
- **Önerilen `assets/tex/` Adı & Komut:** `tw_flag_2` (`TX12.avg`: `[0.425, 0.413, 0.381]`)
  ```bash
  python3 tools/texpack.py yap docs/doku_paketi/A_zeminler/flr_stone_cut.png --ad tw_flag_2 --boyut 1024 --isik
  ```

### 7. [`flr_bones_scatter`](A_zeminler/flr_bones_scatter.png) — Kemik Saçılmış Katakomb Zemini
- **Dosya:** [`A_zeminler/flr_bones_scatter.png`](A_zeminler/flr_bones_scatter.png) (`1024×1024`, `2271.0 KB`)
- **Dikiş Puanı:** Yatay `1.34` · Dikey `1.31` · Bant `1.17` → **Sınırda** (`--dikis` isteğe bağlı)
- **Oyunda Nerede Kullanılabilir?**
  - **`BIOMES[3]` Kemik Ossuaryumu (`75_biomes.js`):** Şu an yalnızca `128px` kanvas `decalTex('bonedust')` ve `rubble()` içindeki basit silindir kemikler var; bu doku odaya doğrudan katakomb zemini atmosferi verir.
  - **`THEMES9[5]` Mezar Galerisi & `THEMES9[9]` Kemik Labirenti (`24b_regions.js`):** `bio:[3,9]` ve `bio:[3]` katları.
  - **`99zzz_tex12.js` `map2_12`:** Savaş/mezar odalarının taş zemin arasına gürültüyle karışan kemik yığını lekesi.
- **Önerilen `assets/tex/` Adı & Komut:** `nf_bones_0` (`TX12.avg`: `[0.382, 0.349, 0.29]`)
  ```bash
  python3 tools/texpack.py yap docs/doku_paketi/A_zeminler/flr_bones_scatter.png --ad nf_bones_0 --boyut 1024 --isik --dikis
  ```

### 8. [`flr_blood_soaked`](A_zeminler/flr_blood_soaked.png) — Kanlı Savaş Kaldırımı
- **Dosya:** [`A_zeminler/flr_blood_soaked.png`](A_zeminler/flr_blood_soaked.png) (`1024×1024`, `1935.0 KB`)
- **Dikiş Puanı:** Yatay `1.26` · Dikey `1.08` · Bant `1.02` → **Dikişsiz**
- **Oyunda Nerede Kullanılabilir?**
  - **`BIOMES[7]` Yıkık Kale & `BIOMES[3]` Kemik Ossuaryumu (`75_biomes.js`):** `dec` dizisinde `blood` yer alan biyomlarda kaldırım taşlarına işlemiş kurumuş kan zemini.
  - **PvP Arena (`src/js/x/39_arena.js`) & Patron Odaları (`57_bossroom.js`):** Arena ve boss salonlarının merkezindeki leke karışımı (`map2_12`).
- **Önerilen `assets/tex/` Adı & Komut:** `nf_bloodfloor_0` (`TX12.avg`: `[0.23, 0.208, 0.18]`)
  ```bash
  python3 tools/texpack.py yap docs/doku_paketi/A_zeminler/flr_blood_soaked.png --ad nf_bloodfloor_0 --boyut 1024 --isik
  ```

### 9. [`flr_lava_crust`](A_zeminler/flr_lava_crust.png) — Soğumuş Korlu Bazalt Kabuğu
- **Dosya:** [`A_zeminler/flr_lava_crust.png`](A_zeminler/flr_lava_crust.png) (`1024×1024`, `1992.5 KB`)
- **Dikiş Puanı:** Yatay `1.16` · Dikey `1.26` · Bant `1.03` → **Dikişsiz**
- **Oyunda Nerede Kullanılabilir?**
  - **`BIOMES[4]` Demir Dökümhane & `BIOMES[6]` Obsidyen Uçurum (`75_biomes.js`):** Sadece düz `em_lavarock` yerine çatlaklarından sönük kor sızan soğumuş volkanik kabuk zemini.
  - **`TX12.dun[3]` (`99zzz_tex12.js`) & `THEMES9[7]` Uçurum Adaları / `THEMES9[8]` Demir Dökümhane:** `burned_ground_01` ile stokastik karıştırma.
- **Önerilen `assets/tex/` Adı & Komut:** `nf_lavacrust_0` (`TX12.avg`: `[0.199, 0.186, 0.17]`)
  ```bash
  python3 tools/texpack.py yap docs/doku_paketi/A_zeminler/flr_lava_crust.png --ad nf_lavacrust_0 --boyut 1024 --isik
  ```

### 10. [`flr_carpet_red`](A_zeminler/flr_carpet_red.png) — Soylu Kırmızı Saray Halısı
- **Dosya:** [`A_zeminler/flr_carpet_red.png`](A_zeminler/flr_carpet_red.png) (`1024×1024`, `2384.2 KB`)
- **Dikiş Puanı:** Yatay `0.96` · Dikey `0.82` · Bant `0.28` → **Dikişsiz (mükemmel tekrar)**
- **Oyunda Nerede Kullanılabilir?**
  - **Taht Odası / Soylu Kale İç Mekânları:** Repoda yalnız kirli/soluk `dirty_carpet` var; temiz ve süslü `#6E2420` + `#A8916A` pirinç motifli saray halısı eksikti.
  - **`BIOMES[0]` Çökmüş Katedral & `THEMES9[11]` Göbek Sarayı:** Orta koridor / sunak yolu şeridi.
  - **`MAT08` (`101_malzeme.js`):** Adındaki `carpet` kelimesi otomatik olarak **kumaş** sınıfına eşlenir.
- **Önerilen `assets/tex/` Adı & Komut:** `nf_carpet_0` (`TX12.avg`: `[0.436, 0.264, 0.207]`)
  ```bash
  python3 tools/texpack.py yap docs/doku_paketi/A_zeminler/flr_carpet_red.png --ad nf_carpet_0 --boyut 1024 --isik
  ```

### 11. [`flr_straw`](A_zeminler/flr_straw.png) — Ahır ve Köy Saman Zemini
- **Dosya:** [`A_zeminler/flr_straw.png`](A_zeminler/flr_straw.png) (`1024×1024`, `2517.9 KB`)
- **Dikiş Puanı:** Yatay `1.06` · Dikey `1.23` · Bant `1.01` → **Dikişsiz**
- **Oyunda Nerede Kullanılabilir?**
  - **Kül Kalesi Ahır Bölgesi (`src/js/dunya/06_world.js` `genTown` — `stable fence block`):** Ahır ve binek alanı zemini.
  - **`THEMES9[4]` Terk Köy (`24b_regions.js`) & Dış Mekân Çiftlikleri:** Kulübe ve ahır çevreleri.
- **Önerilen `assets/tex/` Adı & Komut:** `nf_straw_0` (`TX12.avg`: `[0.362, 0.308, 0.22]`)
  ```bash
  python3 tools/texpack.py yap docs/doku_paketi/A_zeminler/flr_straw.png --ad nf_straw_0 --boyut 1024 --isik
  ```

---

### Hazır `n13_avg.json` / `TX12.avg` Eklentisi (Dalga 1 · 11 Doku)

```json
{
  "nf_ash_0": [0.402, 0.398, 0.374],
  "nf_ice_0": [0.423, 0.474, 0.496],
  "nf_ashsnow_0": [0.673, 0.667, 0.643],
  "nf_sand_0": [0.655, 0.55, 0.417],
  "nf_marble_0": [0.67, 0.649, 0.589],
  "tw_flag_2": [0.425, 0.413, 0.381],
  "nf_bones_0": [0.382, 0.349, 0.29],
  "nf_bloodfloor_0": [0.23, 0.208, 0.18],
  "nf_lavacrust_0": [0.199, 0.186, 0.17],
  "nf_carpet_0": [0.436, 0.264, 0.207],
  "nf_straw_0": [0.362, 0.308, 0.22]
}
```

### Toplu `tools/texpack.py` Dönüştürme Betiği (Dalga 1 · WebP `_diff`, `_nor`, `_rough`)

```bash
SRC="docs/doku_paketi/A_zeminler"
python3 tools/texpack.py yap "$SRC/flr_ash.png"            --ad nf_ash_0        --boyut 1024 --isik
python3 tools/texpack.py yap "$SRC/flr_ice.png"            --ad nf_ice_0        --boyut 1024 --isik --dikis
python3 tools/texpack.py yap "$SRC/flr_snow.png"           --ad nf_ashsnow_0    --boyut 1024 --isik --dikis
python3 tools/texpack.py yap "$SRC/flr_sand.png"           --ad nf_sand_0       --boyut 1024 --isik
python3 tools/texpack.py yap "$SRC/flr_marble_cracked.png" --ad nf_marble_0     --boyut 1024 --isik --dikis
python3 tools/texpack.py yap "$SRC/flr_stone_cut.png"      --ad tw_flag_2       --boyut 1024 --isik
python3 tools/texpack.py yap "$SRC/flr_bones_scatter.png"  --ad nf_bones_0      --boyut 1024 --isik --dikis
python3 tools/texpack.py yap "$SRC/flr_blood_soaked.png"   --ad nf_bloodfloor_0 --boyut 1024 --isik
python3 tools/texpack.py yap "$SRC/flr_lava_crust.png"     --ad nf_lavacrust_0  --boyut 1024 --isik
python3 tools/texpack.py yap "$SRC/flr_carpet_red.png"     --ad nf_carpet_0     --boyut 1024 --isik
python3 tools/texpack.py yap "$SRC/flr_straw.png"          --ad nf_straw_0      --boyut 1024 --isik
python3 tools/texpack.py denetle
```

---

## Bölüm 2 · Kalan 52 Eksik Doku İçin Oyun İçi Kullanım Haritası ve Kilitli Nano Banana 3 Promptları (Dalga 2–6)

Kota yenilendiğinde aşağıdaki **3 standart stil son eki** konuların sonuna eklenerek Dalga 1 ile birebir aynı görsel dilde kalan 52 doku üretilebilir:

- **Son Ek 1 (`CORE_PBR` — Kategori A, B, C, D, E, F, H; `prc_glass_stained` ve `cob_web` hariç):**
  `Seamless tileable texture, top-down orthographic 90-degree flat surface view, flat even overcast diffuse lighting, no cast shadows, no glare, no specular highlights, no vignette, no perspective, no border, no frame, no text, no watermark, fills the entire square edge to edge. Dark fantasy style, hand-painted realism, desaturated medieval palette matching dark ash and weathered stone. Edges match seamlessly in all directions, PBR albedo map.`
- **Son Ek 2 (`ADDITIVE_VFX` — Kategori G `fx_*` ve `cob_web`):**
  `Top-down orthographic 2D game VFX texture centered on a pure solid pitch-black #000000 background for WebGL additive blending, soft natural fade to solid black before all four edges so there is no hard clipping border, dark fantasy hand-painted realism, no text, no watermark, no frame.`
- **Son Ek 3 (`UI_ASSET` — Kategori I `ui_*`):**
  `Front-facing flat orthographic 2D dark-fantasy RPG UI texture asset, Kül Mahzeni palette (deep sooty stone #12100E to #2E2925, tarnished pale brass #A8916A, muted earthy crimson #6E2420, restrained dark turquoise #6B9494), no neon glows, no text, no letters, no watermark.`

### Kategori A (Kalan 1) · Zeminler
| ID | Hedef Yol (`assets/tex/`) | Oyunda Kullanım Yeri | Nano Banana 3 Konu Promptu (`+ CORE_PBR`, `1:1`) |
|---|---|---|---|
| `flr_gravel` | `nf_gravel_0_{diff,nor,rough}.webp` | `n13_avg.json`'da tanımlı eksik yuva; yol kenarı, mağara girişi, `THEMES9[3]` Derin Mağara, `TX12.world.bozkir` | `Packed medieval road and cavern entrance coarse gravel, small irregular worn slate, flint and muted grey-brown pebbles embedded in dry dark dust.` |

### Kategori B (5) · Duvarlar ve Yapılar
| ID | Hedef Yol (`assets/tex/`) | Oyunda Kullanım Yeri | Nano Banana 3 Konu Promptu (`+ CORE_PBR`, `1:1`) |
|---|---|---|---|
| `wal_plaster_cracked` | `nw_plaster_0_{diff,nor,rough}.webp` | `genTown` (`06_world.js`) Kül Kalesi ev duvarları; `THEMES9[4]` Terk Köy & `THEMES9[2]` Ölü Şehir | `Aged medieval interior lime plaster wall with spiderweb cracks, flaking patches exposing rough stone and mortar underneath, sooty damp stains, desaturated dirty cream, ash-beige and grey-brown palette.` |
| `wal_wet_stone` | `nw_wetstone_0_{diff,nor,rough}.webp` | `BIOMES[9]` Batık Türbe duvarları (`75_biomes.js`), `THEMES9[10]` Halka Kuyu & su sızan mahzen | `Damp subterranean crypt cut-stone wall glistening with dark moisture seepage stains, slick dark moss streaks in deep mortar joints, cold dark slate-grey and muted swamp-green palette.` |
| `wal_fresco` | `nw_fresco_0_{diff,nor,rough}.webp` | `BIOMES[0]` Çökmüş Katedral, `THEMES9[0]` Yıkık Tapınak, `THEMES9[6]` Sütunlu Manastır duvarları | `Ancient weathered gothic cathedral wall fresco painting over cracked lime plaster, faded muted ochre, tarnished gold, dark burgundy and dusty slate-blue abstract sacred medieval geometric motifs and haloed silhouettes heavily worn by soot and age (no readable text).` |
| `wal_iron_gate` | `nw_irongate_0_{diff,nor,rough}.webp` | `large_iron_gate.glb` tamamlayıcı; `BIOMES[4]` Demir Dökümhane & `BIOMES[7]` Yıkık Kale kapıları | `Heavy medieval forged dark wrought-iron portcullis gate lattice pattern with thick riveted vertical and horizontal iron bars, subtle hammer marks and light rust spots over a dark recessed iron backing.` |
| `wal_grime_bars` | `nw_grimebars_0_{diff,nor,rough}.webp` | `PROP5['cage']` kafesleri (`75_biomes.js`), `BIOMES[3]` Kemik Ossuaryumu zindan hücreleri | `Filthy dungeon prison cell rusted iron bars and riveted dark steel cross-straps caked with soot, damp grime and heavy corrosion over dark stone crevices.` |

### Kategori C (8) · Kaya, Toprak ve Doğa
| ID | Hedef Yol (`assets/tex/`) | Oyunda Kullanım Yeri | Nano Banana 3 Konu Promptu (`+ CORE_PBR`, `1:1`) |
|---|---|---|---|
| `rck_obsidian` | `nr_obsidian_0_{diff,nor,rough}.webp` | `BIOMES[6]` Obsidyen Uçurum (`wall:'obsidian'`), `THEMES9[7]` Uçurum Adaları, `PROP5['obelisk']` | `Fractured volcanic black obsidian glass rock surface with sharp conchoidal fracture ridges, subtle deep plum-black and dark violet-slate mineral sheen, jagged dark volcanic texture.` |
| `rck_crystal_ore` | `nr_crystal_0_{diff,nor,rough}.webp` | `BIOMES[1]` Kristal Damarı (`wall:'crystal'`, `PROP5['crystal']`), `THEMES9[3]` Derin Mağara | `Dark slate cavern rock surface veined with dense embedded clusters of rough muted dark-turquoise #6B9494 and deep teal #1A3B3B crystalline mineral ore seams (restrained arcane glow, never neon).` |
| `rck_moss_boulder` | `nr_mossrock_0_{diff,nor,rough}.webp` | `BIOMES[2]` Kök Mağarası, `BIOMES[9]` Batık Türbe duvarları, `TX12.world.bati`, `PROP5['rocks']` | `Weathered rugged dark grey-brown granite boulder surface covered in thick velvety patches of muted olive-green and dark forest moss clinging to crevices and lichen speckles.` |
| `bar_birch` | `nr_birch_0_{diff,nor,rough}.webp` | `99zzz_tex13.js` ağaç gövdesi kabuğu (`bark_brown_02` yanına huş varyantı), `THEMES9[1]` Kara Orman | `Weathered pale medieval birch tree bark surface with horizontal dark grey-brown lenticel streaks, peeling papery bark strips, subtle lichen spots, muted desaturated ash-white and warm dark grey palette.` |
| `bar_root_tangle` | `nr_roots_0_{diff,nor,rough}.webp` | `BIOMES[2]` Kök Mağarası (`wall:'organic'`, `PROP5['roots']`), `root_cluster_01.glb` / `pine_roots.glb` | `Dense interwoven gnarled dark ancient tree roots tangled tightly over damp cavern earth, twisted fibrous bark ridges and muted moss wisps, dark umber, damp brown and dirty olive palette.` |
| `lef_leaves_dead` | `nf_deadleaves_0_{diff,nor,rough}.webp` | `THEMES9[1]` Kara Orman, `THEMES9[4]` Terk Köy `map2_12`, `TX12.dun[2]` (`em_leaves` yanına çürük yaprak) | `Thick forest floor carpet of dry decayed dead leaves, brittle brown oak and ash leaves curled and decomposing into dark woodland mulch, desaturated dark brown, muted rust-ochre and charcoal palette.` |
| `fng_mushroom_skin` | `nc_mushroom_0_{diff,nor,rough}.webp` | `PROP5['mushroom']` (`BIOMES[2]` Kök Mağarası & `BIOMES[9]` Batık Türbe), mantar yaratıkları | `Organic giant subterranean dungeon mushroom cap surface, mottled leathery fungal skin with subtle pale spore speckles, muted fibrous veins and earthy dark taupe, warm muted umber and dusty ochre tones.` |
| `fng_coral_dark` | `nc_coral_0_{diff,nor,rough}.webp` | `BIOMES[9]` Batık Türbe sualtı/bataklık kayaları, `THEMES9[10]` Halka Kuyu | `Strange dark sunken-crypt aquatic coral and swamp fungal crust surface, porous ridged organic calcified tendrils in muted deep teal-slate, dark swamp green and sooty bone-grey tones.` |

### Kategori D (7) · Metal
> **MAT08 Notu (`101_malzeme.js`):** Bronz, altın, gümüş, bakır ve mine dosyalarının otomatik olarak **metal** kenar aşınması alması için dosya adında `metal`, `steel` veya `iron` anahtar kelimesi geçmelidir (aşağıdaki hedef isimler buna göre seçilmiştir).

| ID | Hedef Yol (`assets/tex/`) | Oyunda Kullanım Yeri | Nano Banana 3 Konu Promptu (`+ CORE_PBR`, `1:1`) |
|---|---|---|---|
| `met_steel_worn` | `nh_steel_worn_0_{diff,nor,rough}.webp` | `setWeapon` (`99zzz_tex13.js`) yıpranmış kılıç/balta çeliği, `hMat('plate')` orta-kademe zırhlar | `Battle-worn forged medieval armor steel plate covered in fine sword scratches, micro-dents, oil smudge patina and subtle hammer grain, muted cool gunmetal-grey palette.` |
| `met_bronze` | `nh_metal_bronze_0_{diff,nor,rough}.webp` | Tapınak/katedral süslemeleri (`BIOMES[0]`, `BIOMES[8]`), `PROP5['brazier5']` & `PROP5['statue']` | `Tarnished antique cast bronze and pale brass #A8916A surface with fine brushed foundry grain, dark oxidation in micro-pits and warm aged ochre-brown undertones.` |
| `met_gold_leaf` | `nh_metal_gold_0_{diff,nor,rough}.webp` | Mitik/İlahi eşya süsleri (`V1-18`), patron tacı (`bossAcc99`), `THEMES9[11]` Göbek Sarayı | `Aged weathered medieval hammered gold leaf plating over dark metal, fine crackling patina, rubbed-down dark bronze crevices, muted warm antique gold (not bright yellow).` |
| `met_silver` | `nh_steel_silver_0_{diff,nor,rough}.webp` | Rahip/Rahibe/Büyücü asaları & gümüş silahlar (`setWeapon`), kutsal tılsımlar | `Antique engraved tarnished medieval silver surface with subtle darkened sulfide patina in fine hammered grain and worn scrollwork etchings, cool desaturated pewter-silver tones.` |
| `met_copper_patina` | `nh_metal_copper_0_{diff,nor,rough}.webp` | `BIOMES[9]` Batık Türbe kubbe/boru kaplamaları (`sx_verdigris` stili), eski fener gövdeleri | `Heavily oxidized antique medieval copper plate covered in crusty muted turquoise-green verdigris patina (#6B9494 / #2E504B) blending with dark tarnished reddish-brown copper patches.` |
| `met_dark_iron` | `nh_iron_dark_0_{diff,nor,rough}.webp` | `BIOMES[4]` Demir Dökümhane (`wall:'iron'`), `PROP5['anvil']` & `PROP5['spikes']`, Demirci Ocağı | `Heavy blackened forged dark-iron anvil and foundry metal surface, rough pitted slag texture, hammered scale marks, deep charcoal-black and dark slate-iron tones.` |
| `met_enamel_blue` | `nh_metal_enamel_0_{diff,nor,rough}.webp` | `kite_shield.glb`, soylu/büyü omuzlukları (`hMat`), emanet sandıkları | `Medieval dark-turquoise and deep indigo cloisonné enameled metal ornament surface with fine tarnished pale-brass #A8916A recessed filigree cells and subtle aged enamel crackle.` |

### Kategori E (5) · Deri, Kumaş ve Lif
| ID | Hedef Yol (`assets/tex/`) | Oyunda Kullanım Yeri | Nano Banana 3 Konu Promptu (`+ CORE_PBR`, `1:1`) |
|---|---|---|---|
| `lea_suede` | `ni_leather_suede_0_{diff,nor,rough}.webp` | Avcı/Dansçı iç astarı, eldiven ve çizmeler (`hMat`), kasaba NPC önlükleri | `Soft brushed dark medieval suede leather texture, fine velvety nap grain with subtle wear scuffs and folded crease variations, muted warm dusty umber and dark taupe palette.` |
| `vel_black` | `nh_velvet_black_0_{diff,nor,rough}.webp` | Cadı/Büyücü/Necromancer siyah kadife cübbe (`TX12.kind.velvet` koyu alternatifi), `THEMES9[5]` | `Heavy antique funeral charcoal-black velvet fabric surface with subtle matte fibrous plush grain, faint soot dust in micro-folds, deep near-black charcoal and muted soot-grey palette.` |
| `bur_burlap` | `ni_cloth_burlap_0_{diff,nor,rough}.webp` | Kasaba köylü NPC kıyafetleri, `RIGT13.hum` çuval dokusu (`hessian_230` alternatifi) | `Coarse hand-woven medieval peasant burlap sackcloth fabric, thick irregular criss-crossing jute threads with frayed fibers and earthy dust, desaturated muted tan and dirty brown tones.` |
| `sil_silk` | `ni_silk_0_{diff,nor,rough}.webp` | Rahibe/Dansçı/Soylu NPC ince pelerin ve kuşakları (`hMat`), büyücü sargıları | `Fine woven antique dark medieval silk cloth with ultra-fine diagonal twill weave and faint weathered crease lines, muted dark slate-plum and dusty charcoal-grey tones (neutral enough to tint in-engine).` |
| `bnr_torn_banner` | `tw_flag_torn_0_{diff,nor,rough}.webp` | `PROP5['banner']` (`BIOMES[0]`, `BIOMES[7]`), `V1-12` salınan yırtık savaş sancağı | `Weathered medieval war banner heavy wool cloth with scorched soot edges, frayed worn thread patches, faded dark crimson #6E2420 weave and faint tarnished brass stitch marks.` |

### Kategori F (6) · Canlı ve Yaratık
| ID | Hedef Yol (`assets/tex/`) | Oyunda Kullanım Yeri | Nano Banana 3 Konu Promptu (`+ CORE_PBR`, `1:1`) |
|---|---|---|---|
| `chi_insect` | `nc_chitin_0_{diff,nor,rough}.webp` | Mağara örümceği/böcek/kabuklu düşman gövdeleri (`RIGT13`, `99zzz_en12.js`), `BIOMES[2]` | `Segmented dark subterranean giant insect chitin carapace surface, overlapping hardened organic shell plates with fine ridged striations and muted dark olive-black and brown-plum sheen.` |
| `bon_bone_cracked` | `nc_bone_cracked_0_{diff,nor,rough}.webp` | `RIGT13.skel` kırık iskeletler, kemik golemi, `BIOMES[3]` Kemik Ossuaryumu | `Aged catacomb fractured bone surface, weathered porous ivory-grey bone covered in dark hairline cracks, pitted marrow crevices and soot staining, muted yellowed parchment and ash-brown palette.` |
| `slm_green` | `nc_slime_0_{diff,nor,rough}.webp` | Zehirli balçık/sümüksü yaratıklar (`RIGT13`), `BIOMES[9]` Batık Türbe | `Viscous dark dungeon toxic slime and ooze creature surface, undulating gelatinous organic membrane with trapped murky micro-bubbles and veins, desaturated swamp olive-green and sickly dark moss palette (not bright neon green).` |
| `vis_tissue` | `nc_flesh_0_{diff,nor,rough}.webp` | Et golemi/abomination boss yaratıkları, mutasyonlu zombi varyantları (`RIGT13`) | `Grim dark-fantasy monster fibrous organic flesh and sinew tissue surface, striated dark muscular tendons and muted dark crimson-purple veins, desaturated gritty dark-flesh and earthy maroon palette.` |
| `fea_feather` | `nc_feather_0_{diff,nor,rough}.webp` | Kuzgun/harpy/kanatlı iblis düşmanlar, şaman tüy pelerinleri, `petUnlock9` | `Overlapping dense dark raven and crow plumage feather texture, fine layered barbs and quills aligned smoothly in tileable rows, sooty charcoal-black with faint dark slate-blue undertones.` |
| `hid_hide_treated` | `nc_hide_0_{diff,nor,rough}.webp` | `RIGT13.beast` kalın derili kurt/ayı/domuz yaratıklar, kaba post omuzluklar | `Thick cured medieval beast hide leather pelt, rugged coarse pebbled animal skin grain with faint scar marks and tanned oil darkening, muted dark reddish-brown and umber tones.` |

### Kategori G (4) · Efekt ve Büyü (`+ ADDITIVE_VFX`, `1:1`)
> Yalnızca `_diff.webp` (normal/rough olmadan `AdditiveBlending` ile) kullanılır.

| ID | Hedef Yol (`assets/tex/`) | Oyunda Kullanım Yeri | Nano Banana 3 Konu Promptu (`+ ADDITIVE_VFX`, `1:1`) |
|---|---|---|---|
| `fx_void_swirl` | `fx_void_0_diff.webp` | Cadı/Boşluk büyüleri, portallar (`06_world.js`), `V4-12` yarık eli, karanlık patron halkaları (`99_vfx10.js`) | `Swirling dark arcane void vortex energy spiral with wispy shadowy-violet and muted dark-turquoise #6B9494 energy filaments curving toward center.` |
| `fx_holy_light` | `fx_holy_0_diff.webp` | Rahip/Rahibe/Şövalye iyileştirme ve kutsal kalkan efektleri, `V1-18` İlahi eşya düşme parlaması | `Radiant ancient holy light burst and soft sacred halo ring with delicate muted pale-brass gold #A8916A and warm ivory light rays radiating symmetrically from center.` |
| `fx_glyph_arcane` | `fx_glyph_0_diff.webp` | `PROP5['runestone']`, büyücü alan büyüleri, Vaal/Kaos sunak mühürleri (`fx_rune_0` alternatifi) | `Concentric ancient occult arcane sigil and geometric runic spell circle drawn in muted glowing dark-turquoise #6B9494 and pale teal-white energy lines (abstract geometric runes, no English letters).` |
| `fx_scorch_mark` | `fx_scorch_0_diff.webp` | `TEX.scorch` yerine yüksek kaliteli patlama yanık izi; ateş topu/meteor/Dökümhane lekeleri (`V1-15`) | `Radial blast crater scorch mark and charred soot splat with fractured dark-ember burnt ring streaks fading outward cleanly into solid pitch black.` |

### Kategori H (10) · Eşya ve Süs
| ID | Hedef Yol (`assets/tex/`) | Oyunda Kullanım Yeri | Nano Banana 3 Konu Promptu (`1:1`) |
|---|---|---|---|
| `prc_parchment` | `np_parchment_0_{diff,nor,rough}.webp` | Dünya haritası, görev parşömenleri (`worldmap.webp`), Simyacı/Kâtip masa notları (`+ CORE_PBR`) | `Aged medieval animal-skin vellum parchment surface, warm weathered cream-ochre tones with subtle fiber grain, water-stain speckles and darkened antique patina (completely blank, no text or lines).` |
| `prc_paper_old` | `np_paper_0_{diff,nor,rough}.webp` | Büyü kitapları, Bestiyer defteri (`x/61_defter.js`), kütüphane rafları (`+ CORE_PBR`) | `Antique yellowed medieval rag-paper book page texture with fine handmade deckle pulp fibers, foxing age spots and faint soot smudges (completely blank, no text or ink).` |
| `prc_ceramic_glaze` | `np_ceramic_0_{diff,nor,rough}.webp` | Kırılabilir süs vazoları & iksir küpleri (`brk`), Kül Kalesi tüccar tezgâhları (`+ CORE_PBR`) | `Antique dark glazed medieval ceramic pottery surface with dense fine crazing crackle network in muted deep slate-teal #1A3B3B and smoky dark brown earthenware glaze.` |
| `prc_glass_stained` | `nw_stainedglass_0_{diff,nor,rough}.webp` | `V1-16` kale & katedral pencere ışığı projeksiyonu, `BIOMES[0]` & `THEMES9[6]` pencereleri (düz vitray paneli) | `Gothic cathedral leaded stained glass window panel texture, symmetrical dark iron lead cames holding muted aged amber-ochre, deep blood-crimson #6E2420, smoky slate-blue and dusty dark-turquoise textured antique glass panes, flat front-on orthographic tileable panel, even backlit glow, no text, no watermark, no frame.` |
| `prc_pottery_plain` | `np_pottery_0_{diff,nor,rough}.webp` | Kırılabilir kil çömlek ve amforalar (`brk`), `THEMES9[4]` Terk Köy depo eşyaları (`+ CORE_PBR`) | `Unglazed rough wheel-thrown medieval terracotta clay pottery surface with fine horizontal wheel grooves, grit inclusions and dusty soot patina, muted earthy clay-brown palette.` |
| `wd_rotten` | `nr_wood_rotten_0_{diff,nor,rough}.webp` | `BIOMES[9]` Batık Türbe iskeleleri, `z.bridge5` yıkık köprü tahtaları (`75_biomes.js`) (`+ CORE_PBR`) | `Decayed waterlogged dark medieval timber planks, splintered soft rotting wood grain with dark damp mold patches and muted moss streaks in splits, desaturated dark grey-brown and muddy olive palette.` |
| `wd_burnt` | `nr_wood_burnt_0_{diff,nor,rough}.webp` | `BIOMES[4]` Demir Dökümhane & yanmış köy kirişleri/barikatları, Kül biyomu fıçıları (`+ CORE_PBR`) | `Heavily charred burnt wood planks covered in deep alligator-skin black charcoal cracks, ash dust trapped in fissures and blackened timber grain, sooty charcoal and ash-grey palette.` |
| `alt_stone_carved` | `np_altar_stone_0_{diff,nor,rough}.webp` | `V4-08` Lilith sunakları, `V4-12` Ritüel sunağı (`99zzz_content12.js`), `dais5` (`+ CORE_PBR`) | `Ancient weathered dark granite sacrificial altar stone surface with shallow chiseled geometric gothic knotwork and abstract runic border carvings filled with ash dust, dark sooty grey-brown stone palette.` |
| `sar_sarcophagus` | `np_sarcophagus_0_{diff,nor,rough}.webp` | `PROP5['sarco']` (`BIOMES[0]`, `BIOMES[3]`, `BIOMES[9]`), `THEMES9[5]` Mezar Galerisi (`+ CORE_PBR`) | `Weathered medieval carved limestone sarcophagus stone lid surface with worn gothic architectural relief ribs, subtle skull-and-vine geometric chisel tracery and dusty grime in recesses, desaturated aged grey-ochre stone palette.` |
| `cob_web` | `fx_cobweb_0_diff.webp` | `PROP5['web']` (`BIOMES[2]` Kök Mağarası & `BIOMES[9]` Batık Türbe duvar köşeleri), `TEX.web` yerine (`+ ADDITIVE_VFX`) | `Intricate asymmetrical tattered dungeon spiderweb strands with delicate dusty silk filaments radiating across center, muted pale ash-grey and dusty white threads.` |

### Kategori I (6) · Arayüz Dokuları (`+ UI_ASSET`, `assets/ui12/`)
> `docs/tasarim/k_l_mahzeni_tasar_m_sistemi.md` renk paletine (`#12100E`, `#A8916A`, `#6E2420`, `#6B9494`) göre 9-dilim (`border-image`) ve buton yüzeyleri.

| ID | Hedef Yol (`assets/ui12/`) | Oran | Oyunda Kullanım Yeri | Nano Banana 3 Konu Promptu (`+ UI_ASSET`) |
|---|---|---|---|---|
| `ui_parchment_panel` | `ui_parchment_panel.webp` | `1:1` | Envanter, Bestiyer ve görev pencereleri (`k_l_mahzeni_envanter_ve_etkiler`) | `Dark-fantasy RPG UI panel background made of heavily smoked darkened antique parchment, subtle weathered fiber texture, slightly darker soot-aged edges suitable for 9-slice panel tiling, muted dark ash-brown #1C1815 to #2E2925 with warm parchment undertone.` |
| `ui_dark_glass` | `ui_dark_glass.webp` | `1:1` | Ana oyun HUD, ayarlar ve dokun-basılı-tut ipucu kutuları (`ana_oyun_ekran_hud`) | `Dark-fantasy RPG UI smoked obsidian-glass panel texture with ultra-subtle frosted mineral grain, faint hairline etched stone-glass sheen and minimal beveled hairline dark-brass edge, deep #12100E to #1C1815 sooty palette.` |
| `ui_gold_filigree` | `ui_gold_filigree.webp` | `1:1` | Yükseliş ve Lütuf kartları (`y_kseli_ve_l_tuf_kartlar`), Mitik eşya ipucu çerçevesi | `Square 9-slice dark-fantasy UI frame border with fine restrained tarnished pale-brass #A8916A corner filigree flourishes and crisp thin double-line brass border enclosing a solid flat pitch-black #000000 empty center.` |
| `ui_stone_button` | `ui_stone_button.webp` | **`3:2`** | Ana menü, Demirci Ocağı ve mobil butonlar (`ana_men`, `demirci_oca_npc`, `oyna.png`) | `Horizontal rectangular chiseled dark sooty-stone RPG UI button surface (#1C1815 to #2E2925) with subtle beveled carved stone edge and understated thin tarnished-brass #A8916A inner trim, completely blank center (no text or icon).` |
| `ui_wax_seal` | `ui_wax_seal.webp` | `1:1` | Görev tamamlama, Sezon 1 mührü (`s1_banner.webp`), Demirci onay rozeti | `Antique medieval deep muted crimson #6E2420 melted wax stamp seal centered on solid pitch-black #000000 background, embossed with an abstract gothic ash-flame/vault sigil (no letters or text), crisp matte-waxy dark fantasy rendering.` |
| `ui_ornate_border` | `ui_ornate_border.webp` | `1:1` | Ana oyun HUD çerçevesi (`frame.webp` alternatifi), karakter yaratma çerçevesi | `Square 9-slice gothic dark-iron and tarnished pale-brass #A8916A engraved ornamental frame border with subtle riveted stone corners and clean inner bevel enclosing a solid flat pitch-black #000000 empty center.` |
