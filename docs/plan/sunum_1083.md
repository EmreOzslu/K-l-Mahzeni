# Sunum dili: Emre'nin onayladığı yedi karar (24 Ara 2026)

Onay: "4 hariç diğerlerine tamamım. 1. için sadece şövalye ve cadı dediğin gibi olsun, yakında olacak olanların portresi kalsın."
4 numara (yazı tipi değişikliği) **reddedildi**: yazı tipi değişmez. Bu dosya tek kaynak; durum sütunu her parçada güncellenir.

| No | Karar | Kural | Durum |
|---|---|---|---|
| 8 | Büyük ayıklama | "Kül/Ash" yalnız gerçekten külle ilgili 2–3 yerde kalır; ötekiler yer, usta ya da kusurdan ad alır. Ekranda dil karışmaz. Menüde hazır süs işareti (✦ ❖ ☁) yok. Her NPC'nin tek konuşma huyu olur. "Yakında" sınıfları kalır. | bitti (1084); adların tamamı `tools/ad_ayikla.py` tablosunda, `--geri` ile döner |
| 1 | Tek el | Şövalye ve cadı her yerde oyundaki modelle görünür; boyalı resim yok. "Yakında" sınıfları boyalı portrede kalır. | bitti: yaratma ekranı ve portreler (1083), patron ve yükleme görselleri ağaç baskı, canavar defteri oyundaki modelden (1090) |
| 2 | Renk anayasası | Yukarı dünya soğuk kurşun ve ıslak taş; sıcak ışık yalnız insan elinin değdiği yerde. Turkuaz yalnız kuyunun dokunduğu şeyde; menüde, süste yok. İlk yarım saatte iki kez, ikisi de bir şey ters giderken. Derinde turkuaz artar, sıcak azalır. | bitti (1086) |
| 7 | Kamera yönetmen | Kamera nedensiz oynamaz; planda tek bilgi; kilit anda müzik susar. Vuruşta ekran sakin, büyük vuruşta tek net tepki. | bitti (1087) |
| 3 | Arayüz bir eşya | Arayüz kafesçi loncasının evrakı: çanta döküm fişi, görev iş emri, harita elle düzeltilmiş kesit. Köşe yaldızları kalkar, yerleşim değişmez. | bitti (1090) |
| 5 | İkonlar ağaç baskı | İki renk, tek eylem, aynı baskı kusuru; eşya, tılsım ve durum işaretleri aynı kalıptan. | bitti (1090) |
| 6 | Kuyu anıt | Önce elle kurulmuş dev kuyu; sonra iskele, demirci, han, ilk oda, ilk patron salonu. Oralarda rastgele eşya yok. | bitti (1091): kuyu, demirci, han, ilk oda, Kapı Avlusu, Vorh salonu; iskele yalnız açılış sahnesinde var |

Sıra: 1 → 8 → 2 → 7 → (3 + 5) → 6. Sonra sunum: sinematik, başlangıç, dengeleme, ilk yarım saat.

## 1083 notu
- Sahne: `shipScene175({oyuncusuz:true})` + `vitrin` geri çağrısı. Açılış gemisinin aynısı; ışık ve kadraj `1083_guverte_vitrini.js`.
- Portre dosyaları (`assets/intro/class-sovalye.webp`, `class-cadi.webp`) boyanmaz, oyundan çekilir: `python3 tools/build.py && python3 tools/guverte_foto.py`. Model, zırh ya da ışık değişince yeniden koş; `guverte1` sürüm etiketini artır.
- 3B kurulamazsa 174 aynı portreyi gösterir. Kapatma `?c1083=0`. Test: `tools/tests/ad1083.py acik|kapali|bozuk`.

## 1084, 1086, 1087 notu
- 1084: seslendirilen adlar (Kül Kalesi, Denizi, Kuyusu, Mahzeni), kayıtlardaki eşya adları ve gerçekten külle ilgili yerler (Kül Yağmurları, Fırtınası, Kristali) kaldı.
- 1086: turkuazın sahibi kuyudur. İlk nefes ve ilk patron ışığı `P.tq1086` bitlerinde; derinlik payı `derin1086` (12. kattan sonra başlar, 45'te tam). Efsanevi eşya rengi kuyudan geldiği için turkuaz kalır. Kapatma `?c1086=0`.
- 1087: ilk bakış çekimi gemiden sonra bir kez oynar (`KAM1087.CEKIM`). Kasabalıların yakın çekime dayanan yüz modeli olmadığı için bekleyenler sırttan görünür; yüzler gelirse 1. çekim öne alınır. Sarsıntı eşiği `KAM1087.K`. Kapatma `?c1087=0`.

## 1090 ve 1091 notu
- 1090 kalıp: `python3 tools/agac_baski.py [ad…]` `assets/baski1090/` üretir (ikon, eşya, patron, yükleme kartı, dünya haritası); kaynak resimler yerinde durur. Eşleme tek yerde: `GORSEL744.yol`. Canavar defteri `python3 tools/dusman_foto.py` ile oyundan çekilir; yeni düşman eklenince yeniden koş ve `1090_evrak.js` SIRA dizisini `dusman.json`'dan güncelle.
- Evrak görünüşü `css/1090_evrak.css` (yazı tipi ve yerleşim aynı). Harita `782_kasif.js` `terrain`: kırmızı kalem yalnız gerçek duvarın üstünden geçer, yanlış yer göstermez.
- Kapatma `?c1090=0` baskı resimlerini ve ekleri kapatır; CSS açık kalır.
- 1091 anıt: `1091_anit.js`. Taşlar elle dizili tablolar; yeni taş eklemek için açı/yarıçap satırı yaz. Mahzende yalnız duvar hücresine taş konur, yürünen yer değişmez. Kapatma `?c1091=0`. Test: `tools/tests/ad1090.py`.
- Kare ölçümü (yazılım çizici, aynı makine, taban 65fce75c): kasaba 46 → 61 kare/12 sn, çizim çağrısı 283 → 234; mahzen 68 / 70 (bir ölçüm 45 çıktı, tekrarında 68). Telefonda ölçülmedi.
