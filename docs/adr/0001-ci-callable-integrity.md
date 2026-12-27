# ADR-0001 — Ortak, isteğe bağlı depo doğrulaması

**Durum kodu:** accepted

**Durum:** kabul edilen yerel doğrulama mimarisi; GitHub manuel çağırıcı mevcut, uzak çağrı henüz çalıştırılmadı. **Dayanak snapshot:** `5fcf129f2541a436571618218fb07af99946be6a` (incelemenin gözlem noktası). Ayrıntılı yerel çalışma P10'da `cb0e885127d73d435ca2752a3dc357d6a41ced48` üzerinde yapıldı.

## Bağlam

`check.yml` mevcut dört komutla oyun/HTML/ses ve belge bütünlüğünü kontrol ediyor. Aynı işleri farklı ajanlar için doğrudan çoğaltmak hem CI süresini hem de dosya çakışması olasılığını büyütür. Diğer ajanların kilitli mevcut hattı, yayın tetikleri ve GitHub yönetim ayarları bu kararın kapsamı dışındadır.

## Karar

- Ayrı, salt-okuma `workflow_call` işi ve yalnız `workflow_dispatch` yerel çağırıcısı kullanılır. Dört kontrol komutu mevcut `check.yml` ile birebir olmalı. Checkout SHA doğrulanır; action pin, Node20, `contents: read`, credentials saklamama ve gizli input aktarmama korunur.
- Otomatik ikinci push/PR hattı **seçilmedi**; mevcut `check.yml` silinmez/değiştirilmez. GitHub required-check/ruleset yönetim değişikliği bu ADR ile otomatik yapılmaz.
- Mevcut kaynak belge ve uygulama izleri `decision-index.json` içindeki immutable commit/blob kaynaklarına bağlanır. Araştırma ve ölçüm notu, normatif kural yerine kanıt olarak etiketlenir.

## Kanıt ve sınırlar

[Doğrudan P10 kanıtı](../../tools/repo_excellence/workflow_integrity_P10_EVIDENCE.md): gerçek Node20.20.2, Python3.12.16; 4 komut, 20/20 mevcut test, 9/9 çağrı sözleşmesi fixture, 473 belge hedefi/0 hata. Onaylanmış local policy overlay: 18 workflow, 0 yeni security/typed-contract block. Bu kanıt, uzak manuel işin yürütüldüğünü veya eski hattın kaldırıldığını söylemez.

[Mevcut kontrol](../../.github/workflows/check.yml) · [Ortak iş](../../.github/workflows/repo-integrity-reusable.yml) · [Manuel çağırıcı](../../.github/workflows/repo-integrity-manual.yml) · [Repo kalite defteri](../qa/REPO-EXCELLENCE-200.md).

## Yeniden değerlendirme

Claim sahibi eski hattı ortak reusable işe yönlendirmeyi önerirse, aynı dört komutu, job/trigger izinlerini ve kullanıcı tarafından yetkilendirilen yayın davranışını birlikte doğrula. Yeni query/kanıt ile bu ADR'nin durumunu açıkça değiştir; eski belgeyi sessizce yeniden yazmak veya silmek yerine supersession ilişkisinin izini koru.
