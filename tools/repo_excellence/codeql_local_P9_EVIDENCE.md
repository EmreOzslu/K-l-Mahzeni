# P9 — CodeQL yerel, gerçek güvenlik analizi

Kaynak `ef7e73f7a003470794dd224babdb40f209f2e3c6`. GitHub repo görünürlüğü public ve main doğrulandı. Resmî `github/codeql-action` release `codeql-bundle-v2.27.7`, Linux x64 JavaScript-only bundle (136.133.904 byte), release metadata SHA-256 `89ebdf1db6e4ef18e0e7a0112e04f085b5e01b75ac5341121ce75caab654b680` birebir doğrulandı. CLI 2.27.7, JavaScript query pack 2.5.2. Ücretsiz public-repo local analiz; paid/admin feature etkinleştirilmedi. API token, cloud credentials, workflow upload, Cloudflare veya kullanıcı kayıtları kullanılmadı.

Git snapshot'ından `ops/cloudflare/account` altında 187 JS/ESM/CJS kaynak dosyası (1.146.965 byte) ayrı dizine çıkarıldı. 287 toplam JS dosyasından `.test.`, `-checks.`, `-test.`, `fixture` adlı veya tests/test/fixtures klasöründeki dosyalar dışarıda bırakıldı; birkaç farklı adlı yardımcı check scripti kapsamda kalabilir. Nested `first-five` ve `ashcatalog` dâhil. Bu bütün repo taraması değildir; tarayıcı oyun monoliti ve diğer JavaScript/prod alanları taranmadı. Kod çalıştırılmadı; `--build-mode=none`.

- Gerçek DB oluştu; 187 kaynak arşiv eşleşmesi / 187 başarılı extraction bildirimleri. CodeQL baseline 181 dosya, 13.030 LOC. 105 resmi `javascript-security-extended.qls` query resolve ve 105 eval tamamlandı. SARIF 103 rule descriptor (diagnostic query dahil suite ile birebir aynı sayı olması gerekmez), invocation successful, analiz exit 0, **0 alert**. 371 bildirim tamamı level `none`: extraction-success 187, expected extraction baseline 181, CLI coverage/platform/build-mode 3. Çıktı bir statik scope ölçümüdür; tüm güvenlik açıklarının yokluğu veya canlı güvenlik garantisi değildir.
- Raw SARIF yerel analizden sonra silindi. Rapor sanitizer kaynak mesajlarını, snippet'leri, secret rule konumlarını ve kapsam dışı URI'ları dışlar. 6/6 fixture geçti. CodeQL query seti Cloudflare D1/runtime özel davranışını her durumda modellemeyebilir; canlı kimlik doğrulama, yetkilendirme ve iş mantığı testleri ayrı gereklidir.

Tekrar çalıştırma (public repo; resmi checksum doğrulandıktan sonra, token içermeyen ayrı HOME ve staging alanı):

```sh
codeql database create "$DB" --language=javascript --source-root="$SOURCE" --threads=2 --ram=4096 --build-mode=none
codeql resolve queries "$SECURITY_EXTENDED_QLS" --format=json > "$QUERY_LIST"
codeql database analyze "$DB" "$SECURITY_EXTENDED_QLS" --format=sarifv2.1.0 --output="$RAW_SARIF" --threads=2 --ram=2800 --no-sarif-add-snippets --sarif-category=ashbelow-account-local
python3 tools/repo_excellence/codeql_local_evidence.py --sarif "$RAW_SARIF" --manifest "$SOURCE_MANIFEST" --queries "$QUERY_LIST" --out /tmp/codeql-redacted.json
rm -f "$RAW_SARIF"
python3 tools/repo_excellence/test_codeql_local_evidence.py
```

`SOURCE_MANIFEST` formatı: `{"sha":"<commit>","bytes":<total>,"files":[{"path":"ops/cloudflare/account/<file>"}]}`. Gerçek CI upload ve zorunlu CodeQL check etkinleştirilmedi. Mevcut workflow security gate ayrıca ef7e73f7 üzerinde 16 workflow / 23 job / 5 korunan eski block / 1 review / 0 yeni block olarak geçti.
