# Sürüm Notları

Bu dosya `tools/build.py` tarafından `src/js/cekirdek/27_v103.js` içindeki oyun içi notlardan üretilir; elle düzenleme. Daha eskisi git geçmişinde.

## Kapalı Beta 1 · Derinliğin Bedeli

- **İniş sözleşmesi ⛨**: kalede menünün yanındaki çipten inişe bir sözleşme bağla. Konsey senedi keseyi ×1,5 büyütür, aşağıyı da sertleştirir; Kapakçı mührü keseyi ×2,2 yapar, ama o inişte ölürsen bulduğun eşyaların yarısı küle döner. Kaleye dönünce sözleşme kapanır.
- **Sigvald'ın izi ◆**: Otuz Yedi Sigvald inerken duvarlara işaret bırakmış. 5. kattan 35. kata yedi taş, 37. katta son kampı. 38. kata inen ilk kişi olursan kale seni konuşur. Menü → Macera → Sigvald'ın izi.
- **Kusursuz kaçış ϟ**: taklanın ilk anında sıyrılırsan zaman bir an yavaşlar, takla beklemesi sıfırlanır ve sonraki vuruşun 1,6× garanti kritik karşı vuruş olur.
- **Kırılma ✺**: elit, patron ve lordlarda vuruşların denge çubuğunu doldurur; dolunca sersemler ve kısa süre fazladan hasar alır. Her kırılmada bir sonraki zorlaşır.
- **Kale Defteri ❧**: menü tek defter. Üstte "Son açtıkların", telefonda kompakt kartlar, aramada açıklamalar.
- **İlk 15 dakika ♰**: açılış pencereleri sıraya girdi (aynı anda tek kart), dövüş sırasında pencere açılmaz; Geç ikinci basışta turu bitirir. Günlük Mühür seçim ve ölüm ekranının üstüne binmez.
- **Yükseliş merkezi ✦**: güç ilerlemesi tek yerde (pasif ağaç, yollar, yeminler, paragon, kodeks, beceri dalları).
- **Daha geniş mahzenler ♜**: dar katlar genişledi, Kemik Labirenti salonlara dönüştü; lord kapısı ve muhafız arenası portalla çakışmıyor.
- **Daha akıllı düşman ♞**: saldırı sırası, çember, kaçınma, vur-çekil, yaralıyken geri çekilme; üç vuruş stili.
- **Ekonomi ¤**: daha cimri ganimet ve satış; kese ve sözleşme daha anlamlı.
- **Düzeltmeler ⚒**: İkinci Nefes süresi dolup ölünce kese yanmıyor, sınav başarısız sayılmıyordu (düzeldi). Bölüm açılma hatası, mobil HUD çakışmaları ve panel ✕ düğmeleri düzeltildi.

## Alfa 1.5 · Sağlam Bağ

- **Arena düzeltildi ⚔**: Zincir Arenası'nda bir oyuncunun ekranında üstüne yapışık, durmadan yeniden doğan hayalet "Rakip" düşmanı artık çıkmıyor (oda sahibinin görünmez vuruş vekili ağa gerçek düşman olarak gidiyordu).
- **Kimin vuruşu kimin ⚔**: arkadaşın saldırınca onun kılıç savrulması, sesi ve sarsıntısı artık senin karakterinde oynamıyor; efekt onun yerinde çıkar, uzak vuruş sende oyunu dondurmaz (zindan ve arena).
- **Ağ akıcılığı ◍**: gönderen saatiyle zamanlama, ağa göre uyarlanan gecikme, yumuşak eğrili ara konum ve sönümlü öngörü; düşman konumları santimetre hassasiyetinde. Online parti kafes asansörüyle mahzene birlikte iner.
- **İtibar ✪**: 20 unvan, amblem, renk şeması, rakip, mühür, geçmiş ve parti rozetleri; plakada itibar parıltısı. Dünya patronu partide paylaşılır.
- **Canlı dünya ✦**: karakter yaratma vitrini (sürükle-çevir, sınıf duruşu), yeni kamera dili, efsanevi/mitik düşüş imzası, zindan uçurum tabanı; düşmanlara prosedürel gövde, doğuş/darbe/ölüm animasyonları; kale halkı insan silueti ve iş döngüleri.
- **Netlik ⌕**: çözünürlük ekranın kendi yoğunluğuna kadar çıkar, FPS düşerse önce çözünürlük kısılır; masaüstünde 4× MSAA. Ayarlar → Tam çözünürlük.
- **Kumanda ve klavye ⌨**: Share menü çekmecesi, Start → Ayarlar; yazı kutusuna yazarken harf kısayolları panel açmıyor.
- **Performans ϟ**: mobil HUD yerleşimi artık yarım saniyede bir zorunlu yerleşim hesaplatmıyor (periyodik takılma); uzak oyuncu etiketleri, öfke düğmesi ve beceri çubuğu her kare DOM'a yazmıyor.
- **Düzeltmeler**: kullanılan kalıntı/heykel etiketi ekranda donmuyor; ana menü ve karakter değiştirmede kayıt hemen yazılır; kale görev ünlemleri NPC'yi izler.

## Alfa 1.4 · Derinlik ve Meydan Okumalar

