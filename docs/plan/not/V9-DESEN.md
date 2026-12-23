# V9-DESEN · Taş Dili

İstek (Emre, 2026-12-23): ilk 25 kat olağanüstü tasarlansın; bu 25 tasarım bir dil olsun ve 26+ aynı örüntüyle sürsün.

**Ne var** · `src/js/x/767_desen.js`, kapatma: `?c767=0`
- Kat planı bir işarettir (18 işaret): anahtar, zincir, basamak, ağ, terazi, kum saati, kar, balina, hilal, org, çekiç, çark, yılan, yürek, sarmal, yıldız, ay, göz.
- 3–24 arası boş katlar (5'in katları hariç) elle seçildi; 5, 10, 15, 20, 25 eski elle kurulu katlar (713). 1–2 değişmedi.
- Her katta: başlangıçta yerde planın mozaiği, kalpte anıt, bir fiil (mum, koza, nabız, tokmak, nefes, ışın, çevir), kestirme köprü açan kol, bir yazıt.
- Diyar 5 katta bir döner: mahzen/su, bahçe/uçurum, buz, kor/lav, boşluk/yıldız.
- 26+: `cumle(f)` = işaret × fiil × anıt × ayna × diyar. 5'in katları kendi patron/el katlarında kalır.

**Bağlar** · 713 `D.ek` üzerinden çağırır. 714/717/719 yeni katlarda da çalışır. 34'ün boşluk düzlemi `z.dip767`, 671'in ayakları `z.hh671` ile yıldızlı katta kapanır. 10, 20, 25'in çukurları da derin kenar aldı.

**Test** · `python3 tools/tests/ad767.py plan|ilk [katlar]|fiil|dil` (plan tarayıcısız, 54 plan). Yeni işaret eklenirse önce `plan`.

**Kalan risk** · Denge ve gerçek telefon elle denenmedi. Yalnız yazılım çizicide görüldü.
