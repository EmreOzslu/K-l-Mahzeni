# P7 · Tüm takip edilen Markdown bağlantı envanteri

Exact commit 0ed1ae5d7efcff079acd849c21847587ae6caa42, 684 takip edilen
Markdown belgesinin tamamı UTF-8 olarak doğrulanmış Git blob ID ile okundu.
440 geçerli yerel bağlantı, 588 external/root-relative kapsam dışı,
2 eksik başlık ve 3 eksik relative path bulundu. 0 belge skip, 0 dış ağ isteği,
otomatik dosya silme yok.

Yalnız üç belgeyi explicit claim altında güncelledik:
docs/README.md iki artık olmayan README anchor yerine geçerli README
ana sayfasına bağlı; docs/arsiv/PROMPTS60.md gerçek ../PLAN.md;
docs/arsiv/YAPILACAKLAR.md gerçek same-dir PROMPTS60.md/HANDOFF.md.
Mevcut checker'la üç belgede 40 link hedefi, 0 hata. Tarihsel içerik
değiştirilmedi. Bu kapsam harici HTTP linklerinin geçerliliğini ispatlamaz.

docs_inventory_links.py immutable Git tree/byte hash üzerinden bütün
takip edilen Markdown dokümanlarını tarar; untracked dosya ya da dirty
target üzerinden yanlış PASS vermez. Aynı path hata signature multiplicity
karşılaştırması ile yeni eksik yerel yol, repo dışı, nonregular hedef veya
bozuk URI fail-closed, anchor belirsizliği ayrı review; eski bulgular
gizlenmez. 3 fixture. Yeni quality workflow exact base/head kaynak lint
ve doc-path regression kapılarını birlikte çalıştırır.
