# ARAÇ KAYNAKLARI · Claude'un kendi yapamadığı, dışarıdan gelen işler

**Amaç:** kodla kutu/silindir çizmek yerine gerçek varlık (.glb model, iskelet animasyonu, doku, shader) getirmek. Kod tarafını Claude yazar; varlığı aşağıdaki araçlardan Emre üretir, Claude entegre eder.

**Bu repo için kurallar (önce bunlar):**
- Repoda **GLB64 kapalı**, karakterler prosedürel rig (`04_rig`, `23_hero`). Dış `.glb` karakter eklemek bu yüzden bir **entegrasyon işi** (rig eşleme), sadece dosya atmak değil.
- GLB'ler **`assets/` içinde düz** duruyor (örn. `assets/ArmChair_01.glb`); `assets/models/` diye bir klasör yok. Yeni dosyalar aynı yere, aynı adlandırmayla gelir.
- Yükleyici **meshopt** destekli (`22_assets.js` `glbLoader`). DRACO şu an kullanılmıyor; sıkıştırma için `gltf-transform` ile meshopt tercih edilir.
- Bütçe (öneri, `tools/perf.py` ile doğrulanır): karakter/boss 3.000–6.000 tri, dekor/prop 500–1.500 tri, küçük prop < 1.500. Sahne çizim çağrısı kalede ≤ 500, zindanda ≤ 260 (`docs/AGENT_QUICK.md`).
- **Lisans:** her varlığın kaynağı ve lisansı `assets/CREDITS.md`'ye yazılır. Ücretli/ücretsiz planların ticari kullanım koşulları değişir; her araçta kullanmadan önce güncel şartlara bak.

## 1 · 3B model üretimi (metin/görselden .glb)

| Araç | Ne işe yarar | Maliyet / lisans (doğrula) | Bizde ne için |
|---|---|---|---|
| **Meshy** (meshy.ai) | Görselden 3B, düşük poligon seçeneği, otomatik rig | Ücretsiz kredi; ticari kullanım ücretli plana bağlı olabilir | Karakter ve boss ilk taslağı |
| **Tripo3D** (tripo3d.ai) | Görselden 3B, hızlı, otomatik rig | Ücretsiz kredi; plan şartlarına bak | Karakter/dekor alternatifi |
| **Hyper3D Rodin** | Zırh, miğfer, boss geometrisi; topoloji kalitesi yüksek | Ücretli; ticari şart kontrolü | Boss ve yüksek detay parçalar |
| **Hunyuan3D** (Tencent, açık ağırlık) | Açık kaynak 3B mesh + PBR doku | Ücretsiz ama kendi GPU'su gerekir; lisans bölgesel kısıt içerebilir | Kendi makinede deneme, kredi harcamadan |
| **Trellis** (Microsoft, açık kaynak) | Görselden 3B, açık ağırlık | Açık kaynak; lisansı oku | Hunyuan'a alternatif |

**Not:** Bu araçların çıktısı genelde yüksek poligonludur. Oyuna girmeden önce düşürülmeli (`gltf-transform simplify` + `meshopt`).

## 2 · Animasyon ve iskelet

| Araç | Ne işe yarar | Maliyet / lisans (doğrula) | Bizde ne için |
|---|---|---|---|
| **Mixamo** (Adobe) | Karakteri otomatik rig'ler; kılıç, ok, asa, ölme, takla gibi hazır animasyonlar | Ücretsiz, Adobe hesabı gerekir; oyun içi ticari kullanım şartlarını kontrol et | Ana kaynak. Önce bir karakter + sopa/kılıç/asa/takla |
| **Quaternius** (animasyon kütüphanesi) | CC0 karakter ve animasyon paketleri | CC0 | Düşman ve yardımcı NPC animasyonları |
| **Rokoko / Plask** (video ile hareket yakalama) | Bir video çekip iskelete aktarma | Ücretsiz/ücretli kademeler | Özel hareketler (ör. büyü duruşu) |
| **Blender** (açık kaynak) | Rig düzeltme, retarget, glTF dışa aktarma | Ücretsiz | Mixamo çıktısını temizleme ve oyuna uyarlama |

