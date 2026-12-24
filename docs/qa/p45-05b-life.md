# DOT P45-05B · Platform geri dönüş yaşam döngüsü

Taban `0ede517a443accd5f76739258ee82e80fb9ff080`. Yalnız mevcut
`153_ipad.js` çözünürlük öğrenme/onarım yaşam döngüsü; P45-04'teki
malzeme/doku tekrar yükleme ve 500/4000 ms birleştirme kazanımları tekrar
sayılmadı. Görsel bütçe, DPR ve normal kalite formülü aynı.

## Üç ayrı ölçülmüş optimizasyon

| Gerçek kaynak A/B ölçümü | Taban → Aday |
|---|---|
| 250 ms W2DR bekçisinin aktif dönüş dışındaki gereksiz işleri | 60 s boş zaman: 240 callback → 0; hold sonrası 60 s yine 240 → 0 |
| DRS normal karedeki gereksiz saat okumaları | 600 karışık raw giriş: 600 → 0; aynı 553 işleme/aynı çıktı |
| Aynı anda 20 geri dönüşteki 8 s kalite timeout tahsisi | 20 → 1; son geçerli gecikme ve tek restore yazımı aynı |

Gizli durumda kalan 500/4000 ms onarım callback'leri 2 → 0; bu, önceki
P45-04'ün gizli resize korumasına yakın olduğundan yeni optimizasyon
sayısına **eklenmedi**. Normal (ilk 8 s) ve uzatılmış deadline senaryosunda
aynı kalite snapshot, FG/DPR/resize/texture tarama sayısı birebir.
Playwright gerçek Chrome for Testing 159.0.8154.112 DOM olayları ve native
timer: ~1,1 s boşken 4 → 0 callback, hold sırasında 3/2 callback (faz
farkı), gizlenince sonraki ~1,1 s 4 → 0; 20 → 1 gerçek setTimeout.
Bunlar cihaz FPS'i değildir.

## Üç ayrı güvenilirlik düzeltmesi

1. Dönüş kesilip tekrar gizlenme / gizli bağlam geri gelmesi sonucunda
   sağlam snapshot atılmıyor. Gerçek kaynak fixture: taban [0.6,0.7,5,0.6]
   yanlış kalite öğreniminde kalır; aday sabit 8 s görünür beklemeden sonra
   [0.9,1.4,1,1.2] durumuna geri döner.
2. WebGL context kaybında bekleyen GPU onarım işi sahne/renderer üzerinde
   çalışmıyor: taban 2 tarama, 2 resize, 1 fgApply ve 1 DPR yazımı →
   aday 0/0/0/0; context restore sonrası aynı sağlıklı değerler.
3. Aynı gizlenmenin üst üste visibilitychange/pagehide olayları sonraki
   kısılmış değerlerle ilk sağlam snapshot'ı ezmiyor. Taban yanlış
   [0.6,0.7,5,0.6], aday sağlam [0.9,1.4,1,1.2].

`node tools/tests/p45_05b_life.cjs`: üretim kaynakları ve kontrollü saat;
`KM_CHROMIUM=/path/to/chrome node tools/tests/p45_05b_life.cjs` aynı
fixture native DOM + gerçek tarayıcı timer. Fiziksel iPad/WebKit,
sıcaklık, FPS / drop garantisi, gerçek live hesap ve kayıt yok.

## Birleşik oyun giriş kapısı

- İzole kaynak derlemesi `build.py --check` ve `--verify --check` geçti:
  882 modül, 407 dış ses / 409 mevcut bağlantı. Üretilen dosyalar bu
  lane patch'ine dahil edilmedi.
- Önceki `p45_04_resume_texture.cjs` gerçek tarayıcı regresyonu: önceki
  32 materyal okuma, 1 Image, 1024 RGBA piksel, 1024×1024 doku, GL0;
  üretilmiş iPad emüle girişinde doku onarımı GL0 ve pageerror0.
- `P45_BASE_HTML153=... P45_NEXT_HTML153=... KM_CHROMIUM=... node
  tools/tests/p45_05b_life.cjs`: gerçek üretilmiş oyun, iPad emüle,
  gerçek WEBGL_lose_context ile 4,3 s context-lost kaldı. Eski oyun
  onarım taraması 2, aday 0; restore sonrası ikisi de 2 tarama,
  karakter [x,z,HP,MP,altın] [3,3,1,0,60] birebir değişmedi, hold ve
  onarım paneli temiz, GL0 ve sayfa hatası 0. Yerel sentetik kayıt;
  ses kapalı, harici istek ve gerçek hesap yok.
