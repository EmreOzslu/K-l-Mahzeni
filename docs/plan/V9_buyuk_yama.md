# V9 · Büyük Yama (60 iş, iki oturum)

2026-12-22'de oyun 1, 12, 23 ve 40. katta, menüde ve panellerde dolaşılarak çıkarıldı. **A** işleri: görüntü, his, arayüz, akıcılık. **B** işleri: içerik, sistem, ses, çevrimiçi, kalite.

## Çakışmama kuralı
1. **A oturumu yalnız 680–709, B oturumu yalnız 710–739** numaralı yeni dosyaları açar (`src/js/x/NNN_ad.js`, `src/css/NNN_ad.css`, `tools/tests/adNNN.py`). Bu numaralar `docs/plan/sonek/` içinde ayrıldı; `plan.py sonek` çağırma.
2. Eski dosyaya dokunmak şartsa önce `python3 tools/agent.py al V9-B07 --ajan ADIN --yol YOL`. Kilit alınmadıysa düzenleme yok. "Sahip" sütunundaki eski dosyalar öbür tarafa kapalıdır.
3. Ayrı dal: A `claude/sleepy-euler-yn14sb`, B kendi dalı. `index.html` ve `docs/oto/*` üretilir: birleştirmede elle çözme, `python3 tools/build.py` ile yeniden üret.
4. Not yalnız `docs/plan/not/V9-<kod>.md`. Bu dosyayı ve öbürünün notunu değiştirme.
5. Her iş kapatılabilir bir anahtarla gelir (`?cNNN=0`), testiyle biter, sonra dala gönderilir. **Main'e yalnız Emre onaylayınca** ve tek oturum alır.
6. Başlamadan `tools/kx.py --kisa g` ile bak: parçası varsa yenisini yazma, var olanı derinleştir. Yeni dinamik ışık yok, kare başına `new` ve DOM yazımı yok, çevrimiçi misafirde yetki yok.

## A · Görüntü, his, arayüz, akıcılık (680–709)
Sahip: `671–679`, `620`, `06_world.js` görünüş kısmı (DOT-339 kilidi bitince), `src/style.css`, `#bb/#info/#plate` düzeni.

