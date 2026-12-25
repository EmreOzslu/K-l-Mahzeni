# V10-PATRON-EKRAN · Patron sahnesi, ses bekçisi, tohumlu bot (Opus 1)

- **1025_patron_sahnesi.js** (`?c1025=0`): patron dövüşünde aynı anda tek söz. Öncelik: içinde durduğun tehlike alanı (850) > görev/faz (142 kuyruğu, önem ≥3) > kritik haber (`ntfCrit10`) > patronun lafı (602; sırasını 7 sn bekler). Patronu tanıtan kart/başlık varken "patron uyandı" şeridi çıkmaz. Laf, afiş ve faz patron çubuğunun altındaki özellik/görev satırına binmez, altına iner (`body.gorev1025`).
- **Kül Kasası** arenada açılmaz, patron düşünce sorulur. Aynı katta bir kez sorulduysa arenada yinelenmez.
- **Ölüm kartı**: yer işareti öldürdüyse 684'ün iki satırı yerine tek hüküm (kim · hangi saldırı · nasıl kaçılırdı). Diğer ölümlerde 684 aynen.
- **1026_ses_bekcisi.js**: ses motoru açılmadan istenen `tone/nz` hata yazmaz. (`01_util.js` KM-AUDIO-LIFECYCLE'da kilitli olduğu için sarma; o iş korumayı kaynağa alırsa 1026 silinebilir.)
- **Sağlık botu** tek tohumla oynar, tohumu ilk satırda ve kırmızıda yazar: `KM_TOHUM=<sayı>`; Actions'ta elle çalıştırırken de verilebilir. Kare zamanı oynadığı için birebir film değildir.
- **"Düşman 5,8 birim ötede çiziliyor" kırmızısı yanlış alarmdı.** 993, ekran dışındaki gövdeyi o kare çizmez ve `matrixWorld`'ünü bilerek bekletir; bot matrisi ölçüyordu. Kontrollü deney: ekran dışına 14 birim, sonra +5,8 → test 5,8 görür, gövde o kare çizilmez, ekrana döndüğü ilk karede fark 0 (186 adımda çizilecekken yanlış yerde: 0). Test artık çizilenin yerini, elenenin de gerçekten ekran dışında olduğunu ölçer.
- Test: `tools/tests/sahne1025_web.py mob|pc [kat] [kapali]`.
