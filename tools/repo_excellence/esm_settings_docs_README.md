# R200 · Üçüncü paket: ESM, ayar envanteri, belge tutarlılığı

Taban: `814eb6b4bf1faee3b8cd291dc0cec08da2237c33`. Bu araçlar yalnız geliştirme denetimi; oyun/asset/kayıt/server davranışı değiştirilmedi. Versiyonlar sabit, oyun runtime'ına npm bağımlılığı eklenmedi. Paket kurulumundan sonra denetim yereldir.

```sh
npm --prefix tools/repo_excellence/esm_tools ci --ignore-scripts --no-audit --no-fund
npm --prefix tools/repo_excellence/source_tools ci --ignore-scripts --no-audit --no-fund
python3 tools/repo_excellence/esm_audit_test.py
node --test tools/repo_excellence/source_settings_audit_test.cjs
python3 tools/repo_excellence/docs_claim_audit_test.py
python3 tools/repo_excellence/esm_audit.py --gate --out /tmp/ash-esm.json --mermaid /tmp/ash-esm.mmd --drawio /tmp/ash-esm.drawio
node tools/repo_excellence/source_settings_audit.cjs --out /tmp/ash-settings.json
python3 tools/repo_excellence/docs_claim_audit.py --out /tmp/ash-docs.json
```

## 43 ve 47 · Gerçek dependency-cruiser / Knip

`esm_audit.py`: izlenen izinli `.mjs/.js/.cjs` kaynakları geçici dizine kopyalar, oyun dosyası/credential/asset kopyalamaz, hiçbir runtime modülünü import etmez. Gerçek `dependency-cruiser@18.9.1` ile üretim girişleri üzerinden dört kural: döngü, çözümsüz import, üretim kodundan test bağımlılığı ve account katmanından release assembly girişine geri bağımlılık. JSON modu ihlal varken CLI exit 0 verebilir; güvenli `--gate` özetin gerçek `error` alanını ve ihlal sayısını doğrular. Knip `6.58.0` ayrı açık production+test giriş listesiyle çalışır; hata/aday çıkışı JSON olarak değerlendirilir. Knip raporu bilgilendiricidir: string patch, HTML, dinamik yürütme ve oyun global'leri bakımından export kullanımı kesin olarak bilinmez. Silme veya otomatik düzeltme yoktur.

Gerçek ölçüm: 295 izlenen JS dosyası geçici kapsam, 10 production giriş noktası, Knip 100 giriş (test/helper dahil). Dependency-cruiser: 160 ulaşılabilir modül (155 repo kaynak, beş core), 162 bağımlılık, dört kuralda sıfır ihlal. Knip: 19 export inceleme adayı, sıfır kullanılmayan dosya/çözümsüz import/duplicate export; bunlar kesin kaldırma kanıtı değildir. Fixture testleri gerçek araçlarla dört hatayı (döngü, unresolved, test import, katman geri bağımlılığı) yakaladı, ayrıştırılmış temiz grafiği ve unused adayını doğruladı. `tools/repo_excellence/esm_tools/package-lock.json` kurulum hash'lerini sabitler.

## 190 · Açılabilir mimari çizim

`esm_architecture.mmd` ve `esm_architecture.drawio` gerçek ölçümden üretildi. Draw.io XML sıkıştırılmamış, 11 hücre, 3 gruplar-arası statik import oku ve geçerli kaynak/hedef ID'leri. İsimler ve grup boyutları gerçek statik grafikten; ör. patch girişinden 140 üyeli account modül kümesine 137 statik kenar. Çizim runtime ağ/dosya akışı değildir: Worker istemci bağlantısı, D1, execFileSync ile başlayan yayın adımları ve birleştirilmiş game script'i ayrı kontrol alanlarıdır. Dosyayı diagrams.net'te açıp düzenle; oyun runtime'ına bir etkisi yoktur.

## 57 · Ayar taslak şeması (kısmi)

`source_settings_audit.cjs`, derleyicinin kaynak sırasına göre gerçek `SET` ilk bildirimi, statik özellik adı, literal türler, doğrudan okuma/yazma/silme, `Object.assign`, dinamik ad erişimleri ve ilgili konumları envanterler. Değerleri taşımaz, tür adaylarını raporlar; kalıcı JSON, alias ve dinamik erişimi bir tür garantisi diye sunmaz, runtime doğrulaması yoktur. Gerçek: 446 SET içeren kaynak ayrıştırıldı, 574 değinmeyen modül, 8 veri modülü dışlandı, 0 ayrıştırma hatası. 292 ayrı statik anahtar, yalnız 7 başlangıç bildirimi, 285 başlangıç dışında anahtar; 10 dinamik okuma, 6 dinamik yazma, bir dinamik silme, bir dinamik assign, 103 doğrudan nesne bağlamı. Başlangıç türüne göre sıfır statik literal tür varyantı; bu runtime uyum kanıtı değildir. 5 sentetik test geçti, oyun ayarı veya kayıt biçimi değişmedi.

## 191/193 · Kanonik belge tutarlılığı (kısmi)

`docs_claim_audit.py` açık Git commit'i, iki README, ajan giriş belgeleri, yayın rehberi, `docs/studyo` ve kalite araçları README'leri üzerinde yerel inline Markdown/HTML yollarını, açıkça etiketlenmiş demo/beta/owner/approval URL rollerini, three.js revision ifadelerini ve satır bazında normalize edilerek tekrarlanan tam metni karşılaştırır. Dış URL'yi ziyaret etmez, query/fragment ile kullanıcı detayını raporlamaz. İkinci bir hedef veya farklı sürüm yalnız inceleme adayıdır; URL alias, çalışma zamanı ve semantik çelişki doğrulanmadıkça birleştirme yapılmaz. Gerçek 21 kanonik belge, 140 yerel bağlantı, 0 eksik aday, 4 URL rolünde 15 açık kaynak konumu ve 0 hedef varyantı. Altı three.js revision iddiası r147 ile aynı. 0 tam metin tekrar grubu. Üç fixture testi çatışan URL/sürüm, tekrar, eksik hedef, kod örneğini dışlama ve query redaksiyonunu kanıtladı. Referans tarzı Markdown ve anchor'lar tam kapsanmaz; arşiv/genel plan sayfaları kapsam dışı.

| Kalem | Sonuç |
|---|---|
| 43 | V: Gerçek dependency-cruiser sabit sürüm ve dört kural, ulaşılabilir açık ESM kapsamı ve kırmızı fixture doğrulandı. Concatenated oyun JS kapsam dışı. |
| 47 | V (ESM kapsamı): Gerçek Knip sabit sürüm, 19 advisory export; dinamik patch kullanımını silme sebebi yapma. |
| 57 | P: Statik 292 ayar anahtarı taslak şeması, runtime tek şema göçü yok. |
| 190 | V (ESM mimarisi): Mermaid ve draw.io XML gerçek statik grafikten; bütün deployment/dataflow mimarisi değil. |
| 191 | P: Canonical belgelerin demo/beta URL rollerinin uyumu ve yerel yollar doğrulandı; dış canlı URL ziyaret edilmedi. |
| 193 | P: Kesin metin/rol/sürüm aday karşılaştırması; semantik çelişki birleştirme veya tüm tarihçeyi tarama yapılmadı. |
