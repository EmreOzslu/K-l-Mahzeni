# Ashbelow · 45 akıcılık yöntemi

Amaç: PC tarayıcı, Android APK, iPad Safari için güzel/okunur görüntü tabanı korunarak 60 Hz/16,7 ms kare bütçesi. Yeni oyun mekaniği, hasar, ganimet, sınıf erişimi veya oyuncu kaydı değişmez. Bir yöntemin önceden uygulanmış olması yeni geliştirme sayılmaz. Yazılım GPU'su (SwiftShader), birim/sentetik işlem sayaçları ve gerçek cihaz ölçümü ayrı kanıttır.

## İzleme yöntemi
- A/B: aynı karakter/sahne/tohum/ayar, çözünürlük ve görünür nesneler; aynı oyun çıktısı. Ölçülebilen yerde gerçek WebGL piksel, aktarım, çağrı, mutasyon/elde tutulan kaynak sayısı ve CPU aşaması.
- 16,7 ms 60 Hz hedefi. Ortalama FPS tek başına kabul değil: p95/p99, >33,3/>50 ms ve art arda kaçırılan sunumlar; görüntü alt sınırına inme sayısı; kaynak sayısının uzun kullanımda düzleşmesi; menü girdi gecikmesi.
- Donanım ölçümü yoksa 60 FPS ya da sıfır drop iddiası yok. `?kare=mahzen` opt-in örneği ile gerçek cihazdan JSON/CSV; hesap ve kimlik bilgileri dışarı aktarılmaz. Standart derleme ve korumalı sürümün derlemesi ayrı doğrulanır.

