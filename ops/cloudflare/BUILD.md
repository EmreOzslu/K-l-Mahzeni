# Kül Mahzeni · Cloudflare dağıtım kılavuzu

Güncel bağlantılar, yayın durumu ve ajan devri için [web yayın raporuna](../../docs/WEB_RELEASE.md) bak.

- Otomatik yayın `main` üzerinde [.github/workflows/km-beta-stage.yml](../../.github/workflows/km-beta-stage.yml) ile çalışır. Açık ve kapalı derlemeler ayrı varlık listeleri ve ayrı Worker’lar kullanır. Gizli GitHub deposunu açık yapma ve GitHub Pages’ı yeniden açma.
- GitHub dağıtım ortamı `cloudflare-beta`; yalnız `main` kullanabilir. Cloudflare anahtarları ayrı ayrı yalnız ilgili Worker için Editor rolünde. Hesap veya faturalandırma yetkisi yok. İlk kurulumdaki anahtarların süresi 13 Ocak 2027; yenileme sırasında kapsamı genişletme. Anahtarları sohbete, kaynak dosyaya veya loga koyma.
- Kapalı beta ayarları [Firebase notunda](account/FIREBASE.md). `SAVES` oyuncu kayıtları ve onay listesidir; `ASKS` açık form ile panelin paylaştığı başvuru kuyruğudur. `OWNER_UID` ve `SESSION_SECRET` yalnız korumalı yayın ortamında tutulur. Statik dosyaları kimlik kapısını atlayacak başka bir adreste dağıtma.
- Beta derlemesi: `node ops/cloudflare/assemble.mjs "$PWD" "$PWD/ops/cloudflare/account" "$GITHUB_SHA"`. Açık derlemeyi CI’daki `package-release.py` komutuyla üret. Uygun varlık listelerini değiştirmeden editör, ham kaynak, belirsiz lisanslı ses veya oyuncu verisini açık pakete ekleme.
- Testler: `node ops/cloudflare/account/firebase-checks.mjs`, `node ops/cloudflare/account/checks.mjs`, `node ops/cloudflare/account/scope-checks.mjs` ve `(cd ops/cloudflare && node smoke-version.cjs)`. Canlı sürüm SHA’sını, form sağlığını ve anonim dosya reddini doğrula. Gerçek bir başvuru adresini sentetik test için kullanma.
