# İkinci paket: seri entegrasyon kontrolü

Bu araçlar varsayılan olarak yayın yapmaz. Main'i, oyun dosyalarını, kullanıcı
kayıtlarını, ajan kilitlerini ve diğer çalışma ağaçlarını değiştirmez.
Git bisect ve merge adayları yalnız yalıtılmış worktree'de denenir. Git nesneleri
yerel depoda oluşabilir; dal/ref silme veya uzak push yoktur.

## Kuyruk (tek yayıncının yerel kontrol defteri)

```sh
Q=/tmp/ashbelow-integration-queue.json
python3 tools/repo_excellence/serial_queue.py --queue "$Q" add origin/dot/example
python3 tools/repo_excellence/serial_queue.py --queue "$Q" list
python3 tools/repo_excellence/serial_queue.py --queue "$Q" --check-remote verify-next
python3 tools/repo_excellence/serial_queue.py --queue "$Q" --check-remote ready
```

FIFO; süreçler dosya kilidi ve atomik JSON replacement ile kayıt kaybetmez.
Bir adayın head/main/lock SHA'sı değişirse ilk aday yeniden doğrulanana kadar
sonrakine geçilmez. `refresh BASVURU` eski kanıtı iptal eder; `withdraw BASVURU`
yalnız kuyruk kaydını geri çeker. Başarılı test de yayın izni değildir:
aktif claim varlığı veya uzak ref'in doğrulanamaması release-ready olmasını
engeller. Claim sahibinin işi bitirdiğini doğrulayıp mevcut atomik kilit aracıyla
kendi claim'ini kaldırması ve yeniden test etmesi gerekir.

Yayıncı GitHub'da doğrulanmış adayı birleştirdikten sonra main'i fetch eder:
```sh
python3 tools/repo_excellence/serial_queue.py --queue "$Q" --check-remote record-merged origin/dot/example
```
Bu, uzak main eşitliğini, test edilmiş tree ile gerçek main tree eşitliğini ve
iki ebeveynin ata olmasını doğrular. Squash/cherry-pick veya başka ajan main'e
ara commit eklediyse kesin eşitlik yoksa durur; kör kabul yoktur.
Bu yerel bir kuyruktur, GitHub sunucu merge queue/ruleset etkinleştirmesi değildir.

## Commit ve revert denetimi

```sh
python3 tools/repo_excellence/commit_policy.py --base origin/main HEAD
```
Kısa, tamamlanmış, kontrol karakteri içermeyen commit mesajlarını denetler;
açık `This reverts commit ...` kaydıyla geri alınmış kaynak patch-id'nin yeniden
girişini aday olarak gösterir. Mesaj içeriğini rapora basmaz. Her revert türünü
ve semantik eşdeğerliği ispatlamaz; sığ/kesilmiş geçmişi bildirir. `--strict`
eksik geçmişte de durur. Eski dallar geriye dönük yeniden adlandırılmaz.

## Git bisect

```sh
python3 tools/repo_excellence/bisect_driver.py --good GOOD_SHA --bad BAD_SHA --profile build-fixtures
```
Sabit test profilleri: build, build-fixtures, repo-links. Uçlar önce gerçek
testle doğrulanır. Eksik test/timeout/bilinmeyen exit 125 (skip), kırmızı
yalnız exit 1, başarı exit 0. En çok 300 commit. Komut dizisi sabit ve CI
gizli ortam değişkenleri tarihsel test süreçlerine taşınmaz. Güncel çalışma
ağacı değişmez. Sonuç yalnız belirlenen profilde ilk bozulan commit'tir.

Kanıt: sekiz gerçek Git fixture testi (iki yazıcılı kuyruk, gerçek yerel bare
remote, SHA ve tree/ancestry, eski aday, explicit revert, revert-of-revert,
mesaj standardı, ilk kırmızı commit). Önceki paket testleri korunur.
