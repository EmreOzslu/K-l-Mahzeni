# Ashbelow • Oyuncu deneyimi karşılaştırması

**30 oyun, 34 birincil kaynak, iki sınıf ve ilk beş mahzen için deneme planı**

**Öncelik:** Oyuncu yeni zırhı taktığı anda üç soruya yanıt almalı: *Doğru parça mı? Üzerimde neresi değişti? Dövüşte bana ne kazandırdı?* Kül Şövalyesi’nin göğüslüğü değişirken boş başlığa miğfer eklenmiş gibi görünüyorsa, fazladan parıltı bu güven kaybını gidermez.

Bu bölüm, stüdyoların açıklamalarını, resmî kılavuzları ve belirtilen sürümlerin yama notlarını inceler. Referans oyunlar karşılıklı oynanmadı. Öneriler Ashbelow’da doğrulanmış hata, yayımlanmış özellik veya başarı puanı değildir. Hedefler burada tanımlanmıştır; başka oyunlara atfedilen ölçümler değildir.

## Önce hangi sorunu çözmeli?

1. **P0 • Kimlik ve sonuç.** Şövalye ve Cadı için birer boş başlıkla başla. Çantayı, kuşanılanı, demirciyi ve dünyadaki modeli aynı eşya kaydına kadar izle. Göğüslüğü A → B → çıkar → A sırasıyla değiştir, ardından başlık takıp tekrarla. Değerler sadece ilgili kaynaklardan bir kez hesaplanmalı. Yuva dışındaki değişiklikler ancak açıkça tanımlanmış set etkisiyse geçerli. Başlıksız durumda zırh tek başına miğfer yaratmamalı.
2. **P0 • Eski görsel mi, yanlış eşya mı?** Blender bir üretim aracı, Three.js bir görüntüleme kütüphanesi. İkisi birlikte kullanılabilir. Asıl soru, aynı yuva için iki ayrı görünümün aynı anda etkin olup olmadığı. Yavaş yüklemede A dosyası B’den sonra gelirse seçili B’yi değiştirememeli. Bir yuva birden fazla alt parça içerebilir. Tek bir görünüm sahibi olmalı. Gerçek PNG’nin açılması, çizilen hücre ve model eşlemesi ayrı kontrol edilmeli. Başarısız dosya yüklemesi ile yanlış istatistiği aynı hata kabul etme.
3. **P1 • Dikkat sırası.** [Diablo IV’ün efekt günlüğünde](https://news.blizzard.com/en-us/article/23746639/diablo-iv-quarterly-updatedecember-2021) ölümcül saldırı, efsanevi eşyanın gösterisinden önce gelir. Ashbelow’da aynı anda muhafız hücumu, Cadı büyüsü, iksir uyarısı ve eşya düşüşü varsa kaçış alanı okunmalı. [FFXIV’ün ayrı efekt ayarları](https://na.finalfantasyxiv.com/uiguide/faq/faq-other/setting_bteffect.html) örneğinden hareketle önce dekoru ve varsa müttefik efektlerini azalt. Hasar zamanlamasıyla oyuncu girdisini değiştirme.
4. **P1 • Aynı dünya, iki farklı karar.** [Path of Exile 2 geliştiricileri](https://blog.playstation.com/2024/05/30/path-of-exile-2-is-coming-to-ps5-couch-co-op-and-cross-play-confirmed) farklı karşılaşmalarda öğrenilecek ayrı mekanikler tasarladıklarını anlatıyor. Beş katta aynı düşmanın sayısını çoğaltmak yerine her katta bir karar öğret. [Diablo Immortal’ın PC uyarlamasındaki](https://news.blizzard.com/en-us/article/23797159/making-diablo-immortal-for-pc?blzcmp=blizzard-news) gibi ekran boyutundan önce giriş biçimini düşün. Telefonda ikinci parmakla kaçıp PC’de fareyle hedef seçerken verilen karar aynı kalmalı.

## İki karakter, beş kat: tasarım deneyi

Bunlar denenecek sahnelerdir. Bir sahne mevcut sürümde yoksa “tasarım önerisi” diye işaretle; testten geçmiş sayma.

| Mahzen | Kül Şövalyesi | Fırtına Cadısı | Oyuncuya sorulacak soru |
|---|---|---|---|
| 1 · Açığı gör | İlk yaratığın savuruşunu bekle, yüklenip karşılık ver. | Geri çık, menzili koru, açığı uzaktan değerlendir. | “Bir dahaki sefer ne zaman vuracaksın?” |
| 2 · Külü oku | Siper arkasından çıkıp düşmanı akışa çek. | Akışın güvenli tarafına geç, düşmanı doğru hatta tut. | “Siper neden işe yaradı?” |
| 3 · Bedel seç | Ek ödül için muhafızla yüzleşmeden önce can ve iksirini tart. | Ek ödül ile kaçış alanı ve kaynak maliyetini karşılaştır. | “Kolay yolu seçseydin neden vazgeçmiş olurdun?” |
| 4 · Rotanı kur | Güvenli dinlenme mi, dar kestirme mi? Kapıda iki yolu ayırt et. | Kavisli görüş hattında menzil üstünlüğünü ne zaman kaybettiğini gör. | “Seçmediğin yol nereye gidiyordu?” |
| 5 · Ustalığı göster | Önce siper, sonra hazırlığı oku, açığı ağır vuruşla değerlendir. | Konum değiştir, ikinci evreyi tanı, büyük büyüyü doğru ana sakla. | “Neden kazandın veya öldün? Tekrarında neyi değiştirirsin?” |

## Ölçüm ve kanıt

- **20 puan işlev:** eşya etkisi ve kayıt 8, tek görünüm ve PNG 6, kontrol veya ilerleme kesintisi 6. Kayıt kaybı, ilerleyememe ya da yanlış takılan eşya varsa toplam puana rağmen yayın engeli yaz.
- **80 puan deneyim:** çatışmanın ritmi ve tepki 20, iki sınıfın hareket ve sanat kimliği 15, ganimet sevincinin ve ödünleşmenin anlaşılması 15, ekranın ve parmak alanının açıklığı 15, beş katın ayırt edilmesi ve tekrar isteği 15.
- Her alt başlıkta 0 = engelliyor, 1 = sık bozuluyor, 2 = öğrenince çalışıyor, 3 = ilk görüşte anlaşılır, 4 = çatışma baskısında da tutarlı. **Katkı = ağırlık × not / 4.** Gözlenmeyene sıfır veya tam puan verme. Örneğin 60 puanlık alan gözlenmişse 100’e büyütmeden *gözlenen puan / 60, kalan 40 ölçülmedi* diye yaz.
- İki sınıf × beş kat × iki giriş biçimi = 20 hücre. Bir hücreye “oynandı” demek için giriş, hareket, çatışma, ödül ve çıkış kanıtı gerekir. Katı doğrudan açmak yalnız sahne denetimidir. Tarayıcının mobil görünümü fiziksel telefon deneyi sayılmaz. Oyuncunun keyif aldığı ya da çözümü sezdiği sonucunu otomasyon tek başına veremez.
- Her bulguda **sürüm, kat, sınıf, cihaz/giriş, adımlar, görülen, beklenen, kanıt, öneri, tekrar deneme sonucu** bulunmalı. Vuruş için hazırlık, temas ve toparlanma anını birlikte sakla. Düşük kare hızında sorun varsa aynı sahnenin kare sürelerini bildir; başka donanımın performansına genelleme.

## Karşılaştırma defteri

Her satırdaki ilk bağlantı, ikinci sütunda anlatılan uygulamanın kaynağıdır. Son sütun Ashbelow için bağımsız bir tasarım önerisi veya kabul denemesidir.

### Eşyayı seçince ne değişti?

| # · Resmî kaynak | Belgelenen yaklaşım | Ashbelow’da denenecek karşılık |
|---|---|---|
| 1 · [Diablo IV](https://news.blizzard.com/en-us/article/23308274/diablo-iv-quarterly-updatefebruary-2020) | Blizzard geliştirme aşamasında küçük boyda okunmayan boyalı ikonlara çözüm olarak modeli referans almayı denedi. Nadirlik için zemini sadeleştirip çerçeveye ikinci bir ipucu ekledi. | Yeni PNG’yi koru. Örneğin miğferin boynuz kıvrımı veya asanın rün boşluğu en küçük hücrede de modelle eşleşsin. Nadirlik çerçevesini kapatıp aynı eşyayı üç benzer seçenek arasından buldur. |
| 2 · [Final Fantasy XIV](https://na.finalfantasyxiv.com/uiguide/equipment/equipment-compare/equipment_compare.html) | Çantada, satıcıda ve pazarda takılı eşya ile yan yana karşılaştırma var. Fare ve kumanda için giriş ayrı. | Aynı parçayı çantadan ve demirciden karşılaştır. Telefonda tek kartta önce değişen iki değer, PC’de iki sütun. Seçilen yuva ve sonuç birebir uyuşmalı. |
| 3 · [UNDECEMBER](https://guide.floor.line.games/UD/en_US/detail/1166866724000900116) | Çantaya simgeden veya I ile erişiliyor. Favoriler ve ayrıştırma filtresi aynı sistemde. | Menüde çanta açıldıktan sonra parçayı seç, incele ve geri dön. Görünüm, kaydırma ve seçim korunmalı. Bir panel kapatmak sonraki işlemi onaylamamalı. |
| 4 · [Genshin Impact](https://genshin.hoyoverse.com/m/en/news/detail/6638) | Takılmış ekipmanda kullanan karakterin görseli bulunuyor. Kilitli parça geliştirmede malzeme olamıyor. | Bir parçanın kuşanıldığını yalnız çerçeve rengiyle değil, küçük bir yuva işaretiyle göster. Toplu satış önizlemesinde takılı veya korunan parça sayısı sıfır olmalı. |
| 5 · [Black Desert Mobile](https://www.world.blackdesertm.com/Ocean/News/Detail?boardNo=2360) | Oyuncular toplam savaş güçlerinin bileşenlerini karşılaştırabiliyor. | Asanın hasarı artarken mana avantajını kaybeden Cadı’ya yalnız yeşil ok gösterme. Bir artı ve bir kayıp aynı anda, doğru birimlerle okunmalı. |
| 6 · [Lost Ark](https://www.playlostark.com/en-us/news/articles/release-notes-sept?tag=release-notes) | Trixion eğitim merkezinde ekipmanla ilişkili taşlar, beceriler ve savaş nitelikleri değiştirilebiliyor. | Aynı deneme düşmanına aynı beceriyi eşya öncesi ve sonrası uygula. Kritik, geçici güçler ve rastgelelik sabitken sonuç oyun hesabına uysun. Eğitim, kayda ödül yazmasın. |

### Dövüşte önce neye bakmalı?

| # · Resmî kaynak | Belgelenen yaklaşım | Ashbelow’da denenecek karşılık |
|---|---|---|
| 7 · [Path of Exile 2](https://pathofexile2.com/community/post/683/comment/1453) | 1.0.0 notlarında ölüm özeti, duraklamada eşya ve durum inceleme, oyun içinde giriş düzeni değiştirme yer alıyor. | Öldüğünde kaynak, son isabet ve uygulanabilir bir karşılık göster. Duraklama yoksa çevrimiçi ekran öyleymiş gibi davranmasın. Telefonda açıklamalar fareyle üzerine gelmeye bağlı kalmasın. |
| 8 · [League of Legends](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/) | Riot yönü belli eden silüet, görsel önem sırası ve efektin gerçek etki alanına uymasını tasarım ölçütü sayıyor. | Tüm ışıltıyı geçici olarak kapatıp aynı açıdaki iki sınıfı karşılaştır. Şövalye ağırlık aktarımından, Cadı hazırlık hareketinden tanınmalı. Sınırdaki isabeti tek kare değil, temas anı üzerinden denetle. |
| 9 · [Monster Hunter Wilds](https://blog.playstation.com/2024/06/13/monster-hunter-wilds-interview-how-capcom-is-evolving-its-apex-franchise/) | Capcom, odak modunda yaraların belirginleştiğini ve özel saldırılarla hedeflenebildiğini anlatıyor. | Muhafızın açık verdiği anı hedefin kendi duruşuyla belirt. İşaret hasar penceresinden önce yanmamalı, kapanınca kalmamalı. |
| 10 · [Returnal](https://blog.playstation.com/2021/05/11/unpacking-returnals-ux-design-gameplay-first-ui-retro-futuristic-tech-and-accessibility/) | Housemarque kritik canı gösterge, oyuncu animasyonu, ses ve dokunsal geri bildirimle duyuruyor. | Tek bir kısa nabız ve can çizgisinde şekil değişimi dene. Müzik kapalıyken de tehlike okunmalı. Eşik çevresinde küçük iyileşmeler alarmı durmadan yeniden başlatmamalı. |
| 11 · [Warframe · Android](https://forums.warframe.com/topic/1509599-android-update-43-jade-shadows-constellations/) | Ölümcül süreli hasar, rengi değiştirilebilir bir can çubuğu dış çizgisiyle ayrılıyor. | Eğer kalan yanma hasarı güvenle hesaplanıyorsa kritik bölümü küçük taramayla göster. Tedavi veya arındırma geldiğinde eski uyarı kalmasın. |
| 12 · [God of War Ragnarök](https://www.playstation.com/en-ae/games/god-of-war-ragnarok/accessibility/) | Ses işaretlerini tek tek dinleme ve ekran dışı tehlikenin yönünü gösterme seçenekleri var. | Dinlenme taşında yaklaşan hücum ile nadir düşüş sesini ayrı dinlet. Ekran dışı tehlike yönü kamera döndüğünde doğru tarafa geçsin, sıradan isabetlerde belirmesin. |

### Telefon ile PC’de aynı niyet, farklı kontrol

| # · Resmî kaynak | Belgelenen yaklaşım | Ashbelow’da denenecek karşılık |
|---|---|---|
| 13 · [Diablo Immortal](https://news.blizzard.com/en-us/article/23805083/making-a-game-for-everyonediablo-immortals-accessibility-features) | Beceri tuşlarının konumu mobilde ayarlanabiliyor. Blizzard PC’ye geçişte HUD’ı ayrıca küçülttü. | Telefonda görünür simgeyi dokunma alanından ayır. PC’de harita ve komutları daha sıkı yerleştir. Aynı anda hareket + atılım + etkileşim denerken komşu düğme tetiklenmemeli. |
| 14 · [Albion Online](https://albiononline.com/news/season-9-patch-is-here) | İlk mobil kontrol düzeninde hareket kolu ilk dokunuşa yerleşiyor, saldırılarda otomatik hedef var. | Sol parmak hareketi sürdürürken sağ parmak beceriyi yöneltsin. Sağ parmağı kaldırmak solu durdurmamalı. Arka plana alıp dönünce iki komut da takılı kalmamalı. |
| 15 · [League of Legends: Wild Rift](https://wildrift.leagueoflegends.com/en-gb/news/game-updates/wild-rift-patch-notes-5-0/) | HUD, strateji paneli ve mağaza saydamlığı ile hedef işareti görünümü ayrı ayarlanabiliyor. | Hareket ederken ikincil rozetleri soldur. İksir, kritik can ve hazır beceri okunur kalsın. Çekmece kapandığında görünmez katman dokunmayı tutmasın. |
| 16 · [Diablo II: Resurrected](https://news.blizzard.com/en-us/article/23722094/bringing-the-original-diablo-ii-experience-to-console) | Kumandada yön ve hedef türüne göre öncelik var. Yeni düşen eşyanın adı kısa süre görünüyor. | Sandık, NPC ve düşman yan yanayken etkileşim en yakın uygun nesneye, saldırı düşmana gitsin. Sandık kapanır kapanmaz ilk yön girdisi kahramanı hareket ettirmeli. |
| 17 · [World of Warcraft](https://worldofwarcraft.blizzard.com/en-us/news/23837944) | Adlandırılabilen HUD düzenleri kaydedilip uzmanlığa göre değişebiliyor. | Saklanan mobil düzeni fare takılınca ezme. Dokunmatik → klavye → dokunmatik geçişinden sonra kişisel tuşlar yerinde, seçili eşya aynı kalmalı. |
| 18 · [Horizon Forbidden West](https://blog.playstation.com/2022/02/10/accessibility-features-in-horizon-forbidden-west/) | Oyuncu bilginin ne zaman görünmesini ayarlayabiliyor. Tuş atama ekranı çakışmaları bildiriyor. | Atılım ve etkileşim alanlarının kesişmesini ayar sırasında fark edilir kıl. Sorunlu tek tuşu geri almak bütün düzeni sıfırlamamalı. |

### Kalabalıkta ne saklanır, ne kalır?

| # · Resmî kaynak | Belgelenen yaklaşım | Ashbelow’da denenecek karşılık |
|---|---|---|
| 19 · [Last Epoch](https://forum.lastepoch.com/t/last-epoch-shattered-omens-patch-notes/80571) | Ganimetin harita simgesi ile zemin ışık sütunu ayrı ayarlanabiliyor. | Tehlikede eşya ışığını azalt, değerli parçanın harita izini sakla. Savaştan sonra aynı nesneye dönülebilmeli, ikinci bir eşya doğmamalı. |
| 20 · [Torchlight: Infinite](https://torchlight.xd.com/us/ep11) | Outlaw duyurusu, filtrede eşya düşüş sesinin özelleştirilebildiğini bildiriyor. | Aynı anda on düşüşte tehlike sesi öncelikli olsun. Ardından en önemli parçaya tek, ayırt edici ton ver. Sıradan sesleri üst üste bindirme. |
| 21 · [Baldur’s Gate 3](https://baldursgate3.game/news/the-final-patch-new-subclasses-photo-mode-and-cross-play_138) | Larian iki oyuncu farklı kattayken kayıt yüklenince çevresel saydamlaşmanın bozulduğu bir vakayı düzeltti. | Kamera ile kahraman arasındaki duvarı aç, arkasındakini koru. Aynı testi kat geçişi, yeniden yükleme ve kamera dönüşünden sonra tekrarla. |
| 22 · [Grim Dawn](https://www.grimdawn.com/guide/items/the-hunt-for-loot/) | Ekranda hangi ganimetin göründüğü filtrelenebiliyor. Keşif de ayrı sandıklarla ödüllendiriliyor. | Değersiz yığınlarda tek etiket kullan, isteyince tümünü göster. Sandığın ipucu bu yığına karışmasın. Filtrenin açılması düşüş oranlarını değiştirmemeli. |
| 23 · [No Rest for the Wicked](https://forum.norestforthewicked.com/t/patch-notes-together-hotfix-8/26065) | Together Hotfix 8, sonraki oturumlar için ana menüde nesne havuzlarının temizlendiğini kaydediyor. | Beş kez kasaba → mahzen → menü döngüsünde zırh, etiket, efekt ve ses sayacını izle. Isınma sonrası her tur büyüme varsa sahibi bırakılmayan öğeyi ayır. |
| 24 · [Zenless Zone Zero](https://zenless.hoyoverse.com/m/en-us/news/163836) | Beceri ekranındaki eğitim bölümü, temel kullanımı gösteren bir beceri rehberi içeriyor. | Her beceriye gerçek karakterle kısa ve isteğe bağlı gösterim bağla. Düşman tepkisi ile gerçek isabet karesi eşleşsin. Kapanınca bekleme süresi, mana ve kayıt değişmesin. |

### Mahzenlerin hatırlanması ve yeniden denenmesi

| # · Resmî kaynak | Belgelenen yaklaşım | Ashbelow’da denenecek karşılık |
|---|---|---|
| 25 · [Ghost of Tsushima](https://www.playstation.com/en-us/editorial/ghost-of-tsushima-beginners-guide/) | Rüzgâr, duman ve çevresel işaretler hedefe yönlendirmede kullanılıyor. | Kuyuda kalıcı ok yerine kısa bir kül akışıyla doğru sokağı belirt. Parçacıkların kapalı olduğu profilde tabelanın şekli aynı yönü göstermeli. |
| 26 · [Elden Ring](https://www.playstation.com/en-us/games/elden-ring/how-to-survive-your-first-few-hours-in-elden-ring/) | Resmî başlangıç rehberi saldırı sonrası açıkları tanımayı ve savunma zamanlamasını daha zayıf düşmanlarda denemeyi öneriyor. | İlk muhafızdan önce gündelik bir düşman aynı hazırlık hareketini göstersin. Acemi, ikinci karşılaşmada neden beklemesi gerektiğini anlatabilmeli. |
| 27 · [Curse of the Dead Gods](https://blog.playstation.com/?p=346485) | Tuzaklar düşmanları da etkiliyor. Karanlık hem keşfi hem çatışmayı değiştiriyor. | İkinci katta siperin kül akışını nasıl kestiğini önce güvenli açıdan göster. İki sınıf da aynı ortamı farklı konumdan kendi avantajına çevirebilmeli. |
| 28 · [Hades](https://www.supergiantgames.com/blog/hades-faq/) | İsteğe bağlı God Mode, ölümlerle birlikte dayanıklılığı artırıyor. | Ashbelow’da önce güç dengesini değiştirmeden dene: aynı saldırıya art arda ölünce oyuncu isterse tek ipucu açsın. Reddettiği ipucu her dirilişte önüne düşmesin. |
| 29 · [Dead Cells](https://dead-cells.com/patchnotes/25) | Eğitim odasında daha önce karşılaşılan düşmanlar ve bölüm sonu düşmanları yeniden denenebiliyor. | Dinlenme taşında görülen muhafız hareketini ödülsüz denet. Henüz girilmeyen mahzendeki rakip görünmemeli ve prova ilk zaferi tüketmemeli. |
| 30 · [Diablo III](https://news.blizzard.com/en-us/article/21353255/welcome-to-challenge-rifts) | Challenge Rift haftalık bir oyuncu koşusunun karakter ve bölüm koşullarını temel alıyor. | Sürüm karşılaştırması için iki ayrı başlangıç kaydı ve aynı oda dizisini sakla. Aynı sınıfın iki sürümünü eşit koşullarda karşılaştır, iki sınıfın farklı oynanışını zorla eşitleme. |
