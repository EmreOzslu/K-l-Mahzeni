# Telif etiketleri

Bu liste yalnız etikettir: hiçbir dosya silinmedi, değiştirilmedi veya oyundan çıkarılmadı.
Kaynak: `python3 tools/lisans.py -v` (1196 varlık, 227'si `assets/CREDITS.md` "## Eşleme" bölümünde kayıtlı değil), dosya içi meta veriler, modül başlık yorumları ve oyun metinlerinde bilinen eser/marka adları taraması (2026-12-14).

Risk: **yüksek** = yayın öncesi lisans şartı doğrulanmalı · **orta** = kaynak belgesi yok · **düşük** = kaynak belli, yalnız Eşleme kaydı eksik.

## Varlıklar

| Dosya / klasör | Adet | Kullanan | Ne bulundu | Risk | Gereken |
|---|---|---|---|---|---|
| `assets/boss_music.mp3`, `assets/dungeon_music.mp3` | 2 | 59b_bossmusic, 59_music | Dosya etiketi: "made with suno" (2026-11-30), sanatçı alanı bir Suno kullanıcı adı. | yüksek | Suno'nun ticari kullanım hakkı şarkının üretildiği andaki abonelik planına bağlı (ücretsiz plan ticari değil). Üretim hesabının planı doğrulanıp CREDITS'e yazılmalı. |
| `assets/combat-audio/*.mp3` | 23 | 265_kayitli_darbe_sesi | `docs/combat-audio-sources.md` hepsini Freesound CC0 kayıtlarına bağlıyor. | düşük | Eşleme'ye tek satır: kaynak belgesine bağlantı. |
| `assets/fonts/kmsym.woff2` | 1 | 489_slop2 | DejaVu Sans alt kümesi, `assets/fonts/KMSYM_LISANS.txt` var. | düşük | Eşleme'ye kayıt. |
| `assets/ui/paths/*.webp` | 48 | yol18, zkdx19 | "Emre'nin kart görselleri", tools/slice_paths.py ile sayfalardan kesilmiş. Sayfaların nasıl üretildiği yazılı değil. | orta | Kendi çizim mi, yapay zekâ aracı mı (hangisi, hangi şartla) yazılmalı. |
| `assets/artbook/*.webp` | 31 | 453_ostrel_kronigi, 514_mahzen_atlasi | Vikideki Artbook levhaları; üretim kaynağı yazılı değil. | orta | Aynı. |
| `assets/fx13/*.webp` | 26 | 99zzz_fx13 | "Emre'nin efekt sayfalarından saydam sprite'lar". | orta | Aynı. |
| `assets/ic12/*.webp`, `assets/ui12/*.webp` | 44 | 99zzz_ic12, 99zzz_en12 | "Emre'nin çizdiği görsel paketler". | orta | Aynı. `ui12/worldmap.webp` Ostrel haritası. |
| `assets/tex/sx_*`, `assets/tex/tw_*` | 21 | 99zzz_tex12, kale21, kasaba148 | `docs/fikir/DOKU_PAKET.md` önek listesinde var, kaynak yok. Ad düzeni Emre'nin `n*_` doku ailesine benziyor, Poly Haven adlarına benzemiyor. | orta | Kaynak doğrulanıp Eşleme'ye yazılmalı. |
| `assets/equip547/*.png` | 15 | 548, 550, 552, 554, 556 | gear-model/detail sayfaları oyunun kendi modellerinden tools/gear_atlas.py ile; painted/painterly sayfaları "onaylı resimli eşya aileleri", üretim kaynağı yazılı değil. | orta | painted ve painterly sayfalarının kaynağı yazılmalı. |
| `assets/ui/npc-dialog/*.png` | 6 | 96_rehber, 233_npc_diyalog | NPC portreleri, kaynak yazılı değil. | orta | Aynı. |
| `assets/season/*.webp`, `assets/season/packed/*.webp` | 8 | 50_season, 49z_s1img | Sezon 1 tanıtım görseli, packed olanlar aynı görselin kopyası. | orta | Aynı. |
| `assets/ui/salon698.webp` | 1 | 698_canli_menu, 99_zz213_esik.css | Menünün salonu. Sahne bu depo için Blender'da sıfırdan kuruldu ve çizildi; içindeki taranmış modeller ve taş dokular depodaki varlıklardan (kendi satırlarına bakın). | düşük | Yok. |
| `assets/ui/esik.webp`, `assets/ui/kuzgun.webp` | 2 | 99_zz213_esik.css, 99_zz190_kuzgun.css | Giriş ekranı ve kuzgun bezemesi, kaynak yazılı değil. | orta | Aynı. |

## Hareket kayıtları

| Dosya | Adet | Kullanan | Kaynak ve lisans | Risk | Gereken |
|---|---|---|---|---|---|
| `assets/hareket/mocap588.bin` | 200 klip | 588_mocap_yuz (455 ve 498 üzerinden) | 134 klip CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu): "free for use in research and commercial projects worldwide"; yeniden satış yalnız ham veri için yasak, oyuna gömülü türetilmiş hareket serbest. Gösterilecek satır: "The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217." 66 klip Mesh2Motion human kütüphanesi, CC0. Lisansı belirsiz veya ticari olmayan kayıt yok. | düşük | Oyunun künye ekranına CMU satırı eklenebilir (şart değil, veritabanı rica ediyor). |
| `assets/hareket/vurus997.bin` | 39 klip | 997_sovalye_vurus | Proje için elde yazıldı (`tools/sovalye_vurus/klipler.js`), dış hareket kaydı yok. | yok | - |
| `assets/hareket/cadi1148.bin` | 38 klip | 1148_cadi_buyu | Proje için elde yazıldı (`tools/cadi_buyu/klipler.js`), dış hareket kaydı yok. | yok | - |

