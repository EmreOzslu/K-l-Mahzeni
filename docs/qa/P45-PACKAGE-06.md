# DOT P45 · 06 (çalışma adayı)

Taban: `68351ef218465d3f5251c1ee5ff489553d7b07dc`, 302 önceki bağımsız kabul edilmiş müdahale korunur.
Güncel karşılaştırma main: `2c879a29eefcbc4d61e1ce333e45d66a2065f7c9`.
Taban build/verify ve 62/62 kritik host kapısı geçti. Ana dal / canlı web / APK değiştirilmedi.
Her madde ayrı ölçüm ve doğrulanmış davranış eşitliğine dayanır; yavaşlayan/önceden mevcut/yalnız test çalıştırıcısı optimizasyonları sayılmaz.
Fiziksel telefon/iPad/PC FPS ölçümü yok. Ürün grafiği, oyun dengesi, kayıtlar ve erişim sınırları korunur.

## Kabul edilen müdahaleler

| Alan | Ölçümlü optimizasyon | Güvenilirlik | Ölçüm ve davranış |
|---|---:|---:|---|
| Bölge/biome geometri | 4 | 0 | Pocket hücre okumaları 210989→152845, orman kenarı noise297288→264144, erosion komşu1686339→1421722, geçici çift dizi129066→0. 60 bölge +270 terrain tüm byte ve RNG aynı; native 16 bölge/88 terrain gerçek derlenmiş fonksiyon medyan34,9→30,7ms. Yavaşlayan chasm x-ellipse adayı tamamen geri alındı. |
| Alt takım doku hazırlığı | 5 | 0 | 20 gerçek native Canvas dokusu983040 RGBA, 70 model4.027.492 attribute/index değeri, 18 WebGL frame3.538.944 RGBA/draw/tri/GL0 birebir. Cold median61,8→27,5ms. Lattice floor884736→5120, field442368→327680, scratch trig/mod1048576→256/16384, clamp737280→409600 ve cache material classification100→2. |
| Karakter gelişim günlüğü | 3 | 1 | 100 değişmeyen olay statSnap100→0, son kayıt taraması3000→100; 500 filter/map/slice→0. Same-tick A→B profilinde kaybolan yeni B kaydı0→1, eski A0; exact raw diary/PERSIST, güncel stat, native Chrome ve mevcut 958 kapısı. |
| Brorest taşıma | 5 | 2 | Paint/FX Object.values240→0, avatar key arrays120→0; party ID7200→1200, kin CSS/görünürlük120→1, cap distance40→38, wire JSON24→12. Stale/equal ya da self pose kimliği bozmaz; eksik rig root sonraki avatar suppression'ını engellemez. Exact party fallback/packet/state; korumalı yerel smoke geçer. |
| Eğitim input yaşam döngüsü | 3 | 1 | No-card idle25→0/600 tick; extra DOM query600→0 ve Gamepad111000→0, Y skip layout2→1; görünür cadence, held edge, Esc/Y/near well priority aynı. Gizli/pagehide stale idle işi layout/DOM yazmaz. Full native tut/touch/controls gate. |
| Kayıt mühürü ve anonim rapor | 3 | 1 | 100 save FNV mapped ref14800→0, joined UTF16 349100→3600; leaderboard700 refs→0 ve 3790 units→0, eski FNV 200+13 vakada exact. Native File tekrar6→1, metadata timestamp→0; hata halinde URL+anchor leak1/1→0/0, JSON/copy/share/manual exact. |
| Dekor/doku hazırlığı | 4 | 0 | Gerçek 70×88 kat terrain reads15080→13172; dense190×190 outer5651→300, bone picks same; anisotropy3→1, tree PBR120→2 high/80→2 mid independent clones, material map getters245→92. Exact matrices/colors/RNG/WebGL; raw actual floor9,6→8,1ms, dense8→5,5ms. |
| Ekipman seti salt-okunur plan | 3 | 0 | 809 actual dry-run case exact steps/order/ref/error/no mutation; broad ID52200→6600, Object.values900 &8100→0, cross-ring occupancy kind9900→5200. 3000 native broad plans57,1→24,2ms; 958/959 combined and native desktop/mobile UI, ödeme/RNG değişmedi. |

