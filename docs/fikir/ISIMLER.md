# Kül dünyasının isim dili

Oyun metni Türkçedir; **kişi adları** ise dünyaya ait, Türkçe olmayan bir dilden gelir. Böylece kale, Diablo/Karanlık Ruhlar havasında yabancı ve eski bir yer gibi okunur, metin yine akıcı Türkçe kalır.

## Kurallar
1. **Kişi adı:** kısa (1–2 hece), sert ünsüzlü, eski Kuzey/Cermen tınılı. Kanondaki örnekler: Vorh, Ilse, Hask, Aurel, Vesta, Tamar, Brann, Kethra.
   - Erkek: Brann, Garrod, Halvard, Osric, Corvin, Haldor, Tobin, Rolf, Sander, Bram, Kerrick, Ottar, Edvar.
   - Kadın: Wenna, Morwen, Ziska, Aldis, Sigrun, Kethra, Ysolt, Hedda, Elke, Liv, Gunna, Nessa, Sabeth, Hild.
2. **Unvan, lakap, meslek Türkçe kalır:** Hancı, Demirci, Simyacı, Kör Ozan, Mezar Kralı, Kök Ana, Kumarbaz, Usta, Hanım, Dede, Ana. ("Wenna Hanım", "Brann Usta", "Hollis Dede" doğru.)
3. **Yer adları:** büyük yerler Türkçe ve anlamlı (Kül Kalesi, Solgun Orman, Kızıl Dökümhane). Küçük köy/kasaba adları isim dilinde (Varnholm).
4. **Hayvan ve eşya:** anlamlı Türkçe sözcük olabilir (at "Kara", tay "Kor", miğfer "Çelik Tolga").
5. **Modern Türkçe ad yok:** Ahmet, Cevdet, Şükrü, Ayla, Kemal… kullanma.
6. **Bilinçli istisna:** "Demirci Ozan". "Ozan" seslendirilmiş replikte (`42_vo.js`) sesli geçiyor ve Türkçede zaten "âşık" anlamında bir unvan; değiştirilmez.

## Araç
- `python3 tools/isim.py --denetle`: eşleme tablosundaki eski bir ad geri gelmiş mi (çıkış 1 = var).
- `python3 tools/isim.py`: tablodaki adları değiştirir, kesme işaretli ekleri ünlü uyumuna göre yeniden çeker (Şükrü'nün → Brann'ın).
- Yeni karakter yazarken tabloya ekleme gerekmez; bu sayfadaki kurallara uyan bir ad seç.

## Eşleme (2026-12-04)
| Eski | Yeni | | Eski | Yeni |
|---|---|---|---|---|
| Hancı Şükrü | Hancı Brann | | Kerem, Ilgaz, Danyal, Orhun | Kerrick, Ilvar, Dagan, Orrin |
| Demirci Ruşen | Demirci Garrod | | Melis, Zehra, Okyar, Sema, Enver | Maelis, Hild, Ottar, Senna, Edvar |
| Simyacı Nergis / Sevda | Wenna / Ysolt | | Bora, Hacer, Tolga, Asya, Yaman, Lâle, Ateş | Borr, Hekla, Tolvar, Asta, Ymar, Lilja, Eskil |
| Okültist Lâl | Okültist Morwen | | Ruhi, Selim, Sitare, Hilmi | Ruven, Selwyn, Sitra, Hilmar |
| Kumarbaz Zekâ | Kumarbaz Ziska | | Fener Bekçisi Murat, Çamaşırcı Leman | Mord, Lenna |
| Seyis Hamdi | Seyis Halvard | | Emekli Muhafız Kemal, Gezgin Ozan Aras | Kell, Aric |
| Demirci Ana Kezban | Demirci Ana Kethra | | Kök Ana Seyyale | Kök Ana Verdra |
| Gözcü Ayla | Gözcü Aldis | | Kâhin Selvi, Avcı Doğan | Kâhin Sigrun, Avcı Dorn |
| Kumaşçı Nesrin, Baharatçı Bekir | Ilka, Rurik | | Mezarcı Hayri, Bahçıvan Gülbeyaz | Holt, Svala |
| Kayıkçı Reis Ferhat, Kaçakçı Meltem | Bjorn, Vesla | | Hafız Bilge | Signe |

## Kale halkı ve giriş (2026-12-04)
Kale sakinleri `src/js/x/29_halk_veri.js` içinde (71 ad; 28_soz kadrosu dahil). Efsane savaşçı: **Sigvald** (öneri). Giriş rehberi: **Rehber Thyra**. Yeni sakin eklerken bu listedeki ve yukarıdaki adlarla çakışma.