- **Kale yaşıyor ⌂**: 71 sakin; her birinin evi, işi ve kale saatine bağlı bir günü var (1 gün = 24 dk). Hamallar rıhtımdan çarşıya sandık taşır, derin işçileri sabah kafesle iner akşam çıkar, akşam Han dolar, gece sokaklar boşalır. Han büyüdü. Sakinlerle konuş: kuyu, kül yağmuru, Sigvald, Kapakçılar, kuyunun tarihi, tellalın günlük haberi.
- **Yeni giriş ⸸**: prolog kalktı. Yeni karakter, kuyunun söylentisini duyup Kül Denizi'nden gemiyle gelen bir yabancı; limanda Rehber Thyra karşılıyor, şehre yürütüp altı binayı renk koduyla tanıtıyor (neyi nereden alırsın). Her an Geç ».
- **Kül Kuyusu ⛓**: kalenin ortasında derin bir sondaj kuyusu; mahzene artık kafes asansörle inip çıkıyorsun. Çevresinde içine girilen altı bina: Han, Demirhane, Simyahane, Mühürhane, Çarşı, Talimhane. Ustalar içeride işinin başında; yanlarına gelince seni karşılıyorlar.
- **İlk adımlar sade ⟡**: yeni karakterde sistemler seviye ilerledikçe tek tek açılır (Sv 2–20); her açılışta kısa bir tanıtım kartı nerede olduğunu ve ne işe yaradığını söyler. Ayarlar → kapatılabilir.
- **Yol kuralları ⚙** · 48 yükseliş yolunun her biri artık oynayışını değiştiren bir kural getirir: Kan Rahibi canla büyü yapar, Gölge Gezgini taklada görünmez olur ve ilk vuruşu kesin kritiktir, Bariyer İlahı emdiği hasarı bir sonraki vuruşuna ekler, Kudret İlahı kritik yapamaz ama her vuruşu ağırdır… İlahlık, ilk yolun kuralının üstüne ikincisini ekler. Kurallar seçim kartında ve Yükseliş sekmesinde yazar.
- **Kolaylık** · Tek Menü (**B** / ☰): tüm paneller 4 başlıkta, aramalı; geri düğmesi ve sekme hafızası; ayarlarda arama ve tek tip satırlar; panelde Q/E sekme değiştirir; harcanmamış puan rozetleri; mobilde tam ekran panel ve kaydırarak sekme.
- **His** · Beceri basışı kaybolmaz (kısa dokunuş yeter); karakter düşmana gövdesiyle değil başıyla bakar; mobilde görüntü daha net; küçük ekranda yeni karakter yaratma düzeni. "Derinleş ya da çık" kesesi kaldırıldı.
- **Denge** · Ganimet ve altın 30. seviyeye kadar daha kıt, sonra yavaş yavaş açılır; mitik eşya iki kat nadir.
- **Kalabalık ve sarsıntı** · Düşmanlar artık tek noktada üst üste binmiyor, çevrene dağılıp seni sarıyor. Kamera sarsıntısı rastgele titreme yerine pürüzsüz bir darbe gibi; gücü aynı.
- **Derinlik paneli 🜂** · Paragon tahtaları ve glifler, Güç Kodeksi (eşsiz etkiyi parçalayıp sakla), tavlama ve 12 kademeli ustalık, beceri dalları, X ile ikinci silah takımı. 6 yeni eşsiz.
- **Meydan Okumalar 🜄** · Kâbus katları, Çukur, 5 dalgalı sürü savunması, 3 katlık Sınav (Kaos modu), in patronu, Yarık Lordu, şöhret ve hesap geneli heykeller, Kuyu Seli saatleri, atlas pasifi.
- **Zindan yaşıyor** · Katlarda heykel, ritüel sunağı, lanetli sandık, sefer kalıntısı ve kamp; patronlarda %50 ve %22 fazları, savaşa göre değişen müzik.
- **Topluluk 🜁** · Partideki oyuncuya hediye, birlik etiketi, paylaşılabilir yapı kodu, üs baskını, 2 saatte bir uyanan dünya patronu, TURN rölesi ayarı.
- **Okunurluk** · Kodeks 4 başlıkta, kilitli beceriler ayrı satırda, uzun ipuçları katlanır, eşya özelliklerinde T1–T8 kademe rozeti, ölüm ekranında son 5 sn vuruş dökümü, öğretici şeridi ve oturum hedefleri.
- **Performans** · Oyun içi FPS profili (Ayarlar), cihazın kalite seviyesi hatırlanır, efekt tavanı kaliteye bağlı, uzak oyuncu iskeletleri gizlenir; bozuk kayıt otomatik yedekten açılır.

## Alfa 1.3 · Yükseliş Yolları

- **48 yükseliş yolu** · Her sınıfa 6 yol: 50. seviyede iki yoldan birini seçersin, 100. seviyede seçtiğin yolun iki ilahlığından biri seni bekler. Seçim, sinematik bir yol ayrımı anıyla gelir.
- **Yol becerileri** · Her yolun 3 aşamalı kendi kombo becerisi, her ilahlığın 4 aşamalı ilahi nihai becerisi; temel saldırının son vuruşunda yol renginde bitirici, öldürmelerle tetiklenen yol imzası (fırtına, kan emme, boşluk, kırık cam…).
- **Yol görevleri ve eşyaları** · Her yol ve ilahlık için 3 adımlı görev zinciri; yola özel eşsiz eşya görev ödülü olarak verilir, patronlardan da düşer. İlahlık için önce yol zincirini bitir.
- **Yol görünümü** · Pelerin, omuzluk ve kemer yolun rengine bürünür; ilahta boynuzlu, yol renginde parlayan miğfer, başının üstünde dönen taç ve hâle, çift aura halkası. Arkadaşların online'da da görür.
- **İmza hareketleri** · Kombonun son aşamasında yola özgü beden hareketi: göğe yükselip çakılma, düşmandan düşmana gölge sıçrayışı, havada dönen girdap, kan girdabı, kırık cam dalgaları.
- **Sakin başlangıç** · 1–49. seviyede vuruş efektleri ve sarsıntı daha sade; görkem yol ve ilahlıkla gelir.
- **Gelişim → Yükseliş** · 48 kartlı yol ağacı (temel → 2 yol → 4 ilah, seçilen dal altın), 8 sınıfın önizlemesi, görev ilerlemesi; yol/ilahlık altınla sıfırlanabilir. İngilizce desteği.
- **Performans** · Çizim çağrısı azaltma ve ilk çizim takılması düzeltmesi (FPS17).

## Alfa 1.2 · Ocak, Uber ve Çizim İkonlar

