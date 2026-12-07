<div align="center">

<img src="docs/readme/afis.jpg" alt="Kül Mahzeni · Kül Yağmurları Sezon 1" width="100%">

<h3>Kül Kuyusu'na in. Derinleş ya da çık.</h3>

<p>Karanlık fantezi aksiyon RPG'si · Tarayıcıda, Android'de ve iPad'de · Ücretsiz, kurulumsuz</p>

<p>
<a href="https://emreozslu.github.io/K-l-Mahzeni/"><img src="docs/readme/oyna.png" alt="Tarayıcıda oyna" height="54"></a>
&nbsp;
<a href="https://github.com/EmreOzslu/K-l-Mahzeni/releases/download/apk-latest/KulMahzeni.apk"><img src="docs/readme/apk.png" alt="Android APK indir" height="54"></a>
</p>

<p><sub><b>Kapalı Beta 1 · Derinliğin Bedeli</b> &nbsp;·&nbsp; Sezon: Kül Yağmurları &nbsp;·&nbsp; <a href="docs/oto/CHANGELOG.md">Sürüm notları</a></sub></p>

</div>

---

## Oyun

Kül Denizi'nden gemiyle gelen bir yabancısın. Kül Kalesi'nin ortasındaki kuyudan kafes asansörle mahzene iniyorsun; her kat daha zengin, daha ölümcül.

- **8 sınıf, 48 yükseliş yolu.** Kül Şövalyesi'nden Ayna Dansçısı'na. Seviye 50'de yolunu, 100'de ilahlığını seçersin; her yol oynayışı değiştiren bir kural getirir.
- **Tok dövüş.** Kusursuz kaçış zamanı yavaşlatır, elitler ve patronlar denge çubuğu dolunca kırılır, düşmanlar çember kurar ve geri çekilir.
- **Riskini sen seç.** İnişe Konsey senedi ya da Kapakçı mührü bağla: kese büyür, aşağısı sertleşir. 37. kattaki Sigvald'ın izini sür.
- **Yaşayan kale.** 71 sakinin evi, işi ve günü var. Demirhane, Simyahane, Mühürhane ve Çarşı'da eşyanı geliştir.
- **Birlikte.** 5 haneli kodla 4 kişilik parti, Kül Arenası'nda PvP. İsteğe bağlı hesapla kayıtların her cihazda.

<table>
<tr>
<td width="33%"><img src="docs/readme/menu.jpg" alt="Ana menü"><br><sub>Ana menü</sub></td>
<td width="33%"><img src="docs/readme/sinif.jpg" alt="Sınıf seçimi"><br><sub>8 sınıf</sub></td>
<td width="33%"><img src="docs/readme/kasaba.jpg" alt="Kül Kalesi"><br><sub>Kül Kalesi ve kuyu</sub></td>
</tr>
</table>

## Nasıl oynanır

| Cihaz | Adım |
|---|---|
| **Bilgisayar** | [Oyunu aç](https://emreozslu.github.io/K-l-Mahzeni/). WASD yürü · Boşluk ve 1–4 beceri · Shift takla · Q/E iksir |
| **Android** | [APK'yı indir](https://github.com/EmreOzslu/K-l-Mahzeni/releases/download/apk-latest/KulMahzeni.apk) ve kur (ilk kurulumda "bilinmeyen kaynaklar" izni ister). Güncellemeler kayıtları silmez |
| **iPad / iPhone** | Safari'de aç → Paylaş → **Ana Ekrana Ekle**. Tam ekran açılır |
| **Kumanda** | Her cihazda çalışır. Dil: Türkçe / English (sol üstteki düğme) |

<details>
<summary><b>Geliştiriciler için</b></summary>

<br>

Vanilla JavaScript + three.js r147. Sunucu ve paket yöneticisi yok: `src/` düzenlenir, derleyici tek dosyalık `index.html` üretir. `main`'e her gönderimde site yayınlanır ve APK derlenir.

```bash
python3 tools/build.py --check   # derle ve denetle
python3 tools/qa.py              # duman testi
```

| | |
|---|---|
| Yapılacaklar (tek liste, 5 faz) | [docs/plan/](docs/plan/README.md) · durum [docs/PLAN.md](docs/PLAN.md) |
| Yapay zekâ kuralları | [docs/AGENT_QUICK.md](docs/AGENT_QUICK.md) (tek kart) |
| Mimari geçmişi | [docs/arsiv/HANDOFF.md](docs/arsiv/HANDOFF.md) |
| Tasarım referansı | [docs/tasarim/](docs/tasarim/README.md) (14 ekran) |
| Araçlar | [🛠 Varlık Atölyesi](https://emreozslu.github.io/K-l-Mahzeni/editor/) · oyun içi stüdyo `?dev=1` ([ayrıntı](docs/fikir/STUDYO.md)) |

</details>

<div align="center">
<sub>three.js (MIT) · Poly Haven (CC0) · Kenney (CC0) · <a href="assets/CREDITS.md">tüm emeği geçenler</a></sub>
</div>
