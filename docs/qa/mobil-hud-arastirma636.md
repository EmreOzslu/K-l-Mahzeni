# Ashbelow · Mobil HUD ve panel çalışması
## Değişmez sınır
Tuş düzeni ve kişisel konumlar, minimap/ikonlar, sosyal düğmesi ve paneli, dünya kademesi ve Kül Kuyusu, kombat butonları ve dokunma alanları donduruldu. Görsel iyileştirme muharebe hesabını, kaydı, ekonomiyi veya ilerlemeyi değiştirmez. 60 FPS bir fiziksel test hedefidir; tarayıcı emülasyonu bunun kanıtı değil.

## Yararlı karşılaştırmalar ve çıkarım
- [Diablo Immortal: mobil tasarımın PC'ye uyarlanması](https://news.blizzard.com/en-us/article/23797159/making-diablo-immortal-for-pc): oyuncunun oyunu görmesi ve yanlış tıklamaması için platforma özgü boyutlar. Ashbelow'da küçülen şey süs, dokunma alanı değil.
- [Diablo Immortal: erişilebilirlik](https://news.blizzard.com/en-us/article/23805083/making-a-game-for-everyonediablo-immortals-accessibility-features): sohbet boyutu ve kontrolcüyle oyun dışı arayüz erişimi. Burada yazı ayarıyla kombat düzeni ayrılmalı.
- [Horizon Forbidden West: erişilebilirlik](https://blog.playstation.com/2022/02/10/accessibility-features-in-horizon-forbidden-west/): bağlama göre gösterim; kritik bilgi ve dekorasyon farklı yaşam döngüsü.
- [Bungie: Destiny kullanıcı arayüzü, güçlendirme gösterimi](https://www.bungie.net/7/en/News/article/twid-04-11-2024): etkileri önceliğe ve bilgi türüne göre ayırmak. Doğrudan düzen/varlık kopyalanmayacak.
- [Wuthering Waves geliştirici notu](https://wutheringwaves.kurogames.com/en/main/news/detail/4447): kaynak ile nereden elde edileceği yakın; bağlamsal gösterim. Ashbelow karşılığı gereksiz ikinci pencereyi kaldırmak.
- [Apple handheld oyun arayüzü tasarımı](https://developer.apple.com/videos/play/meet-with-apple/243/), [Xbox XAG metin](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101), [kontrast](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/102), [gezinme](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/112): gerçek hedef alanını, açık yerel kontrastı ve odak sürekliliğini test et.
- [Wild Rift bildirim yığılması](https://www.reddit.com/r/wildrift/comments/uuhu25/), [Immortal envanter çıkışına binen eğitim](https://us.forums.blizzard.com/en/diablo-immortal/t/weird-bug-in-immortal-mobile/13875), [Torchlight Infinite arayüz tartışması](https://www.reddit.com/r/TorchlightInfinite/comments/1q8esoj/what_do_yall_think_of_the_new_ui/), [Undecember ekran dışında kalan kuşanma](https://www.reddit.com/r/undecember_global/comments/1cq3tr5): nitel oyuncu örnekleri; temsilî anket veya güncel hata teyidi değil.
 
## 100 ürün önerisi
İlk pilot: 01–08, 29, 37 ve 91. Diğerleri ölçülmeden teslim edilmiş sayılmaz; 95–100 doğrulama ve yayın kapılarıdır.

### 01–10 · Panel mimarisi
01. Dar ekranda 2–5 panel sekmesini başlığın tam genişliğindeki alt sıraya al; her biri kaydırmadan görünsün.
02. Kapat/Ev/Geri hedeflerinin gerçek boyu en az 44 CSS px olsun; göz yanıltan taşma alanları komşu kontrole girmesin.
03. Altın göstergesini sayısal okunur yap; ayarlar ve becerilerde mevcut gizliliğini koru.
04. Etkin sekmeyi yalnız renkle değil alt kenar ve aria-pressed ile belirt.
05. Başlık kolonu kadar panel başlığı: dar ekranda sekmeler ayrı sıradaysa gereksiz erken kesmeyi kaldır.
06. Klavye veya yardımcı cihazla bir sekme seçilince DOM yenilense de odak aynı sekmeye dönsün.
07. Paneli başlığıyla, sekme grubunu amacına göre erişilebilir adlandır; sistem rolünü değiştirme.
08. Panel yorumlarını ve boş durumları soluk 9 px metin yerine okunur yerel kontrastta göster.
09. Yatay ve dikeyde her sayfada tek bir kaydırma sahibi olsun; çanta gibi açıkça iki iş alanı olan yerleri istisna tut.
10. Uzun onay panellerinde birincil eylem alt güvenli alanda kalırken içerik kayabilsin.

### 11–20 · Çanta ve ekipman
11. Dar çantada ilk görüşte eşya tarlası değil gerçek dolu eşya yoğunluğunu göster; boş gözler filtrede şişmesin.
12. Kuşanmanın ilk üç etkisini gerçek öncesi/sonrası değerle göster; tüm istatistikleri açılır tut.
13. Sınıf dışı veya seviyesi yetersiz eşyada eylem kilidinin nedenini buton bitişiğinde yaz.
14. Bir eşyanın adı iki satırı aştığında tamamını ayrıntıda göster; kayan metinle gizleme.
15. Nadirliği renk, kısa ad ve çerçeve biçimiyle ayır; renk körlüğü filtresinde de anlaşılır olsun.
16. Kılıç, asa, zırh ve miğferin ikon ölçeğinde silueti ayırt edilsin; düşük kaliteye aynı generic resim atama.
17. Eşya ayrıntısından dönünce çantanın filtresi ve görünür satırı yerinde kalsın.
18. Son tıklama sonrası takılan yuvayı bir kez vurgula; gruplanmış ekipman takıldıysa her değişimi listele.
19. Sandık ve çanta arası aktarımı yönlü metinle göster; aynı renkteki iki grid tek kaynak gibi görünmesin.
20. Envanter doluysa silme önermek yerine neden ve güvenli yer açma seçenekleri ver; eşsiz ve görev eşyasını varsayılan kilitle.

### 21–30 · Zanaat, satın alma ve seçim
21. Demircide seçimden önce maliyet ve yeni değer aynı kartta; geri dönüşü zor onay ikinci adımda.
22. Bir ekranda para birimlerini yalnız işlemin kullandıklarıyla sınırla; kalan cüzdanı açılır yap.
23. Öğe seçmeden üret düğmesini devre dışı bırak, yanında boşluktan nasıl çıkılacağını söyle.
24. Satış sırasında seçili eşyaların sayısının yanında en yüksek nadirliği açıkça yaz.
25. Not: fiyat değiştiyse tek net hata ve yeniden hesaplanmış fiyat göster; otomatik yeniden gönderme yok.
26. Tavlamada garanti, olasılık ve sınırı aynı blokta üç ayrı satır ver; şansın puan anlamına geldiğini ima etme.
27. Kıyas kartında pozitif ve negatif farkları işaret ve metinle belirt; yalnız yeşil/kırmızıya güvenme.
28. Sökümde geri dönecek malzemeyi kaynakla beraber göster; toplam sonuçları bağımsız listeye gömme.
29. Kısa mobil panel üstlerine tek ritim: kömür yüzey, pirinç ayırıcı, belirgin başlık; karanlık doku metin altına taşmasın.
30. Son başarılı zanaatı panelin bağlamında tek satır göster; eşya gerçekten değişmediyse başarı ilan etme.

### 31–40 · HUD gürültüsü ve olaylar
31. Olay türleri için öncelik çizelgesi: tehdit, kayıt hatası, hedef, ganimet, eğitim; aynı alanı aynı anda paylaşmasın.
32. Aynı düşük öncelikli tip 1.5 saniye içinde tekrar ederse bir özet halinde birleştir.
33. Rutin gösterimi dövüş bitimine ertele; hedef yakın değilse görünür bir dönme adresi bırak.
34. Zemin tehdidi ve oyuncu uyarısını ekip arkadaşı gösterişinden daha üst görsel katmana bağla.
35. Can tehlikesinde tek ölçülü kenar vurgusu ve metin alternatifi göster; saniyede bir titreşim yağdırma.
36. Bir tekrar oynatılabilir savaş metni özeti sun; canlı HUD'u geçmiş kayıtlarıyla doldurma.
37. Rutin afişi fare/dokunma geçirgen, kısa başlık ve bir ayrıntı satırıyla yerel koyu zeminde ver.
38. Uyarı bekleme süresi bitmeden tekrar çalma; tehdit yönü veya durum değişirse anında güncelle.
39. Partiden gelen düşük hasar metnini oyuncunun kendi kritik vuruşundan ayrı azalt; gerçek hasar hesaplamasına dokunma.
40. Normal ganimetin etiketi gece/karanlıkta otomatiktir; nadir veya görev itemi her zaman geri bulunabilir.

### 41–50 · Yön, hedef ve ilk oyun
41. Tek aktif görev cümlesinde fiil + yer: “Kuyunun yanındaki Thyra’yla konuş”; ikincil hedefleri deftere bırak.
42. İlk mahzen adımında üç görev dilimi göster: giriş, muhafız, geçit. Bütün sistemleri bir kerede tanıtma.
43. Aynı hedef hem HUD hem modal hem altyazıda yinelenmesin; tehdit sırasında HUD sade kalsın.
44. Korunan minimap'e dokunmadan görev defterinde “Konuma git” metni ve görünür kaynak adresi ver.
45. Görev ilerlemesi beklediğinde oyuncu hangi olayın gerektiğini bilsin; sıfır görünen belirsiz sayaç olmasın.
46. Oyuncu bir rehberi kapattıktan sonra aynı rehber tekrar çıkmasın; Dinlenme Taşı’nda bulunabilsin.
47. Karanlık bir çevresel nesnenin yalnız etkileşime uygunken açıklaması belirsin; mavi eğitim paneli geri gelmesin.
48. Yeni özellik bildirimi yalnız ilgili menü girişini işaretlesin, tüm panellerde yanıp sönmesin.
49. Şehir NPC işlevini önce rol, sonra adla yaz; küçük ekranda “Demirci · Garrod” kolay taranır.
50. Bir engel eşya mı seviye mi boss şartı mı metinle söyle; yasaklanan dünya kademesi yüzeyini değiştirme.

### 51–60 · Beceri ve savaş açıklamaları
51. Becerinin amacı ilk iki kelimede ayrılsın: kaçış, alan kontrolü, tek hedef, kaynak.
52. Kullanım bedelinin kuşanılmış destekler sonrasındaki kesin değerini göster.
53. Bekleme sürüyorsa sadece saniye değil ne zaman hazır olacağına dair sabit etiket.
54. İki büyü arasında kombo varsa hangi sırada ve ne koşulda çalıştığını gerçek tetikle açıklayın.
55. “Dirençli” yazısını her vuruşta tekrarlama; hedef değişince veya ilk etkide göster.
56. Hasar türünün hem yazısı hem küçük şekli olsun; direnç önerisi hasar kaydı yoksa çıkmasın.
57. Zayıf nokta görseli ve normal hedef göstergesini şekil olarak ayır; tek renk yeterli değil.
58. Bir ağ yeniden bağlanma uyarısı savaşın ortasında ortayı kapatmasın; oturum kaybında durum açık yazılsın.
59. Co-op etkisinin görsel yoğunluğu açıya ve tehlike yakınlığına göre bütçelensin; senkronize olay değişmesin.
60. Kaçma başarısızlığı, bedel yetersizliği ve bekleme süresi farklı yazı/ses işaretleri üretsin.

### 61–70 · Ayarlar ve erişim
61. Arama eşlemesinde çözünürlük, kalite ve FPS birbirine karışmasın; Türkçe eşanlamlıları koru.
62. Ayar değişmediyse kaydedildi bildirimi gösterme; yalnız gerçek yazma sonucu onayı.
63. Görüntü profili açıklamasında hangi görünüşün değişeceğini, performans dilinin kesin olmadığını belirt.
64. Yazı ölçeği seçilirken yalnız panelde anlık örnek göster; korunan HUD dokunma alanlarına bağlama.
65. Ses menüsünde müzik, ortam, darbe ve konuşma örneği tek düğmede sırayla ve aynı ses seviyesinde.
66. Bir modun kalıcı seçimi menüden çıkıp girince görüntülensin; geçici önizleme ile kalıcı seçim ayrık.
67. Geri döndürülemeyen kayıt silme panelini aynı yerde erişilebilir kıl, diğer ayarlardan görsel olarak ayır.
68. Azaltılmış hareket için panel sıçrama ve ölçek animasyonlarını kaldır, işlevleri aynı bırak.
69. Ayar sözlüğünde “dinamik çözünürlük”, “gölge” ve “kuvvetli efekt” bir cümleyle açıklansın.
70. Okunurluk ayarında dil, ekran boyu ve renk testi için tek yerel örnek; oyunda yeni gereksiz panel açma.

### 71–80 · Mobil, tablet ve giriş
71. Panel içi güvenli alanı cihaz çentiği ve ana ekran çizgisine göre ölç; korunmuş HUD ile ortak değişken yazma.
72. Sanal klavye açıldığında yalnız panel gövdesi daralsın; metin alanı görünür, tuşlar yerinde.
73. Döndürmede aktif panel, sekme ve filtre korunurken joy/kombat koordinatları mevcut sistemce hesaplanır.
74. Hızlı dokununca art arda iki satın alma tetiklenmesin; işlem beklerken aynı eylem kilitlensin.
75. Menüde ilk açılışta klavyeyi istemeden açma; gerçek arama dokunuşunu bekle.
76. Mantıksal hareket sırası ekrandaki sırayla aynı olsun; çok kolonluda sağdan sola sürpriz atlama yok.
77. Geri komutu önce en üst ayrıntıyı, sonra paneli kapatsın; oyun kontrolü yanlışlıkla devralmasın.
78. Tablet için teknik olarak geniş ama yazı satırı sınırlı: tüm ekran genişliğinde uzun açıklama okutma.
79. İnce scrollbar veya alt kenar işareti kaydırılacak içerik olduğunu gösterir; gizli yatay hareket gerektirme.
80. Panelde pasif ikonların gerçek tıklama alanı olmasın; görsel sahte buton yüzeylerini ayıkla.

### 81–90 · Sanat, simgeler ve algı
81. Bir kategoriye tek ayırt edici sembol ve kısa etiket; benzer iki ateş simgesini farklı biçimlerle ayır.
82. Can, mana, donma, yanma ikonlarını farklı geometriler; yumuşak görsel kenarlar birbirini tekrar etmez.
83. Koyu panelde küçük açıklama metinleri açık kemik tonunda; dokular yalnız kenar ve geniş boşlukta.
84. Altın, turkuaz ve kor paletinde dekorasyona ayrılan tonlar başarı ve tehlikeye benzemez.
85. İnce ekran çerçevesi dekor, kapat düğmesi ve birincil eylemi aynı parlaklığa çıkarma.
86. Uzun eşya açıklamasında kısa paragraflar ve sabit satır aralığı; oyunun Cinzel başlık dili korunur.
87. İkonların her birini 24/32/44 px gerçek boyutta gri ton ve düşük parlaklıkla karşılaştır.
88. Ekran görüntüsü alan HUD'lar logolu promoya dönüşmesin: metin hiyerarşisi demo ve oyunda aynı.
89. Nadir parıltıların çerçeve dışına taşması başka eşyanın tıklama alanı gibi görünmesin.
90. Kadife kumaş, dövme metal ve oyma taş temaları farklı panel işlevlerine malzeme verir; layout tekrar öğrenilmez.

### 91–100 · Uygulama ve ölçüm
91. Panel açılışında olay odaklı çalış; yeni frame hook, tam ekran filtre ya da arka plan blur ekleme.
92. Görünen 200 eşya/etki kaydında listelenen satır ve odak sayısını sınırla; seçim durumu kaybolmasın.
93. Gerçek veri değişmedikçe metin veya erişilebilir anons yazma; izleme ile DOM yazısını say.
94. Kaynak görsellerin boyutuna göre alanı baştan ayır; yüklenirken hedefler el altından kaçmasın.
95. 568×320, 640×360, 851×393, 393×851, 1024×768 ve masaüstü matrisinde korunan geometrileri karşılaştır.
96. Korunan geometrilerin merkezinde hit test aynı düğmeye gitsin; dekor yeni tıklama katmanı olmasın.
97. Minimum kontrastı açık/koyu arka plan ve seçili/seçili değil durağında ölç; yüzde 200 sistem yazısında tekrar bak.
98. Hem Şövalye hem Cadı ile kasaba, Mahzen 1 ve kalabalık savaşta UI açık/kapalı kare zamanı ve uzun kare sayısını ölç.
99. Tıklama, parmak, klavye ve kumanda için panel 30 kez aç-kapa döngüsünde odak ve dinleyici kaçaklarını gözle.
100. Gerçek telefon ve iPad'de ısınmış 10 dakikalık tur geçmeden “60 FPS sabit” veya “drop yok” yazma.