- **Çizim ikonografi** · Tüm eşya, beceri, sınıf amblemi, para, malzeme, görev işareti, patron portresi ve dünya haritası elde çizilmiş görsellerle; eşyalar kademe, türev (Kadim/Kararmış/Külden) ve nadirliğe göre renk alır. Ayarlardan vektör ikonlara dönülebilir.
- **Ocak (üs)** · Açık dünyada kendi üssün: 4 kademeli sur, düzenli depo ve öneriler, hizmetkâr (dolu çantayı eve taşır), muhafız (raporlar, savunur), işçi (çevrimdışı üretir), kaynak toplama.
- **Oyun sonu** · Uber Sunağı (×3 can son patron, garanti mitik) ve haftanın patronu.
- **20 yeni düşman** · Kendi portresi ve özelliğiyle: zehir bulutu, yansıma, çağırma, lanet, ayaz, can çekme… Kodeks → Bestiyer.
- **Dünya haritası (M)** · Kaleden 4 bölgeye tek dokunuşla yolculuk; partiyle açık dünyaya birlikte girme.
- **Kül Fırtınası** · Açık dünyada ara ara fırtına: düşmanlar sertleşir, ganimet ve malzeme ikiye katlanır.
- **Denge** · Bölge sonu ×10 duvarı ve bölge başı çöküşü kalktı; kat zorluğu kesintisiz artar. Para gösterimi %99 sade.
- **His** · Sıradan vuruş sarsıntısı %40 kısa, tam sarsıntı yalnız kritikte; klasik can/mana çubuğu her kontrol modunda; çatılar karakterin önünde %75 saydam.
- **Performans** · Zemin parçalı çizim (üçgen −%50), dekor örnekleme, kat belleği bırakma, WebGL hasar sayıları, nadir çizim çökmesinin kökü düzeldi.
- **Erişilebilirlik** · Yazı ve düğme boyutu, renk körlüğü paleti, flaş azaltma, tuş atama; hesap kurtarma e-postası ve hesap silme.

## Alfa 1.1 · Destansı Patronlar

- **Destansı patron savaşları** · Sinematik giriş (sinema bantları, ağır çekim, isim kartı), 3–4 faz, faz geçişinde takla gerektiren şok halkaları; kademe arttıkça yardımcı çağırma, kül yağmuru ve öfke fazı.
- **Yeni ve yenilenen sınıflar** · Kül Rahibesi artık **Kıyı Mızrakçısı** (uzun mızrak); Zincir Bekçisi kendi zincirli gürz setine kavuştu; yeni sınıf **Ayna Dansçısı** (çift hilal bıçak, yansımalar). Her birine 12 özel beceri, özel animasyonlar ve 5 nihai beceri.
- **Zor başlangıç** · Sv 30'a kadar hasar %60'tan başlar, otomatik Kül Mızrağı ve Tanrı Çağrısı kapalı: düşmanlar artık kendiliğinden ölmez. 15. kata kadar mahzen temposu yarı, 25. kata kadar düşmanlardan eşya düşüşü yarı.
- **Son beş kat** · En zor kademede 246–250. katlarda düşmanlar ×2,6 can, ×1,9 hasar: mitik eşya ve doğru build olmadan geçilmez.
- **Eşya çeşitliliği ×4** · 1.908 taban eşya (Kadim, Kararmış, Külden Dövülme türevleri) ve 328 benzersiz (yankı türevleri).
- **Yön bulma** · Geçit Taşı ve kat çıkışı ışık sütunuyla işaretli, mini haritada nabız atan hedef ve kenar oku; kalede 5 bölge arasında ışınlayan dikili taşlar.
- **Güvenli bölge** · Kalede silah sırta alınır, mahzende ele döner.
- **60 FPS** · Mobilde etiket güncellemesi yarıya indi, patron yağmuru ve co-op dalgaları sınırlı.

## Alfa 1.0.7 · Yaşayan Kale

