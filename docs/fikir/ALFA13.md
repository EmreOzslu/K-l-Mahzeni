# Alfa 1.3 · Fikir kayıtları ve kararlar

> **2026-12-03 · Harmanlandı:** Bu fikirler F1–F20 koduyla revize paketlere dağıtıldı (R1: F19 · R2: F7 F9 F10 F18 · R3: F12 F15 F20 · R4: F1–F6 F11 F13 F16). Aşağıdaki "K11" önerisi bunun yerine geçti; plan `docs/PLAN.md` §2, görev kartı `kx.py pk R2`.
>
> **2026-12-03 · Durum:** ✅ F19 (R1 `aa5ea70`) · 🟡 F7 F9 F10 F18 (R2 `89db983`, gerçek cihazda ölçülmedi) · ✅ F15 kıyas oku ve toplu hurda (DI1 `5c8d92a`) · 🟡 F16 Lanetli Sandık (DI4 `6d248e8`), F20 günlük pano ve Kodex (DI4/DI6) · ⬜ F1 F2 F4 F12 (Paket 2) · ⬜ F3 F5 F6 F11 F13 (Paket 1) · ⏸ F8 F14 F17.

Kaynak: Emre'nin 20 maddelik öneri listesi (2 Aralık 2026). Bu dosya her fikrin **kararını**, **FPS riskini** ve **kabul kriterini** tutar. Görev listesi tek kaynak `docs/PLAN.md` kalır; burada seçilen paket oraya `K11` olarak eklenecek.

Kural (`docs/AGENT_QUICK.md`): 60 FPS altına düşen hiçbir şey kabul edilmez. Her fikir `tools/perf.py` kapısından geçmeden bitmiş sayılmaz.

## Kararlar

Anahtar: ✅ al · ✏️ düzeltilerek al · ⏸ sonraya · ❌ şimdilik alma. FPS: düşük / orta / yüksek (tahmini risk).

| # | Fikir | Karar | FPS | Kısa gerekçe |
|---|---|---|---|---|
| 1 | Void masking (uçurum, parapet, kenar sisi) | ✅ | düşük | Statik geometri, bir kez kurulur |
| 2 | Fener havuzu + vinyet | ✏️ | düşük | Gerçek dinamik ışık yasak; havuz yapay, vinyet CSS |
| 3 | Düşman materyal + elit rün halkası | ✏️ | düşük | Hit-flash korunur; yeni doku yerine tint ve decal |
| 4 | Biyom hava/çevre canlılığı | ✏️ | orta | Sabit havuzlu partikül; önce tek biyom (Kül) |
| 5 | Kırılabilir çevre, tuzaklar | ✏️ | orta | Sandık/varil alfa 1.3'te; tuzak ve çekme sonraya |
| 6 | Sürü AI ve rol sinerjisi | ✅ | orta | Hedef 0,2 sn'de bir; her kare pathfinding yok |
| 7 | Mükemmel kaçınma | ✅ | düşük | Saf mantık, en yüksek hisse/maliyet oranı |
| 8 | Çok fazlı 25/50 patronları | ⏸ | yüksek | Zemin ve geometri değişimi büyük iş; Alfa 1.4 |
| 9 | 3 vuruşlu temel saldırı | ✅ | düşük | Animasyon ve hit kuralı; kılıç tutuşu K7'de yeni |
| 10 | Savaş okunabilirliği | ✅ | düşük | renderOrder, saydamlık, efekt tavanı |
| 11 | Oynanışı değiştiren unique etkiler | ✏️ | orta | İlk pakette 3 etki; zincir sayısına tavan |
| 12 | Pasif ağaçta görsel kimlik | ✏️ | orta | Önce dal renkleri (ucuz); ikonlar sonra, atlas ile |
| 13 | Risk-ödül sunakları | ✅ | düşük | Kat başına en çok bir sunak; denge Emre'de |
| 14 | Ocağı ana döngüye bağlama | ⏸ | orta | K10 üs sistemine bağlı; yalnız tek bağlantı şimdi |
| 15 | Tek bakışta kıyas, toplu hurda | ✅ | düşük | UI; geri alma olmadan toplu hurda yok |
| 16 | Dinamik zindan olayları | ✅ | orta | İki tür ile başla; mevcut spawn sistemi |
| 17 | Online parti kombo ve rally ping | ⏸ | — | Durum senkronu ve hile riski; K8 bitmeden değil |
| 18 | Dinamik müzik + imza sesler | ✏️ | düşük | Sesler şimdi; müzik katmanı ve iOS kısıtı sonra |
| 19 | Kumanda ve dokunmatik sürtünme | ✅ | düşük | H paketi (hata 2 ve 4) ile birlikte |
| 20 | 5 dakikalık oturum hedefleri | ✅ | düşük | Tasarım ağırlıklı; S1 ve mühür varlığı doğrulanmalı |

