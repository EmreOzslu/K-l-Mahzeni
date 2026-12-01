# Kül Mahzeni

Tarayıcıda ve Android'de çalışan, Diablo ve Path of Exile tarzında karanlık fantezi aksiyon RPG. Tamamen Türkçe, kurulum gerektirmez, internetsiz de oynanır.

**[▶ Tarayıcıda oyna](https://emreozslu.github.io/K-l-Mahzeni/)** · **[⬇ Android APK](https://github.com/EmreOzslu/K-l-Mahzeni/releases/download/apk-latest/KulMahzeni.apk)** · [Sürüm notları](docs/CHANGELOG.md)

Sürüm: **Alfa 1.0.5** · Sezon: **Kül Yağmurları S1**

## Öne çıkanlar

- **250 kat, 50 diyar:** Her 5 katta harita tipi değişir (tapınak, orman, ölü şehir, köy, mağara, mezar galerisi…). Her diyarın son katı çok kısımlı devasa bir haritadır; patron katlarında geniş, sütunlu arenalar vardır.
- **Derin karakter gelişimi:** Sınıflar, beceri ve pasif ağacı, mühürler, kural değiştiren benzersiz eşyalar, üretim, dünya kademeleri.
- **Online parti:** 4 kişiye kadar. 5 haneli oda kodu yeterli, hesap gerekmez. Kat inişi, arena ve kaleye dönüş için parti oylaması var. Kül Arenası'nda PvP oynanır.
- **Hesap ve bulut kaydı:** İsteğe bağlı kullanıcı adı ve şifre; kayıtlar cihazlar arasında taşınır.
- **Mobil öncelikli:** Yatay ve dikey oynanış, tek el modu, başparmak yayı, kumanda desteği (iPad dahil), 60 FPS kilidi, isteğe bağlı savaş otomasyonu.

## Platformlar

| Platform | Nasıl |
|---|---|
| iPad / iPhone | Safari'de aç → Paylaş → Ana Ekrana Ekle |
| Android | [APK](https://github.com/EmreOzslu/K-l-Mahzeni/releases/download/apk-latest/KulMahzeni.apk)'yı kur ya da Chrome'da oyna |
| Masaüstü | Herhangi bir güncel tarayıcı |

## Depo yapısı

```
src/                 oyunun kaynağı
  js/NN_ad.js        modüller; ada göre sıralı birleşir (yükleme sırası = dosya sırası)
  style.css          tüm stiller
  template.html      sayfa iskeleti (/*CSS*/ ve /*JS*/ yer tutucuları)
tools/build.py       derleyici → index.html (+ docs/CHANGELOG.md)
tools/qa.py          otomatik kalite kontrol
vendor/three-r128/   three.js r128 ve kullanılan eklentiler (satır içine gömülür)
assets/              dokular, sesler (snd/ derleyici üretir), müzik, modeller (çalışma anında yüklenir)
android/             Android WebView sarmalayıcısı (Kotlin)
docs/                devir notları ve sürüm geçmişi
s1/                  sosyal medya paylaşım sayfası (hafif, önizleme görselli)
index.html           derlenmiş oyun: tek dosya, çevrimdışı çalışır (elle düzenlenmez)
sw.js, manifest.webmanifest, icon-*.png, og.*   PWA ve paylaşım dosyaları
```

## Geliştirme

```bash
python3 tools/build.py --check          # derle + JS/CSS denetimi (node gerekir)
python3 tools/build.py --verify         # index.html kaynakla uyuşuyor mu
python3 tools/build.py --single out.html  # her şey gömülü tek dosya
python3 tools/qa.py                     # Playwright duman testi: 3 görünüm, hata + HUD çakışması
```

`main` dalına push edildiğinde:

- GitHub Pages siteyi yayınlar.
- **Android APK** iş akışı APK'yı derleyip `apk-latest` sürümüne koyar.
- **Derleme kontrolü** iş akışı `index.html`'in kaynakla aynı olduğunu doğrular.

Mimari, kurallar ve yol haritası için: [docs/HANDOFF.md](docs/HANDOFF.md)

## Emeği geçenler

three.js (MIT), Poly Haven dokuları ve modelleri (CC0) ve diğer kaynaklar: [assets/CREDITS.md](assets/CREDITS.md)
