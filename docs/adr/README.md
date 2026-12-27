# Karar ve kaynak dizini

Bu dizin mevcut `docs/` yapısına ilavedir. Var olan belge, eski araştırma veya kaynak dosya taşınmaz/silinmez. [Karar dizini](decision-index.json) dar bir başlangıçtır: dört normatif kaynak, bir kalite durum defteri, bir hareket araştırması, bir doğrulama kanıtı ve üç CI uygulama kaynağı. [ADR-0001](0001-ci-callable-integrity.md) ortak manuel CI işinin doğrulanmış kararını açıklar. Tüm proje kararlarının tamamlandığı veya tüm dokümanlardaki semantik çelişkilerin çözüldüğü iddia edilmez.

- `canonical`: ilgili tek konuya yetkili rehber. `status`: değişebilen takip defteri. `research` ve `evidence`: ölçüm/araştırma; normatif kural değildir. `implementation`: ilgili gerçekleşmiş kaynak kodu.
- Kaynak satırında tam commit + Git blob SHA sabittir. Belgenin yaşayan HEAD sürümü farklıysa eski kanıtı silmeden drift review görürsün. Yanlış/missing blob, eski kararın sahte kanıtla yeniden bağlanması kabul edilmez.
- Accepted karar doğrulama ve uygulama referansı gerekir; aynı kapsamda iki accepted karar veya iki canonical otorite aynı anda bulunamaz. Rejected/proposed/superseded kararlar ayrıdır. Superseded karar tek geçerli successor ilişkisiyle izlenir; döngü engellenir. ADR metninin açık `Durum kodu` ile JSON statüsü eşleşmelidir. Yerel Markdown kaynak bağlantıları indexte bağlanmalıdır; tüm Markdown sintaksı ve diğer belgeler için mevcut `docs_inventory_links.py` ayrıca kullanılır.

## Doğrulama

```sh
python3 tools/repo_excellence/decision_source_index.py --root . --out /tmp/decision-source-audit.json
python3 tools/repo_excellence/test_decision_source_index.py
```

Exact kaynak snapshot `5fcf129f2541a436571618218fb07af99946be6a`: 10/10 committed blob doğrulandı, 1 karar, 0 çelişki/link/provenance hata, 0 drift. 15/15 synthetic Git fixture: otorite/statü çatışması, yanlış blob/path, bilinmeyen/yanlış rol kanıtı, unverified accepted, note hash/status/link hatası, geçerli supersession, cycle ve stale review. Daha yeni staging HEAD üzerinde tek beklenen kalite defteri değişikliği review olarak raporlandı, eski kayıtlar değiştirilmedi. Ruff doğruluk kuralları geçti. Harici URL/servis erişimi, otomatik doküman taşıma veya semantik arşiv birleştirme yok.
