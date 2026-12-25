# 1078 · Canlı Kuyu

Emre'nin 100 maddelik listesinden: 3, 10 (kısmi), 19, 22, 25, 29, 32, 33, 34, 36, 40, 52, 92. Hepsi tek kayıt (`P.k1078`) üstünde, birbirini okur.

**Yer:** `src/js/x/canli1078/` · `src/css/1078_kuyu.css` · **Kapatma:** `?c1078=0` · **Test:** `python3 tools/tests/ad1078.py [sim|kat|kale|ses|mob|en|kapali]`

| Dosya | İş |
|---|---|
| a | Çekirdek: gün sayacı (farklı gerçek kata iniş = 1 gün), tohumlu rastgelelik, defter, `C.yer` boş yer seçimi |
| b | Ekoloji: 25 katman × sürü/avcı/leşçil; spawn havuzu, alfa, sofra, taşma |
| c | Kale: mevsim, kül, ambar, öksürük, öfke, grev; sokakta kül yığını |
| d | Konsey: 7 üye, 8 yasa, kese/kanıt/hatır |
| e | Kazı ekipleri: risk = avcı nüfusu + derinlik + usta huyu; kuşatılan ekip kurtarılır |
| f | 40 adlı inişçi: karşılaşma, bahis, soygun, ceset, dost ölümden çeker |
| g | Dirilenin müritleri, Yalancı Dirilen |
| h | Düşman töresi: nasıl öldürdüğüne göre bölge başına direnç, korkuluk |
| i, j | Kesit (canvas, 24 kare/sn, yalnız panel açıkken) ve Kuyu Defteri paneli |
| k | Altı iç ses: gerçek bilgi verir, Kül yalan söyler |
| l | Silah biyografisi (`it.b78`, `it.sahip1078`), güç vermez |

**Mevcut kodda dokunulan:** `07_combat` spawnZone (`ON 'havuz'`), 766 (`cek` dışa açıldı), 728 (`CR` çarpanları), 721 (öksürükten ölenler `o.s`).

**Denge (6 tohum × 200 gün, oyuncu hiç karışmadan):** kıtlık ~%10, salgın ~%6, grev ~%3 gün. Oyuncunun kararları, ekip kayıpları ve kill sayıları bunu değiştirir; gerçek oynanışla ölçülmedi.

**Bilinen eksik:** ortak oyunda dünya durur. 10. madde yalnız kül yığını olarak var, yapılar yıkılmıyor. Gerçek telefonda FPS ölçülmedi.

**2026-12-25 (Emre): açık başlar;** gün içinde kısa süre kapalıydı, geri açıldı. Ayarlar'dan kapatılabilir. Ayarlar'da "Canlı kuyu" düğmesi (`SET.k1078`). `CK1078.on()` gün sayacıdır ve hep işler: ilişki ağı, Divan, katil, köyler, kart, Han buna dayanır. `CK1078.dy()` kuyunun kendi dünyasıdır; 1078b-l yalnız buna bakar, günlük adımları `dgun` ile ekler. Kapalıyken kül, ambar, öfke ve hasta hiçbir modülün günlük adımıyla oynamaz; Kuyu Defteri'nde yalnız Yüzey ve Olaylar kalır; 1091 örtüsünü derinlik büyütür. Kayıt silinmez. Test `tools/tests/sade_baslangic_web.py`.
