# DOT P45 · 05 (çalışma adayı)

Taban: önceki 251 kabul edilmiş değişikliği koruyan `0ede517a443accd5f76739258ee82e80fb9ff080`.
Bu paket için karşılaştırılan güncel main: `2c879a29eefcbc4d61e1ce333e45d66a2065f7c9`. Son Opus V10-HATA değişiklikleri kaynakta korunmuştur; C3 testindeki beklenen davranış mevcut gerçek hazard döngüsüne güncellendi (sayım dışı uyumluluk).
Main veya canlı web/APK değiştirilmedi. Fiziksel cihaz performansı ölçülmedi. Kayıt, hesap, sunucu bayrağı veya canlı D1/Firestore verisi değiştirilmedi. Optimizasyon sayısı yalnız bağımsız kabul edilmiş ölçümlere dayalıdır; kaynak işlemleri, tahsisler, iş kesintisi ve yazılım tarayıcı süreleri donanım FPS garantisi değildir.

## İlk dalga

| Kapsam | Ölçümlü optimizasyon | Kalite/güvenilirlik | Kanıt |
|---|---:|---:|---|
| Kayıt kanalı | 5 | 0 | Gerçek yerel Worker 18 akış isteği ve Chromium: tampon 3.670.016→0 bayt, mühür üyeliği 62.748→498, 1.650→0 geçici envanter referansı, 20 menü tıklamasında 300→0 tam parse, 90 kayıt olayında 364→4 sayısal dönüşüm. Hesap/revizyon/draft/CAS birebir. |
| Saf geometri | 6 | 0 | [Kaynak ve seed kanıtı](p45-05b-geometry.md), native 67 düşman / 96 adım aynı durum/çizim/RNG; ilk wallDist adayında ölçülen yavaşlama nedeniyle değişiklik reddedildi, satır dolgu ile ayrı kanıt sağlandı. |
| iPad/geri dönüş | 3 | 3 | [Bağlam ve zamanlayıcı](p45-05b-life.md); 60 sn idle poll240→0, 600 saat okuması→0, 20 zamanlayıcı→1; gizlenme, bağlam kaybı, yinelenen pagehide snapshot onarımları. Gerçek Chromium/iPad emülasyonunda GL0, hero durumu aynı. |
| Parti/Ağ | 5 | 1 | [Yerel iki bağlam ve paketler](p45-05b-net.md), 96 snapshot, 67 düşman, 12 yeniden bağlanma/kat, byte ve otorite eşleşmesi; geçersiz timestamp eski doğru örneği düşürmüyor. |
| Demirci salt-okunur katalog | 3 | 0 | [Katalog](p45-05b-data.md), 80 dil sınıf/parça kombinasyonu, gerçek mobil TR/masaüstü EN UI, 32.800→0 sıcak tarama, 160→0 sıralama, özel 7.200→0 projection; dış API yeni mutable kopya. |
| Görsel/model kaynak işi | 5 | 0 | Aynı URL/cache/callback kimliği, rig kayıt key scan500→0, Box3 vektör20→0, renk çarpımı16→8, Base64 native byte exact (1.019 sınır vakası). 6 gerçek GLB/1.228.800 RGBA/24 draw/27.268 tris, GL0. Önceden korumalı paketin uyguladığı GLB matrix geçişi tekrar sayılmadı; kaynak değişikliği geri alındı, mevcut protected anchor korunur. |

İlk dalga: 27 ölçümlü optimizasyon + 4 güvenilirlik adayı, toplam 31. Final birleşik doğrulama ve ikinci dalga sürüyor. Tamamlanmamış 45'lik paket olarak değerlendirilmelidir.

## İkinci dalga

| Kapsam | Ölçümlü optimizasyon | Kalite/güvenilirlik | Kanıt |
|---|---:|---:|---|
| Korumalı karakter arşivi | 4 | 0 | 12 gerçek arşiv açılışında tam parse360→0, tarih format kurulumu108→12, seçili/fallback slot araması13/6→1/2, imkânsız büyük kayıt buffer524.456→0 bayt. TR/Istanbul EN/LA, 16 GET, sıfır yazma, bozuk kayıt ve 9 UTF-8 sınır aynı. |
| İkon verisi | 4 | 0 | [İkon seçici](p45-05b-icon-data.md), 560 katalog +1937 gerçek item tabanından 9988 birebir SVG/shape/silhouette sonuç, 2321 Unicode hash. Silhouette hash9985→0, renkli hash spread9985→0 ve gereksiz sınıf/silah bağlamı azalır. Önceki 256 ikon testi aynı. |
| Açık dünya | 2 | 0 | [Forest ve yol](p45-05b-world-geometry.md): FBM hash722.000→5.436, round99.100→33.340, 10 seed tüm grid/road/seen ve 72.200 Float64 örneği aynı. Native generator ×8 medyan30,4→26,7 ms (local yazılım). |
| AO ve doku hazırlığı | 3 | 0 | 70×88 gerçek kat: sınır kontrolleri166.320→8.424, scratch98.560→49.280 bayt, 24.640 RGBA ve render baytı birebir. Native 20 çağrı sıcak medyan14,3→7,1 ms. Tone16→8, uniform/program/color birebir; 270 host haritası 3.180.456 RGBA aynı. |
| Dokunma/tuş koruyucu | 2 | 2 | [Guard](p45-05b-life2.md): 60 sn gizli scan600→0, style120→0, 120 görünür taramada 1320→0 değişmeyen WeakMap yazımı; gerçek Chromium gizli timer13→0. Hızlı aç-kapa guard süresi korunur, ilk geçiş marker eksikliğinde yanlışlıkla tıklama engellenir; aynı 650ms izin, fiziki klavye emülasyonunda filtre odak ve Enter aynı. |
| Parti C7 durum eşitleme | 3 | 0 | [733 eşitleme](p45-05b-party-sync.md): değişmeyen gate JSON120→1, state nesnesi120→2, sandık önceliğinde guard taraması8040→0, reaksiyon imzası100→3. Paket sırası, seq, geç katılma, sahip ölümü ve bozuk şekil fallback aynı. |

