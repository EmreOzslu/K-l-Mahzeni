# P8 · Tüm uzak dal geçmişi

Git'in tam (shallow=false) commit grafiği, blob:none fetch ile ayrı
kopyada alındı. İki git ls-remote --heads snapshot'ı arasında
main/lock aynı tutuldu; her dalın tracking ref'i observed SHA ile eşleşti.
Claim JSON blob ID'ye göre doğrulandı. Kod içeriği kopyalanmadı, remote
branch silinmedi. Önceki P4 7 compare yerine tüm 283 head sınıflandırıldı.

Güncel gözlem:
- main a3e96036322a71dd1ac59351f638f2f9c812b01e;
  locks 1ede76329caf88318ed89144abfa52adb552ec27.
- 283 head: 232 exact ancestor/0 ahead, 48 ayrışmış,
  1 main, 1 lock registry, 1 ayrı geçmiş (rezervasyon dalı).
  Unknown 0. Hiçbir eski dal otomatik merge, release veya delete edilmedi.
- 48 ayrışmış dal: 39 source overlap, 5 başka etkin scope ile overlap,
  4 etkin kendi claim. Toplam 689 pending source path occurrence
  (benzersiz dosya sayısı değildir). Bunları topluca merge etmek
  eski davranışı ezebilir; test/inceleme zorunlu.
- 15 claim, 8 remote ref eksik (henüz açılmamış P8 dahil). Üç claim'in
  branch'i exact ata: diğer ajanların sahipliği korunuyor, otomatik release yok.
- Önceki gözlem 0ed1ae5: 231 ancestor, 47 diverged, 2 ahead;
  P7 merge sonrası graph farkı ayrı doğrulandı. git show -s bazı
  promisor tree'leri gereksiz yüklemeye çalışıyordu; commit time için
  git log -1 --no-show-signature ile 4 unknown kaldırıldı.
- 3 gerçek Git fixture: ancestor/ahead/diverged/same-tree, foreign claim
  ve overlap, değişen branch ve main drift, duplicate ref. No lazy fetch;
  tooling yalnız Git graph ve tree metadata okur.

Tekrar: ayrı tam/partial clone'da iki ls-remote --heads çıktısı arasına
git fetch --no-tags --filter=blob:none origin '+refs/heads/*:refs/remotes/origin/*'
koy. Claim blob'u yoksa yalnız exact blob al ve SHA kontrol et.
python3 tools/repo_excellence/branch_full_inventory.py --repo /path/to/clone
--before /tmp/before.tsv --after /tmp/after.tsv --out /tmp/branches.json
Uzak snapshot değişirse durur veya değişen dalı unknown tutar.
