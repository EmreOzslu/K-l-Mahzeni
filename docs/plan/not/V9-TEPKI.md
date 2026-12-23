# V9-TEPKI · Elementler mahzenle konuşur
Dosya: `src/js/x/764_tepkime.js` · test `tools/tests/ad764.py` (`cadi` ile ikinci sınıf) · kapatma `?c764=0` (82'nin eski birikintileri geri gelir)
- Yağ, su, buz; tutuşma, çarpılma, donma, buhar, kırılma, ıslaktan ıslağa iletme, spor patlaması. Dört testi (su, yağ, ayaz, kıvılcım) elementi olmayan sınıfa da kapıyı açar.
- 1–25. kat: savaş olan her odada (en az 20 hücre zemin) bir birikinti ve onu uyandıran bir testi. 26+ odaların yaklaşık yarısı. Patron, prolog, talim yok.
- Bütün birikintiler tek çizim; testi başına bir çizim; yeni ışık yok; durum denetimi saniyede dört kez.
- Hasar, kuşanılı temel becerinin gücünden gelir. 3. kattan sonra yanan yağ oyuncuyu da yakar; su oyuncunun ateşini söndürür.
- 594'ün su iletimi `Z.hz82` boş olduğu için susar; yerini bu modül alır.
Kalan: denge gerçek oyuncuyla denenmedi; çevrimiçi partide birikintinin durumu oyuncular arasında eşlenmez (hasar eşlenir); gerçek telefonda ölçülmedi.
