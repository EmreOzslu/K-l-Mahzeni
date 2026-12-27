# P6 — bağımlılık yükseltme sınırları

P5 AJV 8.18.0 adayının uygulandığı üç izole tool lock kopyası yeniden tarandı (OSV 2.0.2). 3 manifest, 652 package entry, çıkış 1: 21 advisory/package çifti, 13 package/version, 14 advisory kimliği. Kalan 13 instance içinde 12'sinde mevcut üst bağımlılık aralıkları bütün bildirilen ileri fixed event değerlerini dışlıyor; 1'inde fixed event yok. Bu işlem bir runtime exploit iddiası değildir. Üretim ve oyuncu koduna erişilmedi.

`dependency_remediation_plan.cjs` OSV güvenli/redacted triage formatı ile npm lock packages tablosunu eşleştirir. Nested/hoisted lock çözümlemesi ve her tüketicinin range'i kullanılır. Fixed event'in semver uyumu dahi açık kapanmış anlamına gelmez; ayrı OSV taraması ve test gerektirir. Eski triage sürümü yoksa raporda stale olarak işaretlenir. Araç lock dosyasını değiştirmez.

```sh
# semver 7.8.6, mevcut p3-dev / perf_pilot lock'larının transitif sürümü
KM_SEMVER_PATH=/absolute/isolated/p3-dev/node_modules/semver \
  node --test tools/repo_excellence/test_dependency_remediation_plan.cjs
KM_SEMVER_PATH=/absolute/isolated/p3-dev/node_modules/semver \
  node tools/repo_excellence/dependency_remediation_plan.cjs "$PWD" \
  /tmp/osv-redacted.json /tmp/remediation.json
```

7 fixture geçti. NPM metadata ile aynı major hatlarının zaten en son sürümleri olduğu ayrıca doğrulandı: Lighthouse 12.8.2, Stryker 10.2.0, typed-rest-client 2.3.1, Sentry 9.47.2, puppeteer-core 24.43.1, get-uri 6.0.5, pac-proxy-agent 7.2.0 ve proxy-agent 6.5.0. P5'in AJV dışında, mevcut kapsamda uyumlu bir küçük sürüm yükseltmesi bulunamadı. Öneri: sonraki bir bağımsız pilotta Lighthouse/Sentry ve Stryker/typed-rest-client desteklenen yeni üst sürümlerini değerlendir; tüm transitif zinciri yeniden tara, perf/mutation/spectral testlerini tekrarla, sonuç kötü ise aday reddet. Zorunlu override veya kırıcı major değişikliği yok.

P6 CI için yalnız küçük semver 7.8.6 paketi mevcut source_tools/Acorn
lock ortamına exact pin eklendi (runtime değil). Fresh npm ci 2 paket,
npm audit tüm severity 0; 7/7 planner fixture tekrar yeşil. Dev-tool
semver sürümü farklıysa planner çalışmadan durur.
