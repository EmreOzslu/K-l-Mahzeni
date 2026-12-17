# AshIntegration · Ajanlar aynı işi ezmesin

AshIntegration mevcut `agent.py` / `ops/ajan-kilitleri` sistemini kullanır; ikinci bir kilit kaynağı açmaz. Araç salt okunur: commit, push, rebase, birleştirme, kilit açma veya yayın yapmaz.

## Yeni yönetilen iş

1. Koordinatör tek görev kodu, ajan ve kapsam belirler. Her ajan ayrı worktree ve `ash/GOREV-KODU` dalı kullanır. İş başlamadan `python3 tools/agent.py al GOREV-KODU --ajan codex --yol <dosya>` ile mevcut sisteme yazma kapsamı alınır. Aynı dosya veya üst/alt klasör çakışıyorsa işler sıraya girer.
2. Ajan yalnız kendi kapsamını değiştirir. `python3 tools/agent.py kontrol GOREV-KODU` ilk kapıdır. Gerekirse koordinatör kapsamı açıkça düzeltir; başka ajanın kilidi kaldırılmaz.
3. PR öncesi aşağıdaki kontrolü çalıştır. Çalışma ağacı kirliyse, eski `main` kullanılıyorsa, dosya başka ajana kilitliyse veya kendi kapsamının dışına çıkılıyorsa durur. Yeniden adlandırmada eski ve yeni yollar kontrol edilir. Dal temiz görünse bile farklı dosyalardaki davranış çakışmaları için oyun/derleme testi hâlâ gerekir.
4. Yalnız koordinatörün belirlediği tek yayıncı sıradaki PR’ı ele alır. A birleşince B’nin kapılarını yeni `main` üstünde tekrar çalıştırır; ortak üretilmiş HTML’yi birleşimden sonra yetkili yayıncı üretir. Kilit yalnız PR gerçekten birleşince ya da iş terk edilince bırakılır.

```bash
git fetch origin main ops/ajan-kilitleri
MAIN_SHA=$(git rev-parse refs/remotes/origin/main)
LOCK_SHA=$(git rev-parse refs/remotes/origin/ops/ajan-kilitleri)
HEAD_SHA=$(git rev-parse HEAD)
PYTHONDONTWRITEBYTECODE=1 python3 tools/ash-integration/gate.py \
  --branch ash/GOREV-KODU --main "$MAIN_SHA" --head "$HEAD_SHA" --lock "$LOCK_SHA"
```

`0`: dosya ön kontrolü geçti; birleştirme emri değil. `1`: bulgu var, JSON alanları `out_of_scope`, `conflicting_claims`, `stale_main`, `overlap`, `dirty`. `2`: eksik kilit veya doğrulanamayan Git durumu; güvenli biçimde dur.

İki henüz birleşmemiş dalı önceden görmek için aday checkout’unda `preflight.py --base ORTAK_SHA --head ADAY_SHA --main DIGER_SHA` çalıştır. `ORTAK_SHA`, iki sabit commit’in benzersiz ortak tabanıdır. Bu karşılaştırma kilit veya yayın yetkisi vermez.

## GitHub sınırı

`AshIntegration / Ash branch preflight` iş akışı bu depodan gelen yeni `ash/` PR’larında aday commit’i güncel ana dal ve kilit dalıyla karşılaştırır. Eski dal adları etkilenmez. İş akışındaki kod salt okunur token ile, gizli bilgiler olmadan çalışır. İçe alınmamış iş akışı depo çapında koruma değildir: bu ilk paket **main’e dokunmaz, mevcut GitHub kurallarını değiştirmez**.

Atlama olmadan zorunlu bir birleştirme kapısı için repo sahibi, kuralları eski ajan akışıyla birlikte ayrıca kararlaştırır: `main`e doğrudan push kısıtı, zorunlu/güncel durum kontrolü ve gerekiyorsa tam birleşmiş adayın testi. Atlanan işler GitHub’da başarılı sayılabildiği için bu geçiş iş akışını tek başına tüm dallara zorunlu sayma. Birleştirme kuyruğu seçilirse ayrı `merge_group` desteği ve prova gerekir; bu paket kuyruğu kurmaz. [GitHub durum kontrolleri](https://docs.github.com/en/pull-requests/reference/status-checks) · [GitHub tetikleyicileri](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows).

```bash
cd tools/ash-integration
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest -v
```
