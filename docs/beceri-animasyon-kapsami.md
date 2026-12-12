# Sınıf animasyonları: oyundaki kapsam

[Dokuz oyunun sınıf bazlı referansları](karakter-hareket-referanslari.md) hareketin ağırlığına, siluetine ve tutuşa yön verdi. Dışarıdan animasyon, model veya ses kopyalanmadı.

Bu paket sekiz sınıfın menüdeki 111 normal becerisinin açıkta kalan 95 animasyon bağlantısını tamamlar. Eski, kayıt uyumlu ama normal beceri menüsünden seçilemeyen Kanlı Yarık da korunur; normal beceri toplamına girmez. Daha önce ince ayar yapılan temel vuruşlar ve sekiz özel hareket korunur.

- Saldırı, büyü, savunma, çağırma, tuzak ve kule için ayrı hazırlık, çıkış ve toparlanma.
- Dash, sıçrayış ve dönen saldırılarda yeni üst gövde pozu mevcut hareketin üzerine eklenir. Konum, çarpışma ve süre değiştirilmez.
- Yayda yalnız atışlar kirişi çeker; arbalette tuzak, işaret ve barut hazırlığı atış geri tepmesini tetiklemez.
- İki elli silahların sol eli ve ana silah hizası mevcut tutuş çözümü tarafından yönetilir.
- Sade hareket tercihi, binek, ölüm ve takla bu ek poza geçmez.

`node tools/tests/beceri279.cjs` benzersiz bağlantıları, anahtar kareleri, sınırları ve temas zamanını denetler. Nihai/yol becerileri ve sinematik hareketler bu paketin normal beceri toplamına dahil değildir. Bu çalışma hareket atölyesindeki tüm dosyaların değiştirilmesi veya bir mobil FPS çalışması değildir.

## Nihai ve Yol becerileri

Normal 111 becerinin dışında, sekiz sınıfın nihai becerileri ve seçilebilir Yol/İlah komboları da kendi asıl tetiklerinden görsel bir gövde pozu alır. Aynı arketip, sınıfın ağırlığına ve hareket ritmine göre farklı örneklenir. Yol kombosunda poz, eski saldırı tamamlanana kadar beklemez; mevcut mekanik sıradaki aşamaya geçtiğinde ona geçer. Alan, hasar, konum ve bekleme süresi değişmez.

`node tools/tests/nihai280.cjs` nihai ve Yol eğrilerinin sınırlarını, açılış/kapanışı ve sınıf ayrımını ölçer.
