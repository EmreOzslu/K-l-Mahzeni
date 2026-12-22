# İşçilik · deneme dalı

Etkin, tanımlanmış ekipman başına işçilik katkısı 10. seviyeden itibaren eşya seviyesinin karesinin yüzde biri, en yakın tam sayıya yuvarlanır. 100’de durur. Karakter seviyesi ve nadirlik ayrı kalır. Kademe eşikleri 10, 25, 40, 60, 80 ve 100. Bu noktalardaki katkılar sırasıyla 1, 6, 16, 36, 64 ve 100.

Şövalyede temel saldırı, Cadıda temel büyü, savunma parçalarında mevcut ana savunma, takılarda can artar. Toplam hasar ve yüzdeler 100 ile çarpılmaz. Eski kayıt yüklenince aynı kural çalışır. Kayıt biçimine veya eşya üretimine yeni alan eklenmedi. Toplam güç artışının boss süresine ve dolaylı olarak ganimet hızına etkisi ayrıca ölçülmeli.

İki web sınıfında omuz, başlık ve silah süsleri aynı iskeleti izler. Temas parçacıkları sadece yerel isabette, en çok 7 adet ve en az 150 ms aralıkla üretilir. Düşük ayar ve azaltılmış harekette kapalıdır.

## Doğrulama

- `node tools/tests/esya424.cjs` seviye sınırları, tanımsız eşya, sınıf, bilgi kartı ve tavanı denetler.
- `KM_CHROME=/usr/bin/chromium python3 tools/tests/game_esya424.py` yerel girişte iki sınıfı seçer, sabit kalan taban eşya ile altı seviyeyi karşılaştırır. Geçici tarayıcı profili gerçek kayıt kullanmaz. KM_SHOTS yazılabilir bir dizine ayarlanırsa karşılaştırma kareleri oraya kaydedilir.
- Testte temel saldırı 6,3 → 105,3 ve temel büyü 9,4 → 108,4 çıktı. Ek geometri 64 → 200 üçgen. Kıyaslama ile takılı değer eşleşti. Test doğal düşüş veya gerçek cihaz turu değildir.
- Performans geliştirmesi sırasında önceki tabanda yazılım çizicisiyle 12 saniyede mahzende 41 → 56, kalabalık savaşta 16 → 43 kare ölçüldü. Oyun JS ortancaları 10,7 → 4,6 ms ve 19,8 → 9,5 ms. Sahne ve otomatik kalite değişebilir. Kare süresi eşikleri aşılmaya devam etti. Bu sayılar son dalın cihaz performansını göstermez.