| Kod | İş | Bitti sayılması için |
|---|---|---|
| V9-A01 | **Duvar tepeleri:** üstten bakışta ekranı kaplayan gri bloklar karanlık siluete iner, yalnız iç kenar ışık alır | 1 ve 12. katta oyuncunun gözü duvara değil odaya gider |
| V9-A02 | **Kaya duvarları:** 20+ katlardaki kırık poligonlar gerçek taş dokusu, damar ve yosun alır | 23 ve 40. katta düz renkli yüz kalmaz |
| V9-A03 | **Boşluk:** oda dışındaki yeşil lekeler ve düz çokgenler yerine derine inen karanlık | Oda dışında parlak yüzey yok |
| V9-A04 | **Patlayan beyazlar:** zar, kâğıt, kemik ve çadır ışıkta doku kaybetmez | Beyaza yapışan piksel oranı ölçülü düşer |
| V9-A05 | **Yere basan dünya:** her sandık, fıçı ve bedenin altında yumuşak temas gölgesi | Tek çizim, havada duran eşya yok |
| V9-A06 | **Duvar arkası:** kahraman ve seçkin düşman duvarın arkasında soluk siluetle seçilir | Kamera hiç oyuncuyu kaybetmez |
| V9-A07 | **İlk kıyafet:** çıplak kil beden yerine sınıfa özgü paçavra, kuşak, sargı | Yeni karakter oyunda ve çantada giyinik |
| V9-A08 | **Diyar zemini:** beş diyarın zemini renk değil malzeme olarak ayrışır (kırık fayans, kök, buz çatlağı, soğumuş lav) | Yan yana beş ekran ayırt edilir |
| V9-A09 | **Dövüş kamerası:** tek düşmanda yaklaşır, sürüde açılır, patronda ikisini kadraja alır | Baş döndürmez; kapatılabilir |
| V9-A10 | **Patron girişi:** 2 saniyelik sahne: kamera patrona iner, adı ve lakabı yazılır, müzik değişir | Dokununca geçilir, dövüşte haksız hasar yok |
| V9-A11 | **Ölüm biçimleri:** düşman, öldüren elemente göre küle döner, donup kırılır, yanıp büzülür | Ölüm başına en çok bir ek çizim |
| V9-A12 | **Hasar sayıları:** üst üste binen sayılar tek toplamda birleşir, kritik ayrı dilde | 10 düşmanlı dövüşte sayılar okunur |
| V9-A13 | **Silahın ağırlığı:** hançer, balyoz ve asa; duraklama, kamera, toz ve titreşimde ayrı imza | Kör denemede üçü ayırt edilir |
| V9-A14 | **Beceri evrimi:** 1, 10 ve 20. seviyede aynı beceri gözle büyür | Her iki sınıfın ana 5 becerisi |
| V9-A15 | **Son vuruş:** odanın son düşmanı ve patronda kısa ağır çekim, ışık ve sessizlik | En çok 0,35 sn; kapatılabilir |
| V9-A16 | **Ölümün kıyısı:** can azalınca kırmızı perde yerine renk çekilir, ses boğulur, nabız duyulur | Düşmanlar daha az değil daha iyi görünür |
| V9-A17 | **HUD trafiği:** aynı yere aynı anda iki kutu gelmez; öncelik sırası olan tek yerleşim yöneticisi | Otomatik testte 0 çakışma |
| V9-A18 | **Patron çubuğu:** sol üst paneli ezmeyen, evre çentikli, zırh ve öfke gösteren yeni çubuk | 915×422'de hiçbir öğeyle kesişmez |
| V9-A19 | **Fısıldayan rehber:** ekranın yarısını kapatan Thyra kutusu tek satır; savaşta küçülür | Dövüşte oyun alanının en çok %6'sı |
| V9-A20 | **Beceri ekranı:** boş satırlar yerine canlı önizleme, "bir sonraki seviyede ne olur" karşılaştırması | Beceri iki dokunuşta takılır |
| V9-A21 | **Pasif ağaç:** önerilen yol, hedefe giden en kısa rota, telefonda okunur yazı | Yeni oyuncu 10 sn'de ilk puanı verir |
| V9-A22 | **Mini harita:** gezilmemiş kapı, sandık ve çıkış okunur; dokununca büyür | Karanlık boş daire kalmaz |
| V9-A23 | **Ganimet düşüşü:** nadirliğe göre yay, çarpma, ışık sütunu ve ses; efsanevi düşünce an durur | Nadir eşya ekrana bakmadan fark edilir |
| V9-A24 | **Ölüm ekranı:** kim, hangi vuruşla, neyin eksikti; tek öneri ve tek düğme | "Neden öldüm" sorusu kalmaz |
| V9-A25 | **Çantadaki kahraman:** düz duran manken yerine nefes alan, silah tutan, çevrilebilen kahraman | Kuşanınca aynı anda değişir |
| V9-A26 | **Giriş ve sınıf seçimi:** kesik duran kapak resmi düzelir; sınıflar dövüşürken izlenir | 6 "çok yakında" kartı öne geçmez |
| V9-A27 | **Hızlı açılış:** menüden önce inen 16 MB en az yarıya iner | Menü ve ilk kata kadar bayt ölçülür |
| V9-A28 | **Kesintisiz iniş:** sonraki kat arkada hazırlanır, kuyu sahnesi bekleme değil iniş olur | İniş süresi ölçülü yarıya iner |
| V9-A29 | **Gölgelendirici diyeti:** 240–290 program ortak ailelerde birleşir | Program sayısı ≤150, görüntü aynı |
| V9-A30 | **Kendini onaran oyun:** hata veren parça tek başına kapanır, oyun donmaz, Ayarlar'da kısa hata özeti | Bilerek bozulan modülde oyun sürer |

## B · İçerik, sistem, ses, çevrimiçi, kalite (710–739)
Sahip: `src/js/ses/*`, `src/js/ag/*`, `580/583/592/603` ses modülleri, `46_lords.js`, `621–625` düşman YZ, `98_town10.js`, `99zzz_end12.js`, `tools/denge.py`, `tools/senaryo.py`.

