# P101–P150 · performans, 60 FPS ölçümü ve motor testleri (Opus B)

Dal: `claude/perf-p101-p150` · taban main `39ada71` · kilit `KM-632-PERF`.
Üç ayrı gerçeklik ayrı tutulur: **main** (bu repo), **kapalı web betası** (`ops/cloudflare/account/*.mjs` yamaları, yalnız betada), **bu dal**.

## Kanıt etiketleri (P145)
- **birim** · Node, sahte oyun kapsamı (`tools/tests/perf632.cjs`). Zaman sanaldır, cihaz yoktur.
- **benzetim** · GitHub Actions, başsız Chromium + SwiftShader yazılım GPU'su, 851×393 mobil görünüm (`tools/perf101/tezgah.py`). Süreler sunucu işlemcisine aittir; telefon FPS'i değildir. Yapısal sonuçlar (bellek düzlüğü, bağlam kurtarma, döngü tekrarı, tohum eşitliği, girdi kabulü) cihazdan bağımsızdır.
- **cihaz** · fiziksel telefon. **Bu işte hiç cihaz ölçümü yok.** "Her telefonda düşmez" gibi bir sonuç yazılmadı.

## Nasıl koşulur
- Birim: `node tools/tests/perf632.cjs`
- Benzetim: `python3 tools/perf101/tezgah.py index.html qa_out/perf101 [rota,cevrim,baglam,rng,girdi]` sonra `python3 tools/perf101/ozet.py qa_out/perf101`
- CI: `.github/workflows/perf101.yml` (dala itince ya da elle), main (`onc`) ve dal (`sonra`) yan yana; çıktı 3 gün saklanır.
- Cihazda: oyunu `?kare` ile aç, 2,5 sn sonra 15 sn ölçer, CSV ve JSON'u cihaza indirir (yalnız yerel; hiçbir yere gönderilmez). Eski `?prof` (PRF25) ve `?rota` (ROTA260) aynen duruyor.