- **Yaşayan Kül Kalesi** · 30'a kadar canlı aktör: nöbet tutan ve devriye gezen muhafızlar, sandık taşıyan işçiler, ateş başında ısınan sığınmacılar, köpekler (sevebilirsin), atlar, fareler, kuzgunlar. Yanlarından geçerken sana göre konuşurlar. Demirci örse vurur, Simyacı karıştırır, Okültist rün küresine odaklanır; yaklaşınca sana dönerler. Devirdiğin her bölge patronunun sancağı meydanda.
- **3 yeni görev veren** · Sur Komutanı Vardek (seçkin avı), Kör Ozan Edrun (lord/patron avı, ateş başında lavta çalar), Yaralı İzci Myrwen (keşif). Başlarında ! ve ? işaretleri; ödül altın ve nadir eşya.
- **Nihai beceriler** · Süper hareketler artık beceri ağacında: Lv 24, 28, 32, 36 ve 40'ta açılan, yüksek bedelli nihai beceriler. Süper çubuğu ve kol çarkı kalktı.
- **Patron önizlemesi** · Geçit Taşı'nda 25. katlar kehribar, 50. katlar kızıl parlar; dokununca patron kartı ve "Mahzene Gir".
- **Silah tutuşları** · Asa her zaman dik, yay çekilip bırakılır, arbalet iki elle nişan alıp geri teper ve kurulur, iki elli silahlarda sol el sapta. **Ateş Topu** basılı tutulunca şarj olur: 1 sn'de iki kat hasar ve büyük patlama.
- **Kırbaç ve sınıf taklası** · Saldırıda kalça önden döner, dirsek kurulup açılır. Takla sınıfa göre: Şövalye omuz atılması, Cadı faz süzülmesi, Rahip gölge süzülmesi, Arbaletçi kayma, Avcı perende.
- **Çarpışma** · Heykel, tabut, örs, mobilya ve fıçılar artık katı; duvar arkasındaki düşmana yakın dövüş geçmez. Hiçbir dekor yolunu kesemez (her katta otomatik denetim).
- **Görüntü bozulması** · Sekme değiştirip dönünce görüntünün her seferinde biraz daha bulanıklaşması düzeldi; kalite geçici düşüşten sonra kendini toparlar.
- **Online** · Daha doğru ping, uzak oyuncular daha az gecikmeli (sabit 110 ms yerine bağlantına göre), arenada 30 Hz, kısa kopmalarda partiden düşmeme, P2P/RÖLE göstergesi, taklaya karşı adil PvP vuruşu.
- **Ses ayarı** · Ayarlar'da ayrı Müzik ve Efekt kaydırıcıları; varsayılan müzik %60, efektler %80.
- **Co-op etkinlikleri** · Lanetli Sunak (çemberde kalan oyuncu sayısıyla hızlanan savunma) ve Kuyu Yarığı (30 sn gölge akını); partide yakındaki her üye +%15 tecrübe. Oda sahibi ayrılırsa en küçük numaralı oyuncu odayı devralır.
- **Açık dünya** · Kaleden 4 yöne kapı: Kuzey/Kurşun Dağları, Doğu/Yanık Topraklar, Batı/Kurumuş Ovalar, Güney/Yel Bozkırı; her dünyada Büyük Mahzen girişi.
- **Talim Alanı** · Üç kukla, canlı DPS sayacı ve ganimetsiz patron provası.
- **Grafik ve ses** · 8× doku filtreleme, masaüstünde FXAA kenar yumuşatma; yay, arbalet, görev, kapı, köpek, kuzgun ve at sesleri; şarj pozu ve nihai beceriler online görünür.
- **Seviye eğrisi ve İlah kapısı** · Sv 20'den sonra seviye kademeli zorlaşır, 80'den sonra ciddi biçimde. Sv 100'den İlah'a geçmek için en zor kademede (IV · İşkence) Kemik Katedrali'nin 50. kat patronunu yenmelisin.
- **Arazi gölgeleri** · Basamak diplerinde gölge, kenarlarda taş kenarlık, uçlarda incelen uzuvlar.
- **Prolog** · Yeni karakterler İskele Yolu geçidinde başlar: ilk dövüş, ağır düşmana takla, kale kapısı. İstersen atlayabilirsin.
- **Engebeli arazi** · Zindanlarda yükseltilmiş odalar, tapınak platformları ve koridorlara inen taş basamaklar; karakterler, düşmanlar, ganimet ve uyarı halkaları zemine oturur.
- **Kumanda donması düzeldi** · R1 ya da başka bir tuşu basılı tutup çubuğa dokunmayınca birkaç saniye sonra kumandanın tamamen kilitlenmesi giderildi.
- **Arena** · Rakibin üstünde beliren yapışık zombi gitti; görünmez pencere yüzünden oyunun duraklatılmış kalması düzeldi.
- **Bildirimler ve toplanma işareti** · Mitik düşüş, patron uyanışı ve düşen arkadaş üstte ayrı şeritte, sesli; partide G / D-pad sol / ⬥ ile toplanma işareti koy, ekran dışındaysa kenarda ok çıkar.
- **Işık** · Bölge geçişlerinde ışık ve sis 1,5 sn yumuşakça değişir; meşale sıcak kor, zindan soğuk ay ışığı.
- **Dikey ekran** · Büyük küreler yerine üstte ince can/kaynak şeridi, küçük harita: oyun alanı genişledi.
- **Android TV** · TV başlatıcısında görünür; TV'de 720p keskin profil, dokunmatik düğmeler kapalı.
- **Sade erken efektler** · Düşük seviyede efektler sade ve koyu, güçlendikçe görkemli (Ayarlar → Efekt yoğunluğu). Panel açıkken mobil düğmeler artık titremez. iPad/iPhone'da müzik ilk dokunuşta başlar.

## Alfa 1.0.6 · İnsansı iskelet

- **Diz ve dirsek** · Bacaklar artık uyluk → diz → baldır+çizme, kollar omuz → dirsek → ön kol+eldiven olarak iki parçalı; eklemlerde zırhlı kapak. "Kule/tek parça figür" görünümü gitti. Eski sistemlerin kullandığı tüm parça adları korundu.
- **İnsansı koşu** · Salınım fazında diz 45–65° bükülür, bekleyişte hafif kırık; dirsekler ritmik bükülü sallanır; kalça ve göğüs zıt döner (kontrapost), gövde öne eğilir, dönüşte viraja yatar; bükük dizle ayak zemine oturur.
- **Yumuşak geçişler** · Tüm eklemler hedef açıya sönümlü yayla gider: bekleme/koşu/saldırı/takla arasında küt sıçrama yok; saldırıda harmanlama hızlanır, kırbaç etkisi kalır.
- **Canlı bekleme ve sınıf duruşları** · Nefes, omuz mikro hareketi, etrafı süzen baş. Şövalye ağır gard, Cadı asayı/küreyi dengeli tutar, Avcı alçak çevik, Rahip tırpanı omzunda, Arbaletçi nişan hattında.
- **3'lü kombo** · Temel saldırı 0,9 sn içinde tekrarlanınca: sağ kesik → sol ters kesik → ağır çapraz bitirici. Koşarken atış/büyüde bacaklar koşu yönünde kalır, üst gövde hedefe döner.
- **Yırtmaçlı cübbe** · Cadı, Rahip ve Rahibe cübbesi tek parça koni değil: ön, arka, sol, sağ 4 sarkan panel, aralarında yürüyüş yırtmaçları. Bacak itme çözücüsü öne adımda ön paneli, geriye adımda arka paneli bacağın 8° ötesine iter: ayak artık kumaştan dışarı fırlamaz.
- **Kumaş fiziği** · Etek panelleri ve pelerin yay-sönümleyiciyle sallanır: koşunca geriye savrulur, alt kısım gecikmeli takip eder, hızlı dönüşte ters yöne savrulur, dururken hafif esinti, sıçrayınca aşağı çekilip inince havalanır; pelerin sırta asla girmez. Uzaktaki karakterlerde kumaş 20 Hz.
- **Dikey kamera %24 daha uzak**.
- **Kodeks → Formüller** · Zırhın darbe büyüklüğüne göre azalan etkisi (senin zırhınla örnek tablo), direnç, kaçınma şansı, enerji kalkanı, hasar çarpanları, durum etkileri ve diyar kuralları.

