# V7 · Emre'nin istekleri (eski N01–N20 ve açık hata istekleri)

**Neden:** Emre'nin sonradan verdiği istekler `docs/PLAN.md` §1b'de ayrı bir N tablosunda duruyordu; `plan.py` görmüyordu. Burada tek listeye alındı. Karşılığı zaten bir V maddesi olan N'ler o maddeye bağlandı (aşağıdaki eşleme), kalanlar bu pakette.

**Eşleme (eski kod → şimdi):** N01 → V3-19 (mobil HUD kısmı ✅ `deb18a9`) · N02 → V3-06 (görünüm ✅ `612bbec`; demirci akışı açık) · N03 → V7-01 · N04 → V7-02 · N05 → V6-08 ✅ · N06 → V1-03 · N07 → V6-05 ✅ · N08 → V7-06 · N09 → V7-07 · N10 → V7-09 · N11 → V7-08 · N12 → V7-10 · N13/N14/N16/N17 ✅ (`5d717c2`, `e3d487c`) · N15 → V7-04 · N18 → V7-03 · N19 → V1-01 (Emre'nin cihazı) · N20 → V7-13 · açık hata 5/7/8 (`docs/PLAN.md` §2) → V7-05 / V7-12 / V7-11.

**Boy:** S ≈ bir modül, birkaç saat · M ≈ yarım gün · L ≈ 1–2 gün · XL ≈ birçok oturum.

| Kod | Madde | Kabul ölçütü | Alan | Boy | Bağ | Kaynak |
|---|---|---|---|---|---|---|
| V7-01 | **Çantada dönen 3B kahraman vitrini** | Envanterde dönen karakter; kalıcı ek çizim çağrısı 0 (mobil ≤ 1) | `x/108_vitrin.js` `css/99_n03.css` | M | — | N03 |
| V7-02 | **Yol / Uyanış ekranında iç içe ipuçları:** her kartta "sıradaki adım" | Her kartta bir sonraki adım görünür, TR/EN | Yol/Uyanış paneli (`99zzzzzz_yol18.js` çevresi) | S | — | N04 |
| V7-03 | **Eksik İngilizce arayüz metinleri** (örn. "Bugünün hedefleri", Ayarlar > Geliştirici) | `python3 tools/i18n_audit.py` eksik sayısı 0 | i18n sözlükleri, `T16`/`T76` | S | — | N18 |
| V7-04 | **Cinzel küçük boy okunurluğu** | 9 px ve altı metin cihazda okunur; gerekirse "Saf Okunurluk" varsayılan | `src/css/`, `x/109_okunur.js` (🟡 aea8052: ≤9 px Cinzel 70→0; cihazda gözle onay kaldı) | S | — | N15, V3-14 |
| V7-05 | **Para-eşya ipuçları:** Orb/Kaos/İlahi/Vaal üstünde tek satır "ne yapar" | Odak/üzerine gelince kısa, net açıklama; mobilde basılı tut | `CU14`, ipucu modülü | S | — | hata 5 |
| V7-06 | **Liman sinematiği ve rehberli yürüyüş** | Girişte liman sahnesi; yürüyüşte kamera rehberi; FPS kapısı geçer | giriş sinematiği (`intro27`) | M | — | N08 |
| V7-07 | **Zindanda elle kurulmuş oda şablonları** | En az 5 şablon prosedürel dizilime girer, determinizm korunur | zindan üretimi (`seeded`) | M | — | N09, V1-08 ile birlikte |
| V7-08 | **Kırılabilir sütunlar** | Vurulunca kırılır, geçit açılır; kayıt göçü yok | zindan dekor/çarpışma | M | — | N11 |
| V7-09 | **Kaos kapısının yeniden tasarımı** | Görsel ve işlevsel olarak yeni; eski kapı kaldırılmış | kapı modülü | M | — | N10 |
| V7-10 | **Kasaba meydanı ve binaları büyütmek** (riskli, en sona) | Yerleşim büyür; eski kayıt açılır, NPC yolları bozulmaz | `98_town10` `x/35_town` | L | — | N12 |
| V7-11 | **Silah tutuşu ve sınıf postürü** (Emre: en büyük sorun) | Silahçı iki elle sağlam tutar, büyücü büyücü duruşunda; `pose.py` yakın çekimleri Emre onaylar | `04_rig` `x/35_anim` `docs/fikir/DOVUS_POSE.md` | L | V1-03 | hata 8 |
| V7-12 | **Karakter yaratma ekranı yeniden tasarımı** + font özeni | Sınıf önizlemesi, tek kamera açısı, tasarım diliyle uyumlu; Emre'nin gözüyle onay | karakter yaratma (`createO`) | M | — | hata 7, V1-20 sonrası |
| V7-13 | **Her gönderimde görsel regresyon** | `ship.sh` `hud.py` + `gorsel.py`'yi çalıştırır, bozulmada durur | `tools/ship.sh` | S | — | N20, V5-04 ile |
