# AshEngine 675 · 25 yeni kaynak kontrolü
Pin: b2f71e29fb4c8e8f06cdb8f61aa1852e4a6c1e7c. Önceki 39 satırla çakışmaz: toplam 64/100 kaynak denetimi. Bu tabloda visual oyun testi geçer sayılan satır yok. Kaynak konumlarında 675 = src/js/x/675_motionstudy.js, 180 = x/180_oyun_hareket.js, 587 = x/587_momentum.js, 589 = x/589_storm.js, 259 = x/259_temas.js (TEMAS272), 428/454/496/517/588 = aynı x klasöründeki modüller; 07 = oynanis/07_combat.js; 10 = cekirdek/10_main.js; 03 = cekirdek/03_engine.js; 94 = gorsel/94_grip10.js.

| No | Sınıf | Kaynak izi ve kapsam | Eksik ölçüm |
|---|---|---|---|
|10|Kısmi|675:54–74 omuz/gövde silüetini etkileyecek dönüş var; diğer kılıç ve kütleye genişletilmemiş.|Aynı kamera, ağır/hafif omuz izdüşümü.|
|12|Sınırlama doğrulandı|675:56–74 yaw ve gövde eğimini üretir; hedef konumu/yüksekliği okumaz.|Aynı karakter ve hedefle kot farkındaki bakış açısı.|
|13|Kısmi|180:94–127 pozları slerp ile karıştırır; 588/455 kol kemiklerini yükler; el-göğüs mesafesi kısıtı yok.|Geçiş boyunca iki elin göğse uzaklığı.|
|14|Kısmi|180:118–120, eski katmanda head/neck .118 sınırı, sonra slerp; 675:74 doğrudan ilave baş dönüşü, birleşik pozun açısal hızı sınırlanmıyor.|Yavaş çekimde final dünya boyun karesi farkı.|
|19|Kısmi|180:211–222 destek ayağını/ankraj ağırlığını görsel olarak seçer; bu mekanik ağırlık/zemin baskısı değil.|Zaman eşleşmeli ayak izi ve destek ayağı ölçümü.|
|20|Kısmi|180:181–217 ankrajı değişen hareketle yeniden seçer ve çıkış ağırlığını azaltır; 587:43 havalı kesik için diz profili ekler.|İlk yükselişte arka bilek ve topuk kayma mesafesi.|
|21|Kısmi|180:181–187 uygun olmayan pozlarda pin durumunu sıfırlar; 587:43 havada ayrı katkı.|Havadan bir karelik kilit açılıp kapanmasını kare zamanıyla doğrula.|
|24|Kısmi|94:3–12 silah yönünü sabitler; 170_sovalye.js:143 elde grip kemikleri tanımlar; 588 iskelet el eşlemesini açıklar; avuç-kabza hata metriği yok.|İki avuç ve gerçek kabza soketi aynı dünya uzayında ölçülmeli.|
|25|Kısmi|07:399–407 nominal ilk temas, 07:485 atış damgası. 587:114–115 gerçek isabet olay damgası.|Silah uç konum türevinin zirvesi ile görünür/hasar temasını ayır.|
|26|Kısmi|07:483 skill yönünde genel slashFx; 496:19–35 gerçek isabette hedefe bağlı püskürme, bu noktalar kılıç ucu metriği değil.|İz ucunun kılıç ucuna piksel farkı, sabit yakın/uzak kamera.|
|28|Açık|94:3–12 silah yönü ve 675:54–74 ters hareket sağlar; bu ikisi gövde mesh kesişimini doğrulamaz.|Kılıç kapsülü ile gövde/zırh hacmi kesişen kareler.|
|30|Kısmi|675:39–51 poz hazırlık zarfı ve 587:81–88 zaman desteği; rakipler silüeti kapatabilir.|Sabit rakip kümesinde hazırlık okunabilir kare yüzdesi.|
|31|Kısmi|07:395 ve 07:431–446 kilit, manuel nişan ve hedef değiştirme dalları; DUEL279 yalnız ilgili kılıç zinciri.|Hareketli hedefte son serbest açı/gerçek temas karesi.|
|32|Kısmi|94:48 CHG10.orb görünürlüğünü kapatır; 589:17–20 iptal edilen/geçersiz sahipliği reddeder.|İptal sonrası tüm birikmiş parçacıkların ömrü, el ışığıyla ayrı.|
|33|Kısmi|07:399–407 hızla ölçeklenen temas; 675:30–31 süre .15 altına inerse katmanı atlar ve nominal oranı clamp eder.|Farklı hız/refresh altında gerçekten görülen hazırlık karesi sayısı.|
|36|Kısmi|259:34–59 yalnız uygun hedef için yerel hold, oyuncu pozu ayrı; 07:101 rakip animasyon güncellemesini aksatır; 10:194 küresel hitstopta dt çarpar.|Arka plan, oyuncu, hedef aynı video içerisinde ayrı örneklenmeli.|
|37|Kısmi|03:189 FX ömrü dt tüketir, 10:194–198 HS'de dt *.08, ışık/kamera raw; 259:48–57 poz farklı bir temas eşlemesi kullanır.|Aynı duraklamada parçacık yaşını ve gerçek eklem fazını yan yana ölç.|
|39|Kaynak testi|03:287 hitstop Math.max ile yeniler, süreleri aritmetik toplamaz. Aşağıdaki gerçek fonksiyon testi 4 assert.|Yerel temas ve küresel hitstop ile seri darbe video zamanlaması.|
|40|Kısmi|259:41–46 aynı cast teması bir kez camPunch; 07:269 bossDefeated ayrı ölüm sarsıntısı. Bunlar aynı global veto değil.|Ölüm, birden fazla vuruş ve hedef konum kaybında ikinci itiş var mı.|
|41|Kısmi|496:10–12,26–35 kalkan için bakır yelpaze; normal beden efektinden ayrıdır. Fizik farkını kanıtlamaz.|Aynı hedefte kalkan vs vücut dışı/temas geri tepme pozu.|
|45|Kısmi|588 aynı beceri yuvası seçer; 675:82–119 giriş pozu sıralar, hareket torbasına göre; otomatik nötr kare hesabı yok.|Zincir içinde her beceri çifti için nötr kare ve geçiş süreleri.|
|46|Kısmi|07:431–446 kilit ve hedef durumuyla eski hedef bağını düşürür; 587:14–23 ayrı görsel hedef seçer.|Yeni hedefe dönerken önceki yöne giden net kaç kare.|
|47|Kısmi|07:483 görsel slashFx tetikler; 10:119,162 hareket ve fare yönü yolları; görsel izin sonu ile kontrol arasında ortak ölçer yok.|İzin son görünür karesi + ilk başarılı hareket/nişan girişi.|
|49|Kısmi|589:48–66 ve 140–144 silah geometrisinden uç ve yakınlık doğrular; 589:191 ışığı uca bağlar; 07:369 merminin gerçek spawnı ayrı.|Asa ucu ile ilk görünür mermi arasındaki kamera pikseli, fallback dahil.|
|50|Kısmi|589:17–20, 191 ve 256 tutma ışığıyla salım olayını ayırır; 07:399–407 proj işareti; avuç açılması zaman damgası değil.|Avuç açısı ve çekirdek ayrılışının zaman farkı.|
