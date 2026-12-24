# P45-05b · Parti ağ akışı, beş ölçüm ve bir tampon düzeltmesi

Taban: `0ede517a443accd5f76739258ee82e80fb9ff080` (P45-04 uzlaştırılmış aday). Birim: native Chromium 159; kaynak fonksiyonlar ve gerçek 97/18 sarmalayıcıları, deterministik saat, yalnız yerel sentetik paketler. Önceki P45-04'ün ikincil `ESMap18` optimizasyonuna dokunulmadı; yeni ilk alıcı işi ayrı.

| Ayrı müdahale | Önce → sonra | Doğrulama |
|---|---:|---|
| Temel düşman paket alıcısı: paket boyunca Map ve Set yeniden kullanımı, kimlik setini aynı döngüde doldurma | 96 paket: Map 97→2 (**ikincil Map her iki tarafta 1**); Set 96→1, ara kimlik dizisi 96→0, kimlik okuması 19014→12676 | 96 adım byte-exact düşman durumu/olay sırası; bozuk paket ardından temiz işlem; senkron iç içe alıcı çağrısı; yanlış bölge/host etkisiz |
| Host wire ondalık nicemlemesi: ilk hesaplanan x/z sonucu santim kalanı için tekrar kullanılır | 64 düşman satırında toplam Math.round 577→449 | JSON wire ve sıra birebir; eksi koordinat, ölüm, mesafe, eylem alanları |
| Kare başına peer timeout kopyası: yalnız ilk sona eren peer bulunduğunda kalanlar kopyalanır | 240 normal tick: 240→0; gerçek timeout dahil 241→1 | Asıl peerGone çağrısı; 2 kopma ve callback sırasında eski dizinin değiştirilmesi; sonuç ve sıralar aynı |
| Yalnız düşman interpolasyonu: Hermite sonuç scratch nesnesi | 67×96 örnek: 6432 farklı sonuç nesnesi→1 | Bütün hız çıktıları, son durum, doğrudan Hermite sınır/interpolasyon/öngörü değerleri birebir; dışarı açık doğrudan çağrı sonuçları ayrı nesne |
| Düşman snapshot tamponu: silinen en eski örneği tekrar doldurma | 96 pakette 6336 farklı örnek nesnesi→536 | Tampon değerleri ve 8 sınırı aynı, tekrar/eksik/legacy paketler aynı |

Ek güvenilirlik: 12 geçerli uzak oyuncu örneği doluyken sırası geri gelen damga artık reddedildiğinde geçerli ilk örneği düşürmez. Eski 11, yeni 12; kabul edilmiş kronolojik ve damgasız akışlar birebir. Tampon taşma ayarı yalnız sonradan damgalanan oyuncu paketi yoluna uygulanır; model sıçraması, saat denklemi, hasar/ganimet, paket biçimi ve gönderim sıklığı değiştirilmedi.

```sh
KM_CHROMIUM=/.../chrome-headless-shell node tools/tests/p45_05b_net.cjs
```

Fiziksel Android/iPad/PC FPS, gerçek RTC/broker ve gerçek kullanıcı verisi test edilmedi. Sayaçlar nesne kimliğini ve çağrı sayısını ölçer, GC süresi/cihaz FPS garantisi değildir.

Tam üretim kaynak derlemesi ayrı geçici dizinde geçti (882 modül, 409 bağlantılı ses; üretilen dosyalar patch'e dahil değil). Önceki P45-02/P45-04 native ağ kapıları ve V11 transport/MQTT 11 fixtür yeniden geçti. Mevcut gerçek iki Chromium bağlamlı C7 kapısı 2/5/12. kat, su/küp/kapı/mühür/rota eşit, üç aynı koltukla geri dönüş, havuz/reaksiyon no-save/no-reward denetimleri ve `MATCHING_FAILURES []`.

Ayrıca tam oyun girişi A/B: gerçek `netSnap` → JSON wire → karşı bağlamın gerçek `netRecv` zinciri → `puppetStep`, yerel bağımsız host ve misafir, 47 ortak sahne düşmanı, 96 paket/adım. Bütün JSON wire ve adım durumları birebir; her senkron paket çağrısından hemen önce/sonra oyuncu kayıt alanları ve localStorage aynı. Oturumun bağımsız zamanlayıcıları nedeniyle bütün çok çağrılı çalışma aralığı için bir kayıt paritesi iddia edilmez.

```sh
KM_CHROMIUM=/.../chrome-headless-shell python tools/tests/p45_05b_net_web.py BASE_ROOT CANDIDATE_HTML
```

Her iki çalışmanın tam trace SHA-256: `17eb720cd8ef6105d00ac26831762202831eed4488168be019bdef8773a566b8`. Kaynak ölçümleriyle birlikte oyun girişi doğrulandı; gerçek ağ/fiziksel cihaz değil.
