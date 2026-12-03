# YAPILACAK ve EKSİK · tam liste

> **Arşiv (2026-12-03):** içeriği `docs/PLAN.md`'ye taşındı. Bu dosya güncellenmez.

Tarih: 2026-12-03 · Son durum: `origin/main` `a5f8880` (KDX19) · Sürüm: **Alfa 1.3** (`KMVER='1.3'`)

Bu dosya **tam envanter**dir: yapılanlar (commit kimlikleriyle), yapılacaklar (sıraya göre) ve eksikler (bilinçli bırakılan ya da henüz doğrulanmayan). Kısa durum ve sıra için tek sayfa: `docs/PLAN.md`. Görev metinleri: `python3 tools/kx.py pk <KOD>`.

**Ölçüm notu:** Bu listedeki hiçbir FPS iddiası gerçek cihazda ölçülmedi. Yazılım çizici (`tools/perf.py`) yalnız göreli kıyas verir.

---

## A · YAPILDI

### A1 · FPS ve performans
| İş | Commit | Not |
|---|---|---|
| 60 FPS şiarı, 3 kademeli zemin shader'ı, FPS yöneticisi | `d518f24` | MID varsayılan |
| FPS17: rig/dekor birleştirme, can çubuğu InstancedMesh, LOD, shader ısınması | `65ebfda` | çizim çağrısı ~%40–47 az; takılma 210→15 ms (yazılım) |
| Üs deposu sayfalama, pil tasarrufu (30 FPS) | `55970e6` | K5 kısmi |
| perf.py -v hatası | `499fa92` | |

### A2 · Oynanış ve denge
| İş | Commit | Not |
|---|---|---|
| K1 temizlik, boss 404, FX sayacı, favicon | `8595600` | |
| K2 ayar düzeni, onay pencereleri, kumanda, kayıt göçü | `3510520` | kısmen |
| K3 Geçit Taşı portalı, Işınlanma Taşı, NPC başlıkları | `1ded32c` | |
| K4 envanter ikon çubuğu, sekmeli ayarlar | `f2dcea5` `512095a` | |
| K7 kılıç tutuşu 3. tur, muhafız duruşu | `7b4ac11` | gerçek cihazda bakılmalı |
| R1 hata avı: canlanınca görünmezlik, kumanda odağı, Safari medya/tam ekran, kafa sınırı, yedekler | `aa5ea70` | kafa yamulması tekrar üretilemedi |
| R2 sınıf duruşları, 2H kalkan gizleme, kusursuz kaçış, imza sesler | `89db983` | 🟡 kısmi |
| DI1–DI6 Diablo Immortal esinli (seri, kalite aktarımı, set, günlük pano, Lanetli Sandık, nihai şarj, zindan mühürleri, Kodex) | `5c8d92a` `7f0148c` `8c06269` `6d248e8` `b0128d7` `2ce7582` | madde durumu `docs/fikir/DI50.md` |
| Denge: Mahzen 1–3 düşmanları %25 yavaş | `d65cdf6` | |
| RK17 Geçit Taşı Dünya Kademesi, Rekabet sekmeleri, Derinlik Puanı | `86bba8b` | |
| Envanter can/mana gizleme, öncelikli hedef düzeltmesi | `d61aa8a` | |

### A3 · Yükseliş ve Alfa 1.3
| İş | Commit | Not |
|---|---|---|
| YOL18: 48 yükseliş yolu, Sv 50 yol, Sv 100 ilahlık, görev zinciri, kombo beceri | `4a92980` | kartlar `assets/ui/paths/` |
| Alfa 1.3 paketi: sürüm 1.3, yol İngilizce, online aura/taç, altınla sıfırlama | `318480b` | |
| Yol görünümü, yola özgü imza hareketleri | `d83b681` | |
| KDX19 Kodex'e Uyanış (Sv 50), İlahi Uyanış (Sv 100) | `a5f8880` | |

### A4 · Arayüz
| İş | Commit | Not |
|---|---|---|
| Mobil HUD: tek can çubuğu, küçük rozetler | `5f8589b` `457d18c` | |
| Eski vektör ikonografi varsayılan kapalı, Ayarlar'dan açılır | `bfe81cd` | |
| İngilizce dil desteği (sınıf, beceri, düşman, bölge, eşya) | `9589d51` | kısmi; K6 `18577e3` sözlük |