## Bu dalda eklenenler
- `src/js/x/632_kare_olcum.js` · **kare tezgâhı, varsayılan kapalı.** Açılmadıkça hiçbir fonksiyonu sarmaz. Açıkken kare aralığı, işlemci süresi (mantık / hazırlık / DOM / çizim ayrı), GPU süresi (`EXT_disjoint_timer_query_webgl2` varsa; disjoint olan ölçüm atılır, yoksa nedeni yazılır), >16,7 / >33,3 / >50 ms kareler, ardışık kaçan yenileme dizisi, bölge kurulumu + ilk kare + sonraki 10 kare, renderer bellek sayıları, girdi→kabul→ilk çizim, ses çözme sayısı/süresi/eşzamanlılık, yığın tepe ve tahmini GC, ölçerin kendi maliyeti. Yüzdelik `perf_compare60.py` ile aynı (ceil(n·p)−1). Rapordaki GPU adı ve etiketler e-posta, anahtar, adres ve yol bilgisinden temizlenir (P144).
- `src/js/x/633_motor_dayanim.js` · **P102 düzeltmesi.** Önce: sekme ya da uygulama gizlenip dönünce ilk kare 50 ms sınırına kadar tek adımda işleniyordu (60 Hz'de üç kare yol). Sonra: dönüşteki ilk kare tek yenileme aralığı ilerler (60 Hz 16,7 ms, 120 Hz 8,3 ms). Gizlenme olmadan gelen uzun duraklama ve normal kareler değişmez. Uyarı görünürlüğü, girdi örneklemesi, düşman sayısı değişmedi.
- `src/js/x/633_motor_dayanim.js` · **P113 düzeltmesi.** Önce: kapanan bölgedeki düşman iskeletleri birleştirme listesinde kalıyor, önbellekten düşen birleşik geometrinin sahibi önceden söküldüyse hiç bırakılmıyordu. Sonra: bölge söküldükten 1,6 sn sonra sahnede, kalede, açık zindanda ya da başka sahnede olmayan iskeletler birleştirmeden ayrılır; önbellekte ya da canlı iskelette olmayan birleşik geometri bırakılır. `fps17` önbellek sınırı (400) aynı kaldı; o dosyaya dokunulmadı.
- `tools/perf101/tezgah.py`, `ozet.py`, `.github/workflows/perf101.yml` · benzetim tezgâhı (rota, cevrim, sizinti, baglam, rng, girdi).

## Madde envanteri
Durum: **bu dal** = burada yapıldı · **var** = main'de ya da betada zaten vardı, yeniden yazılmadı · **ölçer hazır** = araç var, değer cihaz ister · **engelli** = cihaz, erişim ya da ikinci istemci gerekir.

| Madde | Durum | Not |
|---|---|---|
| P101 kare süresi tezgâhı | bu dal | 632 + tezgâh `rota`; p50/p95/p99, >33/>50, kaçan dizi, sıcak tur. 15 dk sıcak tur CI'de 60 sn'ye kısaltıldı (`KM_ISIN` ile uzar). |
| P102 yenileme hızına saygı | bu dal + var | 64_hz 60/90/120/144 algılar; 633 sekme dönüşü. Benzetim tek 60 Hz; 30/90/120 Hz yalnız birimde denendi. |
| P103 CPU/GPU ayrımı | bu dal | GPU zamanlayıcı disjoint atar; SwiftShader'da uzantı yok, bu yüzden benzetimde GPU yazmaz. |
| P104 savaş içi tahsis/GC | ölçer hazır | yığın tepe + tahmini GC raporda; tahsis azaltması yapılmadı. |
| P105 seçici instancing | var | 34 dosyada InstancedMesh; `perf.py` çizim çağrısı kapısı. Yeni iş yapılmadı. |
| P106 gölge kapsamı | var | 7 yerde castShadow; kapsam ölçümü yapılmadı. |
| P107 shader hazırlığı | var | warm17 / renderer.compile; betada `frame-pacing.mjs` geçiş başına tek geçişe indirir. |
| P108 yükleme kilometre taşları | bu dal + var | 632 bölge kurulumu ve ilk kare; PRF25 bölge yükleme süreleri. |
| P109 kritik varlık grafiği | var | betada `zone-resources.mjs`; yeni iş yok. |
| P110 doku bellek maliyeti | var | betada `texture-scan.mjs`, `tools/texpack.py`; 632 renderer doku sayısını kaydeder. |
| P111 DOM/yerleşim yazımı | ölçer hazır | 632 DOM süresini ayrı ölçer; betada `hit-label-writes.mjs`. |
| P112 saydam efekt yükü | ölçer hazır | çizim p95 ve çağrı sayısı tezgâhta; ayrı saydamlık ölçümü yok. |
| P113 GPU sahipliği ömrü | bu dal (kısmen) | tezgâh `cevrim` + `sizinti`. Birleşik iskelet geometrisi sızıntısı 633'te düzeltildi; diğer Mesh ve doku artışı kalıyor. |
| P114 bağlam kaybı kurtarma | bu dal + var | kurtarma 69_fps/338/153'te vardı; tezgâh `baglam` kale, yükleme sırası ve zindanda dener, döngü tekrarını sayar. |
| P115 sıcak telefon protokolü | engelli | fiziksel cihaz gerekir; protokol `CIHAZ_KARTI.md`. |
| P116 DPR histerezisi | var | 69_fps FG_PR. Değiştirilmedi. |
| P117 görünüm yeniden ölçümü | var | betada `resize-budget.mjs`; main'de yok. |
| P118 çok parmak / pointercancel / blur | var | 13 dosyada sıfırlama; `tools/test_input_lifecycle.cjs`. |
| P119 girdi→tepki gecikmesi | bu dal | tezgâh `girdi`: sınıf başına 30 beceri, p50/p95. |
| P120 eşzamansız hazırlık kuyruğu | var | 69_fps queueQuality69. |
| P121 düşman sorgusu uzaysal süzgeç | var (betada) | betada `enemy-distance.mjs` karekökü atlar; uzaysal ızgara eklenmedi, 1000 sorgu eşitlik testi yapılmadı. |
| P122 efekt ailesi havuzu | var | PA/PN parçacık havuzu; betada sprite havuzu (`steady-render.mjs`). |
| P123 ilk ses çözme | ölçer hazır | 632 çözme sayısı/süresi/eşzamanlılık. |
| P124 düşük maliyetli ölçüm | bu dal | 632 kapalı varsayılan; açıkken kendi maliyetini kare başına raporlar. |
| P125 benzetim/cihaz/APK matrisi | kısmen | benzetim satırı burada; cihaz ve APK satırları engelli. |
| P126 tekrar oynatma şeması | var (kısmen) | `tools/senaryo.py` tohumlu deterministik senaryo; girdi kaydı + ilk ayrışan tik şeması yok. |
| P127 ayrı RNG akışları | bu dal (test), kalıyor | akışlar zaten ayrı; tezgâh `rng` 4 oturum. Bulgu: aynı tohumla kat 3–5 planı ve düşmanlar oturuma göre değişiyor (aşağıda). |
| P128 gecelik gerileme matrisi | kısmen | CI iki sınıf, kat 1 ve 5; üç profil ve kat 2–4 yok. Gece zamanlaması eklenmedi (CI dakikası). |
| P129 sanal zaman | kısmen | yalnız birimde (sahte saat). Oyunda sanal saat yok. |
| P130 altın kare altyapısı | var | `tools/gorsel.py` arayüz piksel kıyası (3B sahne gizli). |
| P131 yerel perf bisect | yok | `perf_compare60.py` + `perf_gate.py` iki sürümü kıyaslar; otomatik bisect yazılmadı. |
| P132–P136 bulut / CAS / hesap | var (sahte veri) | `ops/cloudflare/account` içindeki firebase, online-sync, restore, auto-save, scope denetimleri yerelde koşturuldu, hepsi geçti. Gerçek hesaba ve kayda dokunulmadı. |
| P137 taşınabilir cihaz kartı | bu dal | `CIHAZ_KARTI.md`. |
| P138 lisanslı varlık listesi | var | `tools/lisans.py`. |
| P139 parti geçişi | engelli | iki istemci ve ağ gerekir. |
| P140 sürüm/önbellek eşleşmesi | var | 124_surum, `tools/web_kalite.py`. |
| P141 Kor Cephesi erişilebilirliği | var | 626_ash_well_route; betada `readable-well-floors.mjs`. |
| P142 parlama / az hareket | var | 20 dosyada az hareket ayarı. |
| P143 dokunma hedefi / güvenli alan | var | `tools/dokunma.py` (44 px); betada `touch-targets.mjs`. |
| P144 iz bırakmayan özel veri | bu dal | 632 rapor/CSV redaksiyonu; birim testinde sahte e-posta, anahtar, adres ve yol sızmıyor. |
| P145 kanıt etiketleri | bu dal | yukarıdaki üç etiket. |
| P146 paket içeriği kapısı | var | `check.yml` (index.html eşleşmesi), `tools/ship.sh`. |
| P147 geri alma provası | engelli | yayın hesabı gerekir; yapılmadı. |
| P148 açılış ağ bütçesi | var | `docs/performans-40.md` (betada). |
| P149 çeviri/sığma kapısı | var | `tools/i18n_audit.py`; 640×360 ve 1180×680 sığma denetimi bu işte koşulmadı. |
| P150 yayın kabul panosu | bu dal | bu dosya. |

## Ölçümler (benzetim, GitHub Actions)
Hepsi başsız Chromium + SwiftShader, 851×393. **Fiziksel cihaz değil.** "Önce" = dalın main'den ayrıldığı commit `39ada71`.

**Kare süreleri yorumlanamaz.** Yazılım çizici bu sunucularda saniyede yaklaşık 1–3 kare veriyor (p50 300–1400 ms). Bu sayılar
telefon hızını göstermez; önce/sonra farkı da sunucu gürültüsünden ayrılamaz. P101 için doğru kanıt cihazda `?kare` ölçümüdür
(`CIHAZ_KARTI.md`). Ölçerin kendi maliyeti açıkken 0,007–0,03 ms/kare ölçüldü (aynı sunucuda).

| Madde | Önce (39ada71) | Sonra (bu dal) | Kabul |
|---|---|---|---|
| P114 bağlam kaybı: kale, zindan yüklenirken, zindanda | geçti, döngü/kare 1,0, çizim ~209 | geçti, döngü/kare 1,0, çizim ~191 | geçti |
| P113 20 çevrim GPU geometri (5–10 → 15–20 tepe) | 1701 → 2758 (+1057) | 931 → 982 (+51) | büyük ölçüde düzeldi; kalan artış diğer Mesh |
| P113 sahnedeki benzersiz geometri | 697 → 697 | 695 → 696 | sahne düz, artan GPU tarafı = sızıntı |
| P113 sahne dışında, bırakılmamış (8 çevrim) | birleşik iskelet ×452, diğer Mesh ×76 | birleşik iskelet ×232 (fps17 önbelleği, sınır 400), diğer Mesh ×84 | önbellek bilinçli; diğer Mesh kalıyor |
| P113 doku (5–10 → 15–20 tepe) | 948 → 1440 (+492) | 940 → 1444 (+504) | kalıyor, düzeltilmedi |
| P127 tohum: 2 düşük + 2 yüksek oturum | kat 3'te kaliteye bağlı plan farkı | koşu 3: yok · koşu 4: kat 3'te var | kalıyor, aşağıdaki nota bak |

**P127 notu.** Aynı tohumla aynı kalitede iki ayrı oturumda kat 2'den itibaren düşmanlar, kat 3–5'te kat planı (ızgara) farklı çıkıyor.
Yani kat planı ve düşmanlar yalnız tohumla belirlenmiyor; oturuma ya da zamana bağlı bir durum karışıyor. Kat 3'te yalnız kaliteye bağlı görünen plan farkı üç koşunun ikisinde çıktı, birinde çıkmadı; oturum farkı
zaten büyük olduğu için kesin kaliteye bağlanamaz, ama şüpheli (o katta 557 el yapımı kat nesneleri de farklı). Kat üretimi, süs (`seed+1`) ve doğum (`seed+2`) akışları
zaten ayrı. Ayrıca `499_kat_tasarimi.js` (parti) ve `25_world.js` (açık dünya) düşük kalitede düşman sınırını 90'dan 60'a indiriyor:
bu oynanışı değiştiren bir kalite farkı; düşman kuralları başka ajanın alanı olduğu için dokunulmadı.

**P119 notu.** Benzetimde kare 300–700 ms sürdüğü için tuş tutma çoğu zaman bir kareye denk gelmedi (şövalye 11/30, cadı 2/30 kabul).
Bu sayı oyunun girdi kaybı değil, yavaş çizicinin sonucudur. Gecikme değeri cihazda `?kare` ile ölçülmeli.
