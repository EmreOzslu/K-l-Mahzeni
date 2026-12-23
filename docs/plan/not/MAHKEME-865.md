# 865 · Kemik Mahkemesi (23 Aralık 2026)

Emre'nin seçimi: "Öldürdüklerin seni yargılar, en çok kullandığın beceriyi bir kat yasaklar."

## Kural
- **Kayıt:** iki duruşma arasında beceri sayıları (temel saldırı hariç), tür tür ölüler, öğe, uzak/yakın, pusu, iksir, takla, alınan vuruş, toplu ölüm, en düşük can (`P.mah865.r`).
- **Ne zaman:** en erken 3. kat ve 45 ölü; sonra en az 5 kat ve 70 ölü arayla. En az iki yan beceri takılı, en çok kullanılan 12 kez atılmış olmalı. 5'in katlarında, patronda, el yapımı/eğitim/yarış katlarında, Hasım veya "İki Kötü" dönüşü olan katta ve ara/yan bölgelerde (940, 955, 972, 714) kurulmaz.
- **Nerede:** katta en az 3 ölüden sonra, çevre 1,6 sn sakinken oyuncunun hemen kuzeyinde; yer yoksa yürüdükçe yeniden dener, olmazsa sonraki kata kalır.
- **Yargı:** kürsüde en güçlü kurban, üç tanık, jüride iki ölüye bir kafatası (en çok 36). İki söz doğru, biri kayıtla açıkça çelişen yalan.
- **Savunma:** boyun eğ (bir kat mühür, sonra 3 kat %30 sert) · yalancıyı göster (doğru: yarım kat + eşya, yanlış: ikinci beceri de) · yargıcı indir (dövüş; devirince mühür kırılır + efsanevi) · çekip git (18 m, gıyabında, karşılıksız).
- **Ortak oyun:** mahkeme kurulmaz. Dikişli beceri (870), içinde mühürlü beceri varsa o da kapanır. Yalnızken alınmış mühür partide uyur; o kat geçilirse biter.

## Teknik
- `865_mahkeme.js` kural, metin, pencere · `866_mahkeme_sahne.js` sahne · `865_mahkeme.css`.
- Mühür `P.cds[k]=99` ile yaşar: yeni `useSkill` sarmalayıcısı yok, bekleme süresine bakan her yol kendiliğinden kapanır.
- Tanık gövdeleri `spawnEnemy` ile kurulup aynı anda `Z.enemies`'ten çıkar; ganimet, sayım ve yapay zekâ görmez.
- Yeni ışık yok. Kapatma: `?c865=0`.
- Test: `tools/tests/mahkeme865_web.py` (`--mod=kural|kare|yer`).