İlk dalga 27 + ikinci dalga 18 = **45 ölçümlü optimizasyon**. İlk dalga 4 + ikinci dalga 2 = **6 ayrı güvenilirlik düzeltmesi**. Toplam 51 aday müdahale; yavaşlayan wallDist uygulaması ve korumalı pakette zaten var olan GLB matrix geçişi yeni madde sayılmadı. Açık kalan birleşik gate varsa yayın durur.
## Birleşik adayın gerçek doğrulaması

- 882 modül / 407 dış ses, 409 bağlı ses ile `tools/build.py --verify` geçti; x72 kaynağını içeren varlık atölyesi HTML'i de üretildi. **62/62 kritik host** kaynak kapısı geçti.
- Korumalı paket gerçek assembler ile compact 10.212.188 → 9.151.262 karakter, 1507 izinli varlık. iPhone ve masaüstü Chromium emülasyonu: 16 scoped GET, sıfır yazma, giriş kapsamı doğru, karakter oluşturma paneli açıldı.
- C7 final: 2 ayrı yerel tarayıcı bağlamı, 2/5/12 kat, üç yeniden bağlanma, su/kapı/reaksiyon, sıfır eşleşme hatası. Gerçek netSnap→serialize→netRecv→puppetStep: 96 adım, 47 ortak gerçek düşman, wire+state checksum `17eb720cd8ef6105d00ac26831762202831eed4488168be019bdef8773a566b8` iki sürümde aynı, kalıcı veri yok.
- Gerçek yüklenmiş orman generator: 10 seed 36.100 hücrelik grid/road/seen ve 577.600 Float64 baytı aynı; 1.880 RNG çağrısı aynı, 0 page error; birleşik ×8 sıcak medyan 28,7 → 22,9 ms.
- iPad emülasyonu gerçek WEBGL bağlam kaybı: kayıp sırasında onarım taraması 2→0; dönüşte iki sürüm de 2 tarama, aynı hero durumu [3,3,1,0,60], GL0 ve sayfa hatası0. Gerçek web TR/EN, APK bridge/bridge olmayan emülasyonlar: erken pointer engeli doğru, Enter/Space ve odak doğru.
- V10 sağlık botu mobil5: 138 eylem, 30/30 düşman, uzayan üçgen yok, kalite en alta→en üste 5.247 ms, panel arkası [1,block,1], pageerror yok, PASS. PC8 ilk birleşik çalıştırmada 130 eylem; kalite 5.723 ms, 30/30 düşman, uzama/oyun eylem hatası yok. Panel görüntüsü [1,block,1] oluştu, ancak kapanış sonrası 300 ms katı kontrol kırmızı. Aynı Chrome ve sahnede izole tekrar: main PC8 141 eylem, kalite 5.206 ms, panel 300/2100 ms display none, PASS. Aday PC8 ikinci koşu 137 eylem, 30/30, panel 300/2100 ms display none, PASS panel; ancak 9 sn içinde hızlı kalite dönüşü gerçekleşmedi (G9=0), diğer kapılar başarılı. İki aday koşusu farklı zamanlama alt kapısında kırmızı, bu nedenle PC sağlık kapısı kararlı yeşil sayılmıyor. Opus’un 1015/69 kalite kuralı ve güncel main kaynakları korunuyor; bu aşamada canlıya geçilmez.
- Floor55 orta kalite gerçek seed7, baseline ve aday: 7 oda, iki model dosyası HTTP200, 7553 verteks/45000 indeks, sıfır uyarı ve pageerror.
- Ana dal 2c879a29 için build/web/APK/sağlık CI geçti; açık demo version.json exact 2c879a29 ve request/ready 200 ready. Bu 51 değişikliğin kendisi **yayınlanmadı**.
- Final eşlenmiş 67 düşmanlı 96 adım, Chrome for Testing 159.0.8154.112/SwiftShader: iki sıra da layout70×88/hash2610922282, oyun durumu, RNG, çizim çağrısı/üçgen **birebir**. Main→aday toplam step p50/p95 **6,7/14,2 → 6,9/13,9 ms**; ters sıra aday→main **6,5/10,2 → 6,3/10,1 ms**; GPU ölçülen kuyruk 0/0,1ms aynı. Main warm GL1281 bilinen portre atlas hatası adayda 0; çalışma GL0 her iki sürüm. Farklar küçük/karışık, genel FPS artışı veya fiziksel 60 FPS garantisi yok; ölçülen ayrı işlem ve hazırlık kazanımları geçerlidir.
- PC8 üçüncü izole tanı koşusu orijinal eşikler korunarak tamamen PASS: 133 bot eylemi, 30/30 düşman, uzama/oyun hatası yok; 45 Hz yazılım kalibrasyonu altında hızlı kalite dönüşü 5.601 ms, panel 300/2100 ms display none, panel null, GL testinin açılım koşulları korunuyor. İlk iki aday koşusundaki farklı zamanlama alt-kapıları nedeniyle tekrarlar arası kararlılık henüz fiziksel cihazda kanıtlanmış değildir; en son birleşik PC ve mobil sağlık testleri yeşil. Paket **koordineli yayın adayıdır, canlı sürüm değildir**.