Meta veri: ses dışındaki 227 dosyanın hiçbirinde EXIF/XMP, araç adı veya telif satırı yok (temizlenmiş), bu yüzden kaynak yalnız proje sahibinden doğrulanabilir.

## Oyun metinleri

| Yer | Metin | Risk | Not |
|---|---|---|---|
| `src/js/arayuz/09_ui.js:265`, `src/js/x/111_ceviri.js:21-22`, `src/js/arayuz/99zzzzzzzz_en21.js:12-13` | Kol düzeni açıklaması "DualShock 4 (Diablo IV düzeni / layout)" | orta | Oyuncuya görünen metinde başka bir oyunun ticari adı. Tanımlayıcı kullanım ama mağaza incelemesinde sorun çıkarabilir; "ARPG düzeni" gibi nötr bir ad önerilir. "DualShock 4" Sony'nin adı, kol tanıtımı için olağan kullanım. |
| `src/js/arayuz/99zzz_i18n12.js:18` | İngilizce beceri adı "Blizzard" (kar fırtınası) | düşük | Sıradan sözcük, şirket adıyla çakışıyor yalnız. |
| Modül yorumları (34_v1, 82_ortam, 16_fun, 262_beceri_poz_baglari) | Diablo IV, Hades, PoE, Elden Ring, Lost Ark esin notları | düşük | Yalnız geliştirici yorumu, oyuncu görmüyor. Derlenmiş index.html içinde metin olarak duruyor. |

Taranan diğer adlar (Tolkien, Warcraft, Witcher, Zelda, Souls, Star Wars, Pokémon vb.) oyun metinlerinde ve vikide geçmiyor.

## Yeni eklenen, temiz

| Dosya | Kaynak | Risk |
|---|---|---|
| `assets/muzik/kat603_0..3.mp3` | 603 katmanlı zindan müziği: `tools/katmanli_muzik603.py` ile NumPy + ffmpeg prosedürel, dış örnek veya kayıt yok. CREDITS Eşleme'de kayıtlı. Yalnız "katmanlı" seçilirse zindanda Suno parçalarının yerine çalar; varsayılan "klasik", yani Suno parçaları (2026-12-23). | yok |

## Sonraki adım

Kaynağı bilinenler `assets/CREDITS.md` "## Eşleme" bölümüne yazılınca `tools/lisans.py` bu klasörleri kayıtlı sayar. Suno müzikleri için plan doğrulanmadan ticari yayın önerilmez.
