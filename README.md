# Kül Mahzeni

**Tarayıcıda ve Android'de oynanan, Türkçe karanlık fantezi aksiyon RPG.**
Diablo ve Path of Exile ruhunda: 250 katlık mahzen, ganimet, build, online parti ve PvP arena. Kurulum yok, internetsiz de çalışır.

**[▶ Tarayıcıda oyna](https://emreozslu.github.io/K-l-Mahzeni/)** · **[⬇ Android APK](https://github.com/EmreOzslu/K-l-Mahzeni/releases/download/apk-latest/KulMahzeni.apk)** · **[🛠 Varlık Atölyesi (editör)](https://emreozslu.github.io/K-l-Mahzeni/editor/)** · **[◎ Geliştirici Stüdyosu](https://emreozslu.github.io/K-l-Mahzeni/?dev=1)** · [Sürüm notları](docs/oto/CHANGELOG.md)

Sürüm **Kapalı Beta 1** · Sezon **Kül Yağmurları S1**

---

## Oyun
**Öne çıkanlar** (tam liste: [sürüm notları](docs/oto/CHANGELOG.md))
- **Ocak ve üs.** Kül Ocağı'nı kur, duvarları 4 kademede yükselt, işçi ve muhafız çalıştır; çevrimdışı üretim.
- **Uber kademe ve haftalık patron.** Oyun sonunda kademeler, her hafta değişen patron ve üretim olasılığı.
- **İngilizce.** `?lang=en` ile arayüz ve dünya metinleri (kısmi).
- **Efektler ve dokular.** Büyü ve kan efektleri, yer ve duvar dokuları, stokastik zemin.
- **Yeni düşmanlar.** 20 yeni düşman ve türevleri; düşman rolleri (menzilli, ağır, zıplayan).
- **Açık dünya ve parti.** Partiyle açık dünyada birlikte dolaşma; Kül Fırtınası olayı.
- **Erişilebilirlik.** Tuş atama, kontrol noktası, dokunmatik ergonomi, 60 FPS hedefi.
- **Ses.** CC0 Kenney efektleri ve açık dünya müziği (CREDITS).
- **250 kat, 50 diyar.** Harita tipi her 5 katta değişir (yıkık tapınak, kara orman, ölü şehir, terk köy, derin mağara…). Her diyarın son katı çok kısımlı devasa bir haritadır; patron katlarında geniş arenalar vardır.
- **8 sınıf, derin gelişim.** Kül Şövalyesi, Fırtına Cadısı, Gölge Avcısı, Kan Rahibi, Demir Arbaletçi, Kül Mızrakçısı, Zincir Bekçisi, Ayna Dansçısı. Beceriler, pasif ağaç, mühürler, kural değiştiren benzersiz eşyalar, üretim tezgâhı, dünya kademeleri.
- **Online.** 5 haneli oda koduyla 4 kişiye kadar parti; kat inişi, arena ve kaleye dönüş için parti oylaması; Kül Arenası'nda PvP.
- **Hesap ve bulut kaydı.** İsteğe bağlı; karakterler cihazlar arasında taşınır.
- **Her cihazda.** Dokunmatik (yatay ve dikey, tek el modu), kumanda (iPad dahil), klavye-fare. 60 FPS kilidi.

| Cihaz | Nasıl oynanır |
|---|---|
| iPad / iPhone | Safari'de aç → Paylaş → Ana Ekrana Ekle |
| Android | [APK](https://github.com/EmreOzslu/K-l-Mahzeni/releases/download/apk-latest/KulMahzeni.apk)'yı kur ya da Chrome'da oyna |
| Masaüstü | Güncel bir tarayıcıda aç |

## Varlık Atölyesi (editör)

**[🛠 Editörü aç](https://emreozslu.github.io/K-l-Mahzeni/editor/)** (depoda `editor/index.html`, kaynağı `src/editor/` + `x/*_atolye.js`): parça birleştirme + heykel, ≤1500 üçgen, oyunla ortak kütüphane. "Oyunda dene" oyunu yeni sekmede açar ve silahı ele verir. **⇩ Oyundan al** ile oyundaki 179 modelden, prosedürel silah/eşyalardan ya da **düşman, boss ve NPC karakterlerinden** birini açıp düzenleyebilirsin (karakterler eklemlerine bağlı kalır, animasyonla oynar); kaydedince oyunda orijinalin yerine geçer. iPad'de en iyisi: Safari › Paylaş › **Ana Ekrana Ekle** (Safari arayüzü olmadan tam ekran). Ayrıntı: [docs/fikir/ATOLYE.md](docs/fikir/ATOLYE.md).

## Geliştirici Stüdyosu (oyun içi, iPad için)

**[◎ Stüdyoyu aç](https://emreozslu.github.io/K-l-Mahzeni/?dev=1)** (adres sonuna `?dev=1`; `?dev=0` kapatır). Oyunun içinde, sahnenin üstünde sade bir panel: oyunu değiştirmez, kapalıyken hiçbir şey çalıştırmaz.

- **Açma:** `?dev=1` · geliştirici kipinde sol üst köşeye yarım saniye basılı tut (tek hareket, kazara açılmaz) · F8 · Ayarlar › Geliştirici › Geliştirici Stüdyosu.
- **Varlıklar:** kahraman (yol/uyanış), adlı karakterler (Konsey, Kapakçılar, dükkâncılar), patronlar, prosedürel halk, düşmanlar, kale yapıları, mahzen odaları/kapıları/geçitleri, dekor, HUD ögeleri. Seçilen vurgulanır; sahneye dokunarak da seçilir.
- **Kalibre:** konum X/Y/Z, dönüş, ölçek, çarpışma yarıçapı (halkayla görünür), geri al / yinele. **HUD kipi:** konum, ölçek, dönüş, saydamlık, güvenli alan çerçevesi.
- **Seed:** halkın seed'ini gör, yenile, kilitle; boy, omuz, duruş, kıyafet, ten, aksesuar. **Müstakil Karakter Olarak Ayır:** baş/gövde/kol/bacak oranı, duruş açıları, aksesuar ve renkler; kayıt (JSON) olarak indir.
- **Komut kutusu:** `bunu 1 sola al` · `büyüklüğünü 1,2 yap` · `45 derece çevir` · `seed kilitle` · `hud ögesini yukarı al` · `kırmızı pin: kol gövdeye giriyor` …
- **Pinler:** kırmızı (düzelt), pirinç (yerleşim), turkuaz (yeni ekleme), mor (görsel), her biri notlu.
- **Claude'a Kopyala:** tüm kalibrasyonlar, HUD ayarları, seed'ler, müstakil karakterler ve pinler (koordinat + not) tek temiz istem olarak panoya; Claude'a yapıştır, kalıcı hale getirsin.

Ayrıntı: [docs/fikir/STUDYO.md](docs/fikir/STUDYO.md).

## Geliştirme
Vanilla JavaScript + three.js r147; framework ve sunucu yok. Kaynak `src/` altında, derleyici tek dosyalık `index.html` üretir.

```bash
python3 tools/build.py --check   # derle ve denetle (node gerekir)
python3 tools/qa.py              # otomatik duman testi (Playwright)
```

```
src/js/      oyun modülleri (ada göre; yeni modüller src/js/x/NN_ad.js) → `python3 tools/kx.py m`
src/css/     yeni stil dosyaları (style.css'ten sonra birleşir)
src/         style.css, template.html
tools/       build.py (derleyici), qa.py (test), perf.py (FPS kapısı), kx.py (kod arama), ship.sh (gönder), pose.py (duruş çekimi)
vendor/      three.js r147
assets/      doku, ses, müzik, 3B model
android/     Android WebView kabuğu
docs/        PLAN, kılavuz, görevler · fikir/ · oto/ (üretilen) · arsiv/
```

`main`'e her push'ta site yayınlanır, APK derlenir ve derleme kontrolü çalışır.

## Belgeler
| Belge | İçerik |
|---|---|
| [AGENTS.md](AGENTS.md) · [docs/AGENT_QUICK.md](docs/AGENT_QUICK.md) | Yapay zekâ için kısa kılavuz ve kurallar |
| [docs/plan/](docs/plan/README.md) | **Yapılacaklar:** 100 maddelik vizyon planı (V1–V5), çoklu yapay zekâ düzeni |
| [docs/PLAN.md](docs/PLAN.md) | FPS kapısı, tarihçe, açık hatalar, eksikler |
| [docs/HANDOFF.md](docs/HANDOFF.md) | Mimari, kurallar ve kararlar |
| [docs/PROMPTS60.md](docs/PROMPTS60.md) | Tüm görev metinleri (paketler ve görev kodları) |
| [docs/fikir/](docs/fikir/) | Fikir ve paket ayrıntıları (Alfa 1.3, DI50, dövüş/postür, Paket 2, Diablo 4/PoE 2, dış araçlar, doku paketi) |
| [docs/oto/](docs/oto/) | Sürüm notları (izlenir); modül haritası, sarmalama zinciri, CSS denetimi yerelde üretilir |
| [docs/arsiv/](docs/arsiv/) | Eski yol haritası, 50 eksik analizi, eski yapılacak listesi |
| [docs/FIRESTORE_RULES.md](docs/FIRESTORE_RULES.md) | Firebase güvenlik kuralları |

## Emeği geçenler
three.js (MIT), Poly Haven doku ve modelleri (CC0), Kenney ses ve efekt paketleri (CC0) ve diğerleri: [assets/CREDITS.md](assets/CREDITS.md)
