# R200 · Kaynak hijyeni ve devir notu (ikinci paket)

İlk paketin sabit Acorn 8.15.0 geliştirme aracını yeniden kullanır; hiçbir runtime bağımlılığı veya oyun değişikliği eklemez. Geçerli kaynak denetimini önce üret:

```sh
npm --prefix tools/repo_excellence/source_tools ci --ignore-scripts --no-audit --no-fund
node --test tools/repo_excellence/source_clone_audit_test.cjs
python3 tools/repo_excellence/source_handoff_test.py
node tools/repo_excellence/source_audit.cjs --out /tmp/ash-current-ast.json
node tools/repo_excellence/source_clone_audit.cjs --ast /tmp/ash-current-ast.json --out /tmp/ash-clones.json
python3 tools/repo_excellence/source_handoff.py --base <önceki-commit> --head HEAD --out /tmp/ash-handoff.json
python3 tools/repo_excellence/source_handoff.py --base <önceki-commit> --head HEAD --markdown
```

## 46 · Yakın kaynak kopyası

`source_clone_audit.cjs`: Acorn tokenizer + kayan fingerprint, winnowing ve aday doğrulaması. Boşluk/yorum dışlanır; tanımlayıcı ve literal değişimleri aday olabilir. En az 80 token, 10 farklı normalize token, 8 tanımlayıcı, %50 exact token oranı ve iki yönlü tutarlı tanımlayıcı eşleşmesi gerekir. Farklı dosyalar karşılaştırılır; çok sık tekrar eden fingerprint kümeleri (>16), yüksek gürültülü basit kalıplar ve gömülü veri modülleri dışlanır. Token, aday çift, uzatma ve rapor boyutu sınırları ölçümde açıkça belirtilir. Makine tarafından silme/birleştirme yapılmaz. Normalizasyon semantik eşdeğerlik değildir; farklı animasyon klipleri ve veri tabloları bilinçli benzer olabilir. Rapor metni kod parçası veya literal değeri içermez.

## 47/58 · Referanssız sembol adayları (kısmi)

Taze AST raporu kullanılırsa paylaşılan script kapsamındaki bildirimin bütün taranmış kaynakta tek token kullanımı olduğu ve tam metin literal adı bulunmadığı adaylar listelenir. AST/token dosya seti ve byte boyutu uyuşmaz veya tarama yarım kalırsa UNKNOWN döner. Byte boyutu eşitliği tazeliğin kesin kanıtı olmadığından aynı HEAD'de yeni AST raporu üretmek gerekir. Dinamik erişim, veri/vendored/HTML kaynakları, `eval`, isim oluşturma ve çalışma zamanı kullanımı tam çözülemez. Knip ESM uyumluluğu bu turda devreye alınmadı; hiçbir aday güvenli silme olarak işaretlenmez.

## 194 · Farktan otomatik devir/sürüm notu

`source_handoff.py` iki doğrulanmış Git SHA'nın ağaç farkını kullanır; çalışma ağacındaki kaydedilmemiş dosyalar rapora girmez. Rename/copy ve boşluklu yollar kayıpsız, değişiklik alanları sayılı, sınırlı önizleme Markdown; JSON'da ayrıntılı yollar. Değişen Markdown belgelerindeki göreli yerel bağlantıları hedef commit'in ağacına göre denetler; arşiv/generated/code block dışlanır. Dış URL, referans tipi Markdown ve sayfa içi anchor doğrulaması yapılmaz. Test/davranış iddiası veya yayın yok: NOT_RUN, NOT_PUBLISHED durumları açıktır. Eski `repo_links.py`, `dene.py` ve yayın akışı korunur.

## Gerçek ölçüm ve doğrulama (148760e)

- Kaynak JS ağacı 0473059 tabanıyla byte değişikliği yok (`git diff --name-only 0473059 148760e -- src/js` boş), önceki AST envanteri aynı kaynak seti ve boyutlarıyla eşleşti.
- **1.020 modül, 3.698.303 token**, 8 veri modülü dışlandı, 568.028 fingerprint. 769 çok sık tekrarlanan bucket dışlandı; 119.924 çift değerlendirildi; token/çift bütçesi dolmadı. 592 doğrulanan token aday eşleşmesi, en uzun 200 raporlandı. Bunlar 592 doğrulanmış oyun hatası veya eşsiz kopya değildir. Örneğin `74_rv_d/e/f.js` veri varyantları ve koşu geçişi kliplerinden 662–709 tokenlık yakın benzerlikler beklenebilir. Kaynak içeriği korunur.
- **167** referanssız sembol adayı: hiçbiri silinmedi, dinamik kullanım mümkün.
- 0473059→148760e: 47 değişen yol, 27 araç, 18 test, bir CI, bir belge alanı; 6 değişen Markdown, 4 yerel bağlantı, 0 şüpheli hedef. Oyun kaynakları değişmedi. Devir aracı yayın yapmadı.
- **7 Node + 3 Python test geçti**, ESLint kapsamlı olmayan no-undef/no-unreachable ve Biome format/lint (0 hata; 6 stil bilgisi), Ruff format/check başarılı. Onaylanmamış dış URL ve cihaz iddiası yok.

| R200 kalemi | Sonuç |
|---|---|
| 46 | V: Yerel yakın kopya aracı ve gerçek kaynak ölçümü doğrulandı; jscpd'nin kendisi entegre edilmedi. |
| 47 | P: Tek kapsam için referanssız sembol adayları; Knip ESM pilotu yok. |
| 58 | P: Kanıta dayalı aday listesi, hiçbir runtime kullanılmama kanıtı veya silme yok. |
| 194 | V: Gerçek commit farkından otomatik JSON/Markdown devir taslağı üretildi; yayın akışı değişmedi. |