## Alfa 1.0.5 · Akış ve cila

- **Girdi tamponu** · Animasyonun ya da takla beklemesinin son 140 ms'sinde bastığın takla/beceri kaybolmaz, izin verilen ilk anda çıkar; takla her zaman önceliklidir.
- **Akış temposu** · Art arda kesişte 3,5 sn +%12 hareket hızı; çevrende düşman kalmayınca 3 sn sonra +%18 "savaş dışı tempo".
- **Adil zafer** · Patron ya da Kat Lordu öldüğü an sahnedeki düşman mermileri ve zemin tehlikeleri silinir, 1 sn dokunulmazlık: zafer anında ucuz ölüm yok.
- **Patron arenası** · Kamera arenada %12 geniş: tüm saldırılar aynı kadrajda okunur.
- **Ses miksajı** · Aynı ses aynı anda en fazla 3 kez; kritik, nadir düşüş, faz ve kükremede müzik 250 ms hafifçe çekilir.
- **Devasa kat geçişleri** · Kısımlar arası kapıya meşaleli taş kemer.
- **Ölüm kaydı** · "Panoya kopyala" düğmesi.
- **Bakım** · Otomatik kalite kontrol (3 görünüm, hata + HUD çakışma testi), CSS ve yinelenen tanım denetimi, sürüm notları tek kaynaktan.

## Alfa 1.0.4 · Performans

