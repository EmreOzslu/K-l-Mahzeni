# P5 · Claim kapsamı ve birleştirme koruması

Önceki kuyruğun sahiplik kontrolünde bir açık vardı: other_lock_overlap
başka ajan kapsamına girişleri yakalarken, kendi aktif claim'i dışındaki
yeni bir dosyayı merge adayı kabul edebiliyordu. Ayrıca kendi claim'ini
merge'den önce bırakma önerisi yarış penceresi yaratıyordu.

- coordination.analyze() immutable lock SHA'dan kendi claim yollarının
  birleşimini okur; yalnız main'e gerçekten eklenecek pending_paths
  için yönlü path kapsamı denetler. Ana dalın birebir eşdeğer değişikliği
  yeni yazım olarak sayılmaz; generated dosyalar yine derleme kapısına
  tabidir. Kapsam dışı kaynak own_claim_scope_violation ile adayın
  teste girmesini engeller. Eşleşmeyen veya silinmiş üst dosya kapsam
  içinde görünmez. Başka claim ve üç-yollu çakışma engelleri korunur.
- merge_candidate.py ayrı claim_preserved_ready kanıtı verir:
  dört sabit test, exact candidate tree, main/head/locks uzak SHA ve
  kendi scope'u uygun. serial_queue.py bunu eski claimsiz
  release_ready yolundan ayırır. Claim'i **merge sonrası** exact tree
  ve iki ata doğrulamasından sonra sahibi bırakır. Otomatik release/merge yok.
- Sabit local check subprocess'leri taze HOME, allowlist env,
  GIT_CONFIG_NOSYSTEM / devnull global config ile çalışır. Caller token,
  PYTHONPATH, Git config injection fixture'ları child'a geçmez.
  Çalışma alanı/network sandbox yerine geçmez.
- Gerçek tarihsel PR #102: main 9cda3c3, head 5e08196, lock 378ff8c,
  30 kaynak dosya kendi üç scope'unda, scope dışı 0, başka claim 0;
  merge tree e4791e595cca3b6cf26cc3ad887cea6df9ca1bc0 birebir.
- 11 coordination + 8 merge candidate + 9 queue/revert/bisect testleri
  yeşil; kapsam dışı kaynak test komutundan önce durdu,
  doğru kapsam kilit korunurken hazır, lock değişince stale.

Taze HOME ile tarihsel gerçek #102 adayında dört sabit komut tekrar
başarılı (build verify, build fixture, repo links fixture ve 473 link);
tree e4791e59 değişmedi. Bu tarihsel tekrar uzak yayın izni iddiası değil.