### A5 · Görsel ve içerik
| İş | Commit | Not |
|---|---|---|
| Doku sistemi: 22 kategori × 2 varyant, Kül Kalesi PBR zemini | `46bf763` `15b221a` `00cc4c0` | |
| Zemin stokastik döşeme, dünya-uzayı UV, 3 bölgeli kale zemini | `9e53779` `b039cf9` `3ca2bd5` `5b18317` | |
| Karakter gövde oranı, Verlet pelerin, doğal duruş | `afddde3` `a535af6` | |
| Açık kaynak CC0 ses (Kenney), açık dünya müziği | `f415b6b` | |

### A6 · Araçlar ve belgeler
| İş | Commit | Not |
|---|---|---|
| Ajan araçları: kx.py, ship.sh, .ignore, /paket | `e09a37b` | |
| Düzen: docs/ alt klasörleri (fikir/, oto/, arsiv/), PLAN sadeleştirme | `2468a31` | |
| Dış varlık kaynakları (Meshy, Mixamo, Shadertoy vb.) | `41380e0` | `docs/fikir/ARAC_KAYNAKLARI.md` |
| CSS denetimi ve sarmalama haritası | `6e443b7` | |
| README sürüm 1.3 | `a9533ae` | |

---

## B · YAPILACAK (sıraya göre)

Sıra `docs/PLAN.md` §1 ile aynıdır.

### B1 · 🔴 FPS (en önce, kural: 60 FPS altına düşen commit yok)
- [ ] **Emre cihazında Chrome DevTools kaydı** (kale ve zindan; cihaz, tarayıcı, `TX12.q`, `FX13.max`, DPR).
- [ ] Kayda göre en büyük paydan başla, her düzeltmeden sonra aynı sahnede yeniden ölç.
- [ ] Kalan bilinen işler: prop başına ayrı CanvasTexture olan tekil dekor (atlas gerekir); saydam zemin lekeleri; DOM yazımları (~150/sn).
- [ ] Kabul: gerçek cihazda kale + zindan 60+, belirgin drop yok. Önce/sonra tablosu `PLAN.md` §0'a.

### B2 · R2 Dövüş hissi (kısmi)
- [ ] Kalan maddeler için `python3 tools/kx.py pk R2` ile görev listesini al ve tamamlananlarla karşılaştır. (Bu listede tam madde eşleşmesi yapılmadı.)
- [ ] Gerçek cihazda savaş duruşu ve kaçınma testi.

### B3 · Paket 2: Arayüz, zindan atmosferi, içerik (27 görev, ⬜ başlanmadı)
- [ ] Kaynak: `docs/fikir/PAKET_2.md`. Sıra: §1.
- [ ] **Emre'nin cevabı bekleniyor (4 açık soru):**
  1. Karakter yaratma ekranında sınıf önizlemesi hangi kamera açısıyla? (öneri: önce tek açı)
  2. Fener havuzu (F2): LOW'da tamamen kapalı mı? (öneri: evet)
  3. Kül pilotu (F4) yeterli mi, diğer biyomlara da ilk pakette mi?
  4. B28 hedefi: yalnız prolog ve görev diyalogları mı, tüm `say()` çağrıları mı?

### B4 · K5 / K6 kalanları
- [ ] K5: performans ve denge doğrulama (kapsamın büyük kısmı açık).
- [ ] K6: bildirim şeritleri, Kodex sekmeleri, beceri paneli, panel arama/geri/kapat tutarlılığı.

### B5 · Açık hatalar (Emre bildirdi)
- [ ] **Safari tetik/beceri tuşları donuyor** (R1 odak koruması yaptı; cihazda doğrulanacak).
- [ ] **Safari tam ekrandan çıkıyor** (R1: Media Session, ⛶ dönüş; cihazda doğrulanacak).
- [ ] **Kafa yamulması** (tekrar üretilemedi; yine olursa ne yaparken olduğu not edilecek).
- [ ] **Orb/Kaos/İlahi/Vaal ipucu** (Y5, Paket 2).
- [ ] **Font ve karakter yaratma ekranı** (Y7, Paket 2).
- [ ] **Postür** (büyücü ve sınıf duruşları kaldı; K7 yalnız kılıcı kapsadı).