| Kod | İş | Bitti sayılması için |
|---|---|---|
| V9-B01 | **Gölge Avcısı açılır:** yay ve tuzakla oynanan üçüncü sınıf, 5 beceri, 2 yol | 1–10. kat baştan sona oynanır |
| V9-B02 | **Kan Rahibi açılır:** canını harcayarak vuran dördüncü sınıf | Aynı ölçüt; kopya beceri yok |
| V9-B03 | **Diyar yasaları:** her diyar oynayışı değiştiren tek kural taşır (buzda kayma, karanlıkta fener, korda ısınma, bahçede yayılan spor) | Beş diyar, beş farklı alışkanlık |
| V9-B04 | **On elle yapılmış kat:** 5, 10, 15… katlar rastgele değil, akılda kalan mekân (batık çan kulesi, asılı köprü, donmuş pazar) | 10 kat; her birinde bir sahne |
| V9-B05 | **Gizli patronlar:** ipucu takip edilerek bulunan üç patron, kendine ait eşsiz ödül | Ödül başka yerden düşmez |
| V9-B06 | **Beş patrona ikinci perde:** arena yarı canda değişir (köprü çöker, su yükselir) | Kaçış yolu her zaman okunur |
| V9-B07 | **Üç yeni düşman ailesi:** birbirini tamamlayan davranışlar (taşıyıcı ve yumurtaları, ayna kalkanlı, ceset birleştirici) | Aile başına 3 üye, bestiyar kaydı |
| V9-B08 | **Düşmanlar birbirine düşman:** iki grup aynı odada savaşır, oyuncu kışkırtabilir | 11–50 arası her 3 katta en az 1 |
| V9-B09 | **Kırılan mahzen:** fıçı, sütun, zincirli avize ve zayıf duvar dövüşte silah olur | Her odada en az bir kullanım |
| V9-B10 | **Karar veren olaylar:** iki kötü seçenekli 15 karşılaşma, sonucu 3 kat sonra dönen | "Doğru cevap" yok |
| V9-B11 | **Kaleyi büyütme:** kurtarılan işçiler dükkân, sur ve han katı açar; şehir gözle değişir | 6 yapı, 3 seviye |
| V9-B12 | **Yaşayan halk:** gündüz çalışıp gece hana giden, ölen dostunu anan, seni işine göre selamlayan 20 kişi | Günlük düzen kayıtta tutarlı |
| V9-B13 | **Ana hikâye I. Bölüm:** 50 katlık baş, orta, son; üç dönüm sahnesi, iki bitiş | Baştan sona bir oturum denenir |
| V9-B14 | **Yoldaş:** kaybedilebilen, eşya taşıyan, kendi becerisi olan bir yardımcı | Yapay zekâsı yola takılmaz |
| V9-B15 | **Miras:** ölen Tek Can karakterinden yeni karaktere tek iz (yara, yemin, ad) geçer | Güç değil oynayış farkı |
| V9-B16 | **Eşya zanaatı:** bir eşsizin gücünü söküp başka eşyaya mühürleme | Bedeli gerçek, geri dönüşü yok |
| V9-B17 | **Oynayışı değiştiren 24 eşya:** yüzde değil davranış (takla patlatır, iksir donar) | Sınıf başına 12; denge aracından geçer |
| V9-B18 | **Ekonomi yeniden:** "0,6 altın" yerine okunur para, gerçek giderler, enflasyon raporu | 1–50 arası gelir ve gider eğrisi |
| V9-B19 | **Zorluk eğrisi:** 1–50 arası ölüm süresi ve hasar payı ölçülüp düzeltilir | Sıçrama yapan kat kalmaz |
| V9-B20 | **Sonsuz iniş:** 50. kattan sonra her 5 katta seçilen kalıcı lanetle devam | Sıralama lanet yüküne göre |
| V9-B21 | **Hız koşusu ve hayalet:** aynı tohumda yarış, kendi en iyi koşunun hayaleti | Aynı tohum aynı kat |
| V9-B22 | **Haftalık yasa:** herkes için aynı kural seti, tek ödül, tek deneme sıralaması | Sunucu doğrular |
| V9-B23 | **Sağlam parti:** kopunca 60 sn yer tutma, kişisel ganimet, birlikte kaldırma | Kopup dönme testi yeşil |
| V9-B24 | **Pazar:** oyuncular arası ilan, vergi, kopya eşya koruması | İşlem sunucuda bölünmez |
| V9-B25 | **Hile ve kayıt güvenliği:** liderlik doğrulaması, bulut kaydında çakışma çözümü | Bozuk ve sahte kayıt testleri |
| V9-B26 | **Diyar müziği:** beş diyar, üç patron için ayrı tema; sakin, gerilim, dövüş katmanı | Geçiş ölçüye oturur |
| V9-B27 | **Mahzenin sesi:** oda boyuna göre yankı, uzaktan gelen gerçek düşman sesi, duvar arkası boğukluğu | Gözü kapalı yön bulunur |
| V9-B28 | **Seslendirme ve İngilizce:** ana hikâyenin sesi, eksik çevirilerin tamamı | Ekranda karışık dil 0 |
| V9-B29 | **Fotoğraf modu ve koşu kartı:** serbest kamera, süzgeç, paylaşılabilir ölüm ve zafer kartı | Telefonda resim kaydedilir |
| V9-B30 | **Otomatik oyuncu:** her gece 50 katı oynayan, takılmayı, hatayı ve denge sapmasını raporlayan bot | 1–50 raporu tek dosya |
