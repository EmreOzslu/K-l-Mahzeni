# V9-MESALE · Işık kaynağı olan beceriler, daha karanlık mahzen

**İstek (Emre, 23 Ara):** şövalyenin yanan kılıcı mahzende meşale olsun; cadının Ateş Topu tek dokunuşta kibrit/çakmak sesiyle asada yansın, basılı tutunca şarj olup atılsın; mahzen %20 daha karanlık, yanan ışık biraz daha geniş yayılsın.

- **Şövalye:** Savaş Narası'ndan sonra kılıç 30 sn meşaledir (`buff.mesale`). Güç (`buff.nara`) 12 sn; bitince alev namlunun dibine çekilir (1078).
- **Cadı:** dokunuş (< 0,22 sn) = kibrit, 25 sn alev (`buff.mesale`), bedava. Basılı tut, bırak = tek atış. Klavye, sağ tık, kumanda ve telefon aynı kural. Telefondaki "temas anında at, basılı tutunca tekrar at" yolu Ateş Topu için kalktı; Kıvılcım'da duruyor.
- **Denge:** art arda atılamadığı için tam şarj 2× yerine 2,8× vurur (1 sn, delici, büyük patlama).
- **Karanlık:** ekrandaki parlaklığın çoğu ışıktan değil (su, köz, sis). Asıl kısma son geçişin pozlamasında (`SIN900.U.ex` ×.82) + bölge ışığı ×.88. Sinematik ton kapalıysa ışıklar ×.62.
- **Ölçü (3. kat, en karanlık nokta, aynı kare):** sönük −%20 / −%21; yanınca çevre halkası eskisine göre +%25 / +%27.
- Yeni ışık yok (torch + LANT büyür), alev tek çizim, kare başına yeni nesne yok, sıcak fonksiyona yeni sarmalayıcı yok.
- Mahzen yasası (712): elde alev varken fener yağı dolar. Karanlık oda (499): alev, duvardaki meşale kadar açar. Karanlıkta göz (831): görüş alevle genişler.
- Kapatma: `?c999=0`.

**Test:** `ad999.py cadi|dokunma|sovalye|kapali`, `staff_hold_smoke.cjs src/js/paket/60_final.js`.
**Kalan:** ortak oyunda arkadaşının alevi görünmez (yalnız kendi ekranında). Gerçek telefonda denenmedi.
