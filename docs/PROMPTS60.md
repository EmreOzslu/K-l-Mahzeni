# 60 görevlik iş listesi · öncelik sırasıyla

Sıralama ölçütü: **önce kritik + basit + az token + düşük model (Haiku) hatasız yapar**, sona doğru **önemi düşük ama güçlü model (Opus) ister**.
Art/doku işleri token yediği için bekletildi (D grubunun sonunda).

| Grup | Aralık | Ne | Model | Tahmini token |
|---|---|---|---|---|
| **A** | 1–20 | Kritik ya da çok faydalı, tek dosya, net kabul ölçütü | Haiku | küçük (≤30K) |
| **B** | 21–35 | Önemli, 1–2 modül, biraz test gerektirir | Haiku/Sonnet | orta (30–80K) |
| **C** | 36–50 | Orta önem, birden çok modül, tasarım kararı içerir | Sonnet | orta-büyük |
| **D** | 51–60 | Büyük/riskli ya da görsel kalite; güçlü model şart | Opus | büyük |





## ▶▶▶ REVİZE · 4 paket / 4 prompt (2026-12-03) — önce bunlar, eski K8–K14 sonra

Kaynaklar harmanlandı: Emre'nin bildirdiği 8 sorun (**Y1–Y8**) + belgelerdeki açıklar (**Y9–Y11**) + K2/K4/K5/K6/K7'den kalanlar + **Alfa 1.3 fikirleri** (`docs/ALFA13_FIKIRLER.md`, 20 madde → **F1–F20**; ✅/✏️ olanlar alındı, ⏸ olan F8 F14 F17 dışarıda).
Altyapı devleri (three.js r160, TURN, iOS, üs baskını, büyük dünya = D56–D60) ve K11–K14 bilinçli olarak dışarıda: oyun önce "sorunsuz + güzel + dövüşü tok" olsun.
Her paket tek oturumda, tek prompt'la biter. Oturumu tablodaki **model + çaba** ile aç, aşağıdaki prompt'u yapıştır. Sıra: R1 → R2 → R3 → R4 (R3 ile R4 yer değiştirebilir).

| Sıra | Paket | Görevler | Model | Çaba | ~Token | Değer |
|---|---|---|---|---|---|---|
| 1 | **R1** Hata avı + Safari + kayıt sağlamlığı | Y1 Y2 Y3 Y4 Y6 Y9 F19 B33 B34 B31 I94 | Opus | high | 350K | ★★★★★ |
| 2 ✅ `89db983` | **R2** Dövüş hissi: duruş, combo, kaçınma, okunabilirlik | Y8 Y10 F7 F9 F10 F18 D55 I36 I39 I33 I34 | Opus | high | 400K | ★★★★★ |
| 3 | **R3** Arayüz cilası: font, karakter yaratma, paneller | Y5 Y7 E8 Y11 P6 P8 P9 P10 P15 P1 P12 E5 E9 I13 I19 I29 I96 F12 F15 F20 B28 | Sonnet | high | 450K | ★★★★ |
| 4 | **R4** Zindan atmosferi + içerik + denge | F1 F2 F3 F4 F5 F6 F11 F13 F16 C41 C42 C39 B25 C46 | Sonnet | high | 450K | ★★★★ |

