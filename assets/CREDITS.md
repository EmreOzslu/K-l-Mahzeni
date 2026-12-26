3D modeller ve PBR dokular: Poly Haven (https://polyhaven.com), CC0.

Modüler zindan duvar kiti (assets/kk/*.glb): KayKit Dungeon Remastered (Kay Lousberg, https://kaylousberg.com), CC0; tools/kaykit.py ile sadeleştirildi (meshopt + webp).

Animasyon klipleri (assets/anim/*.json): Quaternius "adventurer" modelinin Walk/Idle/Run kliplerinden tools/retarget.py ile türetildi (CC0; npm @netforge/asset-library-files 0.2.0, NOTICE: Quaternius CC0). Kaynak GLB depoda yok.

Beceri hareketleri (src/js/x/455_mocap_beceri.js): Mesh2Motion "human" klip kütüphanesinden (CC0, github.com/Mesh2Motion/mesh2motion-app) 17 klip tools/mocap_beceri455.py ile Kül Şövalyesi ve Fırtına Cadısı iskeletlerine aktarıldı, üst gövde yalnız. Kaynak GLB depoda yok, veri modülün içinde gömülü. Lisanslı veya ticari olmayan mocap verisi kullanılmadı. meshopt çözücü: three.js r147 örnekleri (MIT).

Yüz hareket kaydı (src/js/x/588_mocap_yuz.js, assets/hareket/mocap588.bin): Kül Şövalyesi ve Fırtına Cadısı için 100'er klip tools/mocap_yuz588.py ile oyunun iskeletlerine aktarıldı, üst gövde yalnız; ham kayıt depoda yok. 134 klip CMU Graphics Lab Motion Capture Database'ten (mocap.cs.cmu.edu; veritabanının şartı: "This data is free for use in research and commercial projects worldwide." The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. BVH dönüşümü B. Hahne, cgspeed). 66 klip Mesh2Motion "human" kütüphanesinden (CC0, github.com/Mesh2Motion/mesh2motion-app). Kayıt listesi ve kaynak dosya özetleri: tools/mocap_yuz588.json ve docs/telif/mocap-yuz588.md.

Dinlenme taşında oturma ve bağdaş (src/js/x/457_dinlenme_tasi.js): Mesh2Motion "human" kütüphanesinden "kneel" ve "meditate" klipleri (CC0, github.com/Mesh2Motion/mesh2motion-app) tools/mocap_dinlen457.py ile Kül Şövalyesi ve Fırtına Cadısı iskeletlerine tüm gövdeyle aktarıldı. Kaynak GLB depoda yok. Lisanslı veya ticari olmayan mocap verisi kullanılmadı.

Dinlenme taşı müziği (assets/muzik/han457.mp3): proje için özgün, tools/han_muzik457.py ile prosedürel üretildi (G majör, 3/4 taverna ezgisi); dış örnek veya kayıt yok, serbestçe kullanılabilir.

Katmanlı zindan müziği (assets/muzik/kat603_0..3.mp3: keşif, gerilim, dövüş, patron): proje için özgün, tools/katmanli_muzik603.py ile prosedürel üretildi (re minör, 80 vuruş, 24 sn döngü); dış örnek veya kayıt yok, serbestçe kullanılabilir.

105 ek prop (2026-11-30): Poly Haven CC0 modellerinin GitHub aynası (github.com/zuujis-cc0/polyhaven-models-*), gltf-transform ile sadeleştirildi (meshopt + webp).

Kül Şövalyesi kahraman modeli (assets/hero/sovalye.glb, 2026-12-11): gövde MakeHuman/MPFB2 veri dosyalarından (makehuman-assets, CC0: base.obj, hedefler, game_engine iskeleti ve ağırlıkları); zırh, pelerin ve dokular Blender'da tools/blender/sovalye.py ile prosedürel olarak üretilip pişirildi (proje içi, CC0 gibi serbest).

Ses ve efektler (gömülü modüllerden; web derlemesinde assets/snd/ altına çıkarılır):
- Kenney (https://kenney.nl), CC0: Impact Sounds, RPG Audio, Sci-Fi Sounds, Voiceover Fighter, Particle Pack.
- Meta Open Sound, CC0.
- ElevenLabs ile üretilmiş özel efektler ve seslendirme (assets/vo/).

Yazı tipi:
- Cinzel (Natanael Gama), SIL Open Font License 1.1: assets/fonts/cinzel-latin.woff2, cinzel-latinext.woff2 (Google Fonts alt kümeleri; çevrimdışı APK için gömülü).
- Deri ayrıntı dokuları assets/tex/nc_skin_e0..e3 (renk/normal/pürüzlülük): Emre'nin sağladığı yüz atlaslarının alın bölgesinden tools/deri.py ile türetildi.

Kül Şövalyesi ve Fırtına Cadısı yeni gövdeleri (assets/hero/sovalye_yeni.glb, cadi_yeni.glb, 2026-12-22): beden MakeHuman/MPFB2 (CC0), deri dokusu MakeHuman sistem varlıkları (CC0); kıyafet, saç ve diğer dokular tools/blender/taban/referans ile Blender'da proje içinde üretildi.

Zırh takımları (assets/hero/sovalye_zirh.glb, cadi_zirh.glb, zirh_doku.webp, 2026-12-23): bu projenin kendi üretimi, tools/blender/taban/zirh (NumPy). Şövalyenin kasaba yürüyüşü (687): ACCAD / The Ohio State University Open Motion Project, Male1_B3_Walk ve Male2_C3_Run, CC BY 3.0.

## Eşleme (tools/lisans.py)
- `hero/*_yeni.glb` · MakeHuman/MPFB2 beden ve deri (CC0) + proje içi Blender üretimi (tools/blender/taban/referans)
- `hero/*_zirh.glb` · Proje içi üretim (tools/blender/taban/zirh, NumPy); dış örnek yok
- `hero/kutsal/*.glb` · Proje içi üretim (tools/blender/kutsal, Blender/NumPy); biçim örneği Emre'nin mitik/ilahi konsept paftaları
- `hero/kutsal/*.webp` · Proje içi üretim: oyma dokusu ve eşya simgeleri (tools/blender/kutsal)
- `hero/zirh_doku.webp` · Proje içi prosedürel işleme dokusu (tools/blender/taban/zirh/doku.py)
- `kulsoy1135/*.bin`, `kulsoy1135/*.webp` · Proje içi üretim: on sekiz yaratık ve dokuz patron gövdesi (tools/blender/canavar, boss, oyun; Blender/NumPy, meshoptimizer ile sıkıştırma); dış model ya da doku yok
- `intro/class-*.webp` · Proje için özgün, yapay zekâ destekli 2D sınıf resimleri
- `intro/sea-rain-loop.mp3` · Proje içi prosedürel yağmur ve deniz; dış örnek yok
- `muzik/han457.mp3` · Proje için özgün, tools/han_muzik457.py ile prosedürel; dış örnek yok
- `muzik/kat603_*.mp3` · Proje için özgün, tools/katmanli_muzik603.py ile prosedürel (4 katmanlı zindan müziği); dış örnek yok
- `intro/ship2-*.webp` · Kül Denizi için özgün, yapay zekâ destekli çevre resimleri
Yalnız kaynağı yukarıda yazılı olan varlıklar. Desen bu klasöre göredir; yeni varlık eklerken buraya satır ekle.
- `*.glb` · Poly Haven, CC0
- `kk/*.glb` · KayKit Dungeon Remastered (Kay Lousberg), CC0
- `snd/*.mp3` · gömülü ses modülleri (Kenney CC0, Meta Open Sound CC0, ElevenLabs özel)
- `vurus1151/*.mp3` · gerçekçi vuruş sesleri, CC0 kayıtlardan tools/ses1151.py (assets/vurus1151/CREDITS.md)
- `vo/*.mp3` · ElevenLabs ile üretilmiş seslendirme
- `fonts/cinzel-*.woff2` · Cinzel, SIL OFL 1.1
- `tex/portre760.webp` · Projenin kendi bestiyar portrelerinden (ops/cloudflare/account/bestiary-art) kesilen kumaş, kemik, kürk, demir ve taş dokuları
- `tex/nc_skin_e[0-3]_*.webp` · Emre'nin yüz atlaslarından tools/deri.py ile türetildi
- `anim/*.json` · Quaternius adventurer kliplerinden tools/retarget.py ile türetildi, CC0
- `tex/em_*.webp` · Emre'nin doku paketleri (renk + türetilmiş normal/pürüzlülük; bkz. 99zzz_tex12)
- `tex/n[cfhirw]_*.webp` · Emre'nin doku sayfaları (bkz. 99zzz_tex13)
- `tex/fx_*.webp` · Emre'nin efekt doku sayfaları (bkz. 99zzz_tex13)
- `tex/bark_brown_02_*.webp` · Poly Haven, CC0
- `tex/brown_leather_*.webp` · Poly Haven, CC0
- `tex/brown_mud_leaves_01_*.webp` · Poly Haven, CC0
- `tex/burned_ground_01_*.webp` · Poly Haven, CC0
- `tex/castle_wall_varriation_*.webp` · Poly Haven, CC0
- `tex/cobblestone_floor_04_*.webp` · Poly Haven, CC0
- `tex/dark_rock_*.webp` · Poly Haven, CC0
- `tex/dirt_floor_*.webp` · Poly Haven, CC0
- `tex/dirty_carpet_*.webp` · Poly Haven, CC0
- `tex/fabric_leather_01_*.webp` · Poly Haven, CC0
- `tex/fabric_leather_02_*.webp` · Poly Haven, CC0
- `tex/forest_ground_04_*.webp` · Poly Haven, CC0
- `tex/forest_leaves_02_*.webp` · Poly Haven, CC0
- `tex/grass_path_3_*.webp` · Poly Haven, CC0
- `tex/hessian_230_*.webp` · Poly Haven, CC0
- `tex/leafy_grass_*.webp` · Poly Haven, CC0
- `tex/leather_red_02_*.webp` · Poly Haven, CC0
- `tex/medieval_blocks_05_*.webp` · Poly Haven, CC0
- `tex/medieval_wall_02_*.webp` · Poly Haven, CC0
- `tex/medieval_wood_*.webp` · Poly Haven, CC0
- `tex/metal_plate_*.webp` · Poly Haven, CC0
- `tex/metal_plate_02_*.webp` · Poly Haven, CC0
- `tex/monastery_stone_floor_*.webp` · Poly Haven, CC0
- `tex/mossy_cobblestone_*.webp` · Poly Haven, CC0
- `tex/old_planks_02_*.webp` · Poly Haven, CC0
- `tex/old_stone_wall_*.webp` · Poly Haven, CC0
- `tex/rough_linen_*.webp` · Poly Haven, CC0
- `tex/rusty_metal_*.webp` · Poly Haven, CC0
- `tex/rusty_metal_02_*.webp` · Poly Haven, CC0
- `tex/rusty_metal_04_*.webp` · Poly Haven, CC0
- `tex/velour_velvet_*.webp` · Poly Haven, CC0
- `tex/wool_boucle_*.webp` · Poly Haven, CC0
- `hareket/mocap588.bin` · CMU Graphics Lab Motion Capture Database (ticari kullanım serbest, kaynak gösterilir) ve Mesh2Motion (CC0) kayıtlarından tools/mocap_yuz588.py ile türetildi
- `hero/*.glb` · MakeHuman/MPFB2 CC0 gövde + Blender'da üretilen zırh (tools/blender/sovalye.py, bekci.py, rahip.py, cadi.py, avci.py, arbalet.py, rahibe.py, dansci.py)

Hareket Atölyesi (assets/hareket/*.json): Kafes Yemini sınıf paketinde mevcut rigler için hazırlanan proje içi prosedürel animasyon eğrileri. Mesh, ses veya yeni harici varlık içermez.

### Kül Denizi: açılış
- `intro/sea-rain-loop.mp3`: özgün prosedürel yağmur/deniz döngüsü, dışarıdan alınan ses örneği içermez.
- Thyra'nın mevcut Türkçe replikleri oyunun önceki ElevenLabs/TVO41 kayıtlarından alınır. Yeni çağrı altyazılıdır; cihazda yerel Türkçe ses varsa cihazın ses motoru kullanılır.
- Karakter seçimindeki Kafes Yemini resimleri, proje için yapay zekâ yardımıyla hazırlanmış 2D yorumlardır.

- Yeni Thyra görünümü, mevcut MakeHuman/MPFB2 tabanlı karakter iskeleti ve gövdesinden türetilir; sahneye özel kıyafet, aksesuar ve yüz deformasyonları proje içinde hazırlanmıştır.

### Kül Mahzeni: çizim NPC portreleri
- `ui/npc-dialog-arc1/*.png`: Kül Mahzeni için ChatGPT görsel üretimiyle hazırlanmış özgün kurgusal karakter illüstrasyonları; gerçek kişilerin fotoğrafları kullanılmadı.
