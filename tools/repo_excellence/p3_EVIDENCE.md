# R200 üçüncü paket · dar test ve yerel yük pilotları

Kaynak: `814eb6b`. Oyun/Worker çalışma koduna, canlı veri ve ayarlara,
yayın veya gerçek sunuculara dokunulmadı. Bu araçların bağımlılıkları sadece
geçici test kopyasındadır. Node 24.24.0 kullanıldı.

## 82 / 84: Vitest ve Stryker

```sh
python3 tools/repo_excellence/p3_dev_pilot.py
# Yalnız istenen kapı:
python3 tools/repo_excellence/p3_dev_pilot.py --only mutation
```

Kilitleme: `p3-dev/package-lock.json` (Vitest 5.1.2,
Stryker core + Vitest runner 10.2.0, Spectral CLI 6.17.1 / rulesets 1.23.1).
`p3_dev_pilot.py` yalnız belirtilen dosyaları ayrı geçici dizine kopyalar,
npm ci --ignore-scripts çalıştırır, sonuçta oyun kaynağının geçici kopya
SHA256'sını doğrular. Kök depoda npm kurulumu veya mutant yazımı yok.
Taze npm ci 446 dev paketi kurdu; üç geçişli eski paket için npm deprecation
uyarıları gözlendi (bu, bağımlılık güvenlik taraması değildir).

- Vitest: **6/6** gerçek `weekly1055.mjs` saf fonksiyon deneyi. UTC hafta
  sınırları, geçersiz tarih, 0–3 kat, kill tavanı, 45/900 saniye zaman
  kenarları, geçersiz girişler ve deterministik haftalık challenge.
- Stryker: çalışma kaynağında yalnız `week1055` ve `score1055` fonksiyonu
  sınırını dinamik bulur; gerçek oyun kuralı dosyasının geçici kopyasında
  **37/37 mutant öldürüldü (100%)**, 0 survivor, 0 timeout, 0 no coverage,
  0 error. 6 test başlangıçta ve mutant değerlendirmesinde geçti.
  Bu dar iki fonksiyon için sonuçtur; bütün oyunun test kapsamı değildir.
- Taze `p3_dev_pilot.py` tam tekrarı geçti; kaynak SHA256 değişmedi:
  `92f5116723bf1d03cd09b520968ee46c6f07917494ec911675387136a92130d3`.

## 159: Spectral API sözleşmesi

OpenAPI 3.1 test oracle'ı `p3_openapi.json` mevcut P2 JSON şemalarını
referanslar. Kayıt GET/PUT ve pazar/haftalık POST zarfları belgelenir;
canlı oturum yetkisi, gameplay sonucu veya tüm domain cevabı kapsanmaz.
Server URL yalnız loopback'tir. `p3_spectral_test.cjs` olumlu sözleşmeyi
uyarı seviyesine kadar lint eder; oluşturduğu bozuk kopyayı ayrı geçici
dizinde gerçekten çalıştırır.

Sonuç: olumlu lint geçti, bozuk sürümde **üç tanı** (loopback dışı server,
eksik operationId, eksik JSON requestBody schema) beklendiği gibi hata
verdi. Taze `p3_dev_pilot.py` tam tekrarında da geçti.

## 160: k6 yerel sentetik yük provası

Grafana'nın v2.4.0 resmi Linux amd64 arşiv SHA256:
`5a5ecf23529ccf93135bc7e5b0c1cd5126ecf5f2672e22eed1556a0ab74abb87`.
Resmi checksum ile birebir kontrol edildi. İndirme bağlantısı:
https://github.com/grafana/k6/releases/tag/v2.4.0

```sh
python3 tools/repo_excellence/p3_local_load.py --k6 /absolute/path/to/k6
```

Araç kendisi geçici IPv4 loopback sunucusu açar; herhangi hedef URL
parametresi yoktur. k6 scripti de loopback dışını ve 15/30/100 dışındaki VU
değerini reddeder. Gerçek `createSavesWorker` / in-memory SQLite ve 100
sentetik hesap; gerçek oyuncu kaydı yoktur. Her iterasyonda kendi yuvasını
GET + revizyon kontrollü PUT; her 5. iterasyonda tekrar aynı PUT. 5'er
saniye, düşünme süresi 200ms, p95<500ms/p99<1500ms, hata=0 ve
checks=100% kapıları.

| VU | İstek | Tam iterasyon | Tekrar receipt | p50 ms | p95 ms | p99 ms |
|---:|---:|---:|---:|---:|---:|---:|
| 15 | 795 | 360 | 75 | 2.01 | 16.94 | 58.59 |
| 30 | 1590 | 720 | 150 | 1.90 | 22.81 | 43.39 |
| 100 | 5068 | 2284 | 500 | 3.45 | 46.90 | 117.50 |

Toplam 7.453 istek, 3.364 tam iterasyon, 725 kesin tekrar. Bütün
fazlarda hata oranı 0, assertion/check oranı %100. Son gerçek SQLite
tablosunda 100 sentetik hesap ve **3.364 toplam revizyon** vardı; her
karakterin XP ve yaratılış kimliği kendi revision/account'ıyla eşleşti.
Tekrar isteklerin ek kayda dönüşmediği kanıtlandı.

Bu sonuç **local-only** benchmark, gerçek staging/live D1/Cloudflare
performansı, ağ gecikmesi, kapasite, uzun süre dayanıklılık veya fiziksel
cihaz kanıtı değildir. 160 için staging yük testi hâlâ ayrı açık kalır.
87 doğal 10 dakika oynanış bu paketin kapsamında yapılmadı.
