# Ashbelow · Repo Excellence 200 — uygulama ve doğrulama defteri
Taban: `04730591cb395502636b444d9385a21a6fd6931f`. 27 Aralık 2026.
Bu bir **kanıt tablosu**, 200 yeni uygulanmış özellik iddiası değildir. Oyun kaynakları, varlıklar, canlı kullanıcı kayıtları değiştirilmedi. Mevcut araçlar üzerine bağımsız güvenlik/kalite katmanı eklendi.

Durum: **V** = yeni uygulama/denetim doğrulandı (belirtilen kapsam); **E** = mevcut sistem yeniden doğrulandı veya mevcut kuralı inceledik; **P** = kısmi, pilot veya denetim; **B** = bekliyor/haricî koşul. Araştırma ve öneri tamamlanmış uygulama sayılmaz.

38 doğrulanmış yeni uygulama/denetim; 20 mevcut; 106 kısmi; 36 bekliyor.

| No | Durum | İş | Kanıt / açık kapsam |
|---:|:---:|---|---|
| 1 | B | Main force-push/silme koruması | GitHub ruleset henüz etkin değil; mevcut main protected=false. |
| 2 | B | Testli PR zorunluluğu | GitHub ayarı henüz etkin değil. |
| 3 | P | Tek yayıncı | ship.sh varsayılan dal; main için açık bayrak ve KM_PUBLISH_MAIN, sunucu yetkisi ayrı. |
| 4 | V | Güncel main birleşim testi | merge_candidate.py ayrı worktree; 5 fixture. |
| 5 | P | Seri kuyruk | Aday preflight ve yeniden doğrulama hazır; kalıcı kuyruk ve GitHub entegrasyonu yok. |
| 6 | V | Beklenen SHA | coordination lease ve ship uzak SHA doğrulaması. |
| 7 | V | Satır çakışması | coordination.py hunk karşılaştırması; sentetik çatışma testi. |
| 8 | V | Fonksiyon çakışması | Bir işlevin farklı satırları için aday işareti; testli, AST kesinliği yok. |
| 9 | V | Patch eşdeğerliği | Kaynak patch-id, testli; üretilmiş çıktılar dışarıda. |
| 10 | P | Semantik eşdeğerlik | AST tam gövde kopyası/advisory; dinamik davranış ispatlanmadı. |
| 11 | P | Eski dalın ezmesi | Üç yönlü kontrol, merge-tree ve lease; semantik gerileme testleri kapsam bazlı. |
| 12 | V | Önce/sonra manifest | Tam Git tree SHA256 ve aday tree. |
| 13 | P | Küçük geri alınabilir commitler | Program politikası; her geçmiş PR yeniden bölünmedi. |
| 14 | P | Dal ad standardı | dot/repo-excellence-200 kullanıldı, bütün eski dallara zorunlu kılınmadı. |
| 15 | P | Birleşmiş dal arşivi | Kilit envanteri birleşmiş adayları işaretler; otomatik silmez. |
| 16 | P | Yaş/ayrışma/test sıralaması | Yaş ve ahead/behind ölçümü; kalıcı kuyruk yok. |
| 17 | B | Commit mesaj standardı | Geçmişe müdahale yok, yeni merkezi commit lint henüz yok. |
| 18 | B | Revert tekrarı | Patch eşdeğerliği tek başına revert geçmişi koruması değil. |
| 19 | B | Otomatik bisect | Git bisect mevcut; otomatik test sürücüsü yok. |
| 20 | P | Çakışma çözümü doğrulama | Kaynak çatışmasında durur, iki davranışa özel test gerekir. |
| 21 | E | Tek ajan kural kaynağı | AGENTS.md mevcut, korundu. |
| 22 | E | Model girişleri | CLAUDE.md/GEMINI.md mevcut; merkezi kural yaklaşımı korunuyor. |
| 23 | E | Atomik rezervasyon | agent.py mevcut gerçek yerel Git yarış testleri yeşil. |
| 24 | V | Kilit nabzı ve zaman | agent.py nabiz, 300–86400 saniye; owner-only test. |
| 25 | P | Eski kilit inceleme | Süre bilgisi olmayan veya sığ dal silinmez; lock_inventory. |
| 26 | P | Fonksiyon/olay/asset sahipliği | AST olay ve sembol envanteri var, dağıtık alt kilit yok. |
| 27 | B | Okuma/yazma kilidi ayrımı | Yazma kilidi mevcut, ayrı read-lock yok. |
| 28 | P | Risk/sahiplik alanları | Mevcut modül grupları/claim scope ve AST raporu. |
| 29 | V | İzole çalışma | merge_candidate.py worktree ve beş bağımsız çalışma alanı. |
| 30 | E | Atomik modül numarası | Mevcut plan.py/suffix_guard; yeni rezervasyon yarış testi yok. |
| 31 | P | Görev fişi | Mevcut base/scope; kabul ölçütü manuel. |
| 32 | E | Çift görev engeli | agent.py aynı kod/nested scope yarış testi. |
| 33 | P | Teslim kanıtı | Repo kalite CI, sabit test komutları; tüm PR için zorunluluk bekliyor. |
| 34 | P | Bağımsız denetçi | Beş alan bağımsız doğrulandı, her PR için otomatik atama yok. |
| 35 | E | Kapsam dışı yazma | agent.py kontrol testleri; ship.sh KM_CLAIM isteğe bağlı. |
| 36 | P | Ortak durum panosu | health.py + claims JSON; sürekli canlı dashboard değil. |
| 37 | V | Durum ayrımı | Bu 200 satırlı kanıt durumu, otomatik test raporları. |
| 38 | P | Devralma paketi | Mevcut AGENT_QUICK/kanıt dosyaları, otomatik devralma yok. |
| 39 | P | is.py/kx.py indeks gelişimi | AST envanteri ek, mevcut indeks değişmedi. |
| 40 | P | Etki haritası | Sembol bağımlılıkları ve CI seçimi; tüm dinamik etkiler kapsanmadı. |
| 41 | V | Modül manifesti | AST envanteri, gerçek 1020 modül. |
| 42 | V | Yükleme sırası/bağımlılık | srcmap sırası ve sembol grafiği. |
| 43 | B | Dependency-cruiser | ESM pilotu bekliyor; mevcut tek script yapısı. |
| 44 | V | Döngü denetimi | AST SCC, gerçek 15 aday; Madge bağımlılığı eklenmedi. |
| 45 | V | Ezme desenleri | AST alias/overwrite adayları ve fixture, ast-grep paketi eklenmedi. |
| 46 | P | Kopyalanmış kod | Tam AST gövde kopyası; jscpd yakın kopya yok. |
| 47 | B | Knip | Dinamik hook uyumlu modüler kapsam ayrılmalı. |
| 48 | P | ESLint | Yeni AST araçlarında pilot temiz, oyunun tümü değil. |
| 49 | P | Biome | Yeni araçlara biçimleme/lint, tüm oyun değil. |
| 50 | P | Ruff | Yeni Python araçlarına pilot temiz, mevcut Python tamamı değil. |
| 51 | P | TypeScript checkJs | Araç kodunda TypeScript 5.9.3 pilotu geçti; kritik oyun veri tipi göçü yapılmadı. |
| 52 | P | Hook kimliği/öncelik | Statik ON ve wrap manifesti; yeni runtime sözleşmesi yok. |
| 53 | P | Olay şeması | Statik olay listesi, payload şemalarının tümü yok. |
| 54 | V | Global yazım denetimi | AST envanteri, yeni risk baseline gate mevcut. |
| 55 | B | Saf combat/ekonomi/kayıt refactor | Davranış koruyan ayrı kaynak sahipliği gerekir. |
| 56 | P | Yaşam döngüsü sözleşmesi | Statik init/update/reset/dispose adayları. |
| 57 | B | Ayar anahtarları tek şema | Tüm runtime anahtarları göçü yok. |
| 58 | P | Deneysel ölü kod | Statik aday; kullanılmadığı kanıtlanmadan silme yok. |
| 59 | B | Sabit birimleri | Sistemlere tek tek uygulama yok. |
| 60 | P | Küçük modülerleştirme | Mevcut r147/oyun değişmedi; geniş refactor yok. |
| 61 | V | Tekrarlanabilir build | 2 temiz git archive, 430 çıktı aynı. |
| 62 | E | Kaynak ve index eşliği | build --verify --check geçti; 409 ses. |
| 63 | P | Elle HTML düzenleme engeli | CI doğrular; tüm ajanların doğrudan yazması sunucu ayarıyla engellenmedi. |
| 64 | V | Kaynak satır eşlemesi | source_trace.py 1028 JS modülü, 3 fixture. |
| 65 | P | Araç sürümü | mise.toml sabit sürümler; yerel pilot, global aktivasyon yok. |
| 66 | V | Python araç lockfile | uv lock/sync --locked; fixture doğrulandı. |
| 67 | P | Pre-commit | Yapılandırma doğrulandı; başka çalışma ortamına kurulmadı. |
| 68 | V | Actionlint | 15 mevcut workflow + yeni kalite workflow actionlint temiz. |
| 69 | B | act | Kuru prova config önerildi, Docker runner çalıştırılmadı. |
| 70 | B | Ortak CI şablonu | Eski workflow'ları canlı çakışma riskiyle yeniden yazmadık. |
| 71 | P | Etki tabanlı test | dene.py mevcut, impact.py reverse AST grafiği ve test registry; 19 → 204 combat test adayı, 3 fixture. |
| 72 | P | Seçim/tam test kıyası | Tam matris tüm 734 test dosyasında çalışmadı. |
| 73 | P | Zorunlu CI agregasyon | Yeni scope'lu workflow, ruleset zorunluluğu yok. |
| 74 | E | Eski CI iptal/yayını koru | Mevcut concurrency ve yeni işte cancel-in-progress. |
| 75 | B | Cache hash anahtarı | Mevcut yayın cache'leri yeniden düzenlenmedi. |
| 76 | P | Tek artifact yayını | Yeni manifest SHA, mevcut yayın hattı değiştirilmedi. |
| 77 | P | Web/APK SHA bağı | Canlı web eşleşti; yeni APK doğrulaması bekliyor. |
| 78 | V | Eski kırmızı ayrımı | ci_lane/test_runner; girdi fixture sorunu bulundu ve düzeltildi. |
| 79 | P | Flaky karantina | REVIEW ayrımı var, otomatik karantina yönetimi yok. |
| 80 | V | Build süre ve byte metrikleri | ci_lane gerçek süre ve hash raporu; sağlık delta. |
| 81 | V | Test ID/etiket | 31 kayıtlı suite/test_runner. |
| 82 | B | Vitest | Node test altyapısı korunuyor, Vitest pilotu yok. |
| 83 | V | Property-based save testi | Gerçek SQLite/Worker, üç seed 2400 işlem, Fast-check eklenmedi. |
| 84 | B | Stryker | Mutation testi koşulmadı. |
| 85 | P | Browser matrisi | Chromium 4 görünüm; Firefox/WebKit yok. |
| 86 | P | Telefon/iPad UI | DOM sınıf seçimi 4/4, gerçek donanım ve tam giriş akışı değil. |
| 87 | B | İlk 10 dakika doğal | Tam oynanış koşusu gerekli. |
| 88 | V | Sınıf kilitleri | Chromium dört görünümde 2 aktif/6 kilit; host suite. |
| 89 | P | Deterministik oturum | Save seed/replay; tüm combat replay değil. |
| 90 | V | Hata seed saklama | Runner seed ve kısa redacted tekrar komutu. |
| 91 | P | Kat yolları | Mevcut floor-order suite; tüm 250 kat fiziksel oyun testi yok. |
| 92 | P | Çift loot | Item integrity ve ekonomi/idempotency suite. |
| 93 | P | Çift hasar | Projectile suite; bütünüyle bütün skill hit-chain testi değil. |
| 94 | P | Listener yaşam döngüsü | Mevcut lifecycle test, tüm leak profili yok. |
| 95 | V | Input lifecycle | 5/5 gerçek üretim controller helper ile; cihaz hareketi ayrı. |
| 96 | P | Eski anonim kayıtlar | Mevcut eski kayıt ve yeni üç sentetik legacy satır. |
| 97 | P | axe-core | Önceki çanta pilotu; tüm paneller değil. |
| 98 | P | Eş kamera screenshot | Mevcut görsel/test altyapısı, bu pakette bütün paneller değil. |
| 99 | V | Tekrar kanıt raporu | Test ID, seed, bounded redacted hata, süre. |
| 100 | P | Küçültülmüş hata tekrarı | Seed ve suite komutu; otomatik minimal counterexample yok. |
| 101 | V | Kare p50/p95/p99/drop | perf_evidence.py, 8 fixture. |
| 102 | P | CPU/GPU/UI bütçe | Mevcut ölçüm ve rapor; gerçek cihaz ayrıştırması yok. |
| 103 | P | A/A ve A/B | Mevcut paired gate, bu tur full A/A/A/B yok. |
| 104 | P | Seed benchmark | Mevcut perf/war, tam sahne matrisi çalışmadı. |
| 105 | P | Fiziksel cihaz raporu | Privacy-safe analyzer; gerçek cihaz verisi yok. |
| 106 | B | Perfetto fiziksel Android | Fiziksel cihaz izine ihtiyaç var. |
| 107 | E | WebGL çizim izi | Mevcut Spector pilotu dokümante; yeni GPU microtest. |
| 108 | B | Lighthouse | Gerçek menü ölçümü yapılmadı. |
| 109 | B | Web-vitals | Entegrasyon yapılmadı. |
| 110 | E | Shader ısıtma | Mevcut warm-target test, mobile program 15→8, GL0. |
| 111 | E | Context restore | Chrome SwiftShader 3 konfigürasyon RGBA eşit, GL0. |
| 112 | P | Kaynak sahipliği | Mevcut önbellek ve test; tam kaynak sayaç sistemi yok. |
| 113 | P | Mesafe animasyon LOD | Mevcut test kapsamı; tüm NPC profili doğrulanmadı. |
| 114 | P | Instancing | Mevcut performans araştırmaları; yeni 60 düşman çizim kazancı yok. |
| 115 | B | three-mesh-bvh | r147 pilotu bu tur çalışmadı. |
| 116 | B | Web Worker | Ölçülü yeni migration yok. |
| 117 | E | Kirli DOM güncelleme | Mevcut fps_bars/deep_mobile microtestler yeşil. |
| 118 | P | Kareye dilimleme | Mevcut warm/decor test; tüm decode işleri değil. |
| 119 | B | 30 dk termal / bellek | Fiziksel donanım yok. |
| 120 | P | Görsel/FPS kabul | 32.6m RGBA kanalı eşit; gerçek cihaz FPS doğrulanmadı. |
| 121 | V | Asset ID | Kararlı yol ID, NFC/case kapısı. |
| 122 | V | Konsept/runtime ayrımı | Kaynak/provenance/konsept kategorileri. |
| 123 | V | Tekrar SHA | 1749 envanterde 0 byte-aynı kopya. |
| 124 | P | Kullanılma eşleme | 571 literal, 767 dinamik aday; bilinmeyenler silinmedi. |
| 125 | V | Varlık bütçeleri | 18 mevcut aşım raporu, yeni varlık strict gate. |
| 126 | V | Khronos GLB taraması | 312/312; 43 dosya 364 mevcut hata, düzeltilmedi. |
| 127 | P | GLTF Transform | Rig/klip imzası kıyas, yeni optimize pipeline yok. |
| 128 | P | Meshopt parity | Bir r147 ArmChair 7/7 yapısal eşleşme, genel deformasyon değil. |
| 129 | P | KTX profil | Doku rolü ve profil önerisi; dönüşüm yok. |
| 130 | P | r147 KTX fallback | Extension uyumluluk uyarısı; gerçek cihaz testi yok. |
| 131 | P | Blender headless | Mevcut araçlar korunuyor, tekrarlanabilir export testi yok. |
| 132 | P | Rig ağırlık/bağlantı | Kemik/joint/weight yapısı; sayısal binding ayrı. |
| 133 | P | Mocap kayma | Klip örnekleri denetlendi; ayak kayması fiziksel test değil. |
| 134 | P | Zırh iki profil | GLB tarandı, oynanış poz taşma testi yok. |
| 135 | P | Doku atlası | Boyut rol ve KTX2 header; piksel/mip testi ayrı. |
| 136 | P | FFmpeg ses denetim | 3 gerçek örnek codec/peak; tüm sesler peak ölçülmedi. |
| 137 | P | Asset öncelik | Manifest hazır, runtime loading sırası değişmedi. |
| 138 | E | 50 konsept/Claude notları | Mevcut hepsi checksum eşleşiyor. |
| 139 | P | Ham dosya sızıntısı | Staging guard fixture; gerçek deploy paketi yeni test bekliyor. |
| 140 | P | Lisans kökeni | 1247 detaylı eşleşme, 395 bilinmeyen, 13 mention. |
| 141 | P | Kayıt şeması/göç | Altı SQL migration, üç legacy satır, tam tarihsel göç değil. |
| 142 | P | Payload şeması | Worker gerçek invalid örnek testi; Ajv eklenmedi. |
| 143 | E | Revizyon CAS | Gerçek SQLite/Worker 2400 operasyon ve yarış testi. |
| 144 | E | İki cihaz ezmesi | Sentetik eş revizyon ve conflict suite. |
| 145 | P | Geç ACK | Mevcut save runtime; tarayıcı bağımlılığına göre ayrı. |
| 146 | E | Tombstone | Synthetic delete/generation/migration testleri; fiziksel cihaz yok. |
| 147 | E | Yeniden gönderim | Tekrar/replay 8 exact retry. |
| 148 | E | Idempotency | Economy ve weekly host suite. |
| 149 | E | Account izolasyonu | 6 uydurma hesap ×16 yuva, privacy. |
| 150 | B | Eski APK/protokol | Gerçek sürümler matrisi çalışmadı. |
| 151 | P | Parti reconnect | Online sync mevcut host test; gerçek iki cihaz değil. |
| 152 | B | İki gerçek cihaz | Test donanımı gerekir. |
| 153 | E | Ekonomi doğrulama | Server economy1054 suite. |
| 154 | P | Liderlik doğrulama | Weekly suite, tüm anti-cheat davranışı değil. |
| 155 | V | Hatalı ağ payload | 60 malformed sentetik + scope parity. |
| 156 | P | Workers SDK yerel | SQLite gerçek Worker testleri; yeni gerçek wrangler SDK hattı yok. |
| 157 | B | Staging/live D1 ayrımı | Cloudflare ayarları yazılmadı, canlı kullanıcı verisi yok. |
| 158 | V | Migration/backup restore | Altı SQL göç + exact backup restore + rollback guard, SQLite yerel. |
| 159 | B | Spectral | API şeması pilotu yok. |
| 160 | B | K6 canlı/staging | İzinli staging yük ortamı ve cihazlar gerekli. |
| 161 | P | Gitleaks | Gitleaks redacted HEAD taraması 3 inceleme adayı; açık Firebase config ile gerçek sır ayrılmalı. Tüm geçmiş taranmadı. |
| 162 | P | OSV | OSV pilot: 2 manifest, 16 paket kaydı, 0 bildirilen açık; vendored asset/JS kapsam dışı. |
| 163 | P | Semgrep | Pilot iki yerel kural; tüm source güvenlik hükmü değil. |
| 164 | B | CodeQL | Veritabanı/aktif workflow kurulmadı. |
| 165 | P | Renovate | Dry-run config aday; uygulama etkin değil. |
| 166 | P | Actions SHA | Yeni workflow 4 sabit SHA, 47 eski mutable ref raporlandı. |
| 167 | P | CI token izinleri | Yeni job read-only, 3 eski workflow inceleme. |
| 168 | P | Fork izolasyonu | Yeni workflow pull_request read-only, eski tüm workflow'lar yeniden test edilmedi. |
| 169 | P | SBOM | Syft CycloneDX pilotu: 61 bileşen; tamamı üretim varlıkları/bağımlılıkları değil. |
| 170 | P | Artefact checksum | Release manifest testli; APK checksum otomasyonu ayrı. |
| 171 | P | Demo/beta/yönetici | Public demo hazır, beta 401 ve signin 200; authenticated owner testi yok. |
| 172 | P | Logout cache | Önceki cache testleri mevcut, tekrar gerçek oturum açılmadı. |
| 173 | P | Canlı paket manifest | Asset guard ve SHA aracı; bütün canlı assetler indirilmedi. |
| 174 | B | Staging smoke | Yeni staging deployment yapılmadı. |
| 175 | B | Kademeli Worker deploy | Canlı Cloudflare yapılandırması değiştirilmedi. |
| 176 | B | Canlı rollback prova | Mevcut canlı kullanıcıları etkileme riski; ayrı staging gerekir. |
| 177 | P | Kod/veri rollback ayrımı | Sentetik SQLite backup test, canlı D1 ayrı. |
| 178 | P | Eski cache temizliği | Mevcut mekanizmalar korunuyor; yeni migration yok. |
| 179 | V | Canlı SHA | Public version ve main eşleşti 0473059. |
| 180 | P | Bağımsız release durumları | Verifier APK/auth ayrı not_checked; bu paket yeni APK değil. |
| 181 | P | Repo sağlık panosu | Health JSON/Markdown, ayrı canlı veri ekleme desteği. |
| 182 | B | Sentry/çökme raporu | Rıza, veri ve maliyet için üretim entegrasyonu yok. |
| 183 | B | OpenTelemetry | Canlı trace entegrasyonu yok. |
| 184 | P | Ölçüm metadata | Perf evidence, test seed ve SHA; tüm sistemlere zorunlu değil. |
| 185 | P | Trend | Health delta hazır, planlı işler hâlâ duraklatılmış. |
| 186 | V | Ortak rapor | Test ve sağlık JSON/Markdown raporu. |
| 187 | V | Teknik borç | AST/health öncelikli aday raporu. |
| 188 | P | ADR | Kaynak araç ADR ve bu belge; tüm proje karar arşivi yok. |
| 189 | P | Link kontrol | 473 yerel hedef geçti; Lychee dış taraması yok. |
| 190 | B | Draw.io | Görsel mimari diyagram üretimi yapılmadı. |
| 191 | P | README canlı adres | Public sürüm doğrulandı, tüm README karşılaştırma yok. |
| 192 | P | Belge/araştırma ayırma | Mevcut docs/kategoriler korunuyor, global taşıma yok. |
| 193 | B | Çelişkili doküman birleştirme | Bütün arşiv okunup temizlenmedi. |
| 194 | P | Sürüm notu | Mevcut build changelog/health diff; yeni release otomasyonu eksik. |
| 195 | P | Saklama | Yeni workflow artefaktı 7 gün; eski çıktı politikası yok. |
| 196 | P | Anonim hata tekrar | Seed ve test runner; oyuncu raporu otomasyonu yok. |
| 197 | P | Araç bakım/lisans | Acorn MIT/pin ve diğer pilot; tüm aday araçlar denetlenmedi. |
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