| # | Yöntem | Durum / gerçek kanıt |
|---:|---|---|
| 1 | Cihaz matrisi | Kısmi: gerçek cihaz kartı + ayrı masaüstü/mobil Chromium; fiziksel PC/Android/iPad örneği bekleniyor. |
| 2 | CPU/GPU/DOM ayrımı | İyileştirme: 632/706 GPU zamanlayıcı çakışması engellendi, ayrı CPU/DOM ve governor telemetrisi; 20 gerçek WebGL2 testte GL hatası 0. |
| 3 | Tekrarlanabilir sahne | Kısmi: kaynak/yalıtılmış sahne A/B; tam oturum RNG tekrarı eski P127'de eksik. |
| 4 | p95/p99 ve drop dizisi | İyileştirme: 632 gerçek 60 Hz kaçan kare ve alt kalite sınırı raporu; tahmin ve sunum ayrımı açık. |
| 5 | Isınma/bellek döngüsü | İyileştirme: kapsamlı sahiplik testi; fiziksel sıcak cihaz süresi bekleniyor. |
| 6 | Dinamik iç çözünürlük | Mevcut 706/69/995; DOM ve tuval yeniden boyutlandırması ayrıldı; gerçek cihaz tabanının ölçümü gerekli. |
| 7 | CPU/GPU özel governor | Mevcut 706; ölçüm çakışması giderildi; yeni governor politikasına dokunulmadı. |
| 8 | Shader ısıtma | İyileştirme: 674 x138 gerçek HalfFloat/sRGB hedef varyantı 4×4/1×1 scissor ile ısıtılıyor; fixed mobil 15→8 link, auto düşüş ilk sorgu 6→0, auto yükseliş 7→0 link; beş gerçek WebGL profilinde piksel exact. |
| 9 | Shader varyantı | 671 anahtar düzeltmesi mevcut; 674 doğru encoding hedefini ve auto iki gerekli varyantı ısıtıyor. |
| 10 | Asenkron GPU derleme | KHR desteği yazılım çizicide yok; donanımda ölçülmeden agresif değişiklik yok. |
| 11 | GPU dirty upload | İyileştirme: 772/908 r147 WebGL1/2 A/B; 772 497664→249232 B, 908 396000→19620 B; 32,6 M RGBA kanal aynı. |
| 12 | Statik dekor birleşimi | Mevcut FPS17/754/993/995; mevcut anchor ve dekor A/B korundu. |
| 13 | Seçici uzak model LOD | Mevcut 70/760; mekanik hedef ve düşman sayısı korunuyor. |
| 14 | Görünmeyen iskelet işi | Kısmi: LOD ve rig birleştirme mevcut; sabit kemik upload kazancı donanım/gerçek sahnede doğrulanmadı. |
| 15 | Kamera culling | Mevcut 70/993 ve protected crowd; görünüm ve gölge istisnaları korunur. |
| 16 | Gölge bütçesi | Mevcut 70/993; kalite tabanı bozulmadan cihaza özel ölçülmeli. |
| 17 | Dinamik ışık bütçesi | Mevcut 89/154/904, havuz ve parlaklık sırası; yeni ışık azaltma yok. |
| 18 | Saydam overdraw | Kısmi: 19/21/994 bütçeleri; 674 ısınma çizim yükü azaldı ancak gerçek oyun fill-rate ayrı donanım ölçümü henüz yok. |
| 19 | Parçacık/iz veri aktarımı | İyileştirme: 908/772 dirty aralıkları, existing PSys; WebGL piksel aynı. |
| 20 | Decal havuzu | Mevcut x152 ve FX; 908 halka izinin dirty yazımı geliştirildi. |
| 21 | Postprocess kalite | Mevcut 706/composer kalite profili; 674 doğru hedef ve küçük scissor ısınması, final görüntü exact. |
| 22 | GPU sıkıştırılmış dokular | KTX2 pilotu: 5 örnek +%51 boyut, normal açı hatası; bu pilot üretime alınmadı. |
| 23 | Mip/filtreleme | Mevcut; 40 gerçek WebP görselde boyut, bitmap, renk kodlama, wrap/aniso/mip birebir. |
| 24 | Geometri sıkıştırma | Mevcut Meshopt runtime kısmi; tüm modeller üzerinde lisans, decode ve görüntü eşitliği kanıtı olmadan toplu yeniden kodlama yok. |
| 25 | Tek model decode/cache | GLTF singleton/cache mevcut; GLBC[name] promise ve GORSEL744 glb anahtarı aynı in-flight isteği birleştiriyor; kanıtsız değişiklik yok. |
| 26 | GPU kaynak sahipliği | İyileştirme: private bone texture 20×24 rig döngüsünde 25→481 yerine 25→25, 456 doku geri alındı; gerçek oyun rotasında 9 private iskelet ve 3 eski AO doku bırakma işlemi görüldü (global route A/B değil). |
| 27 | Uzamsal hedef sorgusu | Mevcut SG6; otomatik güçte erken kısa devre iyileştirmesi: 66.803→152 hypot, 3600 eş adım. |
| 28 | Çarpışma broad-phase | Mevcut protected crowd-contact/axis, mekanik değişmedi. |
| 29 | Yol bulma | İyileştirme: akış alanı hücre önbelleği 1.658.880→96.032 komşu taraması, ham/korumalı toplam 414.720 vektör eşit. |
| 30 | Ekran dışı görseller | Mevcut LOD/36 birim sınırı; AI hasar/zamanlama değiştirilmedi. |
| 31 | Tahsis azaltma | İyileştirme: 36_auto 3581 geçici filter dizisi→0, 132 olay ve durum eşit. |
| 32 | İş zaman bütçesi | İyileştirme: varlık yükleme/yeniden deneme ve ses decode kuyruğu; 995 mevcut görev dilimleme. |
| 33 | Ray/zemin sorgusu | Mevcut LOS tekrar hücre ve blocked footprint optimizasyonları; gerçek saldırı sınırlarına müdahale yok. |
| 34 | IK/kemik dirty hesap | Daha önce 675/852 temas/poz testleri var; yeni CPU kazanımı doğrulanmadı, animasyon kalitesi korunuyor. |
| 35 | Ses çözme/ses bütçesi | İyileştirme: gerçek 24 PCM özdeş, decode eşzamanlı tepe 15→4 mobil fixture, desktop 3; kritik ses/müzik yollarına dokunulmadı. |
| 36 | HUD dirty update | Mevcut 09b/cooldown/hud-orb; force boolean classList.toggle zaten idempotent, ölçülmüş fazladan mutasyon yok, görünüşü bozan değişiklik yapılmadı. |
| 37 | Menü/listeleri önbellekleme | İyileştirme: envanterde 144 gerçek düğüm/48 input için 6336→144 corpus rebuild, UI durum/kayıt değişimi yok; protected hub araması 36 tam render→0; 72 pBody replacement→0; 36 sorgu süresi masaüstü 280,5→29,0 ms, Android görünümü 507,2→52,2 ms, tablet görünümü 212,2→18 ms; aynı input/odak, gate27 seviye etiketi ve açma/geri/Escape korunuyor. |
| 38 | DOM yazım gruplama | İyileştirme: envanter sonuç sayacı 48→37 yazım; gereksiz corpus üretimi kesildi, gereken sınıf durumları birebir. |
| 39 | 3B portre on-demand | Mevcut protected inventory-stage, 673/688; tekrar eklenmedi. |
| 40 | GPU dostu menü geçişi | Mevcut 932/994, ağır backdrop blur zaten sınırlandı; yeni görsel dil yok. |
| 41 | Girdi önceliği | Mevcut 954/995 ve capture/online koruma; arama işi azaltıldı; fiziksel girdi-sunum ölçümü bekleniyor. |
| 42 | Panel altında arka plan | İyileştirme: offline pasif ağ/karakter paneli, kale NPC ve hub arka planındaki paint 60→20 çağrı; 60 UI callback korunuyor, online/özel 3B panel/dungeon NPC değişmedi. |
| 43 | Kontrollü önden yükleme | Mevcut 754 gerçek kullanılan modeller; doku yükleme kuyruğunun tepe baskısı azaltıldı. |
| 44 | Decode/cache taşması | İyileştirme: 40 gerçek doku yükleme 40→6 eşzamanlı; atlas callback 1001→1, sıra ve piksel/mip aynı. |
| 45 | Sürüm/ağ sıra | Mevcut sürüm cache ve yeniden deneme; doku çevrimiçi retry artık aynı sınırlı sıra; kayıt/çevrimiçi semantik değişmedi. |

Bu dosyada "mevcut" satırları daha önceki çalışmayı korumak anlamındadır. Yeni adaylar ancak birleşik kaynak, tam korumalı derleme ve ilgili regresyonlardan sonra yayınlanır.
