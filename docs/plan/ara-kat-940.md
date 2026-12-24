# Ara katlar · 940–944 (23 Aralık 2026)

Dal: `claude/olay-940`. Emre'nin 25 fikrinden 8, 9, 10 ve 11. Dördü de iki katın **arasında** geçen ayrı bir bölgedir; numaralı hiçbir katın yerine geçmez.

| Modül | Fikir | Ad | Özü |
|---|---|---|---|
| 940 | | Ortak | Hangi kata inerken geleceği, yükleme kartı, ölüm/portal/dönüş, durum satırı, ayar düğmesi |
| 941 | 8 | Kafes Pususu | Kafes kuyunun ortasında durur, zincirlerden dört dalga tırmanır. Zincirdeyken vurulan düşer; ikinci dalgadan sonra kafes kayar |
| 942 | 10 | Zifiri Kat | Tek ekran geçişi her yeri karartır; çana vurunca dalga duvar hattını, düşmanları ve çıkışı çizer |
| 943 | 11 | Çöken Kat | Geçit arkadan ve kenarlardan dökülür; sandıklar yan kollarda. Orta hat hep durur, düşen oyuncu canının %16'sını kaybedip ileri tutunur |
| 944 | 9 | Maden Vagonu | Üç makas; öndeki kola vurunca yol değişir (Altın Damarı, Alçak Tavan, Yanık Galeri, Kuru Damar) |

**Nerede.** `ARA940.yer(kat)`: her diyarda en çok bir; dönüm, 5. ve patron katına inerken gelmez. İlkler: 4 kafes, 8 çöken, 13 zifiri, 16 vagon; tam liste `node tools/tests/ara940/ara940.cjs plan`.
Yalnız bir üst kattan yürüyerek inerken. İlk inişte ve türü hiç görmemişken kesin, sonra yarı yarıya. Partide, yarışta, Sınav ve Çukur'da gelmez.

**Zorla.** `?ara=kafes|coken|zifiri|vagon` her inişte (kaleden de) açar. **Kapatma.** Ayarlar › Ara katlar, `?c940=0`, tek tek `?c941=0` … `?c944=0`.

**Kayıt.** `ara940` (tür başına sayaç), `ip941`, `ip944` kaydedilmez. Eski kayıt etkilenmez.

**Sınama.** `node tools/tests/ara940/ara940.cjs` dördünü de tarayıcısız gerçek oyunda baştan sona oynatır (plan, kafes, coken, cokendur, cokenplan, zifiri, vagon). Görüntü: `.github/workflows/ara940.yml` (dal bitti, iş akışı kaldırıldı; gerekirse git geçmişinde) + `tools/tests/ara940/goz.json`.

**Eski dosyaya dokunan tek satır.** 297'de `HAZIR297.kuy`: aynı yükleme kartını kendi bölgesiyle açar.

**Kalan risk.** Gerçek telefonda denenmedi; hız yalnız yazılım çizicide görüldü.