**Toplam ≈ 1,65M** (Opus 750K · Sonnet 900K). Ortak kural: 60 FPS şiarı (`tools/ship.sh "…" --perf` geçmeden commit yok), yeni dinamik ışık yok, sarmala/üzerine yazma, yalnız `src/ tools/ docs/ vendor/`.
**Kütüphane (ALFA13 çekme planı):** yalnız kullanılacağı pakette ve ayrı commit'te: R2'de **jsfxr** (F18 imza sesler) ve gerekirse **tween.js**; IK için önce `vendor/three-r147/examples` içinde CCDIKSolver var mı bak, yoksa mevcut `ik10` yeter. Çekilmeyecekler ALFA13'te listeli.
**ALFA13 açık soruları (yanıtlandı/varsayıldı):** S2 mükemmel kaçınma ödülü = garantili kritik (Emre değiştirebilir, `SET`'te). S3 S1 sezonu, haftanın patronu (`end12`) ve günlük mühür (`61_v15` dly5) kodda **var**. S1 "düz beyazlık hit-flash mı" → R4'te F3'ten önce kodla ve ekran görüntüsüyle ayırt et, emin değilsen Emre'ye sor.

### Y · Emre'nin bildirdikleri ve kalan açıklar (görev kodları)

| Kod | Sorun | Ne yapılacak | Kabul |
|---|---|---|---|
| Y1 | Karakterin kafası bazen yamuluyor | Kafa/boyun dönüşünü süren katmanları bul (`91_rig10` bakış, `99zzz_body12` anat12/stance12, `88_look`); hangi durumda (koşu, saldırı, kamera açısı, canlanma) sapıyor `tools/pose.py` ile yeniden üret; kafa dönüşünü göğse göre sınırla (yaw ±0,6, pitch ±0,35, roll ±0,15) ve her karede biriken (`+=`) dönüşleri mutlak atamaya çevir | 10 dk oyunda kafa hiç yamulmuyor |
| Y2 | Safari'de tetik/beceri tuşları donuyor, ekrana dokununca düzeliyor | Dokunmatik düğme olaylarını incele (`80_mobile`, `11_pad`, `touchstart/pointerdown`): kaybolan `touchend`/`pointercancel`, `setPointerCapture` eksikliği, iOS'ta çoklu dokunuşta `identifier` karışması; tüm düğmelerde `pointercancel`/`lostpointercapture`/`visibilitychange`/`blur` ile basılı durumu sıfırla; 3 sn'den uzun "basılı" kalan ve dokunuşu olmayan düğmeyi bırak | Safari'de tuş takılması yok (gerçek cihazda Emre doğrular) |
| Y3 | Kat patronunda ölüp canlanınca karakter görünmez ama vuruyor | Ölüm/canlanma akışını izle (`deadO`, `bRes`, `bCk`, `55_qol`, `a11y12` kontrol noktası): canlanınca `P.rig.root.visible`, `scene` ebeveyni, opaklık/ölüm çözülme efekti, `wBack11` silah yeri, kamera; hepsini sıfırlayan tek `revive14()` | Patron dövüşünde öl → canlan: karakter görünür |
| Y4 | Kumandayla butona basınca odak panelin başına atlıyor | `renderPanel` sonrası odak sıfırlanıyor: render öncesi odaklı öğenin kimliğini (data-* + metin + sıra) sakla, render sonrası aynı öğeye `focus()`; yoksa aynı sıradaki öğeye | Envanter/ayarlar/beceri panelinde odak yerinde kalıyor |
| Y5 | Orb/Kaos/İlahi/Vaal gibi para eşyalarında açıklama yok | Para/malzeme simgesine gelince (hover, uzun bas, kumanda odağı) tek satır net açıklama: ne yapar + nereye uygulanır (ör. "Kaos Küresi · nadir eşyanın tüm özelliklerini yeniden atar"); `CURR[k].d` kullan, eksikse yaz | Her para birimi tek bakışta anlaşılır |
| Y6 | Safari'de tam ekrandan gereksiz çıkıyor, oyun müzik medyası sayılıyor | `navigator.mediaSession` (metadata boş, play/pause/seek işleyicileri no-op) ve müziği Web Audio'da tut (`<audio>` öğesi yerine `AudioBuffer` ya da `disableRemotePlayback`); iPad'de tam ekran için PWA (`display: fullscreen`, `apple-mobile-web-app-capable`) ve "Ana ekrana ekle" ipucu; `webkitfullscreenchange` ile çıkışta tek dokunuşla geri dön düğmesi; çift dokunma yakınlaştırma, kenar kaydırma ve lastik bant kaydırmayı kapat (`touch-action`, `overscroll-behavior`) | Safari'de Now Playing'de görünmüyor, tam ekran kendiliğinden düşmüyor |
| Y7 | Fontlar özensiz, karakter yaratma ekranı zayıf | Yazı sistemi: başlık Cinzel, gövde tek okunur serif/sans çifti, 4 boy ölçeği, satır yüksekliği; tüm panellerde uygula. Karakter yaratma: Diablo IV tarzı — tam ekran karanlık sahne, ortada büyük karakter önizlemesi (yavaş dönen, sınıf duruşunda), solda dikey sınıf listesi (amblem + ad), sağda sınıf açıklaması + oyun tarzı yıldızları, altta ad alanı ve "Başla"; sınıf değişince ışık ve renk geçişi | Ekran sinematik, yazılar düzenli |
| Y8 | Duruşlar kukla gibi (büyücü, okçu, rahip, arbaletçi) | K7'de kılıç/2H yapıldı; şimdi sınıf duruşları: büyücü asayı dik yanında, boş el yarı açık büyü jesti, hafif öne eğik; rahip asa/değnek göğüs önünde, kitap elinde; avcı yay sol elde aşağıda, hafif çömelik; arbaletçi silah göğüs önünde çapraz. Savaşta/dışında iki duruş, 0,4 sn harman; `tools/pose.py <sınıf> --dun` ile her sınıfı çek | 5 sınıf yakın çekimde doğal |
| Y9 | Safari müziği (YAPILACAKLAR P0-B) | Y6 ile birlikte: müziği MediaElementSource'tan çıkar; iOS'ta `AudioBuffer`, sekme dönüşünde `resume` | iPad'de müzik + efekt birlikte duyulur |
| Y10 | İki elli silahta şövalye kalkanı görünüyor | Kalkanın hangi parça olduğunu bul (`99w_cls10` weaponL10 değil olabilir) ve 2H'de gizle | 2H tutuşta kalkan yok |
| Y11 | z-index ölçeği (YAPILACAKLAR P0-A ertelenen) | Tek global ölçek: 1–9 sahne · 10–29 HUD · 30–39 ipucu · 40–59 panel · 60–89 sistem · 90+ sinematik; `body.panel-open` tek otorite | Panel açıkken hiçbir HUD düğmesi görünmüyor |

### F · Alfa 1.3 fikirleri (ayrıntı, FPS riski ve kabul: `docs/ALFA13_FIKIRLER.md` aynı numara)

| Kod | Fikir | Pakette nasıl | Kabul |
|---|---|---|---|
| F1 | Void masking: harita kenarında uçurum, parapet, kenar sisi | Tek seferlik statik mesh + kenar gradyan sprite; hacimsel sis yok | "Havada kutu" hissi yok, perf geçer |
| F2 | Fener havuzu + vinyet | Dinamik ışık YOK: oyuncuyla taşınan additive zemin lekesi (`decal13`) + CSS radial vinyet; LOW'da sade | Fark görünür, kare süresi aynı |
| F3 | Düşman materyali + elit rün halkası | Hit-flash kalır; kalıcı beyazlık tipe göre ton (`pbr` önbelleği); elitte ayak altı rün halkası | Tipler tek bakışta ayrılır |
| F4 | Biyom hava/çevre canlılığı | Yalnız Kül biyomu pilotu: sabit havuzlu kor partikülü, sancak/zincir sinüs salınımı | Ölçülmeden diğer biyoma yayılmaz |
| F5 | Kırılabilir sandık/varil | Havuzlu parça + ödül tavanı; InstancedMesh'ten tekil silme yok; tuzaklar sonra | Kırılma kare düşürmez |
| F6 | Sürü YZ ve rol sinerjisi | Kalkanlı öne, menzilli mesafe korur (C41 ile birlikte), destekçi arkada; hedef 0,2 sn'de bir | 60+ düşmanda JS ≤ 6 ms |
| F7 | Mükemmel kaçınma | Telgrafın son ~0,25 sn'sinde takla (I36) → ≤60 ms duraksama + sonraki vuruş garantili kritik; pencere `SET`'te | Çalışıyor, mobilde aynı pencere |
| F9 | 3 vuruşlu temel saldırı | `91_rig10` kombo var: hızlı kesik → ters savurma → ağır bitirici (geniş alan, geri itme, tok ses), sıfırlanma süresi | Üç vuruş sırayla, his tok |
| F10 | Savaş okunabilirliği | `renderOrder`: telgraf en üstte (`depthTest` kapalı), minyon efektleri saydam, kalabalıkta efekt tavanı | Yoğun savaşta telgraf görünür |
| F11 | Oynanışı değiştiren unique etkiler | İlk 3 etki (ör. ateş topu üçe bölünür, klon patlar, mızrak iz bırakır); bölünme zinciri 1 kez, mermi tavanı | 3 unique çalışıyor |
| F12 | Pasif ağaçta görsel kimlik | Önce dal tema renkleri + keystone çerçevesi; ikonlar atlas ile sonra | Keystone ayırt ediliyor |
| F13 | Risk-ödül sunakları | Kat başına en çok bir sunak (hızlanan düşman + sınırlı süreli efsanevi şans / 30 sn pusu + mühür sandığı) | Seçim ve sonuç test edildi |
| F15 | Tek bakışta kıyas, toplu hurda | K4'te ikon çubuğu + 5 sn geri al var; eksik: hücrede yeşil/kırmızı ok tutarlılığı, toplu hurdada sayı önizlemesi | Toplu işlem geri alınabilir |
| F16 | Dinamik zindan olayları | İki tür: kafes tüccarı kurtarma, lanetli sandık dalgası (mevcut spawn) | İki olay katlarda çıkıyor |
| F18 | İmza sesler | jsfxr ile efsanevi düşüş çınlaması + kritik vuruş; dosya yok, kodla üretim | Efsanevi düşüş tek duyuşta tanınır |
| F19 | Kumanda/dokunmatik sürtünme | D-pad + L1/R1 ile çanta/ayar/pasif ağaç geçişi; Y2/Y4 ile birlikte | Kumandayla tüm paneller gezilir |
| F20 | 5 dakikalık oturum hedefleri | Ana ekranda/kalede tek kart: günlük mühür, haftanın patronu, S1 adımı, hızlı mahzen | 3 hedef tek bakışta |

### R1 prompt'u (Opus · high)
```
/paket R1
Hata avı + Safari + kayıt sağlamlığı: Y1 Y2 Y3 Y4 Y6 Y9 F19 B33 B34 B31 I94.
Önce her hatayı yeniden üret (Playwright + tools/pose.py), kök nedeni bul, sonra düzelt; tahmin üzerine yama yapma.
Safari/iOS'a özgü olanları (Y2 Y6 Y9) burada test edemezsin: WebKit davranışını kodla güvenceye al ve Emre'ye cihazda nasıl doğrulayacağını 3 satırda yaz.
F19'u Y4 ile birlikte yap (odak korunurken L1/R1 sekme, D-pad gezinme). B31 kuralını firestore.rules'a ekle, konsola yapıştırmayı Emre'ye bırak.
Yeni kod 99zzzzz_fix16.js içinde, sarmalayıcıyla. Bitince tools/ship.sh "R1: …" --perf, PLAN.md'de R1 satırını ✅ + commit kimliği, hafızadaki bekleyen-hatalar notunu güncelle.
```

### R2 prompt'u (Opus · high)
```
/paket R2
Dövüş hissi: Y8 Y10 F7 F9 F10 F18 D55 I36 I39 I33 I34. docs/ALFA13_FIKIRLER.md'de 7, 9, 10, 18 numaralı maddelerin kararlarını oku (başka belge okuma).
Duruş: K7'deki 99zzzzz_grip15.js katmanını genişlet; her sınıfı (sovalye cadi avci rahip arbalet) tools/pose.py <sınıf> --dun ile savaşta (KM_CB=1) ve dışında (KM_CB=0) çek, montajla karşılaştır; kukla gibi duran tek kare kalmasın.
Sonra sırayla: I36 takla → F7 mükemmel kaçınma (önce düşman telgraf süresini kodda bul) → F9 üç vuruş + D55 silaha özel hazırlık–darbe–takip → I39 iptal penceresi → F10 okunabilirlik + I33/I34 patron telgrafları → F18 jsfxr imza sesler (vendor/jsfxr ayrı commit, lisans dosyasıyla).
Bitince tools/ship.sh "R2: …" --perf, Emre'ye önce/sonra montajını gönder, PLAN.md'yi güncelle.
```

### R3 prompt'u (Sonnet · high)
```
/paket R3
Arayüz cilası: Y5 Y7 E8 Y11 P6 P8 P9 P10 P15 P1 P12 E5 E9 I13 I19 I29 I96 F12 F15 F20 B28.
Önce Y7 (yazı sistemi + Diablo IV tarzı karakter yaratma ekranı), E8 (ortak panel kabuğu) ve Y11 (tek z-index ölçeği) — diğerleri bu kabuğun üstüne oturur.
Mevcut DOM'u yeniden yazma; renderPanel/setHTML sarmalayıcılarıyla dönüştür (K4'teki 99zzzzz_inv14/set15 örneği). backdrop-filter blur yalnız HIGH'da.
B28 için tools/i18n_audit.py çıktısını sıfıra yaklaştır. Her paneli yatay ve dikey mobilde çek, üst üste binme 0. Bitince tools/ship.sh "R3: …" --perf --full, PLAN.md'yi güncelle.
```

### R4 prompt'u (Sonnet · high)
```
/paket R4
Zindan atmosferi + içerik + denge: F1 F2 F3 F4 F5 F6 F11 F13 F16 C41 C42 C39 B25 C46. docs/ALFA13_FIKIRLER.md'de 1–6, 11, 13, 16 numaralı maddelerin kararlarını oku.
Kurallar: yeni dinamik ışık yok (F2 decal + CSS), partiküller sabit havuz, kare başına new yok, her pahalı şey fgApply'a bağlı ve LOW'da sade. Her alt işten sonra python3 tools/perf.py.
Sıra: F1+F2 (atmosfer) → F3 (önce hit-flash ile kalıcı beyazlığı ayırt et) → F6+C41 (sürü YZ) → C42 ölçüm betiği + aykırı ayar → F16 + F13 (olay ve sunak) → F5 → F11 → F4 pilot → B25 C39 C46.
Bitince tools/ship.sh "R4: …" --perf, PLAN.md ve ALFA13_FIKIRLER.md kararlarını işaretle.
```

## ▶▶ 10 parça · fiyat/performans sırası (önce: en gerekli + en ucuz → sonra: en az gerekli + en pahalı)

> **Güncel durum, sıradaki iş ve bekleyen hatalar: [`docs/PLAN.md`](PLAN.md)** (tek plan kaynağı). Bu dosya yalnız görev metinleri içindir; `kx.py pk/t` ile oku.

Başlatma: oturumu tablodaki model ve çaba ayarıyla aç, `/paket K1` yaz (ya da `python3 tools/kx.py pk K1`).
Token: oturumun toplam tahmini tüketimi (girdi + çıktı, AGENT_QUICK + kx.py ile). Değer: ★ oyuncuya etkisi.

| Sıra | Parça | Görevler | Model | Çaba | ~Token | Değer |
|---|---|---|---|---|---|---|
| 1 | ✅ **K1** Temizlik + QA + küçük hatalar | A1 A2 A3 A4 A5 A6 A20 A9 A11 A17 A18 A19 B26 | Haiku | low | 100K | ★★★ |
| 2 | ✅ (kısmen, bkz. not) **K2** Ayar tekrarları + pencereler + kumanda + etiketler | E5 A7 A8 P5 A12 A13 P1 P11 A14 A15 A16 P12 E9 P7 | Haiku | medium | 150K | ★★★★ |
| 3 | ✅ **K3** Kalede yön bulma + NPC başlıkları | E1 E2 | Sonnet | medium | 120K | ★★★★★ |
| 4 | ✅ **K4** Envanter + sekmeli ayarlar | E6 P2 P3 P4 P6 E7 P13 | Sonnet | high | 250K | ★★★★★ |
| 5 | 🟡 **K5** Performans + denge doğrulama | B21 B22 B23 B24 B25 B27 B35 C39 C40 C42 | Sonnet | medium | 220K | ★★★★ |
| 6 | 🟡 **K6** Bildirim/Kodeks/Beceri paneli + İngilizce | P10 P9 P8 P15 B28 B29 B30 | Sonnet | medium | 220K | ★★★ |
| 7 | ✅ **K7** Silah tutuşu ve duruş | E3 D55 | Opus | high | 200K | ★★★★ |
| 8 | **K8** Kayıt/online sağlamlık + oynanış | B31 B32 B33 B34 C36 C37 C43 C41 C44 C45 C46 C47 C48 | Sonnet | high | 400K | ★★★ |
| 9 | **K9** Panel kabuğu + kod sağlığı + three.js r160 | E8 P14 C49 C50 D56 | Opus | high | 450K | ★★ |
| 10 | **K10** Üs baskını, TURN, büyük dünya, iOS | D57 D58 D59 D60 | Opus | xhigh | 600K | ★★ |
| ⏸ | Art (Emre bekletti) | D51 D52 D53 D54 C38 | Opus | high | 400K | — |

**Toplam:** Haiku 250K · Sonnet 1,21M · Opus 1,25M (bekletilen art hariç ≈ 2,7M).
**Kural:** K1–K2 birbirinden bağımsız; K4, K2'den sonra (ayar tekrarları önce temizlenmeli); K9, K4 ve K6'dan sonra. Diğerleri her sırada yapılabilir.
**Çaba ayarı neden böyle:** low = tarifi verilmiş mekanik iş; medium = birkaç dosyada karar gerektiren iş; high = tasarım + çok modül; xhigh = mimari risk (ağ, dünya üretimi). Daha yükseği gereksiz token yakar.
Not: A10 (`qa.py --quick`) yapıldı.


## ◇ Diablo Immortal'dan alınabilecek 100 fikir (yalnız mekanik ilham; ürünlerini, adlarını, görsellerini birebir kopyalamıyoruz)

Seçme ölçütü: oyuncuya doğrudan fark ettiren, bizim kod yapımıza (tek kapsam, sarmalama) oturan ve parayla güç satmayan fikirler. Kodları **I1…I100**; paket kartı: `python3 tools/kx.py pk K11`.
Yeni parçalar (fiyat/performans sırasına göre araya girer):

| Sıra | Parça | İçerik | Model | Çaba | ~Token | Değer |
|---|---|---|---|---|---|---|
| K4'ten sonra | **K11** Dokunmatik + HUD + rahatlık | I1–12 I14–15 I18 I21–22 I30–32 I40 I45–46 I52–53 I82–85 I88–89 I91 I93 I97–99 | Sonnet | medium | 350K | ★★★★★ |
| K8'den sonra | **K12** Derinlik: mücevher, rün, yapı kaydı | I23–27 I35 I37–38 I41 I43–44 I57 | Opus | high | 500K | ★★★★ |
| K12'den sonra | **K13** Dünya olayları ve oyun sonu döngüsü | I47–51 I54–56 I58–69 | Sonnet | high | 450K | ★★★ |
| K10'dan önce | **K14** Sosyal: birlik, takas, liderlik | I70–81 I100 | Opus | high | 450K | ★★ |

Not: K3–K8 parçalarına dağılan maddeler (K3: 1, K4: 7, K5: 3, K6: 2, K7: 2, K8: 4) kendi parçasının işi sayılır; `python3 tools/kx.py pk K4` gibi çağırınca ilgili I kodlarını da gösterir.


### Dokunmatik kumanda ve HUD

| # | Fikir (bizde nasıl) | Parça | Model |
|---|---|---|---|
| I1 | Yüzer sanal joystick: başparmak nereye basarsa orada belirir | K11 | Sonnet |
| I2 | Beceri düğmesini basılı tutup sürükleyerek nişan alma (bırakınca fırlat) | K11 | Sonnet |
| I3 | Beceri düğmesine çift dokunuş = en yakın hedefe otomatik | K11 | Sonnet |
| I4 | Otomatik hedef kilidi + hedefin altında halka | K11 | Sonnet |
| I5 | İksir düğmesinde bekleme dairesi ve kalan sayı | K11 | Haiku |
| I6 | Beceri hazır olunca kısa parıltı | K11 | Haiku |
| I7 | Ekran kenarında ok: elit, patron ve görev yönü | K11 | Sonnet |
| I8 | Mini harita simgeleri: görev, portal, NPC, ışınlanma taşı; dokununca büyür | K11 | Sonnet |
| I9 | Haritada bir yere dokununca oraya otomatik yürüme | K11 | Sonnet |
| I10 | Görev takibi: sağ üstte 3 satır; dokununca görev hedefine otomatik yol | K11 | Sonnet |
| I11 | HUD yerleşimini düzenleme modu (sürükle, boyutlandır, kaydet) | K11 | Sonnet |
| I12 | Kumandada radyal beceri halkası | K11 | Sonnet |
| I13 | Tüm ikonlarda basılı tutunca ayrıntı baloncuğu | K4 | Sonnet |
| I14 | Patron savaşında kamera hafif uzaklaşır, bitince geri gelir | K11 | Haiku |
| I15 | Kamera uzaklığı kaydırıcısı (Ayarlar > Görsel) | K11 | Haiku |

### Eşya ve ganimet

| # | Fikir (bizde nasıl) | Parça | Model |
|---|---|---|---|
| I16 | Eşya karşılaştırması: yanında kart, yeşil ▲ / kırmızı ▼ | K4 | Sonnet |
| I17 | 'En iyisini kuşan' önerisi: üstünde yeşil ok | K4 | Sonnet |
| I18 | Yeni eşyada NEW rozeti, görülünce kaybolur | K11 | Haiku |
| I19 | Çöp önerisi: açık şekilde daha kötü eşyaya çöp işareti | K4 | Sonnet |
| I20 | Toplu sök: nadire kadar tek dokunuş | K4 | Haiku |
| I21 | Yerde ganimet ışık sütunu: renk kaliteyi gösterir, efsanevide ses | K11 | Sonnet |
| I22 | Altın ve malzeme için otomatik toplama yarıçapı | K11 | Haiku |
| I23 | Mücevher yuvaları: eşyalara 1-3 yuva, taş takılır | K12 | Opus |
| I24 | Efsanevi mücevherler: oyun sonu hedefi, her biri bir beceriyi değiştirir | K12 | Opus |
| I25 | Eşya güçlendirme +1…+10; yükseldikçe maliyet ve başarı oranı | K12 | Sonnet |
| I26 | Set bonusları 2/4/6 parça; çantada eksik parça silueti | K12 | Sonnet |
| I27 | Tek özelliği yeniden yuvarlama (kilitli özellikler kalır) | K12 | Sonnet |
| I28 | Depoda sekmeler + sınırsız malzeme çantası | K4 | Sonnet |
| I29 | Hızlı 'Onar ve Sat' tek düğme | K4 | Haiku |
| I30 | Ganimet filtresi önerileri: seviyeye göre otomatik ayar | K11 | Haiku |

### Savaş hissi ve beceri derinliği

| # | Fikir (bizde nasıl) | Parça | Model |
|---|---|---|---|
| I31 | Kritik, ezici ve zayıf noktaya vuruşlar için ayrı hasar yazısı rengi ve boyutu | K11 | Haiku |
| I32 | Elit düşmanlarda önek rengi + isim şeridi | K11 | Sonnet |
| I33 | Patron: aşama çubuğu ve her aşamada telgraf uyarısı | K8 | Sonnet |
| I34 | Yerde tehlike alanı: dolan kırmızı çember, bitince patlar | K8 | Sonnet |
| I35 | Patron sersemletme çubuğu: dolunca birkaç sn savunmasız | K12 | Sonnet |
| I36 | Takla/atılma tuşu: kısa dokunulmazlık, bekleme süreli | K7 | Opus |
| I37 | Beceri kombosu: ilk vuruş kuvvet birikimi, kapanış vuruşu | K12 | Opus |
| I38 | Her beceriye 3 rün/değiştirici seçeneği | K12 | Opus |
| I39 | Beceriler arası geçişte kısa iptal penceresi (akıcı his) | K7 | Sonnet |
| I40 | Hedefte durum etkisi ikonları (yanma, donma, zehir) küçük şeritte | K11 | Haiku |
| I41 | Ölen düşmandan sağlık küresi ve 'vuruş serisi' bonusu | K12 | Sonnet |
| I42 | Büyük sürü (50+ düşman) senaryosu: örnekleme ve kalabalık AI sadeleşmesi | K5 | Sonnet |

### İlerleme ve oyun sonu

| # | Fikir (bizde nasıl) | Parça | Model |
|---|---|---|---|
| I43 | Paragon: seviye sınırından sonra sonsuz puan, dallara dağıtım | K12 | Sonnet |
| I44 | Yapı kayıtları: 3 slot (beceri + pasif + eşya seti), tek dokunuşla geçiş | K12 | Sonnet |
| I45 | Ücretsiz beceri sıfırlama (kalede), yalnız ilk 30 seviyede kolay | K11 | Haiku |
| I46 | Başarım listesi ve kilometre taşı ödülleri | K11 | Sonnet |
| I47 | Sezon ödül yolu: belirli puanda ödül (ücretsiz hat) | K13 | Sonnet |
| I48 | Zindan sonu 3 sandık: birini seç | K13 | Sonnet |
| I49 | Çatlak zindanı: süre içinde düşman sayacı doldur, sandık açılır | K13 | Opus |
| I50 | Kasaba gelişimi: NPC seviyeleri, yeni ürünler açılır | K13 | Sonnet |
| I51 | Çevrimdışı ilerleme özeti: dönüşte 'Ocak şunu üretti' | K13 | Haiku |
| I52 | Sonraki 5 hedef listesi (yeni oyuncuya ne yapacağını söyler) | K11 | Sonnet |
| I53 | Kat/diyar tamamlama yüzdesi ve haritada işaret | K11 | Haiku |
| I54 | Zorluk kademesi seçici: ödül çarpanı açıkça yazılı | K13 | Sonnet |
| I55 | Günlük giriş ödülü ve seri (hafif) | K13 | Haiku |
| I56 | Efsane seviye: ödül sandığı için anahtar toplama | K13 | Sonnet |
| I57 | Boss kalıntısı/tılsım: patrona özel kalıcı bonus (koleksiyon) | K12 | Sonnet |

### Dünya ve olaylar

| # | Fikir (bizde nasıl) | Parça | Model |
|---|---|---|---|
| I58 | Rastgele dünya olayı: ateş yağmuru, beliren patron, süre sayacı + bildirim | K13 | Sonnet |
| I59 | Gizli mini zindan girişi (haritada soru işareti) | K13 | Sonnet |
| I60 | Lanetli sandık mini olayı: sandık açılınca dalga gelir | K13 | Haiku |
| I61 | Zindan tuzakları çeşidi (dikenli zemin, ok yuvası, alev borusu) | K13 | Sonnet |
| I62 | Champion grubu: aynı özellikli 3-5 elit birlikte gelir | K13 | Sonnet |
| I63 | Üs savunma dalgası: ocak saldırı alır, muhafızlar savunur | K13 | Opus |
| I64 | Gece/gündüz döngüsü etkisi: gece daha fazla elit | K13 | Sonnet |
| I65 | Işınlanma taşı ağı: bulduğun taş harita ile hızlı seyahat | K13 | Sonnet |
| I66 | Gizli görev zinciri 'Mahzen Sırları' (ipuçları dünyada) | K13 | Sonnet |
| I67 | Anlatı sandığı/günlük sayfaları: dünya öyküsü toplanabilir | K13 | Haiku |
| I68 | Elit avı: haritada işaretli ödüllü elit | K13 | Sonnet |
| I69 | Hava olayları (sis, kar, kül fırtınası) savaşı etkiler | K13 | Sonnet |

### Sosyal

| # | Fikir (bizde nasıl) | Parça | Model |
|---|---|---|---|
| I70 | Arkadaş listesi ve çevrimiçi göstergesi | K14 | Sonnet |
| I71 | Mahzen Birliği (klan): ortak depo, haftalık hedef, üye listesi | K14 | Opus |
| I72 | Sohbet kanalları: dünya, parti, yakın | K14 | Sonnet |
| I73 | Güvenli takas penceresi | K14 | Opus |
| I74 | Liderlik tablosu: kat, hız, hasar (sezonluk) | K14 | Sonnet |
| I75 | Parti bonusu: her ek oyuncu +%x ganimet, +%y düşman canı | K14 | Haiku |
| I76 | Unvanlar ve profil çerçeveleri (başarım ödülü) | K14 | Haiku |
| I77 | Davet: kısa kod / bağlantı ile partiye katıl | K14 | Haiku |
| I78 | Partide ayağa kaldırma: düşen arkadaşı birkaç sn basılı tutarak kaldır | K14 | Sonnet |
| I79 | Parti iş birliği olayı: hepsi aynı anda şalteri çevirir | K14 | Sonnet |
| I80 | Yakındaki oyuncuyu haritada gösterme (parti için) | K14 | Haiku |
| I81 | Haftalık klan patronu: ortak hasar çubuğu | K14 | Opus |

### Rahatlık ve yönlendirme

| # | Fikir (bizde nasıl) | Parça | Model |
|---|---|---|---|
| I82 | Menüde kırmızı nokta: yeni içerik, harcanmamış puan | K11 | Haiku |
| I83 | Süreli her şeyde ilerleme çubuğu (üretim, bekleme, olay) | K11 | Haiku |
| I84 | Yeni özellik açılınca bildirim ve yönlendirme | K11 | Sonnet |
| I85 | 'Tümünü topla' tek düğme (posta, ödüller, üs) | K11 | Haiku |
| I86 | Pil tasarruf modu: 30 FPS, ekran kararır | K5 | Sonnet |
| I87 | Veri tasarrufu: ses ve büyük dokular isteğe bağlı iner | K5 | Sonnet |
| I88 | Hasar yazıları filtresi: yalnız kritik / yalnız büyük | K11 | Haiku |
| I89 | Yükleme ekranında ipuçları ve kısa ilerleme çubuğu | K11 | Haiku |
| I90 | İlk 30 dakika kılavuzu: 5 adımlı yönlendirme (kale, mahzen, ilk eşya, ilk beceri, ilk patron) | K3 | Sonnet |
| I91 | Akıllı ipucu: aynı hatayı tekrar edince (ölüm nedeni) öneri | K11 | Sonnet |
| I92 | Ses: kanal ayrı (efekt, müzik, konuşma), kulaklık modu | K6 | Haiku |
| I93 | Okunabilirlik: büyük yazı ve yüksek karşıtlık hazır ayarı | K11 | Haiku |
| I94 | Kayıt/yedek durumu simgesi ve son yedekleme saati | K8 | Haiku |
| I95 | Hata raporu düğmesi ekran görüntüsüyle (isteğe bağlı) | K8 | Sonnet |
| I96 | Bildirimleri dilediğin kadar sustur (önemli olmayan) | K6 | Haiku |

### Ek fikirler

| # | Fikir (bizde nasıl) | Parça | Model |
|---|---|---|---|
| I97 | Zindan girişinde önizleme kartı: kat, tavsiye edilen güç, ödül çarpanı | K11 | Haiku |
| I98 | Düşman can çubuğunda direnç göstergesi: zayıf olduğu unsurun küçük ikonu | K11 | Sonnet |
| I99 | Beceri/pasif yükseltirken önce-sonra hasar karşılaştırması | K11 | Sonnet |
| I100 | Yeni oyuncuya yardım rozeti: deneyimli oyuncu partide ipucu verebilir | K14 | Haiku |

---

> **K2 notu (yapılan / kalan):** Yapıldı: A7, A8, A12, A13, A14, A15, A16, P1 (modal pencerelerde ✕ + Esc + dışarı dokun, panelde ✕), P5, P7, P11 (günlük mühür ve sezon girişi başka panel açıkken bekler), P12 (44 px düğme), E5 (yalnız ekran sarsıntısı tek kontrole indi), E9 (uzaktaki kale etiketleri ikon). Kalan: E5'in ganimet profili / hazır profil / can çubuğu / sürüm rozeti tekrarları (hangisinin yinelenen olduğu netleşmedi), P12 tek sütun, P1 panel dışına dokunarak kapatma, E9'daki görev "!" ikonu. Bunlar K4 (envanter + sekmeli ayarlar) ile birlikte yapılacak.

## ▶ Ayrıntılı 26 paket (eski bölüm; K parçaları bunları birleştirir) (her paket = tek oturum; aynı dosyalar birlikte, bağlam bir kez okunur)

Sıra yukarıdan aşağı. Token tahmini oturum başına. Art/doku paketleri (O3, O4) bekletiliyor.

| Sıra | Paket | İçerik | Ana dosyalar | Model | ~Token |
|---|---|---|---|---|---|
| 1 | **H1 Temizlik** | A1 (404 portre), A2 (efekt sayacı), A3–A4 (kullanılmayan dokuları sil), A5–A6, A20 (belgeler, README) | 99c_wpboss10, fx13, assets/tex, docs | Haiku | 40K |
| 2 | **H2 Ayar tekrarları** | E5 (sarsıntı ×3, ganimet filtresi ×3, can gösterimi), A7 (Görsel alt başlığı), A8 (EN ayar metinleri), P5 | setHTML sarmalayıcıları, 09_ui, 18_km2, 56_flow | Haiku | 50K |
| 3 | **H3 QA araçları** | A9 (hata sayısı kırmızı), A10 (--quick), A11 (fırtına testi) | tools/qa.py, v12 | Haiku | 35K |
| 4 | **H4 Pencereler** | A12–A13 (confirm/prompt → modal), P1 (tek tip kapatma), P11 (pencere kuyruğu) | 16_fun modal, base11, net12, 27_v103, 50_season | Haiku | 50K |
| 5 | **H5 Kumanda/kayıt/mobil** | A14, A15, A16, P12 | 31_padnav, i18n12, a11y12, style | Haiku | 40K |
| 6 | **H6 Küçük oyun hataları** | A17 (yansıma ganimeti), A18 (haftalık ödül), A19 (kukla sayıları), B26 (EN sayı biçimi) | en12, end12, perf12 | Haiku | 40K |
| 7 | **H7 Kale etiketleri** | E9, P7 | 08_events etiket, 98_town10, 09_ui | Haiku | 30K |
| 8 | **S1 Kale yönlendirme + NPC** | E1 (portal + yer izi), E2 (NPC başlıkları) | 99y_nav11, 06_world, 98_town10, body12, fx13 | Sonnet | 120K |
| 9 | **S2 Envanter** | E6, P2, P3, P4, P6 | 09_ui, 09c_icons, style | Sonnet | 150K |
| 10 | **S3 Ayarlar sekmeli** | E7, P13 (H2'den sonra) | 09_ui setHTML, tüm setHTML sarmalayıcıları | Sonnet | 100K |
| 11 | **S4 Performans kademesi** | B21 (ön derleme), B22, B23, B24 | tex12, fx13, 69_fps, 10_main | Sonnet | 100K |
| 12 | **S5 Bildirim + Kodeks + Beceri paneli** | P10, P9, P8, P15 | 09_ui, ntf10, 13_content | Sonnet | 120K |
| 13 | **S6 İngilizce tamamlama** | B28, B29, B30 | i18n12, tools | Sonnet | 100K |
| 14 | **S7 Kayıt ve online sağlamlık** | B31, B32, B33, B34 | safe10, net12, base11, 72_account, rules | Sonnet | 120K |
| 15 | **S8 Dengeleme ve doğrulama** | B25, B27, B35, C39, C40, C42 | tex13, base11, v12, fx13, en12 | Sonnet | 120K |
| 16 | **S9 Oynanış I (üs + hayatta kalma)** | C36, C37, C43 | base11, v12, end12 | Sonnet | 120K |
| 17 | **S10 Oynanış II (YZ + sosyal)** | C41, C44, C45, C46, C47, C48 | 07_combat sarmalayıcı, 12_net, ntf10, 55_qol, content12, 50_season | Sonnet | 150K |
| 18 | **S11 Kod sağlığı** | C49 (CSS !important), C50 (üzerine yazmalar) | style.css, çeşitli | Sonnet | 80K |
| 19 | **O1 Silah tutuşu ve duruş** | E3, D55 | 94_grip10, 93_anim10, body12, 04_rig | Opus | 200K |
| 20 | **O2 Panel kabuğu** | E8, P14 (S2–S5'ten sonra) | style, 09_ui, 13_content | Opus | 150K |
| 21 | **O5 three.js r160+** | D56 | vendor, build.py, ışıklar | Opus | 250K |
| 22 | **O6 Çok oyunculu büyük** | D57 (üs baskını), D58 (TURN) | base11, 12_net, 97_net10, rules | Opus | 250K |
| 23 | **O7 Büyük dünya** | D59 | 25_world, 99t_world10 | Opus | 200K |
| 24 | **O8 iOS/mağaza** | D60 | android, ios | Opus | 150K |
| ⏸ | **O3 Zemin/duvar shader sınıfı** | D51, D52, D53 | tex12, 75_biomes, terrain10 | Opus | 200K |
| ⏸ | **O4 Gövde kalitesi** | D54, C38 | body12, 23_hero, 98_town10 | Opus | 200K |

**Özet:** 7 Haiku paketi (~285K) → 11 Sonnet paketi (~1,3M) → 6 Opus paketi (~1,2M) + 2 bekletilen art paketi (~400K).
Haiku paketleri birbirinden bağımsız; her biri tek oturumda biter. S3, H2'den; O2, S2–S5'ten sonra gelmeli.

---
## ★ Emre'nin notları → görevler (bunlar listenin önüne geçer)

Yürütme sırası (önce bunlar, sonra aşağıdaki A grubu): **E1 → E2 → E5 → E6 → E3 → E4 → E7 → E8 → E9**

| # | Not | Görev (prompt) | Model | Grup / sıra | Kabul |
|---|---|---|---|---|---|
| E1 | Mahzene gitme anlaşılmıyor | Geçit Taşı'nı (kale `wp`, 26,13) belirgin bir **portala** çevir: dikey dönen halka (fx13 `rune` + mor ışık), üstünde büyük "MAHZENE İN" yazısı. Yeni oyuncu (maxFloor≤1) kaledeyken yerde oyuncudan portala uzanan parlayan iz (her 0,5 sn birkaç toz/kor sprite'ı). Dikili taşların etiketi "Işınlanma Taşı" olsun. | Sonnet | A1 (ilk iş) | İlk kez giren oyuncu nereye gideceğini 5 sn içinde görüyor |
| E2 | NPC kafaları top gibi | Kahraman gövdesi almayan tüm insan NPC'lere (`buildRig` hum, hero değil) role göre başlık tak: muhafız miğfer, işçi kasket/bere, sığınmacı kukuleta, tüccar geniş şapka, kâhya/ozan yumuşak şapka; renk hash ile çeşitlenir. Basit 2–3 parçalı geometri, `mergeRig6`'ya uygun. | Sonnet (Haiku da yapabilir) | A2 | Kalede top kafa kalmıyor |
| E3 | Kılıç sopa gibi tutuluyor | Silah tutuş ve duruş 3. tur: tek elli kılıç kabzadan, bilek açısı doğru (namlu ön kola ~70°, sopa gibi dik değil); iki elli (great/axe/hammer) iki elle kabzada, savaş duruşu (bıçak çapraz önde, ağırlık arka ayakta); savaş dışında rahat duruş (kılıç aşağı/omuzda). Savaşta/değil geçişi 0,4 sn harmanlı. `94_grip10` + `93_anim10` + `stance12`. | **Opus** | C başı (C36'dan önce) | Yakın çekimde kılıç kabzadan, 2H iki elle, iki duruş farklı |
| E4 | Paneller ekranı dolduruyor, kullanıcı dostu değil | Aşağıdaki "Panel sadeleştirme" P1–P15'i uygula (önce P1–P6). | Sonnet (P1–P6), Opus (P7+) | B başı | Ayarlar/envanter tek bakışta anlaşılır |
| E5 | Aynı işi yapan iki şey var | Tekrarları kaldır: **Ekran sarsıntısı** 3 yerde (`09_ui` açık/kapalı, `18_km2` kapalı/az/normal, `56_flow` 0/.5/1) → tek satır (56_flow kalsın). **Ganimet filtresi / Ganimet profili / Hazır profil** → tek "Ganimet filtresi". **Renk körlüğü** tek yer (oldu). **Klasik can çubuğu + küreler + dikey ince şerit** → düzen başına tek gösterim. **Sürüm rozeti + #info** → tek. | Haiku | A3 | `grep` ile her ayar tek tanım |
| E6 | Envanter karmaşık | Envanter tam ekran: sol kuşanılan (bebek), orta çanta, sağ seçili eşya ipucu. Üst şeritte yalnız arama + sekmeler; **Akıllı kuşan / Çöpü sat / Sök** köşede ikon düğme (tek dokunuş, onay yok, geri al 5 sn). Filtre ve sıralama tek "⚙" açılır menüde. | Sonnet | A4 | Envanterde görünür düğme ≤ 6 |
| E7 | Ayar ekranı anlaşılmıyor | Ayarlar sekmeli: **Oyun · Görsel · Ses · Kontrol · Erişilebilirlik · Hesap**. Her satır: ad + tek kontrol + 1 satır açıklama (gri). "Gelişmiş" katlanır. Önerilen varsayılan düğmesi. | Sonnet | B1 | Ayarlar sekmeli, her sekme bir ekrana sığar |
| E8 | Paneller zarif değil | Ortak panel kabuğu: yarı saydam koyu cam (blur), ince altın kenar, başlık solda, kapat sağda; mobilde alttan açılan sayfa (%85 yükseklik), masaüstünde ortada max 960 px. Tüm `openPanel`/`modal` bu kabuğu kullanır. | Opus | C | Tüm paneller aynı aileden |
| E9 | Kalede NPC/taşlar anlaşılmıyor | Kale NPC'lerinin üstündeki etiketleri sadeleştir: yalnız yakındakiler (6 birim) tam etiket, uzaktakiler küçük ikon (⚒ demirci, ⚗ simya, ✦ görev…). Görevi olan NPC'de ! / ? ikonu öne çıkar. | Haiku | A5 | Kalede üst üste binen etiket yok |

### Panel sadeleştirme önerileri (E4)
| # | Öneri | Model |
|---|---|---|
| P1 | Tek tip "kapat" davranışı: Esc / kumanda B / panel dışına dokun / sağ üst ✕; ikinci "Kapat" yazılı düğmeleri kaldır | Haiku |
| P2 | Panel açıkken HUD'u (beceri çubuğu hariç) %50 soluklaştır, oyun bulanıklaşsın → odak panelde | Haiku |
| P3 | Envanter: sekmeler kalır, filtre çipleri (Tümü/Normal/Büyülü/Nadir/Efsanevi+) ve sıralama çipleri tek ⚙ menüye | Sonnet |
| P4 | Eylem düğmeleri ikonlu ve köşede (Akıllı kuşan, Çöpü sat, Sök, Tümünü tanımla); metin yalnız uzun basınca/üstüne gelince | Sonnet |
| P5 | "Kasaba turu" ve "Profiller" düğmeleri envanterden çıkar → Ayarlar/Yardım | Haiku |
| P6 | Eşya ipucu sağda sabit kart; karşılaştırma tek satır renkli fark (+%12 hasar ▲ / −40 can ▼), uzun özellik listesi katlanır | Sonnet |
| P7 | Para/malzeme şeridi yalnız ilgili panelde (tezgâh, demirci, üs), envanterde yalnız altın | Haiku |
| P8 | Beceri paneli: yalnız seçili yuvanın uygun becerileri, kilitliler soluk ve alt satırda | Sonnet |
| P9 | Kodeks sekmeleri (12+) → 4 ana başlık: Rehber, Formüller, Bestiyer, Koleksiyon | Sonnet |
| P10 | Bildirim şeritleri (msgs, ntm10, ntc10, banner, bigMsg) → 2 katman: üst orta önemli, sol alt akış; aynı anda en çok 3 satır | Sonnet |
| P11 | Açılışta üst üste açılan pencereler (günlük mühür, sezon, yenilikler, dal seçimi) → kuyruk, aynı anda tek | Haiku |
| P12 | Mobilde panel düğmeleri en az 44 px, iki sütun yerine tek sütun liste | Haiku |
| P13 | Ayarlar'da yalnız gerçekten değiştirilen 12 ayar görünür, kalanı "Gelişmiş" | Sonnet |
| P14 | Kale istasyon panelleri (demirci, simyacı, kumar…) aynı şablon: sol liste, sağ önizleme + tek ana eylem düğmesi | Opus |
| P15 | Tüm panellerde arama/geri/kapat aynı yerde; kumandada L1/R1 sekme, X eylem, B geri — ekranın altında ipucu çubuğu | Sonnet |

## ◆ Master plan · 50 geliştirme önerisi (henüz yapılmayacak; sırası sonra belirlenir)

**Savaş hissi ve mekanik**
1. Kusursuz takla (perfect dodge): son 0,15 sn'de kaçarsan zaman yavaşlar, sonraki vuruş kritik.
2. Karşı vuruş (parry): kalkanlı/2H sınıflarda telgraflı saldırıyı doğru anda bloklayınca sersemletme.
3. Kombo bitirici: 3. vuruşta silaha özgü bitiriş (2H yere çakma, hançer çift saplama).
4. Düşman zırh kırılması: ağır düşmanların zırh çubuğu, kırılınca savunmasız.
5. Çevre etkileşimi: patlayan fıçı, devrilen sütun, avize düşürme, yağ birikintisini tutuşturma.
6. Elementel etkileşim: ıslak + şimşek = sersemletme, yağ + ateş = alev alanı, buz + ağır vuruş = kırılma.
7. İnfaz animasyonu: canı %10 altındaki elitte kısa sinematik bitiriş.
8. Silah ustalık ağacı: her silah türünde kullanıldıkça açılan 3 pasif.
9. Öfke modu (sınıf ultisi dolum çubuğu): öldürdükçe dolar, 8 sn güçlü form.
10. Düşman grupları ve liderleri: lider ölünce sürü dağılır/korkar.

**İlerleme ve build**
11. Rün kelimeleri: soket sırası doğruysa ek özellik (yuva bulmacası).
12. Build kaydı ve paylaşım kodu (zaten var) + topluluk "haftanın buildi" panosu.
13. Yetenek değiştiriciler: her beceriye 2 dallı yükseltme seçimi (ör. Ateş Topu → 3'e bölün / büyük patlama).
14. Set eşyalarının 4/5 parça bonusu ve görünür set aurası.
15. Efsanevi özellik çıkarma ve başka eşyaya basma (Diablo 3 küp benzeri).
16. Prestij (Yeniden doğuş) sistemi: Sv 100 sonrası sıfırla, kalıcı küçük bonus.
17. Sezonluk özel mekanik: her sezon bir kural (ör. "lanetli sandıklar").
18. Paragon/İlah ağacına görsel yıldız haritası.
19. Eşya geçmişi: "bu kılıç 1.240 düşman öldürdü" ve isimlendirme.
20. Craft şansında "kilit/korun" malzemesi (en iyi özelliği koru).

**Dünya ve keşif**
21. Gizli odalar: sahte duvar, kaldıraç bulmacası, ödül sandığı.
22. Dinamik dünya olayları: istila, kervan koruma, kayıp çocuk arama.
23. Gece/gündüz döngüsüne göre değişen düşman türleri (gece hayaletler).
24. Hava durumu: yağmur (ıslaklık), sis (görüş), kül fırtınası (var) — oynanışa etkili.
25. Açık dünyada binekle yarış/zamana karşı görevler.
26. Harita parçaları toplayıp gizli zindan açma.
27. Kale gelişimi görsel: yükseltikçe yeni binalar, ışıklar, NPC'ler ekleniyor.
28. Yan karakter hikâyeleri: 6 görev vereninin 3'er bölümlük zinciri.
29. Lore taşları: okununca kodekse sayfa + küçük kalıcı bonus.
30. Balıkçılık/toplayıcılık gibi rahatlatıcı yan etkinlik (üs malzemesi verir).

**Üs (Ocak) ve sosyal**
31. Üs dekorasyonu: ganimet ve kupa vitrini (patron kafaları, mitik eşya standı).
32. Muhafızlara isim ve seviye; ölünce yas, yenisi eğitilir.
33. Üs ziyareti: arkadaşın üssünü gez (yalnız sahibi izin verirse).
34. Klan/kardeşlik: ortak depo, haftalık klan görevi.
35. Ticaret pazarı (Firestore): eşya ilanı, altınla takas, vergi.
36. Arena sıralaması ve sezonluk ödül.
37. Co-op'a özel patron mekanikleri (iki kişi aynı anda iki şalter).
38. Emote ve hızlı mesaj tekerleği (P15/45 ile birlikte).

**Zevk, his ve sunum**
39. Ganimet patlaması: mitik düşüşte ışık sütunu + özel ses + kısa yavaş çekim.
40. Seviye atlama sinematiği: kısa kamera dönüşü, yeni beceri tanıtım kartı.
41. Patron ölüm sahnesi ve ganimet yağmuru.
42. Ses: düşman türüne özel ölüm sesleri, adım sesleri zemine göre (taş, toprak, ahşap).
43. Müzik: savaş yoğunluğuna göre katmanlı müzik (sakin → çatışma → patron).
44. Kamera: çatışmada hafif yakınlaşma, patron girişinde geniş açı.
45. Foto modu: HUD gizle, kamerayı serbest döndür, poz.
46. Günlük/haftalık başarım rozetleri profil kartında.
47. Yeni oyuncu öğreticisi: ilk 10 dk adım adım ipuçları (gösterilmeyeni tekrar gösterme).
48. Zorluk ayarı: "Hikâye / Normal / Zalim" + tek ölümlük kahraman (Hardcore) zaten var, rozetle ödüllendir.
49. Erişilebilirlik: tek elle oynanış modu (otomatik hedef + takla tek düğme).
50. Oturum özeti: çıkışta "bu oturumda: 3 kat, 2 efsanevi, +4 seviye" kartı ve bir sonraki hedef önerisi.

---
## Her görevde ortak kurallar (prompta eklemeye gerek yok, model önce bunu okusun)
1. Yalnız `docs/AGENT_QUICK.md` oku (kurallar + araçlar). Paket kartı: `python3 tools/kx.py pk <PAKET>`; Claude Code'da `/paket <PAKET>`.
2. Kodu `tools/kx.py d|g|s` ile bul ve oku (uzun satırları basmaz). Yeni global = benzersiz sonek (`…14`); fonksiyonu **sar**, üzerine yazma.
3. Bitince tek komut: `tools/ship.sh "Türkçe mesaj"` (derle, sarmalama denetimi, hızlı QA, commit, dal + main push). Büyük işte `--full`.

---

## A · Kritik ve basit (Haiku)

| # | Görev (prompt) | Dosya | Kabul |
|---|---|---|---|
| 1 | `99c_wpboss10.js` her açılışta olmayan `assets/bosses/actN_25.webp` / `actN_50.webp` ister (konsolda 2× 404). Portre yolunu `assets/ui12/boss_*.webp` dosyalarına bağla (bölge → `BP12` eşlemesi `99zzz_ic12.js`te var); dosya yoksa hiç istek atma. | `99c_wpboss10.js` | Açılışta 404 yok |
| 2 | `99zzz_fx13.js` içindeki `FX13.live` sayacı hem `addFx` güncellemesinde hem `setInterval` ile değişiyor. Yalnız `setInterval` sayımı kalsın, güncellemedeki azaltmayı sil. | `99zzz_fx13.js` | Uzun savaşta efekt sayısı 70'te takılı kalmıyor |
| 3 | `assets/tex/sx_*` (150 dosya, kullanılmayanlar) içinden kodda (`grep "sx_"`) geçmeyenleri sil; geçenleri bırak. | `assets/tex` | Derleme ve oyun hatasız, depo küçüldü |
| 4 | `assets/tex/em_*` ve `n*_*` arasında kodda hiç geçmeyenleri listele ve sil (`n13_avg.json` hariç). | `assets/tex` | Aynı |
| 5 | `docs/arsiv/YAPILACAKLAR.md` üst özetine "Doku ve efekt katmanı" ve "PROMPTS60" bağlantısını ekle; Kalanlar bölümünü bu listeye yönlendir. | docs | Belge güncel |
| 6 | `docs/arsiv/EKSIKLER.md` durum tablosunda madde 9 (three.js) "✅ r147" yap; madde 38 (ses) "✅ CC0 Kenney + açık dünya müziği", madde 40 (yerelleştirme) "🟡 İngilizce arayüz/veri; hikâye metinleri TR" yap. | docs | Tablo doğru |
| 7 | Ayarlar paneline eklenen tüm "Açık/Kapalı" satırlarını (`99zzz_*` setHTML sarmalayıcıları) tek bir "Görsel" alt başlığı altında topla (yalnız HTML sıralaması; davranış değişmez). | `99zzz_*` setHTML | Ayarlar düzenli |
| 8 | İngilizce modda Ayarlar'daki yeni satırların Türkçe kalan metinlerini `EN12D.ui` sözlüğüne ekle (Çizim dokular, Efekt dokuları, Karakter fiziği, Klasik can/mana çubuğu…). | `99zzz_i18n12.js` | `?lang=en` Ayarlar tamamen İngilizce |
| 9 | `tools/qa.py` sonunda `ERR10` içeriğini ve konsol hata sayısını yazdır; 0 değilse çıkış kodu 1 olsun. | `tools/qa.py` | Hata varsa QA kırmızı |
| 10 | `tools/qa.py`ye `--quick` seçeneği ekle: yalnız masaüstü düzeni, ekran görüntüsü yok (Haiku testleri için hızlı). | `tools/qa.py` | `qa.py --quick` < 2 dk |
| 11 | Kül Fırtınası (`99zzz_v12.js` ST12) açık dünyaya girişte açılan seçim penceresi yüzünden test edilemedi. Fırtına sayacının yalnız `MODE==='play'` ve panel kapalıyken ilerlediğini doğrula; bir Playwright betiğiyle başlamasını test et. | `99zzz_v12.js` | Fırtına 4 dk sonra başlıyor, 60 sn sürüyor |
| 12 | Üs (`99zzz_base11.js`) "Üssü buraya taşı" `confirm()` kullanıyor; mobilde/TV'de kötü. Oyunun `modal()` onay kutusuna çevir. | `99zzz_base11.js` | Onay oyun içi pencere |
| 13 | Hesap silme (`99zzz_net12.js`) `confirm`+`prompt` kullanıyor; tek bir `modal()` içinde kullanıcı adı yazma alanıyla yap. | `99zzz_net12.js` | Aynı davranış, oyun içi pencere |
| 14 | `99zzz_i18n12.js` başlık ekranındaki TR/EN düğmesi kumandayla odaklanamıyor; `31_padnav.js` odak listesine ekle. | i18n12, padnav | Kumandayla dil değişiyor |
| 15 | Dünya haritası (M) kumandada açılmıyor; ⬥ çark menüsüne "Harita" ekle (`31_padnav.js` komut listesi). | padnav, ic12 | Kumandayla harita |
| 16 | Bestiyer'de (Kodeks) öldürme sayısı kayda yazılıyor ama kayıt şeması göçünde (`MIG12`) `kills12` doğrulanmıyor; nesne değilse `{}` yap. | `99zzz_a11y12.js` | Bozuk kayıt açılıyor |
| 17 | `99zzz_en12.js` "Yansıma" çağrısı `wraith`; 2. aşama `e.mir12` yalnız bir kez. Çağrılan yansımanın ganimet/tecrübe vermemesini sağla (`e.xpm=0`, eşya düşmesin). | `99zzz_en12.js` | Yansıma öldürünce ganimet yok |
| 18 | Haftanın patronu ödülü (`99zzz_end12.js`) partide her oyuncuya mı yalnız lidere mi? Yalnız yerel oyuncu alsın, konukta tekrar tetiklenmesin (`NET.host` kontrolü). | end12 | Çift ödül yok |
| 19 | Talim alanında (`99u_train10`) WebGL hasar sayıları (`DN12`) DPS ölçerle çakışıyor mu kontrol et; sayılar kuklada görünsün. | perf12 | Kuklada sayılar görünür |
| 20 | `README.md` sürüm notu: Alfa 1.2 özellik listesini (Ocak, Uber, İngilizce, efektler, dokular) 8 maddede güncelle. | README | Güncel |

## B · Önemli, orta (Haiku/Sonnet)

| # | Görev (prompt) | Dosya | Kabul |
|---|---|---|---|
| 21 | Zemin shader'ı (`wuv12`) ilk açılışta yazılımsal GPU'da 36 sn derleniyor. Yükleme ekranında `renderer.compile(scene,camera)` ile kale ve ilk zindan malzemelerini önceden derle (takılma oyuna girmeden olsun). | tex12, 10_main | İlk sahne geçişinde takılma yok |
| 22 | Orta kalite için zemin shader'ında 2. leke dokusunu kapatan bir kademe ekle (`TX12.q` 0/1/2): Düşük tek örnek, Orta stokastik tek katman, Yüksek tümü. | tex12 | Orta kalitede FPS ↑ |
| 23 | `FGOV` kalite düşürünce (`69_fps.js`) `TX12.q.value` da düşsün; yükselince geri gelsin. | fps, tex12 | Ağır sahnede otomatik hafifleme |
| 24 | Efekt sprite'ları (`fx13`) Düşük kalitede yarı sayıda (max 35) ve yer lekeleri 24 ile sınırlansın. | fx13 | Mobilde efekt yükü yarı |
| 25 | `99zzz_tex13.js` düşman gövde dokusu birleşik (merged) iskelette bazı parçalarda UV 0 → düz renk. `mergeGeos6` UV'yi taşıyor; hangi parçaların UV'siz olduğunu bul, onlara kutu-UV üret. | tex13, 76_r1 | Düşman gövdesinde doku her parçada |
| 26 | Hasar sayısı (`DN12`) İngilizce modda sayı biçimi (`1.234` / `1,234`) dil ayarına uysun. | perf12, i18n12 | EN'de virgüllü binlik |
| 27 | Üs deposu panelinde (`baseOpen11`) 120+ eşyada DOM yavaş; ızgarayı sayfalara böl (40'ar). | base11 | Büyük depoda akıcı |
| 28 | İngilizce: `say()` diyalogları için `EN12D.say` sözlüğü ekle (prolog + 6 görev veren, ~40 satır). | i18n12, 98_town10, content12 | Prolog İngilizce |
| 29 | İngilizce: banner/bigMsg başlıkları (KÜL FIRTINASI, UBER KADEME, OCAK YAKILDI…) sözlüğe. | i18n12 | Başlıklar İngilizce |
| 30 | `tools/i18n_audit.py`: `?lang=en` ile tüm panelleri açıp DOM'da kalan Türkçe karakterli metinleri listeleyen betik. | tools | Eksik çeviri raporu |
| 31 | Hata kaydı (ERR10) için Ayarlar'da varsayılan kapalı "Hata raporu gönder" seçeneği: açıksa Firestore `errors/{gün}` koleksiyonuna tekilleştirilmiş kayıt. Kuralı `firestore.rules`a ekle. | safe10, rules | Seçenek açıkken kayıt düşüyor |
| 32 | Sefer/Kül Kuyusu/Uber girişlerinde parti konuklarının açık dünyadaki gibi lideri takip etmesi (`w12` örneği). | net12 | Partide üç mod senkron |
| 33 | Kayıt yedeği (`_bak10`) tek kopya; son 3 yedeği döngüsel tut, Ayarlar'da "Yedekten geri yükle" listesi. | safe10 | 3 yedek seçilebilir |
| 34 | Üs işçilerinin çevrimdışı üretimini bulut eşitlemesiyle (accSync) uyumlu yap: iki cihazda çift üretim olmasın (`wt` en yenisi kazanır). | base11, 72_account | Çift üretim yok |
| 35 | Klasik can/mana çubuğu (`#hb12`) dikey modda ince şeritle çakışıyor mu, kumanda bağlıyken kontrol et; çakışıyorsa konumu `layoutMobileHud10`'a bağla. | v12 | Çakışma 0 |

## C · Orta önem, tasarım içerir (Sonnet)

| # | Görev (prompt) | Dosya | Kabul |
|---|---|---|---|
| 36 | Üs 2. aşama (sunucusuz kısım): ocak yanına Tezgâh + Örs; odun/taş/demirle iksir, bileme taşı, sur onarım kiti üretimi. | base11 | 3 tarif çalışıyor |
| 37 | Açık dünyada hafif hayatta kalma: soğuk göstergesi (gece artar, ocak/meşale yanında azalır), sıfırda yavaş can kaybı; zindanda kapalı. | v12, base11 | Gösterge + etki |
| 38 | Arka plan kasaba halkı (30 aktör) için ucuz "orta detay" gövde: kahraman gövdesinin yarı parçalı sürümü (yalnız Orta/Yüksek). Çizim çağrısı artışı ≤ %20. | body12, 98_town10 | Kutu görünüm gitti |
| 39 | Ateş/buz/şimşek mermi çekirdeklerini (`fx13`) oyun içinde doğrula; patlama küreleriyle çakışıyorsa küre opaklığını düşür. | fx13 | Çekirdekler görünür |
| 40 | Kan lekelerini zemin arazisine (`gY10`) göre eğimle hizala (basamakta havada kalmasın). | fx13, terrain10 | Leke zemine yapışık |
| 41 | Düşman YZ: menzilliler oyuncuya çok yaklaşınca geri çekilsin (kite), ezici türler telgraflı ağır vuruşla 1.2 sn kilitlensin. | 07_combat sarmalayıcı | Rol farkı hissediliyor |
| 42 | 20 yeni düşmanın özellik dengesini Talim/denetim betiğiyle ölç (`audit2.py` benzeri): öldürme süresi, hasar; aykırıları ayarla. | en12 | Rapor + ayar |
| 43 | Uber kademe sonrası "Uber Nişanı" bir şeye harcanabilsin: 5 nişan → seçili mitik eşyayı yeniden at. | end12 | Nişan harcanıyor |
| 44 | Partide ganimet modeli: kişisel ganimet (oda sahibi her oyuncuya ayrı üretir) ve parti panelinde arkadaş can/seviye. | 12_net sarmalayıcı | Kişisel düşüş |
| 45 | Hızlı mesaj tekerleği (kumanda/mobil): "Buraya", "Yardım", "İksir yok", "Patron" — 4 sn bekleme. | ntf10 | Mesajlar arkadaşta görünüyor |
| 46 | Ölüm ekranına "ölüm nedeni" grafiği (son 5 sn hasar kaynakları) ve öneri satırı. | 55_qol sarmalayıcı | Ekran bilgilendirici |
| 47 | Kodeks → Beceri gücü tablosuna "alan becerisi 5 hedefte" sütunu ve sınıflar arası karşılaştırma. | content12 | Tablo genişledi |
| 48 | Haftalık sezon görevleri: her hafta 3 görev (öldür/kat/patron), ödül sezon puanı. | end12, 50_season | Görevler dönüyor |
| 49 | CSS `!important` (189 adet) azaltma: `docs/CSS_AUDIT.md` en çok tekrarlanan 10 seçiciyi tek bloğa topla. | style.css | Sayı ↓, QA 0 |
| 50 | `docs/HOOKS.md` "üzerine yazma" 14 kaydı: bilinçli olanlara yorum ekle, gereksizleri sarmalayıcıya çevir. | çeşitli | Rapor temiz |

## D · Büyük/riskli ya da görsel kalite (Opus)

| # | Görev (prompt) | Dosya | Kabul |
|---|---|---|---|
| 51 | Zemin/duvar shader'ını tek bir `ShaderMaterial` sınıfına taşı (onBeforeCompile kırılganlığı bitti), stokastik + leke + AO + detay tek yerde, kalite kademeli. | tex12 | Aynı görüntü, daha hızlı derleme |
| 52 | Gerçek dokulu duvar biçimleri: biyom duvarlarına (kaya/sütun/kristal) triplanar doku + kenar aşınması. | tex12, 75_biomes | Duvarlar doğal |
| 53 | Merdiven ve kapı dokularını (`assets/tex`, Emre'nin sayfaları) arazi basamaklarına ve kale kapılarına bağla. | terrain10, world | Basamaklar taş merdiven |
| 54 | Kahraman gövdesi derin anatomi 2. tur: el parmakları, kas katmanı, yüz ifadesi (göz kırpma), saçta kumaş fiziği. | body12, 23_hero | Yakın çekim kalitesi |
| 55 | Silahlara özel saldırı animasyonu 2. tur: her silah türüne hazırlık–darbe–takip eğrileri, ağır silahta ağırlık aktarımı. | 93_anim10, 94_grip10 | Animasyonlar ayrışıyor |
| 56 | three.js r147 → r160+ (ES modül) geçiş planı ve uygulaması: `examples/js` kalktığı için yükleyici/composer yeniden yazımı, renk uzayı ve ışık birimi ayarı. | vendor, build.py, tüm ışıklar | Görüntü eşdeğer |
| 57 | Üs baskını (çok oyunculu): Firestore'da sur canı, sahibi çevrimdışıyken muhafız savunması, kural doğrulaması. | base11, rules | Baskın uçtan uca |
| 58 | TURN sunucusu entegrasyonu (ücretli hizmet seçimi Emre'de): ICE aday türü ölçümü, röle yerine TURN. | 12_net, 97_net10 | Simetrik NAT'ta P2P |
| 59 | Açık dünya parça akışı (64×64 chunk) + dünya haritası gerçek konum, kesintisiz büyük dünya. | 25_world, t10 | Büyük dünya akıcı |
| 60 | Mağaza/iOS hazırlığı: Capacitor ya da PWA→App Store sarmalı, ikon/ekran görüntüleri, gizlilik metni. | android/, yeni ios/ | Derleme alınabiliyor |

---
**Emre'nin elle yapacakları (model yapamaz):** `firestore.rules`ı konsola yapıştırıp Publish · TURN/mağaza hesapları · gerçek cihaz testleri (iPad+kumanda, Android, 3 cihaz oda göçü).
