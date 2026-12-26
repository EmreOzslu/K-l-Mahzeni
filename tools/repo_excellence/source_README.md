# Kaynak mimarisi ve depo sağlığı (R200-C/J)

Mevcut `srcmap.py` yükleme sırası, `hooks.py` zincir raporu, `kx.py`, `is.py` ve `suffix_guard.py` korunur. Yeni araçlar oyun kaynaklarına ve canlı sunucuya yazmaz. Oyun bağımlılığı eklenmedi; yalnız geliştirme aracı için Acorn 8.15.0 sabitlendi (MIT).

```sh
npm --prefix tools/repo_excellence/source_tools ci --ignore-scripts --no-audit --no-fund
node --test tools/repo_excellence/source_audit_test.cjs
python3 tools/repo_excellence/health_test.py
node tools/repo_excellence/source_audit.cjs --out /tmp/ash-source-head.json
python3 tools/repo_excellence/health.py --source /tmp/ash-source-head.json --out /tmp/ash-health-head.json
python3 tools/repo_excellence/health.py --source /tmp/ash-source-head.json --markdown
```

`source_audit.cjs --root <ayrı checkout>` başka çalışma kopyasını inceler. `ASH_ACORN_PATH` aynı sürümün önceden kurulmuş dizinini gösterebilir. Çıktı yolu mevcutsa üstüne yazılmaz. `--baseline /tmp/base.json --gate` yalnız aynı parser ve şemayla ölçülmüş tabana göre yeni yüksek riskli AST bulgularını kırmızıya çevirir. Önceden gelen hataları gizlemez. Sarmalama, referans grafiği ve olay kimliği adayları değerlendirme gerektirir, otomatik düzeltme yoktur. Kod parçaları, gizli değerler ve ham base64 rapora alınmaz; `veri/` dosyaları okunmadan atlanır.

- AST envanteri: modül sırası, byte boyutu, üst düzey tanımlar, sabit `import` adresleri, paylaşılan sembol bağımlılığı (yükleme sırasında/nested), yaşam döngüsü isim adayları, tam AST gövde kopyaları, bağımlılık döngüsü adayları, `ON.add/off/emit/reduce/first` statik kayıtları, global yazım ve sarmalayıcı adayları. Bu paylaşılan `script` kapsamıdır; ESM bağımlılık araçları bütün oyun grafiğini doğrudan temsil etmez.
- `health.py`: Git tree HEAD dosya/byte/klasör sayısı, kaynak raporu, yerel main, çalışma ağacı (sadece izlenen değişiklik sayısı), test/yayın iddia sınırı, teknik borç adayları ve önceki JSON ile ölçüm farkı. İsteğe bağlı `--live version.json --claims claims.json --workflows runs.json --prs pull-requests.json --previous health.json`. `--prs` belgesi `{ "pull_requests": [...] }` şeklinde GitHub sayfasını içerir. Dış servis çağrısı yapmaz; sağlanmayan veya doğrulanmamış veri UNKNOWN/captured olarak kalır. Tek GitHub sayfasını bütün geçmiş olarak sunmaz. `--out` mevcut dosyanın üstüne yazmaz.

## İlk gerçek ölçüm

Taban `04730591cb395502636b444d9385a21a6fd6931f`: 1.020 AST modülü başarıyla ayrıştırıldı; 8 gömülü veri modülü dışlandı. 5.130 üst düzey sembol, 583 statik ON çağrısı, 3.046 global mutasyon, 2.147 önceki işlevi tutan sarmalayıcı adayı, 76 sarmalama olmadan değiştirme adayı ve 15 statik bağımlılık döngüsü kümesi. Statik grafiğin döngüleri oyun hatası demek değildir. İki gerçek, farklı gövdeye sahip, mevcut üst düzey çift tanım: `fmtN` (`09b_hud.js:174`, `14_more.js:22`) ve `pay` (`09_ui.js:349`, `54_craft.js:15`). `pay` ikinci tanımının yanında iki maliyet adını destekleme gerekçesi zaten belgelenmiş. `fmtN` eski ve yeni yuvarlama koşulları farklıdır. Davranış koruma testi olmadan bu tanımlar kaldırılmadı. 87 toplam inceleme adayı; bunlar doğrulanmış oyun bug'ı değildir. Repo: 6.009 tracked dosya, 337.779.718 tracked blob byte, 15 workflow dosyası (bu SHA; canlı sunucu boyutu değil). 7 AST test, 3 sağlık testi geçti. Yeni araçlarda ESLint, Biome, Ruff, TypeScript checkJs pilotları geçti. `build.py --verify --check`: 409 bağlı ses mevcut, index güncel; `repo_links.py`: 473 hedef, 0 hata. Dış hizmet veya gerçek cihaz ölçülmedi.

