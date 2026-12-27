# Ashbelow · Repo Excellence 200 — uygulama ve doğrulama defteri
Taban: `04730591cb395502636b444d9385a21a6fd6931f`. 27 Aralık 2026.
Bu bir **kanıt tablosu**, 200 yeni uygulanmış özellik iddiası değildir. P1–P3 oyun kaynakları ve varlıkları değiştirmedi. P4 ayrı PR #101 ile 41 GLB metadata bildirimi (görsel eşlik kanıtı) uygulandı; oyun mekanikleri ve canlı kullanıcı kayıtları bu programda değiştirilmedi.

Durum: **V** = yeni uygulama/denetim doğrulandı (belirtilen kapsam); **E** = mevcut sistem yeniden doğrulandı veya mevcut kuralı inceledik; **P** = kısmi, pilot veya denetim; **B** = bekliyor/haricî koşul. Araştırma ve öneri tamamlanmış uygulama sayılmaz.

108 doğrulanmış yeni uygulama/denetim; 21 mevcut; 62 kısmi; 9 bekliyor.

| No | Durum | İş | Kanıt / açık kapsam |
|---:|:---:|---|---|
| 1 | B | Main force-push/silme koruması | GitHub ruleset henüz etkin değil; mevcut main protected=false. |
| 2 | B | Testli PR zorunluluğu | GitHub ayarı henüz etkin değil. |
| 3 | P | Tek yayıncı | Yerel tek yayıncı FIFO + kilit bırakmadan exact SHA/tree kanıtlı aday ready; GitHub sunucu yetkisi ayrı. |
| 4 | V | Güncel main birleşim testi | merge_candidate.py ayrı worktree; 5 fixture. |
| 5 | V | Seri kuyruk | FIFO iki yazıcı ve actual remote fixture; P5 kendi scope claim korunurken ready, claim SHA değişince stale. |
| 6 | V | Beklenen SHA | coordination lease ve ship uzak SHA doğrulaması. |
| 7 | V | Satır çakışması | coordination.py hunk karşılaştırması; sentetik çatışma testi. |
| 8 | V | Fonksiyon çakışması | Bir işlevin farklı satırları için aday işareti; testli, AST kesinliği yok. |
| 9 | V | Patch eşdeğerliği | Kaynak patch-id, testli; üretilmiş çıktılar dışarıda. |
| 10 | V | Semantik eşdeğerlik | P6 gerçek 5 kaynakta 12 duplicate literal +1 local self-assignment; property descriptors/key order/JSON exact, 7 storage trace, 65/65 critical host; PR #104. |
| 11 | P | Eski dalın ezmesi | Üç yönlü kontrol, merge-tree ve lease; semantik gerileme testleri kapsam bazlı. |
| 12 | V | Önce/sonra manifest | Tam Git tree SHA256 ve aday tree. |
| 13 | V | Küçük geri alınabilir commitler | P6 ayrı küçük geri alınabilir kaynak PR #104; 5 explicit scope dosyası ve generated index, exact tree SHA; eski büyük PR geçmişi aynen. |
| 14 | P | Dal ad standardı | Yeni dal ad standardı denetimi; eski dallar yeniden adlandırılmadı. |
| 15 | P | Birleşmiş dal arşivi | P8 actual full graph 283 remote heads: 232 exact ancestor archive candidates; no branch deletes/releases of other owners. |
| 16 | V | Yaş/ayrışma/test sıralaması | P8 full no-shallow Git graph all 283 heads exact, 232 ancestor/48 diverged/1 separate ops history +main/lock, unknown0; two remote refs snapshots. |
| 17 | V | Commit mesaj standardı | Commit subject boş/WIP/uzunluk/kontrol karakteri denetimi testli; sunucu zorunluluğu ayrı. |
| 18 | V | Revert tekrarı | Açık revert kaydı ve yeniden giren kaynak patch-id adayları, revert-of-revert fixture; semantik kapsam dışı. |
| 19 | V | Otomatik bisect | Sabit profilli, ayrı worktree Git bisect: gerçek fixture'da ilk kötü SHA, uç doğrulaması ve skip. |
| 20 | P | Çakışma çözümü doğrulama | Kaynak çatışmasında durur, iki davranışa özel test gerekir. |
| 21 | E | Tek ajan kural kaynağı | AGENTS.md mevcut, korundu. |
| 22 | E | Model girişleri | CLAUDE.md/GEMINI.md mevcut; merkezi kural yaklaşımı korunuyor. |
| 23 | E | Atomik rezervasyon | agent.py mevcut gerçek yerel Git yarış testleri yeşil. |
| 24 | V | Kilit nabzı ve zaman | agent.py nabiz, 300–86400 saniye; owner-only test. |
| 25 | V | Eski kilit inceleme | GitHub compare + gerçek branch başı: 14 eski DOT claim main'de ata/0 ahead, atomik bırakıldı; farklı/belirsiz ve diğer ajanlar korundu. |
| 26 | P | Fonksiyon/olay/asset sahipliği | AST olay ve sembol envanteri var, dağıtık alt kilit yok. |
| 27 | P | Okuma/yazma kilidi ayrımı | SHA-sabit değişmez okuma snapshot 873 tracked öğe; eşzamanlı yazma claim'i etkilenmez. Dağıtık read-lock servisi değil. |
| 28 | V | Risk/sahiplik alanları | P8 exact branch/source/claim risk map current a3e: 48 diverged,39 source overlaps,5 foreign claim overlaps,4 active own; no auto merge. |
| 29 | V | İzole çalışma | merge_candidate.py worktree ve beş bağımsız çalışma alanı. |
| 30 | E | Atomik modül numarası | Mevcut plan.py/suffix_guard; yeni rezervasyon yarış testi yok. |
| 31 | V | Görev fişi | SHA/kapsam/kabul ölçütü/suite ID'li görev kartı, geçersiz kapsam ve eksik veri fixture. |
| 32 | E | Çift görev engeli | agent.py aynı kod/nested scope yarış testi. |
| 33 | V | Teslim kanıtı | Task kartı SHA/claim/suite; P6 runner dirty veya moved commit kanıtı history/card consumer tarafından exact olarak reddediliyor. |
| 34 | P | Bağımsız denetçi | Beş alan bağımsız doğrulandı, her PR için otomatik atama yok. |
| 35 | V | Kapsam dışı yazma | P5 coordination own claim scope dışını merge testinden önce engeller; 30 dosyalı tarihsel #102 exact scope, 0 dışı. |
| 36 | V | Ortak durum panosu | 200 satırı doğrulayan kısa JSON durum panosu ve atomik trend defteri, yerel; canlı panel değil. |
| 37 | V | Durum ayrımı | Bu 200 satırlı kanıt durumu, otomatik test raporları. |
| 38 | V | Devralma paketi | Git ağaç farkından otomatik JSON/Markdown devir ve belge bağlantısı özeti; canlı/test iddiası yok. |
| 39 | P | is.py/kx.py indeks gelişimi | AST envanteri ek, mevcut indeks değişmedi. |
| 40 | P | Etki haritası | Sembol bağımlılıkları ve CI seçimi; tüm dinamik etkiler kapsanmadı. |
| 41 | V | Modül manifesti | AST envanteri, gerçek 1020 modül. |
| 42 | V | Yükleme sırası/bağımlılık | srcmap sırası ve sembol grafiği. |
| 43 | V | Dependency-cruiser | dependency-cruiser 18.9.1 gerçek 160 modül/162 kenar ve dört kural 0 ihlal; 3 fixture. |
| 44 | V | Döngü denetimi | AST SCC, gerçek 15 aday; Madge bağımlılığı eklenmedi. |
| 45 | V | Ezme desenleri | AST alias/overwrite adayları ve fixture, ast-grep paketi eklenmedi. |
| 46 | V | Kopyalanmış kod | 1.020 JS modülü, 3.698.303 token, 592 yakın kopya adayı ve 7 fixture; jscpd kurulmadı. |
| 47 | V | Knip | Knip 6.58.0 ESM pilotu 295 tracked JS, 100 entry; 19 advisory export, silme yok. |
| 48 | V | ESLint | P7 exact Git base/head source lint gate; aynı rule/file içinde yeni duplicate eskisinin yerine geçerse de ret. 1023 modül, ESLint 15→2, new0. |
| 49 | V | Biome | P7 exact-commit seçili Biome correctness gate CI; 1023 modül complete, 14→2, yeni0. Format rollout değil. |
| 50 | V | Ruff | P8 actual Ruff0.13.2 739 tracked Python, all CPython parse; 3 narrow safe tool fixes, candidate751 files raw 3447→3444, no new findings, 50 SciPy+4 report exact. |
| 51 | V | TypeScript checkJs | P8 TypeScript5.9.3 strict checkJs six actual ESM, 16 narrow virtual JSDoc contracts, 31 implicit types→0, transpiled JS exact6/6, 6 tests; broader game migration no. |
| 52 | P | Hook kimliği/öncelik | P9 18 kritik olay ailesi/19 çağrı, 12 gerçek sarmalayıcı; yeni aynı-dosya owner çakışması ve sahipsiz dinleyici CI engeli, 8/8 test; 3 mevcut sahipsiz çift grandfathered. |
| 53 | P | Olay şeması | P9 native emit/reduce/first testleri ve statik kaynak/arity/count gate, current cb0e885 0 ihlal; 2 dinamik event/34 callback belirsiz, tüm runtime tipleri kapsanmadı. |
| 54 | V | Global yazım denetimi | AST envanteri, yeni risk baseline gate mevcut. |
| 55 | P | Saf combat/ekonomi/kayıt refactor | Saf hasar/cost staging adayı: 20.170 damage +20.170 rounding +32.138 cost karşılaştırması 0 fark; runtime/side-effect entegrasyonu yapılmadı. |
| 56 | P | Yaşam döngüsü sözleşmesi | P13 native x754 context queue 4 real WebGL profiles and x1076 128+128 cycles/8 actual DOM states; specific defects remedied candidates, general app/network lifecycle incomplete. |
| 57 | P | Ayar anahtarları tek şema | P10 7 native settings cases, 21 legacy fields+4 storage keys, 32 VM normal A/B and 24 real Chromium stages exact; non-record/root prototype protection source [PR #110](https://github.com/EmreOzslu/K-l-Mahzeni/pull/110) merged, exact 65/65 critical host. Broad per-key type schema remains partial. |
| 58 | P | Deneysel ölü kod | 167 dinamik kullanım belirsiz aday; tüm runtime kullanılmama kanıtı yok. |
| 59 | P | Sabit birimleri | 20 kaynak doğrulanmış birim sınırı, 2.022 çağrı/alan ve 1.385 sayısal aday; 3 büyüklük elle kontrol, runtime sabitleri normalize edilmedi. |
| 60 | P | Küçük modülerleştirme | Saf damage/cost staging parity kanıtı 72.478 karşılaştırma; oyun modüllerine import edilmedi. |
| 61 | V | Tekrarlanabilir build | 2 temiz git archive, 430 çıktı aynı. |
| 62 | E | Kaynak ve index eşliği | build --verify --check geçti; 409 ses. |
| 63 | P | Elle HTML düzenleme engeli | CI doğrular; tüm ajanların doğrudan yazması sunucu ayarıyla engellenmedi. |
| 64 | V | Kaynak satır eşlemesi | source_trace.py 1028 JS modülü, 3 fixture. |
| 65 | V | Araç sürümü | P12 exact mise Node24.24.0/Python3.12.16/uv0.13.15 actual local matches, quality workflow pins match, three direct lock dependencies exact, legacy Node20 intentional; 6 fixtures, no global activation. |
| 66 | V | Python araç lockfile | uv lock/sync --locked; fixture doğrulandı. |
| 67 | V | Pre-commit | P12 pinned pre-commit4.2.0 in isolated uv lock, config validated, actual --all-files both local hooks PASS, no global installation/enforcement. |
| 68 | V | Actionlint | 15 mevcut workflow + yeni kalite workflow actionlint temiz. |
| 69 | B | act | Kuru prova config önerildi, Docker runner çalıştırılmadı. |
| 70 | V | Ortak CI şablonu | P10 workflow_call + manual local caller, 4 existing check commands real local 20/20 tests, 9 contract fixtures, 18 workflows 0 new block; no automatic duplicate jobs. Remote manual run pending. |
| 71 | P | Etki tabanlı test | dene.py mevcut, impact.py reverse AST grafiği ve test registry; 19 → 204 combat test adayı, 3 fixture. |
| 72 | V | Seçim/tam test kıyası | 17 quick ile 25 kayıtlı non-browser suite aynı SHA/seed karşılaştırması; eski D1 fixture açığı bulunup giderildi; bütün 734 test dosyası değil. |
| 73 | P | Zorunlu CI agregasyon | P7 quality CI exact base/head kaynak ve belge-path gate, 4 ayrı workflow shell guard; GitHub ruleset zorunluluğu ayrı. |
| 74 | E | Eski CI iptal/yayını koru | Mevcut concurrency ve yeni işte cancel-in-progress. |
| 75 | V | Cache hash anahtarı | Gerçek 3 lockfile/araç sürümü/OS/arch sabit hash anahtar ve fork yazma politikası 6 fixture; cache dağıtımı yok. |
| 76 | P | Tek artifact yayını | Yeni manifest SHA, mevcut yayın hattı değiştirilmedi. |
| 77 | V | Web/APK SHA bağı | P10 #110 exact 86a7e85 web/API release and APK+AAB 1710/1710 payload identical, tag before/after, valid signatures same prior certificate. Physical install not checked. |
| 78 | V | Eski kırmızı ayrımı | ci_lane/test_runner; girdi fixture sorunu bulundu ve düzeltildi. |
| 79 | P | Flaky karantina | P11 strict clean SHA/seed/suite/mode/replay receipt validator + bounded review-only manifest, 11 tests; 7 actual clean receipts/152 pass, dirty P6 rejected; no real qualified mixed receipt or reviewer approval yet. |
| 80 | V | Build süre ve byte metrikleri | ci_lane gerçek süre ve hash raporu; sağlık delta. |
| 81 | V | Test ID/etiket | P7 registry 45→50; 3 gerçek seeded combat/loot/pickup quick ve belge/workflow fixture. |
| 82 | V | Vitest | Vitest 5.1.2 gerçek weekly1055 saf fonksiyon 6/6, izole npm ci; runtime bağımlılığı yok. |
| 83 | V | Property-based save testi | Gerçek SQLite/Worker, üç seed 2400 işlem, Fast-check eklenmedi. |
| 84 | V | Stryker | Stryker 10.2.0 week/score dar kapsam 37/37 mutant yakalandı, 0 survivor; bütün oyun coverage değil. |
| 85 | P | Browser matrisi | Chromium 4/4, WebKit WPE 26.5 4/4 DOM; Firefox 153 host WebGL yok, 4/4 güvenli engel; fiziksel cihaz yok. |
| 86 | P | Telefon/iPad UI | Chromium ve WebKit dört görünüm DOM sınıf erişimi 8/8; gerçek cihaz ve tam oynanış değil. |
| 87 | V | İlk 10 dakika doğal | P5 4b5c78f gerçek 600.73 sn UI, 12 trusted clicks, floor1 playable 230.79 sn, 2 kill, 0 pageerror, v2 PASS; daha yeni fc1bb77 ve fiziksel FPS test edilmedi. |
| 88 | V | Sınıf kilitleri | Chromium/WebKit 8 görünümde 2 aktif/6 kilit; JS hata yok; yalnız DOM. |
| 89 | P | Deterministik oturum | P11 250 procedural floor IDs ×2 independent VM contexts, 580374 native RNG draws exact, zero replay divergence; prior intermittent full gameplay replay distinct. |
| 90 | V | Hata seed saklama | Runner seed ve kısa redacted replay; MQTT kontrol hata fixture seed 314159 birebir tekrar. |
| 91 | P | Kat yolları | P12 220 native authored/rule overrides +30 procedural fallthrough selected across 250 IDs, 1843464 cells, all initial entry/exit reachable, 198 actual shortcut cycles 0 disconnected after, 2 gate restore exact; P11 procedural audit retained, dynamic scenes/physical traversal not proven. |
| 92 | V | Çift loot | P7 native 384 loot roll/831 delivered/10288 RNG, repeated death exact no additional loot; 128 pickup/1056 exactly-once removal; synthetic leaves, bütün affix değil. |
| 93 | V | Çift hasar | P7 accepted native projectile/dealHit 128 seeded same-frame cases, 256 hit/96 kill, repeated and frozen reference parity; tüm skill zinciri değil. |
| 94 | V | Listener yaşam döngüsü | P13 actual whole x1076 IIFE repeated 128 mouse+128 touch cycles no timers, two native stale dismissal/blur bugs reproduced and PR #116 fixed; actual Chromium normal8/8 and 2 negative, physical touch not claimed. |
| 95 | V | Input lifecycle | 5/5 gerçek üretim controller helper ile; cihaz hareketi ayrı. |
| 96 | E | Eski anonim kayıtlar | 5 tarihsel legacy gameplay fixture +5 bozuk/eksik/yazma hatası testleri gerçek mevcut kayıt kodunda geçti; gerçek oyuncu yok. |
| 97 | P | axe-core | P8 #107 legacy overlay aria-label serious 1→0. P9 title landmark candidate 5→2 but repeated real keyboard cBack regression in two snapshots, rejected; contrast incomplete, settings/inventory not checked. |
| 98 | P | Eş kamera screenshot | Mevcut görsel/test altyapısı, bu pakette bütün paneller değil. |
| 99 | V | Tekrar kanıt raporu | Test ID, seed, bounded redacted hata, süre. |
| 100 | V | Küçültülmüş hata tekrarı | MQTT kontrollü hata 40→5 bayt, 12 oracle, 1-minimal replay; doğal oyun çöküşü minimizerı değil. |
| 101 | V | Kare p50/p95/p99/drop | perf_evidence.py, 8 fixture. |
| 102 | P | CPU/GPU/UI bütçe | P12 PSys real isolated 49–75% CPU, 3600 byte exact & 18 native WebGL frames; source #114 and production overlay #115 verified exact tests; no global physical FPS. Prior fixed-pass prewarm rejection retained. |
| 103 | P | A/A ve A/B | P12 PSys 71/72 CPU wins & pixel exact; P14 r147 outline prep 20/21 CPU wins, 24.5–50.2% isolated gain, 12 WebGL frames exact; no matched global physical FPS. |
| 104 | P | Seed benchmark | Mevcut perf/war, tam sahne matrisi çalışmadı. |
| 105 | P | Fiziksel cihaz raporu | Privacy-safe analyzer; gerçek cihaz verisi yok. |
| 106 | B | Perfetto fiziksel Android | Fiziksel cihaz izine ihtiyaç var. |
| 107 | E | WebGL çizim izi | Mevcut Spector pilotu dokümante; yeni GPU microtest. |
| 108 | P | Lighthouse | Yerel Lighthouse giriş gerçek FCP 738ms, LCP 15.24s, CLS .01; TBT/aggregate yok, inconclusive. |
| 109 | V | Web-vitals | web-vitals iki local title/menu deneyi, 8 trusted click, 0 JS/outbound; INP 1.5–3.88sn kötü, cihaz FPS değil. |
| 110 | E | Shader ısıtma | P9 same production-like snapshot A/A: 20/20 query attribution each, 10 new postprocess programs (8 bloom, Gamma, pass4), ACTIVE_UNIFORMS 3.486/6.636s software host; no duplicate prior fingerprints, no source candidate. |
| 111 | E | Context restore | Chrome SwiftShader 3 konfigürasyon RGBA eşit, GL0. |
| 112 | V | Kaynak sahipliği | P13 x754 late queue strong refs retained on loss in both PIN modes; real r147 context loss/restore 4/4 with 12 normal CPU exact, PR #116 immediate queue cleanup and warm state reset, exact pixels, no new per-frame code or resource disposal. Broad ownership still scoped. |
| 113 | P | Mesafe animasyon LOD | Mevcut test kapsamı; tüm NPC profili doğrulanmadı. |
| 114 | P | Instancing | Mevcut performans araştırmaları; yeni 60 düşman çizim kazancı yok. |
| 115 | V | three-mesh-bvh | r147 + BVH 0.5.18 üç gerçek prop / 1200 ışın x6, sonuç farkı 0; benchmark yalnız microtest. |
| 116 | V | Web Worker | Gerçek Worker arazi kernel 12 deterministik fixture 1.501.568 byte birebir; ana timer 28.20→.25ms, total 28.15→29.4ms; oyun migration yok. |
| 117 | E | Kirli DOM güncelleme | Mevcut fps_bars/deep_mobile microtestler yeşil. |
| 118 | P | Kareye dilimleme | P8 real 9 original texture Bitmap/worker: HTML108/108 exact, bitmap91/108, worst277ms vs HTML96ms, RAF66.7ms; rejected broad switch. |
| 119 | B | 30 dk termal / bellek | Fiziksel donanım yok. |
| 120 | P | Görsel/FPS kabul | 32.6m RGBA kanalı eşit; gerçek cihaz FPS doğrulanmadı. |
| 121 | V | Asset ID | Kararlı yol ID, NFC/case kapısı. |
| 122 | V | Konsept/runtime ayrımı | Kaynak/provenance/konsept kategorileri. |
| 123 | V | Tekrar SHA | 1749 envanterde 0 byte-aynı kopya. |
| 124 | V | Kullanılma eşleme | İki sınıf yerel kat1/kat2: 500 HTTP yanıt, 239 başarılı benzersiz yol, 238 envanter asset; görülmeyen silinmez. |
| 125 | V | Varlık bütçeleri | P7 62 project-proven images scanned, 34 exact same-format candidates; 680 real views, 383906040 channels equal, WebGL1/2 zero error; 9564 bytes (-0.262%) negligible, not adopted. |
| 126 | V | Khronos GLB taraması | PR #101 424→16 hata; P6 kalan iki modelde 16 normalin tamamı nondegenerate indeksli, ters yüz eşlerinin normal cancellation tanısı; özgün Blender ara dosyası eksik, tamir yok. |
| 127 | V | GLTF Transform | glTF Transform 4.5.1 negatif pilot node/mesh/skin graph değişti: reddedildi. Kayıpsız meta-only staging aracı ayrı. |
| 128 | V | Meshopt parity | P9 gerçek emitted loader ve 183 equip/restore; Kıyamet 13 views exact, 53 bones, A/A ve A/B 9/9 RGBA+matrix exact, gzip−17.06%; raw test/cache URL/full game gate açık, staging only. Knight/Witch önceki ret korunur. |
| 129 | V | KTX profil | P5 6 gerçek doku 27 KTX2 aday, official 27/27; kalite/size testinde ETC1S+54.5%, UASTC+551%, lossy, üretime alınmadı. |
| 130 | V | r147 KTX fallback | P5 original vendor r147, dış staged official loader, 66 native/forced RGBA yükleme; optional WebP fallback/required reject 3 profil; WebGL1 NPOT 2 GL hata, aday reddi. |
| 131 | V | Blender headless | Blender 4.3.2 gerçek Kıyamet iki bağımsız export aynı SHA/276096B, 2 Khronos temiz; kaynak eşitliği değil. |
| 132 | V | Rig ağırlık/bağlantı | P10 21 GLB /326655 verts/1054608 indices, 53 bone names+inverse exact; 140 actual 689 merge configs exact; flattened armor export skeletons unused, actual 20 live bindings same body skeleton. Weapon IK/full combat separate. |
| 133 | V | Mocap kayma | P12 8 extra keys in four own clips,73/77 unchanged, +1626B; 5/81 >5mm stationary target windows→0, actual 75 native frames incl 17 exact controls and8 intentional states; #114 exact bake/metadata. Physical terrain/foot sole still not measured. |
| 134 | V | Zırh iki profil | P10 actual Knight/Witch LOW/MID 4/4, 20 slot binds, 12 native frames synthetic rest/bend/reset, pixels+CPU vertices reset exact, GL0; real clipping/full combat not proven. |
| 135 | P | Doku atlası | P14 71 actual decoded images,1646 cell claims,23 exact aliases,0 partial overlaps,35 print variants dimensions exact; native r147 45 tile UV/sampler and 411 CSS cells,7 fixtures; actual GPU bleed/physical not covered. |
| 136 | V | FFmpeg ses denetim | 655/655 FFmpeg decode/probe, 3.361,278 saniye; 595 anlamlı LUFS, 134 true peak >0 inceleme adayı. |
| 137 | V | Asset öncelik | P13 actual emitted raw/atlas/9 PBR queue, six FIFO and critical two class GLB joins. Repeated PR #116 same rough_linen no-store HTTP2→1 (40276B), nine decoded RGBA/sampler exact,6 negatives, asset_pressure2/2; no CDN/FPS claim. 686 cancel/retry/version advisories remain. |
| 138 | E | 50 konsept/Claude notları | Mevcut hepsi checksum eşleşiyor. |
| 139 | V | Ham dosya sızıntısı | Gerçek yerel demo 1.017 ve beta 1.740 paket dosyası; manifest ve allowlist 0 hata. Canlı erişim ayrı. |
| 140 | P | Lisans kökeni | P14 atlas provenance metadata identifies four stale historical byte values (no runtime/tool consumer); preserved history. Prior official license audit remains partial. |
| 141 | P | Kayıt şeması/göç | P13 24 synthetic old v1–v5/missing and v6 migration ×2 classes, 24 exact native save/735 seal/reload/local Worker SQLite, 120 malformed updates rejected, two backup recoveries; no historical user/old APK records. |
| 142 | V | Payload şeması | Ajv 8.18.0 P5 güvenlik güncellemesi; 810 actual router vaka + SQLite ACK 3/3 tekrar, schema-dev OSV sıfır. |
| 143 | E | Revizyon CAS | Gerçek SQLite/Worker 2400 operasyon ve yarış testi. |
| 144 | E | İki cihaz ezmesi | Sentetik eş revizyon ve conflict suite. |
| 145 | E | Geç ACK | P5 actual client.mjs 3/3 VM: geç/eski ACK yeni outbox silmez, yanlış hesap/rev/500 ret ve exact read reconcile; fiziksel cihaz yok. |
| 146 | E | Tombstone | Synthetic delete/generation/migration testleri; fiziksel cihaz yok. |
| 147 | E | Yeniden gönderim | Tekrar/replay 8 exact retry. |
| 148 | E | Idempotency | Economy ve weekly host suite. |
| 149 | E | Account izolasyonu | 6 uydurma hesap ×16 yuva, privacy. |
| 150 | P | Eski APK/protokol | Mevcut web update guard ve gerçek yerel Brorest WebSocket release uyumu; eski fiziksel APK matrisi değil. |
| 151 | P | Parti reconnect | Gerçek Miniflare Brorest socket 3 sentetik oyuncu/5 session; stable reconnect/late packet testleri; stale-close ACK gözlenmedi, fiziksel parti yok. |
| 152 | B | İki gerçek cihaz | Test donanımı gerekir. |
| 153 | E | Ekonomi doğrulama | Server economy1054 suite. |
| 154 | P | Liderlik doğrulama | P14 native weekly HTTP ordering/limit/privacy/UTC/race proof, 5 privileged local REPLACE bypass cases, staged additive SQL blocks all; idempotent upgrade 16 historical rows exact,8 old receipts replay exact, no production migration. |
| 155 | V | Hatalı ağ payload | P3 810 API zarfı; P4 640 MQTT paket/6322 fragment ve 3 malformed/oversize WebSocket seq kontrolü; gerçek cihaz değil. |
| 156 | V | Workers SDK yerel | Wrangler 4.173.1+Miniflare 5.20261208.1 lock npm ci; cache-policy fixture modülü eklendi, gerçek yerel D1 suite geçiyor. |
| 157 | B | Staging/live D1 ayrımı | Cloudflare ayarları yazılmadı, canlı kullanıcı verisi yok. |
| 158 | V | Migration/backup restore | Altı SQL göç + exact backup restore + rollback guard, SQLite yerel. |
| 159 | V | Spectral | Spectral 6.17.1 OpenAPI 3.1 local save/market/weekly, olumlu lint ve 3 kasıtlı negatif tanı. |
| 160 | P | K6 canlı/staging | k6 2.4.0 gerçek loopback Worker/SQLite 15/30/100 VU, 7453 HTTP 0 hata; canlı/staging yük testi yok. |
| 161 | V | Gitleaks | P5 Gitleaks 8.24.3, 3590 reachable main, 3317 geniş seçili text patch ve 740 yüksek-risk patch; 3 aday grup, redacted; binary/diğer branch kapsamı dışı. |
| 162 | V | OSV | P5 22 dev advisory pair; AJV fix. P6 3 affected lock OSV re-scan 21 pair/13 package-version/14 ID; 12 parent range blok, 1 fixed event yok; force override yok. |
| 163 | P | Semgrep | Pilot iki yerel kural; tüm source güvenlik hükmü değil. |
| 164 | V | CodeQL | P9 official CLI 2.27.7 local DB 187 actual account modules; 105/105 security query evaluated, zero scoped alerts and 371 non-alert diagnostics; 6 redaction tests. Whole repo and mandatory CI not enabled. |
| 165 | V | Renovate | P14 official Renovate45.55.0 isolated strict config original fail/new pass, nested one-field migration; exact local extract 22 files/119 dependencies full object identical, 5 fixture. No lookup, activation, PR or upgrade. |
| 166 | P | Actions SHA | P5 8 mutable ref upstream exact SHA doğrulandı; Android 3 pin uygulandı, diğer 5 aktif başka kapsam altında, değiştirilmedi. |
| 167 | V | CI token izinleri | P7 four unclaimed workflows seven literal matrix shell interpolations env/allowlist; 14 exact positive traces +42 malformed reject, reviews8→1, 0 new blocks. |
| 168 | P | Fork izolasyonu | P7 matrix values allowlisted before invocation; actual Bash mocks no external tool exec; real fork isolation not exercised. |
| 169 | V | SBOM | P5 gerçek dependency inventory 876 CycloneDX component, 875 purl, 992 lock integrity; Syft bağımsız 705 component; meshopt sürüm unknown, 20 lisans unknown. |
| 170 | V | Artefact checksum | P10 #110 actual APK 192439275 B/AAB157267624 B SHA256 GitHub digest match; 1710 payload exact, APKv2/AAB2044 signed, certificate continuity. |
| 171 | P | Demo/beta/yönetici | Local gerçek staged Worker 46 koşul x3, demo/beta access sınırı read-only; canlı authenticated owner testi yok. |
| 172 | P | Logout cache | Local staged Worker cache/revocation/gizlilik kanıtı; canlı gerçek logout yok. |
| 173 | P | Canlı paket manifest | Tam lokal demo 1.017, beta 1.740 manifest, tüm kopyalar/split SHA exact; tüm canlı URL varlıkları indirilmedi. |
| 174 | P | Staging smoke | Tam compacted local staging Worker 46 koşul x3, 0 DB yazım/dış ağ; gerçek hosted staging değil. |
| 175 | P | Kademeli Worker deploy | Gerçek artifact staged proof, tam local immutable eski-yeni-eski; Cloudflare kademeli prod rollout yok. |
| 176 | P | Canlı rollback prova | Tam local rollback demo 1.017/1.017, beta 1.740/1.740; canlı Worker/D1 rollback yok. |
| 177 | P | Kod/veri rollback ayrımı | Sentetik SQLite backup test, canlı D1 ayrı. |
| 178 | P | Eski cache temizliği | Mevcut mekanizmalar korunuyor; yeni migration yok. |
| 179 | V | Canlı SHA | P1–P3 exact canlı SHA doğrulandı; PR #101 exact main tree ve canlı 9cda3c3 (web 52022391706), demo/ready/signin 200, beta korumalı 401. |
| 180 | V | Bağımsız release durumları | P5 ayrı web exact SHA, public tag runtime parity, gerçek APK/AAB digest/imza, betada 401; authenticated ve physical ayrı not_checked. |
| 181 | V | Repo sağlık panosu | SHA-bound ledger progress JSON + açık UNKNOWN, 200 satır sayımı ve trend; sürekli canlı dashboard değil. |
| 182 | B | Sentry/çökme raporu | Rıza, veri ve maliyet için üretim entegrasyonu yok. |
| 183 | B | OpenTelemetry | Canlı trace entegrasyonu yok. |
| 184 | V | Ölçüm metadata | P12 8 actual hashed evidence artifacts, selected immutable Git object matches, 13 fixtures; 4 red/rejected and 3 incomplete comparisons not masked, 0 physical reports; unavailable local SHA UNKNOWN, manual full local index. |
| 185 | V | Trend | Atomik yerel trend JSON, exact tekrar sayılmaz, 3 fixture, zamanlanmış periyodik izleme kapalı. |
| 186 | V | Ortak rapor | Test ve sağlık JSON/Markdown raporu. |
| 187 | V | Teknik borç | AST/health öncelikli aday raporu. |
| 188 | V | ADR | P12 accepted local-tested CI reuse decision, structured version-bound 10 Git blobs verified; 15 fixtures conflict/missing provenance/status/path/supersession, review-only drift. Full prose/decision migration separate. |
| 189 | V | Link kontrol | P7 immutable 684 tracked Markdown baseline, 440 valid local +5 errors; three scope-claimed files fixed 5 paths, exact commit link regression gate, 588 external/root omitted. |
| 190 | V | Draw.io | Gerçek ESM grup grafiği 11 Draw.io XML hücresi, 3 grup arası kenar; Mermaid ve Draw.io dosyası. |
| 191 | V | README canlı adres | P11 exact README 9 external links + loopback, 10 real HEAD checks incl protected version 401 and owner redirect; 6 fixture, static source-only CI; no authenticated access or full third-party content proof. |
| 192 | P | Belge/araştırma ayırma | P12 new canonical/status/research/evidence/implementation roles for 10 actual versioned references; old docs not moved, global classification still partial. |
| 193 | P | Çelişkili doküman birleştirme | P12 explicit structured duplicate authority/accepted/supersession detection, 15 fixtures; no whole-repo semantic merging. |
| 194 | V | Sürüm notu | İki Git SHA arasında otomatize JSON/Markdown sürüm/devir notu, 47 real diff, 6 belge, 0 kırık yerel bağlantı. |
| 195 | V | Saklama | P13 metadata inventory 1291 distinct Actions artifacts ~76.10 GB, 1178 legacy90d 99.87% size; current 7 upload steps explicit3/7/30d with one narrow named exemption, 11 fixture, no deletion/setting change or billing claim. |
| 196 | P | Anonim hata tekrar | P14 bounded synthetic QA crash replay card exact Git revision/build/runner+seed, previous mob5 updateTele failure bound,10 negative fixtures, no raw URLs/stack/identity; live anonymous player crash collection absent. |
| 197 | P | Araç bakım/lisans | P8 official exact registry license metadata 14/20, 6 access unresolved (2 npm no license field); metadata not legal/maintenance proof. |
| 198 | P | Tek komut pilot | Acorn npm ci, uv locked, araçlar ayrı; hepsi değil. |
| 199 | V | Sağlık kanıtı | Metrik ve UNKNOWN, uydurma skor yok. |
| 200 | P | Her 20'de release kapıları | Yeni birleşik workflow; 200 tam tamamlanmadan canlı değişim yok. |

## Birinci paketin gerçek bulguları
- 1.020 AST modülü, 8 veri modülü atlandı; 2 önceden var olan duplicate global (fmtN ve pay), 76 function replacement ve 87 inceleme adayı. Otomatik ezme düzeltmesi yapılmadı.
- Khronos 43/312 GLB'de toplam 364 hata; mevcut modeller değiştirilmedi. 395 köken etiketi eksik, 18 bütçe aşımı.
- Girdi lifecycle fixture eksik gamepad helper yüzünden kırmızıydı. Üretim helper eklenerek test 5/5; oyun kaynakları eşit.
- 2.400 rastgele kayıt işlemi, 60 bozuk payload ve aynı revizyon yarışları; gerçek yerel Worker/SQLite, gerçek oyuncu yok.
- Chromium dört görünümde DOM sınıf erişimi 4/4; fiziksel cihaz/Firefox/WebKit yok.
- Canlı demo version.json eşleşti, /request/ready 200, beta signin 200, korunan endpoint 401. APK ve fiziksel 60 FPS doğrulanmadı.

## İkinci paketin gerçek bulguları (ölçüm tabanı 148760e)
- 8 gerçek Git fixture: iki yazıcı, FIFO ve gerçek bare remote; aday tree/ata doğrulama, explicit revert, commit lint, izole bisect.
- 16 workflow / 23 job ayrıştırıldı; geçmiş 51 blok adayından 43'ü kapatıldı, kalan 8 oynak action ref başka ajanların kilitli alanlarında; 8 review, 0 yeni blok. 17+6 fixture.
- 1.020 JS modülü, 3.698.303 token, 592 yakın-kopya adayı, 167 referanssız aday; hiçbir kaynak silinmedi.
- Ajv 810 wire örneği (748 SQL öncesi ret), WebKit 4/4 DOM; Firefox host WebGL yok, güvenli engel 4/4.
- 655 sesin tamamı çözüldü; 134 true-peak adayına dinleme gerekir. 500 yerel HTTP asset yanıtında hata yok, 239 benzersiz başarılı yol. Gerçek yerel demo/beta manifestleri 1.017/1.740 dosyada sıfır hata.
- Başka ajanın yeni main'i 1fc3584 bu kanıtlardan sonra geldi. Rebase'de çakışma yok; güncel build, 473 link ve yeni fixture'lar tekrar geçti. Delta raporu Claude'un değiştirdiği assets/hareket/vurus997.bin için eksik detaylı köken kaydı verdi; bu paket varlığı değiştirmedi veya geri almadı. Yeni main fiziksel cihaz testi sayılmaz.

## Üçüncü paket (814eb6b tabanı)
- 14 eski DOT claim, dal uçlarının main'e ata olduğu GitHub compare + ls-remote ile doğrulanınca atomik bırakıldı. Diverged/belirsiz kayıtlar ve diğer ajanların kilitleri dokunulmadı.
- İlk tüm kayıtlı non-browser test çalışmasında D1 dış araç bağımlılığı yoktu. Lock izole kurulduğunda gerçek hata: eski fixture cache-policy.mjs modülünü almıyordu. Üretim Worker'ı değil sadece fixture düzeltilince gerçek Miniflare/D1 testi geçti.
- 810 API eski P2; yeni Vitest 6/6, Stryker 37/37 mutant, Spectral 3 negatif, gerçek loopback k6 7453 istek/0 hata.
- 160 modül bağımlılık grafiği; 19 Knip export adayı; 292 ayar anahtarı. 21 kanonik belge/140 bağlantı, 0 eksik.
- Web-vitals host INP kötü; yeni static BVH r147 mikrotest ve gerçek terrain Worker byte-eşit pilotu, gerçek oyuna geçiş ve fiziksel FPS iddiası yok. Lighthouse incomplete.
- 41 GLB metadata-only staging adayı resmi validator temiz, 16/16 r147 RGBA karşılaştırma eşit; iki sıfır normal dosyasına dokunulmadı. Knight meshopt piksel farkı, Witch gzip artışı nedeniyle reddedildi. Blender iki ayrı export SHA eşit. Hiçbir oyun asset'i değiştirilmedi.
- CodeQL, act/Docker ve gerçek mobil donanım/Cloudflare staging erişim koşulları hâlâ eksik. 20'lik ayrı ajan hızlandırma planı ancak 200 kapsamının bitişi/haricî koşul ayrımından sonra.

## Dördüncü paket kanıtları
- [Dal sıralaması](../../tools/repo_excellence/branch_triage_EVIDENCE.md), [tam GLB doğrulaması](../../tools/repo_excellence/assets_P4_QUANTIZATION_EVIDENCE.md), [saf aritmetik ve birim](../../tools/repo_excellence/source_purity_units_README.md), [kayıt ve soket](../../tools/repo_excellence/p4_EVIDENCE.md), [tam yerel staging](../../tools/repo_excellence/staged_release_README.md).
- [İlk 10 dakika doğal UI tanısı](../../tools/repo_excellence/perf_NATURAL10.md), tam süre koşuldu ancak kat geçişi kanıtlanmadı.

## Beşinci paket kanıtları
- [Claim koruması](../../tools/repo_excellence/p5_coordination_EVIDENCE.md), [APK/AAB exact ve imza](../../tools/repo_excellence/android_attestation_EVIDENCE.md), [gerçek 10 dakika](../../tools/repo_excellence/perf_NATURAL10_P5.md), [KTX2 denemesi](../../tools/repo_excellence/assets_P5_KTX2_EVIDENCE.md), [kaynak lint ve lifecycle](../../tools/repo_excellence/source_event_lifecycle_lint_README.md), [ACK, listener ve replay](../../tools/repo_excellence/p5_EVIDENCE.md).
- [Redacted güvenlik, SBOM, gerçek OSV ve AJV düzeltmesi](../../tools/repo_excellence/security_p5_README.md).

## Altıncı paket kanıtları
- [Kaynak hijyeni ve PR #104](../../tools/repo_excellence/source_hygiene_P6.md), [exact test katalog koruması](../../tools/repo_excellence/p6_test_catalog_EVIDENCE.md), [kalan model normalleri](../../tools/repo_excellence/assets_P6_ZERO_NORMAL_EVIDENCE.md), [dev-tool yükseltme sınırları](../../tools/repo_excellence/dependency_remediation_P6.md), [gerçek A/A CPU/GL profili](../../tools/repo_excellence/perf_PHASE_PROFILE_P6.md), [native replay tekrarı](../../tools/repo_excellence/p6_EVIDENCE.md).

## Yedinci paket kanıtları
- [Exact commit lint regression gate](../../tools/repo_excellence/source_lint_commit_gate_README.md), [tüm Markdown link envanteri](../../tools/repo_excellence/docs_inventory_P7_EVIDENCE.md), [workflow shell güvenliği](../../tools/repo_excellence/workflow_matrix_P7_EVIDENCE.md), [native combat/ganimet/toplama](../../tools/repo_excellence/p7_EVIDENCE.md), [kayıpsız texture denemesi](../../tools/repo_excellence/assets_P7_LOSSLESS_EVIDENCE.md), [gerçek native GL A/A ve production-like](../../tools/repo_excellence/perf_NATIVE_GL_P7.md).

## Sekizinci paket kanıtları
- [Tüm dal envanteri](../../tools/repo_excellence/branch_full_inventory_P8_EVIDENCE.md), [Python correctness](../../tools/repo_excellence/python_correctness_P8_EVIDENCE.md), [TypeScript strict checkJs](../../tools/repo_excellence/source_checkjs_README.md), [axe erişilebilirlik](../../tools/repo_excellence/p8_EVIDENCE.md) ve [PR #107 ARIA tanı/düzeltme](../../tools/repo_excellence/p8_aria_overlay_EVIDENCE.md), [asenkron fence denemesi](../../tools/repo_excellence/perf_FENCE_P8.md), [Bitmap decode](../../tools/repo_excellence/assets_P8_BITMAP_DECODE_EVIDENCE.md).

## Dokuzuncu paket kanıtları
- [Kritik olay sözleşmeleri](../../tools/repo_excellence/source_event_gate_README.md), [yerel CodeQL](../../tools/repo_excellence/codeql_local_P9_EVIDENCE.md), [Kıyamet meshopt aday doğrulaması](../../tools/repo_excellence/assets_P9_KIYAMET_MESHOPT_EVIDENCE.md), [gerçek geç shader programı profili](../../tools/repo_excellence/perf_LATE_PROGRAM_P9.md).

## Onuncu paket kanıtları
- [Ortak CI sözleşmesi](../../tools/repo_excellence/workflow_integrity_P10_EVIDENCE.md), [ayar açılış ve kayıt güvenliği](../../tools/repo_excellence/source_settings_boot_guard_README.md), [iki sınıf ve 140 zırh kombinasyonu](../../tools/repo_excellence/assets_P10_RIG_CONTRACT_EVIDENCE.md), [reddedilen başlık landmark denemesi](../../tools/repo_excellence/p9_title_landmark_EVIDENCE.md).

## On birinci paket kanıtları
- [README canlı bağlantı sözleşmesi ve Android doğrulaması](../../tools/repo_excellence/readme_live_P11_EVIDENCE.md), [tekrar/karantina kanıtı](../../tools/repo_excellence/retry_quarantine_README.md), [77 klip ayak hedefi tanısı](../../tools/repo_excellence/assets_P11_MOTION_CONTACT_EVIDENCE.md), [250 prosedürel kat topology](../../tools/repo_excellence/floor_topology_native_README.md), [reddedilen composer prewarm](../../tools/repo_excellence/perf_FIXED_PASS_P10.md).

## On ikinci paket kanıtları
- [Toolchain ve pre-commit](../../tools/repo_excellence/toolchain_P12_EVIDENCE.md), [ADR kaynak dizini](../adr/README.md), [ölçüm provenance](../../tools/repo_excellence/measurement_index_README.md), [authored floor seçimi](../../tools/repo_excellence/floor_topology_authored_README.md), [PSys CPU ve görsel eşlik](../../tools/repo_excellence/perf_PSYS_UPDATE_P12.md).

## On üçüncü paket kanıtları
- [Web overlay exact uyum](../../tools/repo_excellence/particle_worker_overlay_P13_EVIDENCE.md), [PSys doğrulaması](../../tools/repo_excellence/perf_PSYS_UPDATE_P12.md), [temas anahtarları](../../tools/repo_excellence/assets_P12_MOTION_RETENTION_EVIDENCE.md), [WebGL kuyruk sahipliği](../../tools/repo_excellence/perf_X754_QUEUE_P13.md), [tooltip yaşam döngüsü](../../tools/repo_excellence/p13_tooltip_EVIDENCE.md), [asset öncelik](../../tools/repo_excellence/assets_P13_PRIORITY_EVIDENCE.md), [mobil telegraph mutation](../../tools/repo_excellence/tele_mutation_P13_EVIDENCE.md), [eski kayıt göçü](../../tools/repo_excellence/save_legacy_native_README.md), [artifact saklama](../../tools/repo_excellence/artifact_retention_P13_EVIDENCE.md).

## On dördüncü paket eşzamanlı kanıtları
- [Resmî yerel Renovate doğrulaması](../../tools/repo_excellence/renovate_local_P14_EVIDENCE.md), [Atlas UV ve ownership](../../tools/repo_excellence/assets_P14_ATLAS_EVIDENCE.md), [Sentetik QA anonim tekrar kartı](../../tools/repo_excellence/qa_replay_card_EVIDENCE.md), [Liderlik yerel integrity](../../tools/repo_excellence/weekly_board_integrity_README.md), [Ölçülmüş outline adayı](../../tools/repo_excellence/perf_OUTLINE_P14.md).