**Kritik nokta:** Mixamo iskeleti bizim prosedürel rig'den farklıdır. Animasyonları kullanmak için **kemik eşleme (retarget)** gerekir. Bu kodu Claude yazar; ama önce bir karakterle deneme yapılmalı. Mixamo'nun `mixamorig:` kemik adları eşlemenin başlangıç noktasıdır.

## 3 · Shader (GLSL) ve efekt

| Kaynak | Ne işe yarar | Lisans | Not |
|---|---|---|---|
| **Shadertoy** | Hazır GLSL shader'lar (su, ateş, sis, ışın) | Her shader'ın kendi lisansı var | Yalnız izinli (CC/MIT) olanları kullan; kopyalamadan uyarla |
| **LYGIA** (GLSL kütüphanesi) | Gürültü, renk, ışık fonksiyonları | MIT | Shader'ları küçük tutmak için |
| **Book of Shaders** | GLSL öğrenme, referans | Açık | Yalnız referans |
| **three.js örnekleri** (`vendor/three-r147/examples`) | Resmî efekt ve shader örnekleri | MIT | Önce burada ara; repo zaten r147 |

**Dürüst not:** Claude GLSL yazmakta zaten yeterli. Dış kaynak, görsel fikir ve hazır referans için gerekli; "Claude'dan daha iyi yazan" bir araç yok. Performans kapısı her efekt için `tools/perf.py` ile geçmeli (60 FPS şiarı).

## 4 · Doku ve ses

| Kaynak | Ne | Lisans | Not |
|---|---|---|---|
| **Poly Haven** | PBR doku + 3B model | CC0 | Zaten kullanılıyor |
| **ambientCG** | PBR doku | CC0 | Zemin/duvar için alternatif |
| **Quaternius / Kenney** | Low-poly model ve ses | CC0 | Dekor ve sahne için, zaten kısmen kullanılıyor |
| **KayKit** | Low-poly karakter ve dekor paketleri | CC0 (kontrol et) | Daha önce GLB64'te vardı; yeniden kullanılabilir |
| **Freesound** | Ses efektleri | Her dosyanın CC lisansı | Lisansa dikkat; `CREDITS.md`'ye yaz |
| **ElevenLabs** | Seslendirme, özel efekt | Ücretli plan | Zaten kullanılıyor (`assets/vo/`) |
| **Suno / Udio** | Müzik üretimi | Ücretli plan; ticari kullanım şartları | Müzik değişimi için dikkatli kullan |

## 5 · Doğrulama ve sıkıştırma araçları

| Araç | İşi | Nerede |
|---|---|---|
| **glTF Validator** (Khronos, resmî) | .glb dosyasında hata kontrolü | Tarayıcı ya da CLI; yeni varlık her zaman önce buradan |
| **gltf-transform** | Sadeleştirme, meshopt sıkıştırma, doku küçültme | Repoda zaten kullanılıyor |
| **Spector.js** | WebGL çizim çağrılarını ve dokuları gösterir | Tarayıcı eklentisi; performans ayıklamada |
| **Chrome DevTools Performance** | Kare süresi dökümü | Zaten PLAN §0 FPS işinde kullanılacak |

## 6 · Ücretli ama değerli (isteğe bağlı)
- **Synty Studios** (low-poly paketler): lisansı kendi şartları; oyun içi kullanım için satın almadan önce oku.
- **Unity Asset Store / Unreal Marketplace**: çoğu ürün glTF olarak ayrılabilir; yalnız lisansı müsait olanlar.

## 7 · Önerilen ilk deneme (Emre yapar, Claude entegre eder)
1. **Karakter denemesi:** Meshy veya Tripo ile bir karakter (A-pose, arka planı sıfır) üret → Blender'da 3–6K tri'ye düşür → glTF Validator → `assets/` içine koy.
2. **Animasyon denemesi:** Mixamo'da bu karaktere 2 animasyon (ör. kılıç savurma, ölme) bağla ve indir.
3. **Claude'a ver:** dosya adı, lisans notu ve "retarget et, prosedürel rig'e bağla" talebi. Claude `CREDITS.md` satırını ve kod tarafını yazar.
4. **Kabul:** `tools/perf.py` geçer, kale ve zindanda 60 FPS altına düşmez, gerçek cihazda ölçülmediyse bunu açıkça yaz.

**Sıra:** Önce FPS işi bitsin (PLAN §0). Varlık denemesi FPS'i düşürecekse yapılmaz.
