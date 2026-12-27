# V10-NETLIK · mahzende okunurluk (1036)

İstek (Emre, 26 Ara): "nesneleri ayırt etmek zor, göz yoruyor" → 4, 5, 7, 9, 10 + efektler %60 kısık; renk cümbüşü ancak ileri katta.

- **4** Sinema renk filtresi ve kenar kararması başta kapalı (Ayarlar > Sinematik ton ile açılır), film tanesi kalktı. 999'un pozlaması ve gün saati yerinde.
- **5** Kök neden: 760 modelleri 671'in 'dusman' işaretini almıyordu, 678 onları zemin sanıp karartıyordu. `ISK36` ile iskeletli her gövde beden sayılır.
- **7** Zemin soğuk griye çekilir, düşman sıcak, kahraman kemik rengi. Kasaba değişmez.
- **9** Dövüşte yağmur/kül %80, vitray yansıması %75 kısılır; yer çizimleri de geri çekilir, bitince döner.
- **10** 708 hattı mahzende renkli (düşman kızıl, kahraman kemik). Sandık/kapı çizgisi FERAH-1155'in 1156'sında; burada yapılmadı.
- **Efekt** `kisma1036(kat)`: 25. kata kadar .4, 100. katta 1. Gölgelendiriciler `UA1036` uniformunu okur. Uyarı halkaları ve mermiler aynı.

Ölçüm (aynı iki sahne, önce → sonra; olc: gövde ile çevresindeki halka):
parlaklık farkı −5,6 → +8,1 ve −12,4 → +5,5 L*; renk farkı 7,8 → 21,9 ve 13,5 → 18,0. İlk hedef olan 15 L* tutmadı; ayrım parlaklık + renk ile sağlandı.
Alan efekti parlaklığı önceki hâlin %39'u (masaüstü ve telefon).

Test: `node tools/tests/netlik1036.cjs`. Kapatma: `?c1036=0`.
Ana dalda da kırmızı: `temas_izi496/510/513/516/517_webgl.py` (sözdizimi), `ad999.py sovalye` (yanınca +%8, eşik +%12).

## İkinci tur (27 Ara): "çok beyaz, puslu gibi"

Neden: gövdeye eklenen sabit açıklık + 1150'nin düz dolgu ışığı siyahı griye çekiyordu. İkisi kalktı/kısıldı (`SAHNE1150.S.dl`).

- Gövde: kontrast + az doygunluk + soldan arkadan kenar ışığı; maden parlar, kumaş mat (ayrım dokunun renginden, model elden geçmedi).
- Ayak çevresi koyulaşır: kahraman 678'de, düşmanlar `ayak1036` (tek çizim). Dış çizgi koyu, %22 opak.
- Seçili düşman: kilit > son vurulan (2,5 sn) > bakılan yöndeki en yakın saldıran. `d678[34].w-1` güç, `[36].w,[37].w` konum.
- `1036b_isabet.js`: vuruşta 1149'un temas noktasında, darbede kahramanın vurulan yanında parıltı (tek çizim).
- Hata: 1011 toplu çizimi 1149 izlerini ve 1150 saldırı kenarını yutuyordu. İzi olan en çok 7 (telefon 4) düşman ve seçili olan ayrı çizilir. 14 denendi, `perf --war` takılması arttı.
- Bedeli: düşman artık zeminden parlaklıkla değil renk ve kontrastla ayrılıyor (L* farkı +1..+3, renk farkı 14–21).
