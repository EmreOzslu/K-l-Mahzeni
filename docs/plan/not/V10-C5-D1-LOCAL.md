# V10 C5/C6 · Gerçek yerel D1-runtime denetimi

Taban: `234883ce28b3760132f645b7f699b6a09e1fcb83`. Kaynak ve canlı yayın değiştirilmedi. Repo CI ile aynı sabit Wrangler 4.173.1, onun bağımlılığı Miniflare 5.20261208.1, gerçek workerd yerel D1 binding'i (Node SQLite taklidi değil). Yalnız geçici in-memory, iki sentetik DB; gerçek D1 adları/ID, kimlik bilgileri ve veri kullanılmadı. Worker outbound service engelli. Ağ gereksinimi yalnızca sabit npm kurulumudur.

```sh
npm install --prefix /tmp/km-d1-deps --no-audit --no-fund --save-exact wrangler@4.173.1
KM_D1_DEPS=/tmp/km-d1-deps node ops/cloudflare/account/v10-d1-local.test.mjs
```

Yerel runtime'da asıl firebase-worker modülleri aynen yüklendi; asıl SQL dosyaları resmi Wrangler splitter'ı üzerinden D1 batch'e verildi (migration order: save_slots, beta_allowlist, economy1054, weekly1055, character1056, generation_guard1057). Boş ve dolu defterde idempotent yeniden uygulama geçti. Eksik önkoşul ve eski dolu defterde 1057 kurulumu atomik geri alındı; mevcut 100 altın korundu, installation tablosu oluşmadı.

- `withSession('first-primary')` gerçek local binding'de mevcut; yazma ve aynı session okuma, bookmark üzerinden yeni session okuma 42'yi doğruladı. Bu, gerçek Cloudflare edge replikasyon/primary/çapraz bölge tutarlılık garantisi değildir; remote staging gerekir.
- Asıl Worker (yerel çalışma sürecinde gerçek modüller ve HMAC sentetik cookie) bozuk session 401; açık sentetik flag'ler fakat gerçek resolver yokken market ve haftalık yasa 503. Varsayılan kapalı kod yolu gerçek local D1 binding üzerinde Node import çağrısıyla 404. Üretim flag'lerine dokunulmadı.
- Asıl kayıt Worker PUT ve 1056 lifecycle: sahte kayıt altını/eşyası doğrulanmış cüzdana geçmedi. 8 eşzamanlı satın alma: bir başarılı, 8 retry: aynı makbuz ve bir debit. Silinen nesle yeni grant reddi. 6 exact reuse → tek yeni nesil, 8 eşzamanlı alias → tek kimlik; eski bakiye ve eşya miras kalmadı.
- Ayrı D1 session'larıyla eşzamanlı gerçek kayıt silme, 6 satın alma ve 1 fixture güvenilir grant: en çok bir satış, para/ilan durumu eşit; bu koşuda bir satış ve bir grant retirement öncesi kazandı. Retirement sonrasında grant reddi.
- 8 haftalık reserve → bir; 8 finish retry → bir sonuç ve aynı makbuz, `formula_only`, `rewardGranted:false`. Bu akış yalnız sentetik güvenilir bağlamla sözleşme testi; üretim resolver veya kazanım kanıtı değildir.

Tüm yerel kontroller geçti, veri/credential/remote D1 çağrısı veya deployment yok. Gerçek D1 staging, edge replication/primary davranışı, canlı erişim ve gerçek oyun kazanımı doğrulaması henüz açık; C5/C6 açılışına yeşil ışık değildir. Test bağımsız D1 migration uyumu ve atomik sözleşme kanıtıdır.
