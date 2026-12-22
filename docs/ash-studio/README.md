# Ash Studio · Ashbelow üretim dizini

**Ash Studio** araç ailesi, **AshHub** giriş. Oyun çalışma zamanı ve dağıtım yerinde kalır; bu dizin araçların düzeni ve ortak sözleşmesidir.

| Araç | Nerede / ne yapar |
| --- | --- |
| AshHub | `python3 docs/ash-studio/build.py` ile yerelde üretilen gezilebilir dizin. Tek veri kaynağı [registry.json](registry.json). |
| AshEngine | Türkçe istekten görev fişi. [Mevcut görev dalı](https://github.com/EmreOzslu/K-l-Mahzeni/tree/codex/ash-engine-gorev-atolyesi/tools/ash-brief). Yayın yetkisi vermez. |
| AshGDD / AshLore | Sürümlü tasarım ve [yerleşik oyun kanonu](../fikir/HIKAYE_KUYU.md). Özel GDD kopyası genel depoya alınmaz. |
| AshPreview | Gerçek test karelerini oyun veya hesap açmadan kıyaslar. Özel galerileri ve ham ekran görüntülerini bu açık dala koyma. |
| AshVault | Model, ikon ve hareketin kaynak yolu, SHA-256, kullanım yeri, hak durumu. Varlıkları ikinci kez kopyalamaz. |
| AshLog / AshProof | Katalog, işe yarayan ve reddedilen pilotları kanıta bağlar. Fiziksel cihaz, tarayıcı ve canlı sürüm ayrı kayıttır. |
| AshIntegration / AshShip | Ajan dosya sahipliği, güncel dal ve birleştirme ön kontrolü. Yayın ayrı karardır. |

**Hazır indirme:** [AshIntegration çalışmaları](https://github.com/EmreOzslu/K-l-Mahzeni/actions/workflows/ash-integration.yml) sayfasında son başarılı ana dal çalışmasının **Artifacts** bölümünden tek HTML ve kataloğu indir. Bu iş oyunu yayımlamaz. Özel GDD ve sahne dosyalarını pakete katmaz.

## Ortak iş kartı

`project · taskId · sourceRef · protected · assetIds · acceptance · evidence · decision`

AshEngine kartı → tasarım kararı → AshVault kaydı → AshPreview → test kanıtı → AshLog. Her araç yalnız kendi çıktısına yazar. Aynı oyuna ait olan kayıt, dosya ve ayarlar ortak kütüphaneye taşınmaz. Kullanım izni doğrulanmayan varlık **inceleme** kalır. Yeni bir oyun, kayıt kimliklerini ve dersleri devralabilir; varlık hak kararını otomatik devralmaz.

Ajanlar için: [AshIntegration](../../tools/ash-integration/README.md) ve [mevcut ajan kuralları](../AGENT_QUICK.md#8--token-bütçesi-ve-üç-ajanla-paralel-çalışma).
