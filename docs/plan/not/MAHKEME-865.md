# 865 · Kemik Mahkemesi (23 Aralık 2026)

Emre'nin seçimi: "Öldürdüklerin seni yargılar, en çok kullandığın beceriyi bir kat yasaklar."

## Kural
- **Kayıt:** iki duruşma arasında beceri sayıları (temel saldırı hariç), tür tür ölüler, öğe, uzak/yakın, pusu, iksir, takla, alınan vuruş, toplu ölüm, en düşük can (`P.mah865.r`).
- **Ne zaman:** en erken 3. kat ve 45 ölü; sonra en az 5 kat ve 70 ölü arayla. En az iki yan beceri takılı, en çok kullanılan 12 kez atılmış olmalı. 5'in katlarında, patronda, el yapımı/eğitim/yarış katlarında, Hasım veya "İki Kötü" dönüşü olan katta kurulmaz; girişte yer yoksa sonraki kata kalır.
- **Yargı:** kürsüde en güçlü kurban, üç tanık, her ölüye bir kafatası. İki söz doğru, biri kayıtla açıkça çelişen yalan.
- **Savunma:** boyun eğ (bir kat mühür, sonra 3 kat %30 sert) · yalancıyı göster (doğru: yarım kat + eşya, yanlış: ikinci beceri de) · yargıcı indir (dövüş; devirince mühür kırılır + efsanevi) · çekip git (gıyabında, karşılıksız).
- **Ortak oyun:** mahkeme kurulmaz. Yalnızken alınmış mühür partide uyur; o kat geçilirse biter.

## Teknik
- `865_mahkeme.js` kural, metin, pencere · `866_mahkeme_sahne.js` sahne · `865_mahkeme.css`.
- Mühür `P.cds[k]=99` ile yaşar: yeni `useSkill` sarmalayıcısı yok, bekleme süresine bakan her yol kendiliğinden kapanır.
- Tanık gövdeleri `spawnEnemy` ile kurulup aynı anda `Z.enemies`'ten çıkar; ganimet, sayım ve yapay zekâ görmez.
- Yeni ışık yok. Kapatma: `?c865=0`.
- Test: `tools/tests/mahkeme865_web.py` (`--mod=kural|kare|yer`).