İlk iki dalga 30 ölçümlü optimizasyon + 5 güvenilirlik =35; final ikinci kapsamlar ve birleşik kapılar yürütülüyor. Fiziksel FPS iddiası değildir.

| Ek alan | Ölçümlü optimizasyon | Güvenilirlik | Ölçüm ve eşitlik |
|---|---:|---:|---|
| Kat planı saf hesap | 3 | 0 | Kapı perimeter50.973 geçici çift→0, 1.334 perimeter aynı; dışlanan oda ön filtre openings1214→1026, ziyaret48673→41099; distField 366208 aynı hücre ve directional destructures1464832→36, irregular/fractional fallback korunur. 48 tam seed RNG4154 aynı, plan18,270→8,261ms 7/7 ham host; actual derlenmiş 24 plan/695 oda/40 sınır, RNG2081 ve yedi eşlenmiş warm state hash birebir, native ×96 medyan22,1→10,6ms (7/7). Daha yavaş nearest-ring/repair-scan tamamen reddedildi. |
| Korumalı kayıt metadata | 2 | 0 | 16 slot synthetic owner/member gerçek Chromium: mevcut marker parse62→16, create/lost ACK62→18; early single1→1, full16→16, uncertain0→0. 16 iptal silme prompt parse16→1, uzun/bozuk/restore/revision fallback exact24→5; kişi/hesap sınırı, onay, revizyon/CAS ve veri aynı. |

Şu ana kadar 35 ölçümlü optimizasyon + 5 güvenilirlik = 40 aday. Son yaşam döngüsü, uzak avatar sahipliği ve kasaba hizmet kataloğu doğrulaması sürüyor.
| Unvan DOM yaşam döngüsü | 3 | 1 | 60 saniye seçili unvan 60 kardeş node→1; ayrı mevcut doğru node text writes60→0; koşulsuz kapalı başarım zamanlayıcısı30/dakika→0. Native tam oyun unvan değişimi/deselect/2. kahraman aynı görsel ve gold/ach; artık stale unvan yok, pageerror0. |
| Uzak avatar/FX hazırlığı | 3 | 2 | 128 frame×3 rig: remote getter2688→1536, sentetik eq1152→384, 128 bitmask/slot görünümü aynı; 50 glow mesh için geometry50→1, bağımsız material ve pozlar aynı. Retired model callback guard/disposal1→0, gecikmiş attach2→0; scene orphan charge50→0, material dispose50 ve ortak geometry dispose0. |

Toplam **41 bağımsız ölçümlü optimizasyon + 8 güvenilirlik düzeltmesi = 49 müdahale** (ikinci kapsam final doğrulaması sürüyor).
Kasaba rehberi x963 için üçüncü DATA adayı reddedildi: gerçek 41 interaction/14 satır town ortamında warm refresh sürelerinin iki yönde kararlı iyileşmesi gösterilemedi; küçük grup tahsis maliyeti arttı. Kaynağın veya rotanın hiçbir bölümü taşınmadı, sayıma girmez. Değiştirilmemiş baseline'da otomatik sefer/kale rota varış denemesi 2801 tik/d21,03 başarısızlığı ayrı teşhis gerektirir; bunu yeni paketin hatası ya da çözülmüş hata saymıyoruz.

## Birleşik doğrulama (ara kayıt)

