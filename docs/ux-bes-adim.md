# Ashbelow: beş adımlı sade oynanış

Hedef: hiçbir oyun sistemini kaldırmadan oyuncuya bulunduğu yerde bir sonraki anlamlı eylemi göstermek. Temel prova: şehir → ilk mahzen → düşen eşyayı kuşanma. Fiziksel cihaz ve yeni oyuncu oturumları henüz yapılmadı.

## 1. Şehir
- İlk inişten önce ekranda görünen Kül Kuyusu, yakındaki diğer yön tabelalarının önüne geçer. Kuyu görünmüyorsa yerel tabelaya geri dönülür; kuyuya varınca yakın NPC etiketi yine seçilebilir.
- Demirhane ve Çarşı tabelaları işlevi fiille anlatır. Oyuncu yine gerçek kapı/NPC ile mevcut sistemi açar; ışınlama, hasar ve ilerleme kuralları değişmez. Ayrıntılı HUD ve mahzen ekranı bu kurallardan etkilenmez.
- Kalan kabul: yeni oyuncu şehirden mahzene yön bulur; Demirhane ve Çarşı'yı NPC adını bilmeden bulup doğru ekranı açar. Mobil ve masaüstünde gözle prova.
- Doğrulama: `node ops/cloudflare/account/town-route-checks.mjs`. Kuyu görünür/görünmez, mesafe, eski kayıt, yakın NPC, ayrıntılı HUD, mahzen ve İngilizce tabela durumları kapsanır.

## Sıradaki
2. Savaş HUD: can, beceri, tehlike ve sosyal erişim korunur; ikincil bildirimler güvenli ana ertelenir.
3. Eşya: eski/yeni yan yana, gerçek özellik farkları ve mevcut tak/kilitle/parçala.
4. Thyra: ilk beş dakika tek görev, atlama yolu, ayrıntılar taş ve defterde.
5. Menü: Karakter, Sefer, Sosyal, Ayarlar; her iş tek ortak yüzey, ayrıntılı ayarlar kayıpsız.


### 2a. Savaş sırasında ikincil bildirimler
Normal görev tamamlandı ve haftalık ödül afişleri, hareketli çatışmada değil ortam sakinleşince sırayla gösterilir. Ödül, ses, can/mana, tehlike, beceri ve boss uyarıları değişmez. Ayrıntılı HUD doğrudan yolu korur. Sosyal panel bağımsızdır. Bu alt paket savaş HUD bölümünü tek başına kapatmaz.


### 2b. Mahzende tek sosyal düğme ve tek hedef
Mahzen HUD’unda sosyal düğme simge ve çevrimiçi sayısına iner; tıklama alanı, erişilebilir etiket, arama, filtre ve parti yolu korunur. Kasabadan açık gelen liste mahzene girerken kapanır, elle yine açılır. Ayrıntılı HUD normal görünümü korur. Savaşın mevcut tek boss/elit çubuğu değiştirilmedi; ayrı hedef paneli eklenmedi. Fiziksel telefon provası henüz yok.

### 3a. Çantada takılı ve seçilen eşya
Yüzük dışındaki tanımlanmış ve sınıfa uygun ekipmanlar için iki eşyanın adı ile değişen karakter değerleri tek tabloda: şu an, takınca ve fark. Karşılaştırma oyunun mevcut hesaplayıcısını kullanır, puan tahminini bu görünümde tekrar göstermez. Takılı eşyanın eski ayrıntıları açılabilir; eşyayı kuşanma ve diğer işlemler aynı kalır. Ayrıntılı HUD, yüzük yuvası seçimi ve NPC ekranları mevcut yolu kullanır. Yüzükler ve yeni oyuncu provası bu alt paketin kapsamı dışındadır.

### 2c. Tehlike geldiğinde öncelik
İlk iki mahzende yaklaşan saldırının işareti yayındayken ikincil parıltı ve sıradan eşya yazısı kısılır. Etkileşim alanı, saldırının şekli ve önemli ganimet korunur; sunak, kapı ve sandık mevcut düğmede ayrı şekillerle okunur. Bu alt paket 9cd68f6 ile kapalı web betada yayımlandı.