## 200 liste kalemleri için dürüst durum

| Kalem | Durum | Kanıt/sınır |
|---|---|---|
| 41–42 | Uygulandı (denetim) | Manifestin sırası mevcut derleyici srcmap'den, sembol bağımlılık grafiği; manifest çalışma zamanı sözleşmesi değil. |
| 43 | Bekliyor | dependency-cruiser ESM pilotu; oyun tek bir script, import grafiği henüz temsil edici değil. |
| 44 | Uygulandı (yerel yaklaşım) | AST sembol döngüleri; Madge paketi eklenmedi. |
| 45 | Uygulandı (yerel yaklaşım) | Scope-aware AST değiştirme/alias adayları; ast-grep paketi eklenmedi. |
| 46 | Kısmi | Tam işlev AST gövde kopyaları; jscpd yakın kopya taraması yapılmadı. |
| 47 | Bekliyor | Knip için ayrı ESM kapsamı/baseline gerekir. |
| 48–51 | Uygulandı (yeni araçlar için pilot) | ESLint 9.39.1 no-undef/no-unreachable kontrolü temiz, Biome 2.3.8 format/lint hata sıfır (8 stil bilgisi), Ruff 0.15.0 format/check temiz, TypeScript 5.9.3 checkJs + Node types 24.10.1 temiz. Oyun kaynağına toplu lint/format uygulanmadı; eski ESLint sürümü destek dışı uyarısı nedeniyle kalıcı bağımlılık yapılmadı. |
| 52–54 | Uygulandı (denetim), kısmi (uygulama) | Olay kimliği/priority ve global mutasyon listesi; dinamik kayıtlar ve payload şemaları kapsanmadı, runtime değişmedi. |
| 55–60 | Kısmi | Yaşam döngüsü adayları ve grafiği var; yeni saf fonksiyonlar, runtime sözleşmesi, ayar şeması, temizleme, birim standardı/ESM geçişi henüz yapılmadı. |
| 181 | Kısmi | Offline sağlık panosu, canlı/API kanıtları bağımsız girilir. |
| 182–184 | Bekliyor | Sentry/OTel, rıza, cihaz ve test verisi entegrasyonu ayrı doğrulama ister. |
| 185–187 | Uygulandı (temel) | Önceki raporla delta, şema ve otomatik Markdown özet/öncelikli teknik borç; tarihçeyi biriktiren CI ayrı. |
| 188 | Kısmi | Bu araç için ADR tarzı karar aşağıda. Genel karar arşivi oluşturulmadı. |
| 189–196 | Bekliyor | Harici link, diyagram, README, arşiv, sürüm notu, saklama politikası ve kullanıcı hata yeniden üretiminden önce kapsam/test gerekir. |
| 197–198 | Uygulandı (Acorn pilotu) | MIT ve lockfile SHA-512; tek komut kurulum; gerçek repo AST ölçümü. Diğer araçlarla aynı iş tekrar kurulmadı. |
| 199 | Uygulandı (metrik) | Sayısal gözlem; kanıtsız 100/100 yok. |
| 200 | Bekliyor | Paketleri tek yayıncı derleyip gerçek kapıları çalıştırır; bu lane yayın yapmadı. |

## Mimari karar: AST read-only araç

**Neden:** concatenation yükleme sırası nedeniyle standart ESM dependency graph ve regex tek başına yüksek yanlış pozitif üretir. **Alternatif:** oyunu tümden modülerleştirmek yerine gerçek `srcmap.py` sırasına dayanan AST envanteri. **Geri dönüş:** `tools/repo_excellence/source*` ve `health*` araçlarını kaldırmak oyun derlemesi/kayıt/varlıkları etkilemez. **Sınırlar:** Acorn statik çözümlemedir; `eval`, dinamik property, runtime koşullar ve vendor global bildirimleri tam çözülemez.
