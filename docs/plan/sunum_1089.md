# Sunum dili: Emre'nin onayladığı yedi karar (24 Ara 2026)

Onay: "4 hariç diğerlerine tamamım. 1. için sadece şövalye ve cadı dediğin gibi olsun, yakında olacak olanların portresi kalsın."
4 numara (yazı tipi değişikliği) **reddedildi**: yazı tipi değişmez. Bu dosya tek kaynak; durum sütunu her parçada güncellenir.

| No | Karar | Kural | Durum |
|---|---|---|---|
| 8 | Büyük ayıklama | "Kül/Ash" yalnız gerçekten külle ilgili 2–3 yerde kalır; ötekiler yer, usta ya da kusurdan ad alır. Ekranda dil karışmaz. Menüde hazır süs işareti (✦ ❖ ☁) yok. Her NPC'nin tek konuşma huyu olur. "Yakında" sınıfları kalır. | bitti (1084); adların tamamı `tools/ad_ayikla.py` tablosunda, `--geri` ile döner |
| 1 | Tek el | **25 Ara'da Emre geri aldı:** sınıf seçimi, karakter kartları ve ana menü listesi boyalı portre (sekiz sınıfın hepsi). Oyun içi, ana menü sahnesi ve çanta oyundaki modeli gösterir. | bitti (1089 vitrini kapalı, `?c1089=1` ile açılır); patron ve yükleme görselleri ağaç baskı, canavar defteri oyundaki modelden (1090) |
| 2 | Renk anayasası | Yukarı dünya soğuk kurşun ve ıslak taş; sıcak ışık yalnız insan elinin değdiği yerde. Turkuaz yalnız kuyunun dokunduğu şeyde; menüde, süste yok. İlk yarım saatte iki kez, ikisi de bir şey ters giderken. Derinde turkuaz artar, sıcak azalır. | bitti (1086) |
| 7 | Kamera yönetmen | Kamera nedensiz oynamaz; planda tek bilgi; kilit anda müzik susar. Vuruşta ekran sakin, büyük vuruşta tek net tepki. | bitti (1087) |
| 3 | Arayüz bir eşya | Arayüz kafesçi loncasının evrakı: çanta döküm fişi, görev iş emri, harita elle düzeltilmiş kesit. Köşe yaldızları kalkar, yerleşim değişmez. | bitti (1090) |
| 5 | İkonlar ağaç baskı | İki renk, tek eylem, aynı baskı kusuru; eşya, tılsım ve durum işaretleri aynı kalıptan. | bitti (1090) |
| 6 | Kuyu anıt | Önce elle kurulmuş dev kuyu; sonra iskele, demirci, han, ilk oda, ilk patron salonu. Oralarda rastgele eşya yok. | bitti (1091): kuyu, demirci, han, ilk oda, Kapı Avlusu, Vorh salonu; iskele yalnız açılış sahnesinde var |

Sıra: 1 → 8 → 2 → 7 → (3 + 5) → 6. Sonra sunum: sinematik, başlangıç, dengeleme, ilk yarım saat.

## 1089 notu
- Sahne: `shipScene175({oyuncusuz:true})` + `vitrin` geri çağrısı. Açılış gemisinin aynısı; ışık ve kadraj `1089_guverte_vitrini.js`.
- Portre dosyaları (`assets/intro/class-*.webp`, etiket `folio1`) boyalıdır; `tools/guverte_foto.py` üstlerine yazmaz. Vitrin yalnız `?c1089=1` ile. Test: `tools/tests/ad1089.py acik|kapali|bozuk`.
- Çanta (1111): duruş ve bakış ana menüyle aynı veridir (`POZ688`); silahın boyu ölçülür, şövalyede uç yere değer, cadının uzun asası avuçtan aşağı kayar. Geniş ekran düzeni `css/1111_canta_sahne.css`.

