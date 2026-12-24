# Sunum dili: Emre'nin onayladığı yedi karar (24 Ara 2026)

Onay: "4 hariç diğerlerine tamamım. 1. için sadece şövalye ve cadı dediğin gibi olsun, yakında olacak olanların portresi kalsın."
4 numara (yazı tipi değişikliği) **reddedildi**: yazı tipi değişmez. Bu dosya tek kaynak; durum sütunu her parçada güncellenir.

| No | Karar | Kural | Durum |
|---|---|---|---|
| 8 | Büyük ayıklama | "Kül/Ash" yalnız gerçekten külle ilgili 2–3 yerde kalır; ötekiler yer, usta ya da kusurdan ad alır. Ekranda dil karışmaz. Menüde hazır süs işareti (✦ ❖ ☁) yok. Her NPC'nin tek konuşma huyu olur. "Yakında" sınıfları kalır. | sırada (1084) |
| 1 | Tek el | Şövalye ve cadı her yerde oyundaki modelle görünür; boyalı resim yok. "Yakında" sınıfları boyalı portrede kalır. | yaratma ekranı ve portreler bitti (1083); patron, düşman ve yükleme görselleri bekliyor |
| 2 | Renk anayasası | Yukarı dünya soğuk kurşun ve ıslak taş; sıcak ışık yalnız insan elinin değdiği yerde. Turkuaz yalnız kuyunun dokunduğu şeyde; menüde, süste yok. İlk yarım saatte iki kez, ikisi de bir şey ters giderken. Derinde turkuaz artar, sıcak azalır. | bekliyor |
| 7 | Kamera yönetmen | Kamera nedensiz oynamaz; planda tek bilgi; kilit anda müzik susar. Vuruşta ekran sakin, büyük vuruşta tek net tepki. | bekliyor |
| 3 | Arayüz bir eşya | Arayüz kafesçi loncasının evrakı: çanta döküm fişi, görev iş emri, harita elle düzeltilmiş kesit. Köşe yaldızları kalkar, yerleşim değişmez. | 5 ile aynı paket |
| 5 | İkonlar ağaç baskı | İki renk, tek eylem, aynı baskı kusuru; eşya, tılsım ve durum işaretleri aynı kalıptan. | 3 ile aynı paket |
| 6 | Kuyu anıt | Önce elle kurulmuş dev kuyu; sonra iskele, demirci, han, ilk oda, ilk patron salonu. Oralarda rastgele eşya yok. | en son |

Sıra: 1 → 8 → 2 → 7 → (3 + 5) → 6. Sonra sunum: sinematik, başlangıç, dengeleme, ilk yarım saat.

## 1083 notu
- Sahne: `shipScene175({oyuncusuz:true})` + `vitrin` geri çağrısı. Açılış gemisinin aynısı; ışık ve kadraj `1083_guverte_vitrini.js`.
- Portre dosyaları (`assets/intro/class-sovalye.webp`, `class-cadi.webp`) boyanmaz, oyundan çekilir: `python3 tools/build.py && python3 tools/guverte_foto.py`. Model, zırh ya da ışık değişince yeniden koş; `guverte1` sürüm etiketini artır.
- 3B kurulamazsa 174 aynı portreyi gösterir. Kapatma `?c1083=0`. Test: `tools/tests/ad1083.py acik|kapali|bozuk`.
