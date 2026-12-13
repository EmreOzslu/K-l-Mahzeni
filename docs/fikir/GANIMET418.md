# 418 · Düşüş temposu

**Uygulanan kural.** Karakter başına iki bağımsız süre var: Efsanevi (turuncu, 3) 7.200, Eşsiz (bronz, 4) 36.000 **aktif oyun saniyesi**. Eşik dolduğunda yeni eşya üretilmez; sıradaki uygun doğal aday kazanılır. Aday gecikebilir. Her renk bir fırsat tutar, fazlası birikmez. Farklı renkler aynı anda hazır olabilir. 415’teki yaklaşık %11 ve %3 bu iki rengin **aday** olasılıklarıdır, artık teslim olasılıkları değildir. Nadir için önceki %30 aday ayarı değişmedi.

- Hareket ve başarılı beceri/takla araları, en çok 12 saniyelik arayı bir sonraki eylem doğrularsa sayılır. Duruş, arka plan, kapalı oyun, ölüm, panel, uzun zaman sıçramaları ve bilgisayar saati ödül üretmez. Oyun döngüsünün yavaşlatması süreye de yansır. Eski kayıtlar geçmiş saatleri bozdurmaz; yeni iki sayaç sıfırla başlar. Kayıttaki ekipmanlar değişmez.
- Normal, büyülü, elit, patron ve dünya olayları, Bekçi/Mühürlü dahil tekrarlanabilir sandıklar, av, tekrar eden yol/kovalamaca düşüşleri, haftalık patronun rastgele eşyası ve sezon sandığı aynı süreleri paylaşır. Bağlı sandık eşyası da sayılır. İki Kapı yalnız hazır turuncu fırsatını sunar ve seçilirse kat ödülüne saklar. Sezon sandığı hazır değilken harcanamaz.
- Yalnız yerel eşya üreticilerinin o oturumda ürettiği adaylar izlenir. Harcama, parçanın gerçek zemine eklendiği doğrulandığında olur. Dağılım zamanlayıcısı iptal edilince süre yanmaz. Aynı renkten ikinci aday, aynı pakette de olsa geçemez. Diğer renkler için yeni zar, ücretsiz malzeme veya kopya eşya yoktur.
- **İstisnalar:** bölüm patronunun ilk zaferdeki isimli hatırası (tekrarı süreye girer), ilk Muhafız zırhı, tek seferlik hikâye/Yol/Bozkır/Sezon 1 görevleri, sabit beş kat kesesi, 5. gün ve haftalık sıralama ödülleri, sabit olasılıklı Şans Çarkı (ücretsiz günlük çeviriş dahil), takas/hediye (çanta doluyken yere bırakılan aktarılmış nesneler dahil), ücretli satıcı ve üretim. Bunlar toplam sahip olunan eşya sayısını artırabilir. Normal mitik ve ilahi sonuçları değiştirilmez; eski kurallarla Eşsiz'e çevrilmiş bir dünya adayı artık Eşsiz süresine tabidir.

## Kontroller

- `node tools/tests/ganimet418.cjs`: 60 Hz ile 10 saat, hasarlı kayıtlar, slot, duruş, iptal edilen saçılma ve renk bağımsızlığı.
- `python3 tools/build.py --check` sonrası `python3 tools/tests/game_ganimet415.py --tempo`: yerel mobil Chromium; gerçek karakter, kayıt/yükleme, mahzen, düşman ve patronlar, korumalı ilk hatıra, sandıklar ve kese. Denetimli adaylar, hızlandırılmış 10 aktif saat: 5 turuncu, 1 bronz. Canlı oyuncu ortalaması değildir.
- `python3 tools/tests/game_ganimet415.py --compare418`: 415 açıkken 4 × 45.000 paket, 418 kapalı ve açık. Görsel/işitsel rastgelelik yalıtılır. Diğer renklerin adetleri, en az bir düşüş sayıları, UID ve ganimet RNG son durumları eşit olmalı. Parametresiz test 415’in aday oranlarını ayrıca doğrular.

## İkinci tur önerisi · henüz uygulanmadı, ölçüm değildir

| Renk | Rol | İlk zindan için önerilen kontrol |
| --- | --- | --- |
| Normal | İlk boş yuvaları doldurma, sonra söküm | Başlangıçta 1–2 dk; gereksizse yerde biriktirme |
| Büyülü | Tek güçlü özelliği erken deneme | 2–4 dk / değerlendirilecek parça |
| Nadir | Sık ama anlamlı karşılaştırma | 6–12 dk / işe yarar aday; ilk patron hedefini değiştirmeden önce ölç |
| Efsanevi | Oynayışı değiştiren özel güç | 2 saat eşiğinden ilk doğal adaya kadar gecikmeyi ölç |
| Eşsiz | Karakterin yönünü belirleyen parça | 10 saat eşiğinden sonraki gecikmeyi ve istisna sayısını ayrı ölç |
| Mitik / İlahi | Uzun vadeli uzmanlaşma | Sırasıyla 20–40 / 60–100 aktif saati **ölçüm hedefi** olarak sınayıp sonra karar ver |

Bunlar alt renklere de katı bekleme süresi koyma önerisi değildir. Dengeyi değerlendirirken doğal düşüş, sabit ödül, satın alma ve üretim ayrı sayılmalı. Hızlı/yavaş oyuncuda gerçek oturumların ortanca ve en uzun %10 bekleme süresini ölçmeden başka renklerin oranını değiştirme.
