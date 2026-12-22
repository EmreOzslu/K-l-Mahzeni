# Klip Köprüsü · v1

[Ezici Darbe ile aç](../../editor/poz.html?sinif=sovalye&prova=dovus&klip=dovus_s_ezici_buyuk#kopru).
Köprü oyun ekranını değiştirmez. 3B Poz'da zaten açık olan iskeleti ve hareket bankasını kullanır; yeni bir çizici açmaz.

1. Hareketi seç; eklem ve kalça ayarlarını yap. **Kare bağlantısını kopyala** sınıfı, klibi, zamanı, görünümü, kamera ve poz ayarlarını yeniden açar. Not veya yüklenen görseli bağlantıya koymaz.
2. **Klibi dönüştür ve ölç** düzenlenmiş hareketin tamamını yerel kemik dönüşümleri olarak örnekler. Sayısal sapma yalnız kodlanan örneklerin yerel dönüş/konum farkıdır. En büyük açı değişimi düğmesi gözle kontrol edilecek kareyi seçer; bu kare otomatik olarak hasar veya fiziksel temas anı değildir.
3. **Dönüştürüleni izle** ve **Atölye pozuna dön** arasında aynı zamanda geçiş yap. Düzenleme değişirse eski paket devre dışı kalır.
4. **KM klibini indir** tek bir `km.clip-transfer.v1` paketi verir. **Three.js klibini indir** aynı hareketi `THREE.AnimationClip.parse(json)` ile açılan bir JSON yapar. **Geliştirici** bölümü, seçilen yuvanın yerine geçen bir deneme bankası indirir. Geçerli dosyayı silmez, siteye veya Git'e hiçbir şey yazmaz.

## Projeden bağımsız kullanım

`editor/klip-kopru.js` tek başına tarayıcıda `KMClipBridge`, Node 20'de CommonJS nesnesidir; DOM, paket yöneticisi veya sunucu gerektirmez.

```js
const bridge = require('./editor/klip-kopru.js');
const packet = bridge.bake({
  rig:'hero', id:'walk', title:'Walk', loop:true, duration:1, rate:60,
  segments:24, rest, sample, source:{kind:'authored', clip:'walk'}
});
const tracks = bridge.read(packet);
const json = bridge.three(packet, {spine_03:'chest'});
```

- `rest`: kemik adı → `{p,q}` eşlemesi (Map). `sample(u)`: 0–1 arasında poz üretip kemik adı → `{position,quaternion}` eşlemesini döner. Konum ve dönüşler yerel; vektör ve quaternion nesneleri `toArray()` sağlar. Süre saniye. Kül Mahzeni'nde uzunluk birimi metredir. `segments` eşit aralıklı kaynak anahtarların sayısı eksi birdir. Keskin yön değişimlerini kesmemek için kaynak zamanlarına hizalanır. Adlar sade ASCII kemik adlarıdır.
- Sıkıştırma: ardışık işaretleri uyumlu birim quaternion ×32767, konum ×12000, little-endian int16 ve base64. Kanal sayısı en çok 64, örnek sayısı 2–256, süre 0–10 saniye (0 hariç). Taşan konum reddedilir. Yeniden adlandırma aynı bağ pozu ve eksenler içindir; başka anatomiye otomatik retarget değildir.
- 173 için `bridge.stage(rawBank, packet, 'heavy')` salt kopya üretir. Kül Mahzeni'nde tam 30 yuva şarttır. Sabit bankaya 31. klip eklenmez. Başka sınıf veya olmayan yuva reddedilir. Kaynağın türünü ve varsa atfını paketle koru; uyarlama yeni kullanım hakkı vermez. Oyun içindeki 173 katmanı yalnız seçilmiş kemiklere etki edebilir. Klip dönüştürme, canlı animasyon aktarımı anlamına gelmez.
- Oyuna almak için önce deneme bankasını izole kopyada test et. Gerçek modelde taban, ekipman, olay karesi, hasar, kamera, LOW / azaltılmış hareket ve kesilmeleri ayrıca kontrol et. Otomatik yayın yok.

## Doğrulama

`python3 tools/tests/editor_kopru.py` gerçek Şövalye GLB'sinde tüm hareket seçeneklerini örnekler; baş, göğüs, iki el ve iki ayağın dünya konumlarını hem örneklerde hem her komşu örneğin ortasında sınar. Eşikler 0,6 mm / 1 mm; fiziksel cihaz testi değildir. `KM_CHROMIUM` özel Chromium yoludur. Uygunsa daha önce oluşturduğun bir klasörü `KM_BRIDGE_OUT` olarak ver; testin ürettiği örnek klip, görseller ve deneme bankası burada tutulur.

`node tools/tests/klip_kopru.cjs` oyunun gerçek `decode173` ve `clips173` işlevlerini Three.js ile karşılaştırır, hatalı paketleri ve 29 komşu yuvayı denetler. İsteğe bağlı son argüman olarak tarayıcıdan gelen `km.json` yolunu ver.
