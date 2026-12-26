# R200 dördüncü paket · eski kayıt, yayın protokolü ve gerçek yerel WebSocket

Kaynak: `a470a4e4b5d9cf047f15723a292b54e8d34bf4b9`. Oyun/Worker kaynakları,
canlı kayıtlar ve yayın değiştirilmedi. Yalnız repodaki sentetik tarihî
fixture'lar, gerçek çalışma fonksiyonları ve yerel Miniflare kullanıldı.

```sh
python3 tools/repo_excellence/p4_reliability_pilot.py
# Parça seçilebilir:
python3 tools/repo_excellence/p4_reliability_pilot.py --only legacy
python3 tools/repo_excellence/p4_reliability_pilot.py --only mqtt
python3 tools/repo_excellence/p4_reliability_pilot.py --only brorest
```

Pilot yalnız gereken dosyaları geçici dizine taşır; sabit mevcut d1-dev
lockfile ile npm ci ayrı dizinde çalışır. Node 24, Miniflare 5.20261208.1.
Kaynakları bitişte hash ile kontrol eder; gerçek oyun dosyalarına yazmaz.

## 96 / 141 / 144: tarihî kayıtlar, migration ve kurtarma

Mevcut `tools/tests/eski_kayit1118.cjs` ilk kez bu pakette, güncel derlenmiş
gerçek oyunun sentetik DOM/WebGL sahnesinde aynı seed 314159 ve sabit
2026-12-24 sanal günle yeniden çalıştırıldı. Görsel/cihaz testi değildir.

| Tarihî sentetik fixture | Seviye | Eşya | Ham → yeni bayt |
|---|---:|---:|---:|
| 1213_sovalye.json | 37 | 28 | 13275 → 22474 |
| 1215_cadi.json | 37 | 28 | 11763 → 21662 |
| 1218_cadi.json | 37 | 28 | 13543 → 23907 |
| 1223_cadi.json | 37 | 28 | 14682 → 23381 |
| 1224_sovalye.json | 37 | 28 | 14589 → 23219 |

5/5 tarihî kayıt okundu, önceki alana göre içerik korundu, mevcut oyunda
kat 5 açılıp tekrar yazıldı/okundu. 5/5 belirli bozuk kayıt senaryosu
geçti: yarım kayıt yedekten döndü, eksik alanlı kayıt açıldı, bozuk eşya
karantinaya ayrıldı, yazılamayan kayıt görünür uyarı verdi ve düzelince
uyarı kalktı, yakalanan hata tanı raporuna girdi. Bunlar gerçek kullanıcı
hesabı, yeni üretim verisi veya fiziksel cihaz üzerinde yapılmadı.

## 150: sürüm uyumluluğu (dar)

Mevcut `tools/tests/web-update-safe.cjs` geçti; oturum, yükleme kartı,
modal/dirty save engeli, iptal, yeniden onay sırasında durum yarışı,
erteleme ve dil koşulları gerçek sürüm uyarısı fonksiyonlarında doğrulandı.

Yeni yerel Brorest deneyi: güncel release'e ait pose gerçek istemci
`usePose` fonksiyonuna kabul edildi. Farklı veya eksik release pose'ları
sunucuda roster uyumluluğu korunsa bile istemciye uygulanmadı; sıra dışı
ve yinelenen poz da reddedildi. Bu eski APK yükleme veya gerçek web/APK
çapraz oynanış testi değildir.

## 90 / 100 / 155: MQTT deterministik çerçeve ve hata tekrarları

`p4_mqtt_wire.test.cjs` 3/3; `p4_mqtt_trace.cjs` güncel gerçek MQTT
parser'ını VM içinde çalıştırır, ağ bağlantısı açması engellenir.
Bağımsız paket kodlama oracle'ı ile birebir wire byte kontrolü.

- 32 tohum, 640 geçerli UTF-8 paket, 6.322 parçalı/birleşik çağrı,
  310 doğru QoS1 PUBACK, 4.065.680 wire baytı: içerik ve sıra birebir.
- 3 farklı bozuk tam çerçeve sonrasındaki geçerli paketler yine doğru
  çözüldü; sınırı aşan uzunluk reddedildi.
- Kontrollü, dört devam eden uzunluk byte'ı hatası gerçek parser false
  sinyalini koruyarak 40 → 5 byte'a indi (12 oracle çağrısı).
  Kalan her tek byte çıkarıldığında hata sinyali ortadan kalktı;
  **1-minimal**, küresel minimum veya gerçek oyun çöküşü minimizerı değildir.

```sh
node tools/repo_excellence/p4_mqtt_trace.cjs --fixture /tmp/reject.json
node tools/repo_excellence/p4_mqtt_trace.cjs --replay /tmp/reject.json
```

Fixture schema 1, seed 314159, chunks ["3080","808080"]. Çıktı
`rejectedAt:1,packets:0`. Sınırlı hex trace, schema dışı alanlar ve
kanonik olmayan/tekrarlanan JSON anahtarları kabul edilmez. Araç fixture
girdisinden kod/URL çalıştırmaz. Bu, doğal oyun çöküşünün bütün
senaryoları için otomatik küçültme değildir.

## 150 / 151 / 152 / 155: actual yerel Brorest WebSocket

`p4_brorest_local_ws.test.mjs` 2/2; sabit Miniflare ile gerçek
BrorestPresence Durable Object, gerçek loopback WebSocket transportu,
3 sentetik oyuncu / 5 bağlantı oturumu. Ağ dış istekleri kapalıdır.
Gerçek istemci `usePose` / `receive` fonksiyonları VM içinde kullanılır.

- Eksik/geçersiz lease girişleri reddedildi; aynı release pose kabul,
  karışık/eski release pose ve tekrar/sıra dışı pose reddi.
- 3 hatalı/oversize mesaj sunucu seq'ini ilerletmedi; ardından geçerli
  paket bir adım ilerledi. Özel mahzen roster'ı x/z/pose/mt vb.
  özel koordinat veya bağlantı kimliğini sızdırmadı.
- Aynı kullanıcı yeni bağlantıda aynı kimliği korudu, önceki bağlantı
  `replaced` kapandı; transient stale tekrar bağlantısı da aynı kimlik.
  Explicit leave'de `gone` gerçekleşti. **Sınır:** ilk Miniflare
  denemesinde stale kapatma karşılıklı client close ACK 4 saniyede
  gelmedi; son deneyde de 250ms gözlemde ACK alınmadı
  (`staleCloseAck:false`). Stable identity reconnect doğrulandı;
  eksiksiz close handshake onayı yoktur.
- İstemci receive: doğrulanmış pending snapshot dışındaki erken mesaj
  eski bağlantıyı değiştirmedi, yeni snapshot tek active bağlantı,
  4 geç/geçersiz mesaj göz ardı edildi; sıralı pose ve snapshot
  sonrası avatar kaldırma doğrulandı.

Bu, yerel presence ve bağlantı güvenilirliği kanıtıdır; gerçek parti
mahzen kapısı/su/hasar eşlemesi, iki fiziksel telefon, canlı Brorest
sunucusu veya eski APK cihaz testi değildir. 152 kapsamı henüz kısmi;
87 doğal ilk 10 dakika ve görsel/fiziksel FPS kapsam dışıdır.
