# Kül Mahzeni · Repo ve belge haritası

Bu sayfa, aradığın yere yönlendirir. İş listesi, teknik kurallar ve sürüm notları kendi dosyalarında güncel tutulur.

## Ne arıyorsun?

| İhtiyaç | Başlangıç noktası |
| --- | --- |
| Oyunu açmak veya cihaz kontrollerine bakmak | [Türkçe vitrin ve kontroller](../README.tr.md#oyuna-başla) · [English](../README.md#start-playing) |
| Güncel oyun linkleri, başvuru ve dağıtım | [Web yayın raporu](WEB_RELEASE.md) |
| Projeyi devralmak | [Geliştirici ve ajan rehberi](AGENT_QUICK.md) |
| Sıradaki işi veya geliştirme planını bulmak | [Ana iş listesi ve yol haritası](plan/README.md) · [Plan özeti](PLAN.md) |
| Arayüz, renk ve tipografi referansı bulmak | [Tasarım sistemi](tasarim/README.md) |
| Doku üretmek veya mevcut dokuları kullanmak | [Üretim standardı](fikir/DOKU_PAKET.md) · [Kullanım rehberi](doku_paketi/KULLANIM_REHBERI.md) |
| Varlık veya atölye araçlarını bulmak | [Varlık Atölyesi](../editor/README.md) · [Oyun içi stüdyo](fikir/STUDYO.md) |
| Sürüm değişikliklerini ve modülleri görmek | [Sürüm notları](oto/CHANGELOG.md) · [Modül dizini](oto/MODULES.md) |
| Cihaz performansını kontrol etmek | [Cihaz ölçümleri](olcum/README.md) |
| Eski kararları ve devralma notlarını bulmak | [Arşiv](arsiv/) · [Eski devir belgesi](arsiv/HANDOFF.md) |

## Repo haritası

| Konum | Ne var? |
| --- | --- |
| [`src/`](../src/README.md) | Oyunun kaynak kodu, stilleri, şablonu ve editör kaynağı. [JS alanları](../src/js/README.md) |
| [`tools/`](../tools/README.md) | Derleme, kalite kontrolü, performans, planlama ve varlık üretimi |
| [`assets/`](../assets/) | Modeller, dokular, animasyonlar ve sesler. [Varlık kaynakları ve lisanslar](../assets/CREDITS.md) |
| [`android/`](../android/README.md) | Android uygulaması ve paketleme |
| [`editor/`](../editor/README.md) | Tarayıcıdaki Varlık Atölyesi |
| [`vendor/`](../vendor/README.md) | Depoyla birlikte gelen üçüncü taraf kütüphaneler |
| [`.github/workflows/`](../.github/workflows/) | Otomatik derleme kontrolü ve Android paketleme |
| [`index.html`](../index.html) · [`s1/`](../s1/) · [`sw.js`](../sw.js) · [`manifest.webmanifest`](../manifest.webmanifest) | Web yayınının kullandığı giriş, sezon, çevrimdışı çalışma ve kurulum dosyaları |

## Çalışma sınırları

- Oyun değişiklikleri kaynakta yapılır; kökteki `index.html` derleme çıktısıdır.
- [`docs/oto/`](oto/) üretilen raporların, [`docs/arsiv/`](arsiv/) eski kayıtların yeridir. Yeni işleri [ana iş listesinde](plan/README.md), çalışma kurallarını [ajan rehberinde](AGENT_QUICK.md) tut.
- Test komutları ve hangi değişiklikte hangi testin gerektiği [geliştirici rehberinde](AGENT_QUICK.md) yer alır. [Derleme kontrolü](../.github/workflows/check.yml) tek başına tarayıcıda oynanış veya cihaz performansı testi değildir.

[Türkçe vitrine dön](../README.tr.md) · [English showcase](../README.md)