### B6 · K8 · K9 · K10 · K11–K14
- [ ] **K8** kayıt ve online sağlamlık, oynanış: DI'den kalan #23 #27 #31–40 #46; B31–B34, C36–C48.
- [ ] **K9** panel kabuğu, kod sağlığı, three.js r160 (D56, C49, C50, E8, P14).
- [ ] **K10** üs baskını, TURN, büyük dünya, iOS (D57–D60). Altyapı, risk yüksek.
- [ ] **K11** dokunmatik ve HUD rahatlığı (I1–I100 kaynağından; taslak `docs/fikir/ALFA13.md`).
- [ ] **K12** derinlik: mücevher, rün, yapı kaydı; dövüş parçalanması ve saplı oklar (`docs/fikir/DOVUS_POSE.md`, beklemede).
- [ ] **K13** dünya olayları ve oyun sonu döngüsü.
- [ ] **K14** sosyal: birlik, takas, liderlik.

### B7 · Bekleyenler (⏸)
- [ ] **Art ve doku** (D51–D54, C38): Emre bekletti.
- [ ] **Dış varlık** 🧰: Meshy/Tripo ile karakter → Mixamo animasyon → retarget. İlk deneme `docs/fikir/ARAC_KAYNAKLARI.md` §7. FPS'ten sonra.

---

## C · EKSİK (bilinçli bırakılan ya da doğrulanmayan)

### C1 · Doğrulanmayanlar (en önemli boşluk)
- [ ] **Hiçbir paket gerçek cihazda FPS ölçümü almadı.** Chrome ve Safari için tek tek kayıt gerekli.
- [ ] **Safari düzeltmeleri** (R1) cihazda doğrulanmadı.
- [ ] **Android APK**: `android.yml` her main push'unda derler. Bu ortamdan GitHub yayınına erişilemedi; son derlemenin yeşil olup olmadığı Actions sekmesinden kontrol edilmeli.
- [ ] **Tarayıcı sürümü**: `emreozslu.github.io/K-l-Mahzeni/` bu ortamdan açılamadı; yayın güncelliği doğrulanmadı.
- [ ] **Partili online**: 4 kişilik partide uzak oyuncu iskeleti ~41 çağrı/kişi; gerçek ağda ölçülmedi.

### C2 · Açık kararlar
- [ ] Paket 2'nin 4 açık sorusu (B3).
- [ ] Dış varlıklar için lisans ve ticari kullanım: Meshy, Tripo, Mixamo, Hunyuan3D şartları kontrol edilmedi.

### C3 · Yapılmamış büyük işler
- [ ] three.js r147'den r160'a geçiş (D56). Repo şu an r147.
- [ ] TURN sunucusu ve iOS (D58, D59).
- [ ] Büyük dünya ve üs baskını (D57, D60).
- [ ] Gerçek karakter modelleri: GLB64 kapalı, prosedürel rig kullanılıyor.

### C4 · Eski listeler
- [ ] `docs/arsiv/EKSIKLER.md` (50 madde) ve `docs/arsiv/YAPILACAKLAR.md` eski. Bazı maddeler yukarıda kapandı, ama arşiv güncellenmedi. Yeni iş bu dosyaya eklenir, arşive değil.

### C5 · Test kapsamı
- [ ] `tools/qa.py` yalnız duman testi. Otomatik regresyon testi yok; oyun mekaniği elle test ediliyor.

---

## D · Nasıl güncellenir
1. Bir iş bitince önce **B**'deki maddeyi `[x]` yap, **A**'ya commit kimliğiyle ekle.
2. Gerçek cihazda ölçülmediyse **C1**'de açık bırak.
3. Yeni fikir ayrıntısı `docs/fikir/`'e gider; bu dosyaya yalnız madde ve durum yazılır.
4. `docs/PLAN.md` kısa tutulur; ondan bu dosyaya bağlantı verilir.