> **Durum (2026-12-03, R1–R4):** ✅ uygulandı: 1, 2, 5, 7, 9, 10, 11, 12 (dal rengi), 13, 15 (çöp önerisi), 16, 18 (imza sesler), 19, 20 · 🟡 kısmi: 3 (rün halkası var; kalıcı beyazlık tonu açık soru 1'i bekliyor), 4 (mevcut biyom partikülleri; sancak salınımı yok), 6 (kite + ağır vuruş kilidi; kuşatma yok) · ⏸ 8, 14, 17. Hepsi gerçek cihazda ölçülmedi.

## Ayrıntılar

### 1 · Void masking
- **Öneri:** Duvarların dışına uçurum katmanı, kalın parapet, kenarlardan sis.
- **Karar:** ✅. Uçurum ve parapet tek seferlik statik mesh; sis kenarda yumuşak sprite veya gradyan, hacimsel sis değil.
- **Kabul:** Harita kenarında "havada kutu" hissi gider; `perf.py` kapısı geçer.

### 2 · Fener havuzu ve vinyet
- **Öneri:** Oyuncu etrafında sıcak ışık havuzu, köşelerde karanlık vinyet.
- **Karar:** ✏️. **Yeni dinamik ışık eklenmez** (AGENT_QUICK kuralı). Havuz, zemine eklenen yumuşak additive decal (`decal13`) ile yapılır ve oyuncuyla birlikte taşınır. Vinyet CSS radial-gradient katmanıdır; GPU post-process değildir.
- **Kabul:** Görsel fark var, kare süresi değişmez. LOW kalitede havuz sadeleşir.

### 3 · Düşman materyali ve elit kimliği
- **Öneri:** Düz beyaz/parlak siluetler kalkacak; tipe göre mat kemik, paslı zırh, çürük deri, kürk; elitler rün halkası veya aura ile.
- **Karar:** ✏️. Önce hangi beyazlığın **hit-flash** (vuruş geri bildirimi, okunabilirlik için değerli) hangisinin kalıcı olduğu bulunur. Hit-flash kalır. Kalıcı beyazlık, tipe göre `pbr()` önbelleğinden ton (tint) ile çözülür; her tip için yeni doku açılmaz (piksel başına doku okuma sınırı).
- **Elit:** Ayak altı rün halkası `decal13` ile; aura yerine yalnız halka (ucuz).
- **Kabul:** Tipler tek bakışta ayrılır; kare süresi değişmez.

### 4 · Biyom hava ve çevre canlılığı
- **Öneri:** Kül korları, bataklık sisi, kripta damlaları, sallanan sancak ve zincir.
- **Karar:** ✏️. Partiküller **sabit havuz** (örn. sahne başına üst sınır, LOW'da yarısı); kare başına `new` yok. Sancak ve zincir için basit sinüs animasyonu; fizik yok.
- **Kabul:** İlk pilot yalnız Kül Yağmurları; ölçüm sonucu olmadan diğer biyomlara yayılmaz.

### 5 · Kırılabilir çevre ve tuzaklar
- **Öneri:** Varil, sandık, kemik yığını kırılsın; içinden can küresi veya altın çıksın. Tuzaklar düşmanları çeksin.
- **Karar:** ✏️. Alfa 1.3'te yalnız kırılabilir sandık ve varil. `InstancedMesh` içinde tek instance silmek pahalı; kırılan obje sabit sayıda havuzlanmış parça ve bir ödül olarak yapılır. Tuzak ve çekme mantığı ikinci faz.
- **Kabul:** Kırılma kare süresini düşürmez; ödül tavanı var.

### 6 · Sürü yapay zekâsı
- **Öneri:** Kalkanlı öne geçsin; okçu ve büyücü mesafe korusun; rahip arkadan güçlendirsin.
- **Karar:** ✅. Rol başına basit kural ve hedef noktası; hedef her 0,2 saniyede bir yenilenir, kare başına pathfinding yok.
- **Kabul:** 60+ düşmanlı sahnede JS ≤ 6 ms (MID ölçümü).

### 7 · Mükemmel kaçınma (karşı hamle)
- **Öneri:** Telgrafın son anında takla, kısa duraksama, kaynak dolumu veya garantili kritik.
- **Karar:** ✅. En iyi oran. Önce mevcut düşman telgraf süresi kod üzerinden doğrulanır; yoksa telgraf süresi tanımlanır. Duraksama en çok 60 ms. Ödül tek bir seçenek olarak başlar (öneri: bir sonraki vuruşta garantili kritik). Mobilde aynı mekanik dokunmatik takla ile.
- **Kabul:** Pencere ayarı `SET` içinde; gerçek cihazda hissedilip ölçülmedi notu.

### 8 · Çok fazlı patronlar
- **Öneri:** %60 ve %30'da zemin çatlasın, alan daralsın, büyük alan saldırısı.
- **Karar:** ⏸. Zemin değişimi ve yeni geometri FPS riski yüksek ve iş büyük. Alfa 1.4'te, tek faz pilotu (%50'de tek alan saldırısı telgrafı) ile başlanır.

### 9 · 3 vuruşlu temel saldırı
- **Öneri:** Hızlı kesik, ters savurma, ağır bitirici; üçüncüde geniş alan, geri itme, tok ses.
- **Karar:** ✅. Animasyon ve vuruş kuralı; ses ayrı kanal. Kılıç tutuşu K7'de yeni bitti, bu yüzden rig değişikliği öncesi `tools/pose.py` ile yakın çekim.
- **Kabul:** Üç vuruş sırayla çalışır, combo sıfırlanma süresi var.

### 10 · Savaş okunabilirliği
- **Öneri:** Kritik net, minyon efekti saydam, düşman telgrafı en üstte.
- **Karar:** ✅. `renderOrder` sırası, minyon efektlerine saydamlık, kalabalıkta efekt tavanı (havuzlu `addFx`). Telgraf sprite'ı `depthTest` kapalı.
- **Kabul:** Yoğun savaş sahnesinde telgraf her zaman görünür.

### 11 · Oynanışı değiştiren unique etkiler
- **Öneri:** Ateş topu üçe bölünsün, klonlar patlasın, mızrak iz bıraksın.
- **Karar:** ✏️. Değerli, ama her bölünme ek mermi demek (`spawnProj`). Alfa 1.3'te üç etki, bölünme zinciri en çok bir kez, aktif mermi tavanı. Diğer etkiler sonraki pakette.
- **Not:** Etki isimleri ("Ayna Dansçısı" gibi) mevcut beceri listesiyle eşleştirilecek; eşleşmeyen yeni isim açılmayacak.

### 12 · Pasif ağaç kimliği
- **Öneri:** Büyük düğümlere ve keystone'lara ikon, dallara tema rengi.
- **Karar:** ✏️. Önce dal renkleri (ucuz). Düğüm sayısı çok, ikonlar tek atlas dokusunda olmalı. Pasif ağacın DOM mi canvas mı olduğu kod okunarak kontrol edilir.
- **Kabul:** Keystone ayırt edilir; ağaç açılışında kare süresi düşmez.

### 13 · Risk-ödül sunakları
- **Öneri:** Hızlanan düşmanlar + iki kat efsanevi şans; 30 saniye pusu, garantili mühür sandığı.
- **Karar:** ✅. Kat başına en çok bir sunak. Dengeyi Emre belirler (x2 şans ekonomiyi bozmasın diye sınırlı süreli olmalı). Öneri: sunak kararı kayıtlı, koşu içinde bir kez.
- **Kabul:** Sunak seçimi ve sonucu test edildi; ödül tablosu değişmedi notu.

### 14 · Ocağı ana döngüye bağlama
- **Öneri:** Demirci, simyacı, muhafız kuleleri zindana kalıcı kapasite ve çağrılabilir destek versin.
- **Karar:** ⏸. K10 üs sistemine bağlı. Alfa 1.3'te yalnız tek bağlantı: demirci seviyesi iksir kapasitesini artırır. Muhafız çağırma K10'da.

### 15 · Tek bakışta kıyas ve hızlı temizlik
- **Öneri:** Yeşil/kırmızı ok, tek tuşla toplu hurda veya altın.
- **Karar:** ✅. UI, FPS etkisi yok. Toplu hurdada onay penceresi ve geri alma olmadan işlem yok (yanlış tık tek eşyayı değil, bir grubu kaybettirir).

### 16 · Dinamik zindan olayları
- **Öneri:** Kafes tüccarı kurtarma, kaçan ganimet yakalama, lanetli sandık dalgası.
- **Karar:** ✅. İlk pakette iki tür (kafes tüccarı, lanetli sandık). Dalga mevcut spawn sistemini kullanır. Kaçan ganimet sonraki pakete.

### 17 · Online parti kombo ve rally ping
- **Öneri:** Dondurulan düşmana diğerinin vuruşu ekstra kırılma hasarı; işaretleme ödülü.
- **Karar:** ⏸. Kombo, düşman durumunun tüm oyuncularda aynı olmasını ister. Bu K8 (online sağlamlık) işi; önce orası biter. Rally ping düşük maliyetli, K8 sonrası ilk iş olabilir.
- **Not:** Online misafirin determinizmi (`seeded()`) korunmalı.

### 18 · Dinamik müzik ve imza sesler
- **Öneri:** Savaşta ritim yükselsin, patron odasında tema değişsin, efsanevi düşüşte ikonik çınlama.
- **Karar:** ✏️. İmza ses (efsanevi düşüş, kritik) hızlı kazanım, Alfa 1.3'te. Müzik katmanı ve tema geçişi sonra; Safari/iOS ses kısıtı (kullanıcı dokunuşu olmadan çalmaz) hesaba katılacak.

### 19 · Kumanda ve dokunmatik sürtünme
- **Öneri:** D-Pad ve L1/R1 ile çanta, ayar, pasif ağaç geçişi; mobilde kenar düğmeleri ergonomik.
- **Karar:** ✅. Bekleyen hata 2 ve 4 ile birlikte H paketine girer. Gerçek iPad ve Android ölçümü olmadan "ergonomik" denmez.

### 20 · 5 dakikalık oturum hedefleri
- **Öneri:** Haftalık patron, S1 sezon yolculuğu, Hızlı Mahzen; günlük mühür, haftalık rekor, üs yükseltmesi.
- **Karar:** ✅. Büyük kısmı tasarım ve kayıt alanı (`PERSIST`). S1, haftalık patron ve mühür mekaniklerinin kodda var olup olmadığı önce doğrulanır; yoksa sıfırdan iş olarak yeniden planlanır.

## Önerilen Alfa 1.3 paketi (K11)

Dört madde, etkiye ve FPS riskine göre seçildi:

| Kod | Madde | Neden |
|---|---|---|
| A | 7 · Mükemmel kaçınma | En büyük his kazancı, düşük maliyet |
| B | 9 + 10 · 3 vuruşlu combo ve okunabilirlik | Dövüşün temel ritmi; efekt tavanı ile birlikte |
| C | 1 + 2 · Void masking ve fener havuzu (dinamik ışıksız) | Atmosferin en görünür kazancı, statik geometri |
| D | 3 · Elit kimliği ve siluet düzeltmesi | Kalabalıkta okunabilirlik; hit-flash korunur |

Ertelenenler: 8 (patron fazları), 14 (ocak), 17 (online kombo). Diğerleri sonraki paketlerde, `PLAN.md` içinde.

## Alfa 1.3 uygulama prompt'u (taslak)

> `docs/AGENT_QUICK.md` ve `docs/fikir/ALFA13.md` oku. Yalnız K11'in A, B, C, D maddelerini yap; ertelenenlere dokunma.
>
> Kurallar: 60 FPS şiarı önce gelir. Yeni dinamik ışık ekleme. Kare başına `new` ve DOM yazımı yok. Her pahalı özellik `fgApply` (`69_fps.js`) ile kademeli olsun; LOW'da sadeleşsin.
>
> Sıra: (1) A — mevcut telgraf süresini kod üzerinden bul; yoksa tanımla; kaçınma pencere ve ödülü `SET` içinde. (2) B — üç vuruşlu combo; üçüncü vuruş geniş alan ve geri itme; telgraf en üst katman; efekt havuz tavanı. (3) C — statik uçurum ve parapet; fener havuzu decal ve vinyet CSS ile; dinamik ışık yok. (4) D — düşman materyalinde kalıcı beyazlık tint ile çözülsün, hit-flash kalsın; elit rün halkası `decal13`.
>
> Her adımda `kx.py d/g/s` ile bul, düzenle. Bitirince `tools/ship.sh "K11: …" --perf`. `PLAN.md` içinde K11 satırını güncelle; `fikir/ALFA13.md` kararlarını işaretle.
>
> Dönüşte: ne yapıldı, perf kapısının sonucu, gerçek cihazda ölçülmediği açıkça yazılmış. Test edemediğini açıkça söyle.

## Açık sorular (Emre)

1. Ekrandaki düz beyazlık hit-flash mı, yoksa kalıcı bir efekt mi? (Madde 3 buna göre değişir.)
2. Mükemmel kaçınmanın ödülü: garantili kritik mi, kaynak dolumu mu? Ben kritik öneriyorum.
3. Sezon S1, haftalık patron ve mühür sistemleri mevcut mu? (Madde 20.)

## Ek · Açık kaynak referans adayları (Alfa 1.3 ve sonrası)

Kaynak: web araması (3 Aralık 2026). Bakım, lisans ve yıldız sayısı tek tek doğrulanmadı; kullanmadan önce son commit tarihi ve lisans kontrol edilecek. Kod kopyalanmaz, yalnızca bağımlılık olarak eklenir ya da fikir alınır. Projede three.js **r147** sabit: WebGPU/TSL tabanlı ve `drei` gibi modern kütüphaneler doğrudan kullanılamaz.

| Kategori | Aday | Oyuna uygunluk |
|---|---|---|
| Post-process | [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) | Vignette ve bloom; r147 sürüm uyumu kontrol edilmeli. Vinyet için CSS daha ucuz |
| Post-process | Three.js `VignetteShader`, `UnrealBloomPass` | Eklentisiz; bloom MID'de pahalı, `TX12.q` kademesine bağlanmalı |
| Partikül | [ShaderParticleEngine](https://github.com/beginnerJq/ShaderParticleEngine) | GPU partikül; bakım belirsiz, kalıp olarak incelenir |
| Partikül | [three.quarks](https://www.npmjs.com/package/three.quarks) | Zengin editörlü motor; modern three gerektirebilir, r147 ile riskli |
| Partikül | [WebGLParticles](https://github.com/Alfred-Mountfield/WebGLParticles) | Ping-pong GPU simülasyonu; öğrenme ve kalıp |
| Ses | [jsfxr](https://github.com/chr15m/jsfxr) | Vuruş, altın, iksir ve efsanevi düşüş sesi; K11 dışında hızlı kazanım |
| Ses | [jfxr](https://github.com/ttencate/jfxr) | jsfxr'ın daha zengin türevi |
| Ses | [howler.js](https://github.com/goldfire/howler.js) | Sprite, eşzamanlı çalma, mobil ses kilidi; uzamsal ses için eklenti gerekir |
| Animasyon/IK | [THREE.IK](https://github.com/jsantell/THREE.IK) | Kemik zinciri IK; kılıç ve el hedefi için |
| Animasyon/IK | [procedural-ik-crawler](https://github.com/sneha-belkhale/procedural-ik-crawler) | Prosedürel IK referans demosu |
| Animasyon/IK | [ossos](https://github.com/omariparris/ossos) | Biped rig ve retargeting; büyük, yalnız fikir için |
| Animasyon/IK | [Three.js CCDIKSolver](https://github.com/mrdoob/three.js/blob/dev/examples/jsm/animation/CCDIKSolver.js) | Three.js örneği, r147 ile uyumlu; yeni bağımlılık istemez |
| Oyun çatısı | [Dungeon Crawl Stone Soup](https://github.com/crawl/crawl) | Eşya markası ve ego tasarımı; GPLv2+, kod kopyalanmaz |
| Oyun çatısı | [rot.js](https://github.com/ondras/rot.js) | Roguelike loot ve harita üretimi; kendi sistemimiz için kalıp |
| Oyun çatısı | [Houseki](https://github.com/kayhhh/houseki) | Three.js ECS motoru; büyük mimari değişiklik, K9'a girer |
| Oyun çatısı | [Notblox](https://github.com/iErcann/Notblox) | ECS ve ağ senkronu örneği; K8/K10 referansı |
| Oyun çatısı | [The Lost Storm](https://github.com/marginsystems/the-lost-storm) | Three.js izometrik ARPG (MIT); kamera, zemin, HUD için doğrudan bakılır |
| Oyun çatısı | [dsengine](https://github.com/Game3DEE/dsengine) | Tile tabanlı WebGL ARPG motoru; harita ve oda editörü fikri |
| Game feel | [screen-shake](https://www.npmjs.com/package/screen-shake) | GDC tabanlı kamera sarsıntısı, ~700 bayt; hit-stop yazılmalı |
| Kamera | [camera-controls](https://github.com/yomotsu/camera-controls) | Kamera kontrolü ve geçişler; OrbitControls yerine geçer |
| Pasif ağaç | [PathOfBuildingCommunity](https://github.com/PathOfBuildingCommunity/PathOfBuilding) | Ağaç düzeni ve statü hesabı referansı; veri oyuna ait |
| Pasif ağaç | [PoESkillTree](https://github.com/yazilliclick/PoESkillTree) | Planlayıcı; bakımı eski olabilir |
| Pasif ağaç | [poe2-toolkit](https://github.com/rajtik76/poe2-toolkit) | Canvas çizimi ve pan/zoom fikri |
| Loot | [Lootiful](https://github.com/iamsebastiandev/lootiful) | Basit stat ve loot döngüsü örneği |
| Loot | [vertecs](https://www.npmjs.com/package/vertecs) | TypeScript ECS; JS projede tip kontrolü istenirse |
| Yol bulma | [PathFinding.js](https://github.com/qiao/PathFinding.js) | A*, Dijkstra; düşman yolu, yeniden hesaplama seyrek olmalı |
| Yol bulma | [easystarjs](https://github.com/prettymuchbryce/easystarjs) | Asenkron A*; son push 2024, bakım belirsiz |
| Altyapı | [tween.js](https://github.com/tweenjs/tween.js) | Hasar sayısı, UI ve kamera geçişleri; küçük kazanım (hatırlanan, doğrulanmadı) |
| Altyapı | [three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh) | Işın ve çarpışma hızlandırıcı; r147 uyumu kontrol edilmeli (hatırlanan) |

**Önerilen ilk küme (K11 ile örtüşen):** tween.js, jsfxr, THREE.IK, screen-shake, CCDIKSolver. Büyük çerçeveler (Houseki, Notblox) K9–K10'a bırakılır.

## Çekme planı (onay: 3 Aralık 2026, genel onay verildi)

**Yöntem:** Kütüphane npm registry'den indirilir → tek dosyalık (UMD/global) build `vendor/<ad>/` altına girer, lisans dosyası yanına konur → `src/template.html`'e `<script>` eklenir → `tools/build.py` onu `index.html` içine gömer. Derleme zincirine npm eklenmez.

**Kural:** Kütüphane yalnız kullanılacağı iş paketinde çekilir. Kullanılmayan dosya `index.html`'i şişirir ve yükleme süresini (MID cihaz) uzatır. Her çekme ayrı commit ve ayrı raporla yapılır.

**Sıra:**
1. **tween.js** (K11 ile): hasar sayıları, UI ve kamera geçişleri. Lisans MIT (doğrulanacak). Hazır olduğunda ilk çekilecek kütüphane.
2. **jsfxr** (K11 ile, ses): sesler kodla üretilir, `wav` dosyası yok. Lisans doğrulanacak. Ses dosyası boyutu sıfır, yalnız kod.
3. **CCDIKSolver** (önce kontrol): `vendor/three-r147/examples` içinde zaten varsa yeni dosya gerekmez. Yoksa r147 örneğinden alınır.
4. **THREE.IK** (yalnız el/kılıç hedefi gerekirse): K7 tutuşu sonrası karar verilir; yoksa atlanır.
5. **screen-shake** (~700 bayt): çekmek yerine 30 satırlık kendi sarsıntı kodumuz daha az bağımlılık. Önerim: kendimiz yazarız, kütüphane eklenmez.

**K11 dışı, sonra (r147 uyumu test edilerek):**
- **pmndrs/postprocessing:** yalnız CSS vinyet yetmezse. r147 ile uyumu ilk denemede kontrol edilir.
- **three-mesh-bvh:** tuzak ve kırılabilir çevre ikinci faza gelince.
- **howler.js:** yalnız Safari'de ses sorunu sürerse.
- **jfxr:** jsfxr yetersiz kalırsa.

**Hiç çekilmeyecekler:**
- **three.quarks, @newkrok/three-particles, @interverse/three-particles:** modern three (WebGPU/TSL) gerektirir; r147 ile çalışmaz.
- **drei, React tabanlı paketler:** proje React kullanmaz.
- **Dungeon Crawl Stone Soup, Houseki, Notblox, The Lost Storm:** yalnız okunur, projeye kopyalanmaz. Crawl GPLv2+ olduğu için kod asla alınmaz, yalnız tasarım fikri kullanılır. Diğerleri referans olarak `scratchpad` içinde klonlanır; projeye girmez.

**Her çekmede kontrol listesi:**
- Lisans dosyası `vendor/<ad>/` içinde ve MIT/BSD gibi izinli bir lisans.
- `index.html` boyut artışı raporlanır.
- `tools/perf.py` kapısı geçer; gerçek cihazda ölçülmediği açıkça yazılır.
- r147 sürüm uyumu konsolda hata olmadan doğrulanır.

**Ağ notu:** npm registry erişilebilir. Ses, doku veya model siteleri (jsDelivr, Poly Haven, Kenney, OpenGameArt, Freesound, Google Fonts) şu an erişilemez. Bu siteler gerekirse ayrıca izin listesi onayı istenecek; şimdilik gerekmiyor.

**Sizden gerekenler:** Şimdilik bir şey yok. K11 uygulamasına başlandığında tween.js ve jsfxr çekilecek; `vendor/` değişikliklerini ayrı commit olarak raporlayacağım.