## 1084, 1086, 1087 notu
- 1084: seslendirilen adlar (Kül Kalesi, Denizi, Kuyusu, Mahzeni), kayıtlardaki eşya adları ve gerçekten külle ilgili yerler (Kül Yağmurları, Fırtınası, Kristali) kaldı.
- 1086: turkuazın sahibi kuyudur. İlk nefes ve ilk patron ışığı `P.tq1086` bitlerinde; derinlik payı `derin1086` (12. kattan sonra başlar, 45'te tam). Efsanevi eşya rengi kuyudan geldiği için turkuaz kalır. Kapatma `?c1086=0`.
- 1087: ilk bakış çekimi gemiden sonra bir kez oynar (`KAM1087.CEKIM`). Kasabalıların yakın çekime dayanan yüz modeli olmadığı için bekleyenler sırttan görünür; yüzler gelirse 1. çekim öne alınır. Sarsıntı eşiği `KAM1087.K`. Kapatma `?c1087=0`.

## 1090 ve 1091 notu
- 1090 kalıp: `python3 tools/agac_baski.py [ad…]` `assets/baski1090/` üretir (ikon, eşya, patron, yükleme kartı, dünya haritası); kaynak resimler yerinde durur. Eşleme tek yerde: `GORSEL744.yol`. Canavar defteri `python3 tools/dusman_foto.py` ile oyundan çekilir; yeni düşman eklenince yeniden koş ve `1090_evrak.js` SIRA dizisini `dusman.json`'dan güncelle.
- Evrak görünüşü `css/1090_evrak.css` (yazı tipi ve yerleşim aynı). Harita `782_kasif.js` `terrain`: kırmızı kalem yalnız gerçek duvarın üstünden geçer, yanlış yer göstermez.
- Kapatma `?c1090evrak=0` baskı resimlerini ve ekleri kapatır; CSS açık kalır.
- 1091 anıt: `1091_anit.js`. Taşlar elle dizili tablolar; yeni taş eklemek için açı/yarıçap satırı yaz. Mahzende yalnız duvar hücresine taş konur, yürünen yer değişmez. Kapatma `?c1091anit=0`. Test: `tools/tests/ad1090.py`.
- Kare ölçümü (yazılım çizici, aynı makine, taban 65fce75c): kasabada fark yok, 48–53 kare/12 sn; çizim çağrısı tabanda 332 / 321, bizde 318 / 319 / 249 (kalabalığın yerine göre oynar). Mahzen 66–69 kare. Önceki "283 → 234" satırı yanlıştı: `perf.py` 1087 sinematiğini ölçüyordu, araç düzeltildi. Mutlak kasaba kapısı bu makinede tabanda da kırmızı. Telefonda ölçülmedi.

## 1093 · İlk yarım saatin doğrusal senaryosu: "Önündeki"
Tek soru: dün inen halatçı Solveig nerede ve ipi kim kesti? Açılıştaki "Dün inen dönmedi" repliği buraya bağlanır. Modül `src/js/x/1093_ilk_yarim.js`, tek kapatma `?c1093ip=0`. Yalnız yeni karakterde, tek oyunculuda başlar; eski kayıtlar etkilenmez.

| An | Oyuncu ne yapar | Ne öğrenir |
|---|---|---|
| 1. kat | Tek düğüm; istersen masadaki düğüm cetveli | Biri dün buradan geçmiş. Cetvel düğümleri okumayı öğretir. |
| 2. kat | İki düğüm, çıkışta kesik kafes ipi | Cetveli okuyan düğümün "dur, bak" dediğini duyar; okumayan duymaz. |
| 2 → kale | Aşağı inmek isterken yukarı çekilir | İpi kaleden kimse kesmez. Njal, Solveig'in adını verir. |
| Kale | Aldrek'ten kanca, sonra kuyu | İlk kasaba dönüşünün tek işi var; hedef kartı ve istasyon ipucu susar. |
| 3. kat | Ilık kamp, "Fazla" | Kampta biri daha var: "Beni yazmana gerek yok." |
| 4. kat | Yarım düğüm | Solveig acele etmiş. |
| 5. kat | Solveig ve karar: ipi kes / ipi bırak | İpi kendisi kesmiş; gece makara kendi dönüyor. |
| Kapanış | Tek sayfalık iniş kaydı | Sıradaki durak: 12. kattaki kâtip masası (722). |

- Kararın kalıcı sonucu: **kes** → Solveig kalede konuşur, 6. kattan sonra katların %16'sında bol keseli bir Fazla peşine düşer. **bırak** → her yeni katta bir düğümün altında erzak, kaleye dönüşlerin %40'ında kuyu başında kaybolan bir yabancı.
- Durum `P.ip1093` (`a` aşama, `o` cetvel okundu, `k` karar, `son` kapanış). İlk gece kapanana kadar `ilkGece1093()` Bugünün hedefleri, istasyon ipucu, Kuyu Kasası, rastgele lanetli sunak ve ödüllü avı bekletir; 5. kat geçilirse kendiliğinden açılır.
- Zindandaki satırlar kendi altyazısında (`#ip93c`, 18 px; telefonda 15 px), çünkü `#dlg.thin146` şeridi 13 px ve rehberin altında kalıyor. Seslendirme yok.
- Test: `python3 tools/tests/ad1093.py kes` ve `birak`.

### Denge
- `tools/oto.py` yükleme kartı eklendiğinden beri **hasar 0** raporluyordu: kart dokunma beklerken oyuncu hasar almaz, bot kartı hiç kapatmıyordu. Düzeltildi. Kart geldikten sonraki eski `oto.py` hasar sayılarına güvenme.
- Şövalye 3–6. katlarda kat başına ortalama 1,9 can havuzu, cadı 0,5 hasar yiyordu (3'er tur). Çoğu, dibine girene kadar aldığı ok ve alan hasarı. 1093 birinci bölgede şövalyeye **%18 azaltma** verir; 10–15. katlar arasında sıfıra iner. Tek vuruşta doğrulandı (4. kat 7,04, 15. kat 8,28). Bot turlarının dağılımı geniş: 6'şar turda 2,46'ya karşı 2,73, yani tek başına kanıt sayılmaz.
- A/B için `oto.py --q c1093ip=0`. Bot uzaktaki gizlenmiş düşmanı yok sayıp "hedefsiz" takılıyordu (1. katta 20 turda 4); 739'da düzeltildi, 14 turda 0. Oyuncuyu kilitleyen bir yer yoktu.

### Açılış çekimi (1087) onarımı
- 1. çekimde kamera yön levhasının (220) arkasında kalıyor, 5 saniye bulanık bir "Ç" görünüyordu; 2. çekimin ortasında fener direği vardı. Kamera iki direğin arasına alındı, levha çekim boyunca gizli.
- Sıradaki dört kişi artık bestiyar bedeninden kukuletalı figür (`IPL1093.kisi`), kare başına bir tane kurulur. Gerçek kasabalılar ve görev işaretleri çekim boyunca katman maskesiyle gizlenir (`visible` bayrağını uzaklık kesmesi geri açıyor). Test: `tools/tests/ad1087_bakis.py`.
- `isik678.py` sinematiği ölçüyordu; önce sinematiği bitiriyor.

### Hibrit birleşim sonrası bağımsız kapatma anahtarları (25 Aralık)
Eski 1090/1091/1093 numaraları halk/örtü/dil modüllerine de verilmişti.
Kayıt alanı, görsel yollar ve modül işleyişi değişmeden sunum anahtarları
ayrıldı: `c1090evrak=0` yalnız baskı/evrak, `c1091anit=0` yalnız anıt,
`c1093ip=0` yalnız ilk yarım saat (ve ona bağlı erken denge).
Sayısal `c1090=0`, `c1091=0`, `c1093=0` yalnız önceki halk/örtü/dil
anahtarlarıdır. Normal URL'de altı sistem de açık; iki ayrı anahtar
aynı URL'de bağımsız kullanılabilir.
