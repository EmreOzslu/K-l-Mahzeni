# 675'in kendi katmanı: ilk kaynak denetimi

Kaynak denetimi, oyun üzerinde kalite testi değildir. Aşağıda 39 özgün madde incelendi; diğer 61 hâlâ ayrı oyun kanıtı bekliyor.

| No | Kaynakta gördüğümüz | Açık kalan |
|---|---|---|
| 8 | Yarma, leğen/bel/göğüs için ayrı .22/.32/.46 paylar. | Gerçek zırh ve kamera karşılaştırması. |
| 9 | Baş karşı dönüşü var. | Baş açısının sürekliliği. |
| 11 | Cadı salımı için hareket eğrisinin yönü farklı. | Asalı iki sınıf kamera karşılaştırması. |
| 15 | Sınıf başına sabit .948/.864 oranı. | Dinamik rig uzunluğu ve ölçek farkı ölçülmüyor. |
| 16 | İki bilek dünya konumuna IK hedefi veriliyor. | Çözüm sınırda kalabilir; eğik zeminde ölçmedik. |
| 17 | Önceki diz yönü kutup hedefi. | Derin çömelme aralığı testi. |
| 18 | Bilek/ayakkabı yönü var. | Parmak/topuk teması yok; eğim testi. |
| 22 | Yarma ikinci kesikte işaret değiştiriyor. | Gerçek hedef yönü ve silüet ölçümü. |
| 23 | Üçüncü havalı vuruş bilinçli dışarıda. | İniş sonrası ilk adım. |
| 27 | Kılıç türü filtresi var. | Kütle eğriye girmiyor. |
| 29 | Hazırlık zarfı temas oranına göre sönüyor. | Gerçek hasar anıyla beceri bazında hizalama. |
| 34 | Geçersiz/yok damga görsel süre oranı .46'ya dönüyor. | Beş beceride fiili işaret kapsamı. |
| 35 | Görsel salım isabete bağlı değil. | Iska karşılaştırması. |
| 38 | TEMAS272 fazı kullanılıyor; geç Ezici oyun saatiyle istisna. | Hit-stop boyunca kesin eşleme. |
| 42 | Ayrı yay eğrileri var. | İki toparlanmanın eş koşulda hızı doğrulanmadı. |
| 43 | Ek görsel kök katmanı bitişte kesiliyor. | Gerçek konum değişikliği yok; geçiş sürekliliği henüz ölçülmedi. |
| 44 | Ezici kuyruğu iptalde bırakılıyor. | Bağımsız çıkış yumuşatması ve açı testi yok. |
| 48 | Kıvılcım .61, Ateş Topu 1 görsel genlik. | Aynı ekipman ve hedefle menzilli karşılaştırma. |
| 54 | Aynı büyü yayı ailesi. | Çıplak el ve asa için ayrı profil yok. |
| 68 | Aynı semantik torbada giriş pozuna göre diziliyor. | Gerçek dövüş geçişi ve ayak kanıtı. |
| 69 | Skor sadece yönelim. | Hız ve ters yönden geliş puanı yok. |
| 70 | Torba sınırında bitiş ve başlangıç tekrarı engellendi. | İki döngü kaynak testi geçti; oynanış geçişi ayrı. |
| 71 | Tek klipli yuva olduğu gibi duruyor. | İlk iki kare eklem sapması ölçülmedi. |
| 72 | Skor üst gövde kemikleriyle çalışıyor. | Bacak ve destek ayağı skora girmiyor. |
| 73 | Hafif hasar yuvası için giriş pozu sıralanıyor. | Hasardan beklemeye geçişin eğimi ölçülmedi. |
| 74 | Düşük kalite/efekt, azaltılmış hareket ve katman kapatma korunuyor. | Dört kapı kaynak testi geçti; ekran çıktısı henüz yok. |

## Hareket, görüntü ve ses: kaynak / açık ölçüm
| No | Kaynakta var | Eksik ölçüm |
|---|---|---|
| 1 | 171 gövde hareketini hıza göre yumuşatıyor. | Pelvis başlangıcı ve tabanın kalkış sırası. |
| 2 | 171/432, mesafe tabanlı ortak adım fazı. | Sol/sağ yavaş basış süresi. |
| 3 | 386, Şövalye açılışında sabit taban ve tek klip; 432, Cadı yürüyüş/koşu fazını hizalıyor. | Geçişte çift temas sayısı. |
| 4 | 387, durma koşulu, fren klibi ve karışım. | Ani duruşta fazla adım sayısı. |
| 5 | 171, yön türevi ve gövde telafisi. | Geri adımda hedef ve göğüs açıları. |
| 6 | 384, taban sabitleme; kaynak klip 45 derece. | Oyun içi 90 derece taban yayı. |
| 7 | 171, süzülmüş yön değişimi × hız; 384, önceki pozu taşıyor. | Önceki hızın kalçaya taşınmasının kanıtı. |
| 94 | 580, savuruş ses olayı. | Kılıç uç hızı tepesine ses hizası. |
| 95 | İsabet olayı yalnız pozitif sonuca; 580 temas ve Ateş Topu yedek yolunu bağlıyor. | Kaydedilmiş gerçek ses başlangıcı. |
| 96 | 580, salım ve temas/patlama seslerini ayırıyor. | Mesafeye göre maskeleme sınırı. |
| 97 | 110, parçacık, sprite ve parlamayı kısıtlıyor. | Parlak efekt altında düşman uyarısı. |
| 98 | 517, bağımsız köz vericisi, ayarlı ömür 0,13–0,19 sn. | Gerçek görünürlük süresi. |
| 99 | 580, toplama koruması, frekans ve 4/6 eşzamanlı ses sınırı. | Gerçek telefon hoparlörü. |
| 100 | 110, efekt bütçesi; 454,496,517 ek sınırlar. | Düşük bütçede kaybolan gerçek işaretlerin A/B envanteri. |