- **13,5 MB → 2,8 MB** · Oyun dosyası artık sesleri ve müzikleri içinde taşımıyor: 376 ses ayrı dosya olarak arka planda, önce vuruş/arayüz sesleri, sonra diğerleri kademeli yükleniyor. Açılış ve Android WebView belleği belirgin hafifledi; ilk birkaç saniye bazı sesler yedek sentezle çalabilir. Müzik ikinci kez gömülmüyor, dosyadan akıyor.
- **Önbellek** · Ses, doku ve modeller ilk indirmeden sonra cihazda kalır: ikinci açılış anlık. Oyunun kendisi her açılışta en yeni sürümü çeker.
- **Android profili** · APK artık her cihaza zorla Yüksek grafik vermiyor: 6 GB+ bellek ve 8+ çekirdekte Yüksek, diğerlerinde Orta başlar (Ayarlar'dan değiştirilebilir). Çözünürlük tavanı mobilde Yüksek 1,35, Orta 1,15; yüksek yoğunluklu ekranda kenar yumuşatma kapalı.
- **Devasa katlar** · Aynı anda canlı düşman tavanı Düşük 90 / Orta 120 / Yüksek 150. Fazlası kaybolmaz: "dalga yedeği" olarak uyur, sen temizledikçe görüş dışında uyanır; katın toplam aksiyonu korunur.
- **Takılma avcılığı** · Dinamik ışıklar her karede yeni nesne üretmiyor. 0,5 sn'de 12'den fazla düşman ölürse parçacıklar kırpılır. 30 sn'lik kare süresi başlangıca göre %35 artarsa (ısınma) ikincil efektler sessizce azaltılır. Arka plana alınınca ses tamamen durur. Mobilde canlı savaş kutularında bulanıklık filtresi yok.
- **Performans katmanı** · F3 ya da Ayarlar: ortalama FPS, %1 düşük, kare ms, çizim çağrısı, üçgen sayısı, profil.

## Alfa 1.0.3 · Karakter estetiği

- **Yetişkin oranlar** · Kahramanların başı %16 küçüldü, bacaklar %14, kollar %7 uzadı, bel inceldi: kutu-oyuncak görünümünden ~7 kafa boylu karanlık fantezi siluetine. Parti arkadaşları da aynı oranla görünür.
- **Sınıf siluetleri** · Uzaktan bile ayırt edilir: Şövalye katmanlı çelik omuzluk ve yaka; Cadı yere uzanan cübbe, altın bordür ve yüksek yaka; Avcı tek omuzdan düşen asimetrik pelerin, sadak ve oklar, çapraz kayış; Rahip uzun kızıl etek, kemik omuzluk ve dikenler; Arbaletçi çapraz mühimmat kayışları, pirinç fişek keseleri ve deri omuzluk.
- **Kenar ışığı** · Yüksek grafik profilinde kahraman zırhına sınıf renginde ince Fresnel kenar ışığı: karanlık zindanda siluet ayrılır, neon gibi parlamaz.
- **Duruş** · Koşarken gövde öne eğilir, keskin dönüşlerde viraj yatması, cübbe adımla salınır.
- **Düşman doğuşu** · Yaratıklar pıt diye belirmez; 300 ms'de toz içinde zeminden yükselir.

## Alfa 1.0.2 · Dikey ekran

- **Dikey oynanış** · Yön kilidi kalktı: telefon dik de yatay da tutulabilir (APK ve web). Ayarlar → Ekran yönü: Otomatik / Yatay kilitle / Dikey kilitle. Dikeyde kamera karakteri ekranın üst-ortasına alır, alttaki başparmak alanı boş kalır. Döndürmede basılı kalan dokunuşlar bırakılır, tuval ve arayüz yeniden kurulur.
- **Tek el modu** · Dikeyde harita sütunundaki 1✕ düğmesi ya da Ayarlar ile açılır: beceri yayı gizlenir, hareket ettikçe en yakın düşmana otomatik saldırır, hazır beceriyi (mana %35 üstündeyse) akıllıca kullanır; takla ve iksirler kalır. Yalnız sen açarsan çalışır.
- **Başparmak yayı** · Ana saldırı sağ altta, 4 beceri 95° yay üzerinde, takla solunda. Can ve mana iksiri birlikte, yayın sol-iç kenarında; haritadan tamamen ayrı. Harita ile yay arasında her zaman 16 px koridor. Düğmelerin görünmez dokunma payı büyüdü. Bekleme süresi son 3 saniyede ondalıklı; mana yetmiyorsa simge koyulaşır, basınca kısa titreşim.
- **Dikey ekranlar** · Başlangıç menüsü tek sütun, karakter yaratma kaydırılabilir tek sütun ve sabit "Maceraya başla". Paneller tam ekran; başlık+Kapat üstte, sekmeler yatay kaydırmalı ikinci satırda. Lütuf/dal kartları alt alta, kayıt slotları 2 sütun, ölüm kaydı ve pasif ağaç bilgi kartı taşmaz. Klavye açılınca yazılan kutu görünür kalır.

## Alfa 1.0.1 · Tokluk ve PvP

- **Vuruş tokluğu** · Her isabette hedefte anlık parlama, sıkışıp uzama ve ağır darbede şok halkası. Silah ağırlığına göre duraksama (hançer/yay hafif, kılıç orta, balta/gürz/tırpan ağır). Üst üste binen duraksamalar 240 ms pencerede sınırlanır, oyun donmaz. Orta yaratıklar 3 vuruşta bir sendeler; zırhlılardan metal kıvılcım çıkar.
- **Element ölümleri** · Soğukla ölen buz parçalarına dağılır, ateşle ölen korlaşıp yere çöker, yıldırımla ölen parlayarak söner. Boss barında 280 ms gecikmeli eriyen hasar izi.
- **Hasar alma** · Darbe yönünü gösteren ince yay, can küresinde sarsıntı, üst gövde irkilmesi (yürüyüş kilitlenmez). Canının %15'inden büyük darbede kısa duraksama, kamera itişi ve tok ses. Enerji kalkanı turkuaz kıvılcımla emer, kırılınca halka ve uyarı. Takla ile savuşturulan darbede "SIYRILDI". Can %30'un altında kalp atışı ve iksir nabzı. Yanma/zehirde ekran sarsılmaz, küre kenarında nabız.
- **Zincir Arenası** · Raunt başında can, mana, kalkan, bekleme süreleri ve iksirler sıfırlanır. Takla dokunulmazlığı ağ paketinde işaretli: o anda gelen vuruş "KAÇTI" olur. Arenada paket hızı 20 Hz, zindanda 12-15 Hz. Üstte ince raunt/skor/rakip can şeridi, maç sonunda hasar/isabet/en yüksek vuruş özeti. Rakibe vurunca zırhlıysa metal kıvılcım, değilse kan; rakip modeli sıkışıp uzar.
- **Arkadaş görünümü** · Görünüm paketi artık birleştirilir (eksik alan eskisini silmez), sırası geç gelse bile atılmaz, ilk paket gelince beklemeden model kurulur. Kat ve arena geçişinde herkes görünümünü yeniden yollar; sahneden kopan model geri takılır. İsim yanında bağlantı noktası (yeşil/sarı/kırmızı).
- **Parti güvenliği** · Oylama kumandada artık LB+RB (kabul) ve LT+RT (red) ile; ilk 600 ms girdi kilitli, 20 sn sonra kendiliğinden iptal. Parti üyeleri aynı noktaya üst üste doğmaz. Patron arenası mühürlendikten sonra gelen misafir içeri alınır. Ağ hataları oyunu durduran kutu yerine köşede söner. Bozuk ağ paketleri yutulur. Açık oda listesi yalnız son 45 sn'de canlı odaları gösterir.

## Alfa 0.9.9 · Diyarlar

- **Her 5 katta yeni diyar** · 250 kat 50 diyara bölündü; harita tipi 5 katta bir değişir: Yıkık Tapınak, Kara Orman, Ölü Şehir, Derin Mağara, Terk Köy, Mezar Galerisi, Sütunlu Manastır, Uçurum Adaları, Demir Dökümhane, Kemik Labirenti, Halka Kuyu, Göbek Sarayı.
- **Devasa katlar** · Her diyarın 5. katı 2-3 kısımdan oluşan dev bir haritadır (ör. Orman → Köy → Tapınak); kısıma girince duyurulur. Haritalar derinleştikçe büyür.
- **Patron mahzenleri** · Patron katları artık devasa: düşmanlarla dolu iki kısımlık bir yaklaşma yolu ve sütunlu, çok daha geniş bir arena.
- **Yeni yapılar** · Köylerde çatılı evler, yıkık evler, kuyu ve ağaç kümeleri; şehirde sokaklar, içine girilen binalar, çeşmeli meydanlar, bahçeler; tapınakta avlu, sütunlu nef, transept, şapeller ve kutsal oda; ormanda kıvrımlı patika, açıklıklar ve gölcükler; mağarada yeraltı gölü ve köprü.
- **Ruh Yoldaşı** · Artık baştan gelmiyor; 1. bölümün 25. katını geçince kazanılır.

## Alfa 0.9.8.5 · Parti

- **Online görüntü** · Arkadaşların artık kendi zırh ve silahlarıyla görünür; eşya değişince model bozulmadan yenilenir. Sırası karışan paketler atılır, saldırılar baştan başa akar, sıçrama ve fırıldak dönüşü yansır, ölen arkadaş yerde yatar. Uzak takla ya da bölge değişiminde bozuk kalan duruş düzeltildi.
- **Parti oylaması** · Kat inişi, Zincir Arenası ve "herkes kaleye" isteğini kim açarsa açsın herkese bildirim gider (ses + titreşim), oyunu durdurmayan üst kart açılır. Herkes kabul ederse birlikte geçilir; biri reddederse iptal.

## Alfa 0.9.8.4

- **Online animasyonlar** · Arkadaşlarının takla, saldırı ve beceri animasyonları artık sende de oynar.

## Alfa 0.9.8.3 · Arena

- **Zincir Arenası** · Skor hatası giderildi; skor ve raunt tek elden (oda sahibi) yönetilir, herkes aynısını görür. 3 sn geri sayım, raunt başına tek sonuç.
- **Tok PvP vuruşu** · Vuranda rakip modeli parlar, kıvılcım, hasar sayısı, kısa duraksama, sarsıntı; vurulan geri itilir, kırmızı parlar, titreşir. Büyük vuruşlar daha sert.

## Alfa 0.9.8.1

- **Paylaşım** · X, Facebook, WhatsApp gibi yerlerde link önizlemesi Kül Yağmurları Sezon 1 görseliyle çıkar.
- **Kumanda** · iPad Safari'de tuş donması düzeltildi.

## Alfa 0.9.8 · Sağlam Online

- **Hata düzeltme** · iPad/Safari'de ses ve tam ekran izin uyarılarının hata kutusu açması bitti; zararsız tarayıcı uyarıları artık gösterilmiyor.
- **Oda oturumu** · Oda kodu kalıcı: uygulama kapanıp açılınca oda sahibi aynı kodla odayı yeniden açar, misafir kendiliğinden yeniden bağlanır; kopmada artan aralıklarla 14 deneme.
- **Açık odalar** · Hesabı olanların odaları parti panelinde listelenir, tek dokunuşla katılınır.
- **Bulut kaydı** · Kapanırken son yükleme garantili gider; oyunda 2 dakikada bir güvenlik yüklemesi.

## Alfa 0.9.7.4

- **Portal** · Işınlanma 2,5 sn sürer (kasabaya da mahzene de); hareket, hasar ya da tekrar basma iptal eder.

## Alfa 0.9.7.3

- **Bildirimler** · Mobilde sağdaki şerit yavaş akar, satırlar ~10 sn kalır ve üstte yumuşakça silinir. Başarım kutuları yatay, ince ve %20 daha saydam.

## Alfa 0.9.7.2

- **Mobil ferahlık** · İnce kenar kızarmaları, küçük ve saydam ipucu/kombo yazıları, tuşların üstüne düşen etiketler soluk, portal tuşu haritanın sağ altında; savaş otomasyonu artık varsayılan kapalı, Ayarlar ya da OTO ile açılır.

## Alfa 0.9.7.1

- **Mobil** · Can/mana küreleri %8 aşağıda, %20 küçük, %35 daha saydam.

## Alfa 0.9.7 · Yerleşim

- **Mobil** · Küreler sol üstte (analog alanı boş), bildirimler harita ile savaş tuşları arasında, çanta/OTO haritanın soluna; yeni sürüm artık önbellekte takılı kalmıyor.

## Alfa 0.9.6 · Mobil Rahatlık

- **Sade mobil HUD** · Can/mana küreleri sol kenarda, alt bar ve flasklar kalktı, çanta harita sütununda; savaş tuşları %60 saydam.
- **Otomatik kuşanma** · Daha iyi eşya gelince kendiliğinden giyilir.
- **20 parçalı savaş otomasyonu** · Temel saldırı, yaklaşma, alan/tek hedef/güçlendirme/çağrı/lanet becerileri, küme nişanı, elit önceliği, işaretli alandan ve kuşatmadan takla, Öfke Kalbi, boss hazırlığı, sandık açma, çanta temizliği. Harita yanındaki OTO düğmesiyle aç/kapat.

## Alfa 0.9.5 · Kontrol Düzeltmesi

- **Dokunmatik** · Android tarayıcıda joystick ve basılı becerilerin kopması/donması düzeltildi; takılı kalan tuşlar için güvenlik ağı (parmak kalkınca, odak kaybında, tam ekran geçişinde her şey bırakılır).

## Alfa 0.9.4 · Üç Tur

- **Performans** · Düşman iskeletleri birleştirildi (~%38 daha az çizim), konum ızgarası, mobilde HUD yarı yük, ucuz bloom, müzik akışı (~170 MB bellek), PWA önbelleği.
- **Eğlence** · Derinleş ya da çık (kese + ganimet çarpanı, ölünce yanar), isimli elitler ve sözleri, boss kartında özel ganimet, Yankı Ruhları (online ölüm notları), Demirci ve Kâhya görev zincirleri, Sefer build vitrini.
- **İçerik** · Davranış mühürleri (rünlere ek, 9 mühür), 20 kural değiştiren eşsiz, İniş Dalları (5 katta bir 3 daldan seçim), yaşayan silah (500/2000/6000 öldürme), bestiary araştırması, mahzen olayları (rehine, tüccar, düello, çöken tavan).
- **Akıcılık** · Animasyon geçişleri, kor gibi yanarak ölüm, kalabalıkta uzaklaşan kamera, sis perdeli mini harita, zemine göre adım sesi, kısaltılmış büyük sayılar.
- **Rahatlık** · Pil modu, hazır profiller, bildirim yoğunluğu, ganimet profilleri, kaldığın yerden devam, Kasaba turu, haritaya dokun-yürü, Hızlı Mahzen.
- **Biyomlar** · Her kat başka bir dünya: 10 biyom, 10 duvar biçimi, uçurumlar ve köprüler, nişler, kürsüler, 12 zemin dokusu, 20 yeni obje, sis/huzme/zincir ve biyoma özel ortam parçacıkları.
- **Kahramanlar** · Zırh ve kıyafetler 8 kat poligon; perçin, yaka, mücevher, toka, dirsek/diz kanatları.
- **Android Chrome** · Tam ekran + yatay kilit, titreşim, seçim/çekip-yenileme kapalı, adres çubuğuna dayanıklı düzen.
- **Kodeks** · Yeni "Eşya Seviyesi" rehberi, canlı örnek tablo.
- **Hesap** · Kullanıcı adı + şifreyle giriş; karakterlerin buluta kaydolur, iPad, telefon ve APK'da aynı kayıt.
- **Yeni başlangıç ve yaratma ekranı** · Sinematik menü, devam kartı, sınıf plakası, sabit "Maceraya başla".
- **Performans** · 60 FPS kilidi, shader ısınması, düşman LOD'u, ertelenmiş kayıt.
- **Denge** · 45. seviyeye kadar mahzenlerde %40 daha az ama %82 daha güçlü düşman; kombolar ve patlamalar 20. seviyeden sonra kademeli açılır (20–35) (tecrübe +%25); 45–65 arası yavaşça normale döner.
- **Geniş mahzenler** · Zindanlar %30 büyük, koridorlar daha geniş, büyük odalarda siper sütunları, daha fazla bağlantı döngüsü.
- **v1.7** · Silah ağırlığı (hafif/orta/ağır), duruş barı ve kırma, ritim bitiricisi, takla saldırısı, elementsel zemin (yanan iz, buz, yüklü göl), savaşa tepki veren müzik, bağlı elit ikilileri, kırılganlık yığını, meydan okuma cezası, silah çarpışması.
- **45 yeni animasyon** · Her sınıfa 15 hareket (balyoz, kasırga, sıçrama darbesi, çapraz kesik, saplama, nara, büyü dokuma, yer yarma, zafer pozu, sendeleme...) ve düşmanlara 15 hareket (kükreme, göğüs dövme, siper, ısırık, kuyruk savurma, sıçrama, büyü, ırkılma, sendeleme, ölüm çırpınması...).
- **Öfke Kalbi** · Hasarla dolar, R ya da kırmızı kalp: 8 sn devleşme. Duvara çarptırma, aşırı öldürme sıçraması, arkadan vuruş +%40, kritik zinciri ve fırtınası, ruh emme, nefes anı, element vuruş sesleri.
- **Düzen** · Sekmeler taşmaz, büyük yazılar üst üste binmez, iksir podları mana küresine çakışmaz.
- **Vuruş hissi 8×** · Yönlü kıvılcım ve kan saçılması, temas halkası, hafif düşmanlarda zıplatan savrulma, ağırlarda sarsılma, geri eğilme, ölümde havaya fırlayıp dönerek düşme, ağırlıklı duraksama, kamera itişi ve yakınlaşma, yakın dövüşte ileri hamle. Ayarlardan ayarlanır.
- **Yenilikçi** · İkinci Nefes (hayalet olup geri dönme), Yankı (geçmiş becerilerin tekrar vurur), Uyum (mahzen tek elemente yaslanmanı öğrenir), Zincir (3 beceri → nova), Kader Zarı (altın bahsi).
- **Ayrıca** · Element reaksiyonları, İntikamcı, Kan Avı, Lanet Sunağı, son vuruş kamerası, saldırı uyarı ikonları, takla gölgeleri, Günlük Mühür, kat özeti, seviye aurası, kritik kesik, akıllı iksir, boss faz kartları.
- **v1.4** · Sürükle-nişan ve iptal bölgesi, çift dokunuşla hedef kilidi, gecikmeli hasar izi, ganimet ışık sütunları, ★ T1 etiketi, kopya eşsiz eritme, çıkış pusulası ve ekran dışı tehdit okları, vuruş sıkışması, dinamik parçacık bütçesi. Zindan ve boss müzikleri, portal girdabı, Boss Mahzeni.
- **Kül Fırtınası** · Zindanlarda aralıklarla kopar; gökten kor yağar, öldürdüklerin Kül Kristali ve fazladan ganimet bırakır.
- **Sezon Yolculuğu** · 10 adım, son adımda mitik eşya ve kalıcı mitik/ilahi şansı. Kristal Takası ile efsanevi sandıklar. Panel: U.
- **Haftalık Sefer** · Herkes aynı zindanda: temizlik, hız, hasar, ölüm → puan. Çevrimiçi tablo; haftanın ilk 3’üne mitik ve efsanevi ödüller.
- **Ganimet yenilendi** · Yerde %70 daha az çöp, daha yüksek kalite; akıllı zar, güçlü mavi eşyalar, tanımlama derdi yok, boss ganimeti halka halka saçılır.
- **Build derinliği** · Efektif Can ve kırılma noktaları, temel saldırı zırh parçalar, kaynak beklemek yok, hız eksenlerinde azalan verim.
- **Üretim Tezgâhı** · Demircide: etikete odaklı yeniden atma, mühürleme, kesin işleme, riskli Yüce Dokunuş, üretim potansiyeli, parıltı (merhamet), canlı olasılık tablosu.
- **Setler, kovalamaca eşyaları, yeminler** · 2–3 parçalık sınıf üstü setler; kuralı büken 3 kovalamaca eşyası ve 60 Kehanet Parçasıyla kesin yol; 4 kilit taşı yemini, eşik ustalıkları; gelişmiş ipucu (kademe, aralık, yerel/küresel).
- **Ölüm kaydı, profiller, komboler** · Son 5 saniyenin ayrıntılı ölüm kaydı ve can grafiği; 2 donanım profili; av odağı; zırh kırığı patlatma kombosu; boss ölünce çemberler silinir; çantada arama; 30. seviyeye kadar ücretsiz pasif sıfırlama.
- **Boss Mahzeni** · Kat Lordları artık ayrı bir mahzende: çıkış odasındaki mühürlü kapıdan girilir. Arenaya adım atınca kapılar mühürlenir, sinematik giriş kartı gelir; boss ölünce mühür kırılır ve portal açılır. Bölge patronları da aynı mühürlü akışla.
- **Su gibi akış** · Girdi tamponu, köşe kaydırma, akış hızı ve savaş dışı tempo, akıllı hedefleme, ileri görüş kamerası, hasar sayısı birleştirme, bekleme süresi parlaması ve ondalık sayaç, titreşim, takip eden joystick, geniş dokunma alanları, mıknatıslı ganimet, performans katmanı (F3) ve ilk açılışta cihaz profili.
- **Akıcılık** · Daha hafif ışıma, Android’de dengeli çözünürlük, ani kalite düşüşleri yok.
- **Bulut Kayıt** · Ayarlar → GitHub ile kayıtların her cihazda.
- **Kâhya Velkren** · 1000 altına odağını seç, bütün buildini o kursun.
- **Ferah ekran** · Bildirimler sağ şeritte, kare etkinlik simgeleri, katlanır günlük görevler.
