# Ash Engine · Görev Atölyesi

Ash Engine animasyon çalışma alanının kardeş aracıdır. Oyun ve `editor/ashengine.html` çalıştırma koduna dokunmaz. İstemi **iş türü, kapsam, korunan davranışlar, sayılar, dar başlangıç yolları, test adayları ve teslim durumu** olarak düzenler. 100 ayrı kural modülü, 10 ailede ayrıdır; yüz model veya birbirinin kopyası yüz uygulama değildir.

## Kullanım

- Komut satırı: `node tools/ash-brief/cli.cjs "Mobilde mahzen ayak sesi yavaşlasın. Kasaba ve binek seslerine dokunma."`
- JSON: `node tools/ash-brief/cli.cjs --json "Boss kapısı dışarıdan kapanıyor. Önce test et."`
- Katalog: `node tools/ash-brief/cli.cjs --catalog`
- Çevrimdışı uygulama: `node tools/ash-brief/build.cjs Ash-Engine-Gorev-Atolyesi.html`. Dosyayı tarayıcıda aç; çıktı doğrudan ChatGPT'ye kopyalanabilir. İndirme ve kopyalama kullanıcı tıklamasıyla olur. Otomatik saklama, telemetri, ağ isteği ve public yayın yok.

CLI yalnız Git tarafından takip edilen **yol adlarını** listeler. İçerik taraması, yazma, istemdeki komutları çalıştırma, merge, push, dış API veya gizli dosya okuma yok. Git erişimi yoksa yollar “aday” olarak kalır. Web uygulaması yerel dosya yetkisi istemez. Ham istek her zaman doğruluk kaynağıdır. Özellikle olumsuzlama ve belirsiz ifadelerde fişi gözden geçir; eşleşme yetki veya karar değildir.

## Sözleşme

`modules.txt`: sabit ID | Türkçe eşleşme | uygulama notu | ilk okuma yolu | test adayı. Core indeksleme yapar; ilgisiz alanı sırf listede olduğu için açmaz. Açık dosya yolları önce gelir. En fazla altı ilk okuma ve altı test önerilir. Koruma cümleleri ve değişiklik cümleleri ayrı saklanır. Kullanıcı “önce görsel” veya “dur” dediyse yayın sinyali bastırılır. Çelişen/eksik kısıtlarda orijinal isteği tekrar okunur.

Hız hedefi: aynı görev setinde ilk doğru dosyaya ulaşma süresi, açılan dosya sayısı, yanlış yönlendirme, düzeltme turu ve kabul testleriyle ölç. Gömülü 24 regresyon istemi ve 100 kural tetik testi, uçtan uca ChatGPT yanıtının sekiz kat hızlandığını göstermez.

`node tools/ash-brief/test.cjs`: kural, örnek istem, koruma, yerel HTML ve yönlendirme kıyası.