- Derleme/verify 882 modül, 407 dış ses, 409 bağlı ses; kritik host 62/62 PASS. Brorest social-ui fixture gerçek DOM getAttribute eksik değerinde null döndürüyor; bu test uyumluluğu yeni müdahale sayılmadı.
- Korumalı assembler compact 10.222.493→9.158.252 karakter; 1507 varlık listesi doğrulandı. Kimlik kapsamı/sentetik kayıt smoke sürüyor.
- Birleşik actual native title: ilk unvan 3 node→1, değişim/deselect/ikinci karakter native fixture, görsel ilk node/ödül aynı; tutorial actual ilk kart, Esc, yeni Y, hold, near-well etkileşim önceliği ve panel kapanışları exact.
- Birleşik C7 actual local 2 bağlam, kat2/5/12, rejoin, su/kapı/reaksiyon audit, MATCHING_FAILURES []. Canlı hesap/veri kullanılmadı.
- Gerçek normal küçük Brorest roster raw paint + local FX benchmark: 20k warm tick medyan empty8,05→6,0ms, lone16,25→14,1, small23,1→18,9, normal44,95→27,05, full99,55→40,05; iş ölçümü değil donanım FPS.
- Birleşik native bölge/terrain ve KAT499 testleri aynı typed state/seed/RNG eşitliğiyle geçti; KAT plan ×96 26,3→11,8ms yerel, bağımsız tekrar 22,1→10,6ms.
- Brorest/uzak avatar bağımsız korumalı assembler ve iPhone/desktop smoke PASS. Root'un birleşik smoke ilk koşusu birkaç eşzamanlı Chromium testi sırasında iPhone karakter oluşturma click aşamasında browser Target crashed; tamamlanmış sayılmadı, izole tekrar gereklidir.
- Root korumalı smoke izole tekrarında iPhone/desktop PASS; iki durumda kapsam doğru, kayıt GET akışı, sıfır gerçek hesap yazması ve create panel, sayfa hatası yok. İlk Target crashed koşusu ayrı zamanlama/ortam anomalisi olarak belgeli.
- Final native uzak avatar: eşlenmiş Three r147 fixture world transform/geometry/pose exact; ek gerçek unseeded tam oyun deneyinde dört maskenin görünürlükleri aynı ve sekiz render GL0, orphan temizlendi; eşlenmemiş startup mutlak glow konumu farklı olduğundan onun paritesi **iddia edilmedi**.
- Birleşik V10 sağlık mobil5: kalite dönüşü 5.131 ms, panel 300/2100ms display none, 30/30 düşman, pageerror0, PASS. PC8 birleşik izole test PASS: 139 bot eylemi, 30/30 düşman, uzayan üçgen yok, kalite dönüşü5.796ms, panel300/2100ms display none, pageerror0. Önceki P45-05 timing dalgalanması biliniyor; fiziksel kararlılık iddiası yok. Eşlenmiş 67 düşman battle iki sıra sonuçları sürüyor.
- Son kesin kaynak ağacı build/verify PASS ve kritik host **62/62** PASS. İzole mühür tekrarında 0,2836→0,2818 ms/çağrı; büyük geçici diziler/join birikimi ölçülü azaldı, ham medyan yavaşlamadı.
- Önceki DOT302 dalı→bu DOT351 adayı aynı Chromium159/SwiftShader, 70×88/hash2610922282, 67 düşman ve 96 sabit oyun adımı: iki sıra da state/RNG/draw/tri parity true, warm/runtime GL0. A/B total p50/p95 7/18,9→7/16,6ms; B/A aday→önceki 6,7/13→6,4/13,4ms. p95 iki sırada da aday lehine, medyan küçük/karışık; fiziksel 60 FPS garantisi veya toplam global FPS yüzdesi çıkarılmaz.
- Son birleşik mobil ve PC sağlık testleri strict eşikler değişmeden PASS; önceki paket dalgalanması biliniyor. Gerçek oyuncu cihazı testi yok, canlı yayın yapılmamıştır.
- Güncel canlı main2c→tam DOT351 adayı ek A/B ve B/A: aynı 67 düşman/96 tick layout, state/RNG, draw ve triangle parity true, çalışma GL0. Main→aday p50/p95 6,4/11,5→6,3/13,3 ms; ters aday→main 6,6/11,2→6,9/14,3 ms. Farklar yön değiştiriyor; genel GPU/FPS kazanımı ya da kesintisiz fiziksel 60 FPS iddiası yapılmıyor. Main warm GL1281 bilinen portre atlas hatası, aday GL0.
- Nihai kapsam **41 ölçümlü ayrı optimizasyon + 8 gerçek güvenilirlik düzeltmesi = 49**; önceki 302 korunarak 351 toplam aday. Korumalı kapı, source critical, mobil/PC sağlık ve native scene eşitliği doğrulandı. Mevcut sefer/kale rota yürüyüş baseline hatası ayrı teşhis olarak açık; DATA3 reddedildi. Koordineli yayın kararı alınmadı, main/web/APK değiştirilmedi.
