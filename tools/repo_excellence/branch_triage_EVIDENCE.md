# P4 · Dal ve sahiplik önceliklendirme

`branch_triage.py` salt-okur, SHA-sabit snapshot üzerinden çalışır. Girdide
`main`, `locks`, `refs` (git ls-remote --heads), `claims` (o lock commit'indeki
claims.json) ve `compares` (branch adı → exact base/head SHA, merge_base,
ahead, behind, status, too_large, files, tip_time, workflow_states) bulunur.
Compare ve workflow çağrılarını **dal adı yerine snapshot SHA** ile al; son
olarak uzak ref listesini yeniden karşılaştır. Değişirse yeni snapshot al.
300 dosya ve kesik liste güvenli kabul edilmez; dosya dışı etkiler / PR testleri
hala gereklidir. `--claimed-only` yalnız claim'leri gösterir. Rapor bir izin,
merge veya claim bırakma komutu değildir.

27 Aralık P4, main `a470a4e4b5d9cf047f15723a292b54e8d34bf4b9`,
locks `f5129c59e178a261baa6848acd2e16767baf6129`:
- 277 uzak ref, 15 claim (14 benzersiz dal), iki tam ls-remote çıktısı eşit.
- 7 mevcut claim dalı exact SHA ile GitHub compare: 3 ata/0 ahead, 4 ayrışmış.
  7 claim dalı uzak listede yok (kendi henüz açılmamış P4 dalı dahil).
  268 diğer dal karşılaştırılmadı. Bunların hiçbirini eşdeğer varsaymadık.
- En yeni ayrışmış dal 2 ahead / 11 behind; üç eski DOT dalı birer ahead /
  1785 behind. 7 commit tarihi doğrulandı. Push workflow: bir success
  gözlemi, 6 boş/unknown. Boş gözlem yeşil değildir.
- Uzak claim silinmedi. Öncelik: kapsam/başka claim çakışması, ayrışan dal,
  ahead dal, eksik claim, ata/arşiv incelemesi, diğer bilinmeyenler.
- `python3 tools/repo_excellence/test_branch_triage.py`: 8/8 fixture.
  Stale SHA, kesik liste, yanlış ata, yanlış lock, NFC, foreign scope,
  eksik branch ve push success'in merge yetkisi olmaması test edildi.