### 3b. Demircide güvenli toplu satış
Normal, büyülü ve tanımlı nadir satışları artık yalnız uygun, korumasız eşyayı satar. Kilitli, karaktere bağlı veya görev eşyası atlanır; kalanları özetler. Tekli satış/parçalama, fiyat, ayarlar ve otomatik kuşanma değişmez. Masaüstü Şövalye ve dokunmatik Cadı yerel senaryolarında eski kayıp yeniden üretildi; koruma, altın tutarı ve tekrar satış karşılaştırıldı.

### 4a. İlk Mahzen: tek Thyra yönlendirmesi
Thyra, can yarının altına düşünce ve elde iksir varsa mevcut hedef kartını bir kere iksir çağrısına çevirir. O sırada Thyra'nın düşman yön oku ve rehberin minimap hedefi gösterilmez; bağımsız navigasyon ve tehlike işaretleri kalır. Can toparlanınca veya iksir bitince aynı görev geri gelir. Geç düğmesi, gerçek vuruş şartı, sağlık eşiği, iksir kullanımı ve diğer panellerin önceliği korunur. Ölçüm, yerel masaüstü Şövalye ve dokunmatik Cadı Türkçe/İngilizce tarayıcı senaryolarıdır; fiziksel cihaz ölçümü değildir.

### 4b. Dinlenme defterinde ayrıntılar isteğe bağlı
İpuçları sekmesinde güvenli oda ve iniş güzergâhı, mevcut dönüş eylemi ve temel ipuçları yerinde kalır. Uzun Bölge kuralları ve Sistemler listeleri ayrı açılır başlıklarla okunur, hiçbir satır silinmez. Açılan başlık aynı sekme yeniden çizildiğinde açık kalır; Ayrıntılı HUD eski düz listeyi korur. Mahzen 4’te gerçek Dinlenme Taşı’ndan masaüstü Şövalye ve dokunmatik Cadı ile menü, metinler ve Kalk düğmesi karşılaştırıldı.

### 5a. Ortak menü araması
Kompakt ortak menüde açılabilen sonuçlar önce, tam eşleşen başlıklar bunların başında gelir; mevcut tetikleyiciler ve kilitler aynı kalır. Arama yalnız bir tuşla temizlenir. Geri dönüldüğünde sonuç görünümü korunur; Ayrıntılı HUD eski menüyü kullanır. Türkçe masaüstü ve İngilizce dokunmatik Chromium’da şehir ve mahzen sonuçları, Ayarlar’a gerçek giriş ve Geri ile dönüş doğrulandı.

### Kül Kuyusu: Mahzen seç
Kor Cephesi’nin görsel dili korunur. Kat numarası 18 px, tıklama/dokunma kartı en az 44 px, açık/kilitli/seçili ayrımı metin ve kontrastla birlikte gösterilir. Dar ekranda kartlar yatay sıkıştırılmak yerine satıra döner. 640×360 ve 851×393 Android Chromium emülasyonu ile 1180×680 masaüstünde gerçek kademe seçimi ve Mahzen 5 inişi, kilitli bölge, 24 kademe ve yerli kontrol noktaları doğrulandı. Fiziksel cihaz ölçümü değildir.

### Yükleme: 50 artbook/viki kartı
Kapalı web betada 30 mevcut artbook ve 20 arşiv viki görseli, bölge/ilerleme/sürpriz sınırlarına göre seçilir. Kart başına en çok bir isteğe çıkılır; kronik ve güvenli gerçek ipucu dönüşümlü. Hafif ölçek animasyonu düşük grafik ve azaltılmış hareket ayarında yok. Görsel gelmezse arka degrade ve yazı kalır, oyun bekletilmez. Kart var olan garantiyle bölge kurulumu, hazırlık ve ilk gerçek çizimin üstünü örter; süreler, hasar ve girdi koruması değişmez. Mobil Chromium’da dört gerçek giriş/dönüş, 404 ve düşük ayar denendi. Açık demo veya fiziksel FPS ölçümü değildir.
