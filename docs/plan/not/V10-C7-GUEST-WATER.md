# V10 C7 · Konuk yakın su etkileşimi (aday)

Yalnız normal katın gerçek su testisi, 2 m içinde görüşü açık canlı konuk
için, ev sahibinin güncel ve kişiye özel yerleşim numarasıyla istenebilir.
Konuk hasar/teçhizat veya kendi yeni koordinatını göndermez. Ev sahibi
mevcut hareket paketindeki son konumu kontrol eder; bu sunucu doğrulaması
veya vuruş kanıtı değildir. Eski ev sahibinde ve diğer testilerde eski
yerel davranış korunur. Yanan birikintiyle çakışma ve dolu havuz reddedilir;
ev sahibinin oyuncu kaydı, canı, ganimeti, sayacı, RNG akışı değiştirilmez.
Bu yalnız yerel LAN protokolünün tarayıcı testiyle doğrulanacak adaydır;
gerçek telefon ve uzak sunucu testi kapsam dışındadır.

## Doğrulama · 23 Aralık 2026

Taban `234883ce28b3760132f645b7f699b6a09e1fcb83`, Chrome 159.0.8154.112,
iki ayrı geçici gerçek oyun bağlamı, yerel seri hale getirilmiş native paket
köprüsü. Üretim ağı ve hesapları kullanılmadı. `python tools/build.py` 869
modül/407 ses; `--check`, iki JS sözdizimi ve Python derleme/diff kontrolü
geçti. Korumalı beta yerel assembly 10.003.769 → 8.971.349 bayt kompakt
kod, 1.469 özel varlık; web yayını yapılmadı.

- Kat 2/seed4242: gerçek konuğun native `netTick` ile gönderdiği hareket
  bilgisi, gerçek yakındaki su testisindeki `breakProp`, iki yerel vuruşta
  yalnız bir güvenli istek ve onay gelene kadar konuk durumu değişmiyor.
- 15/15 bağımsız reddetme: farklı peer, sahte ve eski gerçek yerleşim
  tokenı, yanlış kat, fazla payload alanı, geçersiz testi, ölü, eski pose,
  geçersiz/yasal ama uzak konum, dolu havuz, görüş engeli, farklı peer
  eşlemesi, kapalı bağlantı ve yanan birikinti. Her reddetme ve tüm matris
  aynı senkron JS görevinde oyuncu/ham kayıt/HP/havuz/testi snapshot'ıyla
  birebir. Ayrı tarayıcı evaluate çağrıları arasında asenkron PERSIST
  alanı değişebildiği için bunun sonucu da ayrıca kaydedilir, ancak isteğe
  ilişkilendirilmez; matris içinde eşitlik zorunludur.
- Geçerli istek + aynı paketin tekrarı: gerçek testi bir kez tüketildi,
  bir yeni su birikintisi (r1,7, ömür16), RNG0; host PERSIST/ham kayıt,
  testi sayacı, ail, ödüller ve düşman HP birebir. Konuk normal host
  reaksiyon paketiyle aynı sonucu gördü. Yeniden bağlanınca eski istek
  tekrar uygulanmadı.
- Host ve solo normal su testisi, dondurma ve sayaç akışı birebir:
  testi+1, donma+1, [9,8.75,8.5,8.25,8]; host yayın kadansı 2 saniyede
  9 aktif paket, aralık ≥250ms, 873–876 B, değişmeyen paket 0,
  126 kaynak snapshot'ı, RNG0.
- Eski host simülasyonu: yalnız `waterIntent` yeteneği kaldırıldı. Yerel
  native eski su testisi kırıldı, konuk sayacı+1, yeni niyet paketi yok,
  host testi ve oyuncu durumu değişmedi.
- Önceki tam C7 testi: 2/5/12. kat düzen, su, testi, kapı, rota ve yeniden
  bağlanma; dinamik reaksiyon, stale paketler ve 7 gerçek reaksiyon alımında
  PERSIST/HP/ham kayıt eşit. `MATCHING_FAILURES []`; sayfa hatası yok.

```sh
KM_C7_GUEST_WATER_ONLY=1 python tools/tests/v10_c7_party_web.py
KM_C7_OLD_HOST_ONLY=1 python tools/tests/v10_c7_party_web.py
KM_C7_TRAJECTORY_ONLY=1 python tools/tests/v10_c7_party_web.py
python tools/tests/v10_c7_party_web.py
```

Kapsam yalnız yakın su etkileşimi; diğer elementler, gerçek bağlantı / telefon
ve ortak patron arenası (başka kilit altında) açık bırakıldı. Host poza güvenen
mevcut protokol, sunucu tarafından doğrulanmış nişan veya vuruş değildir.
