# V10-C2 · Fırtına Cadısı ve Şövalye için saat bağlı yerel tekrar

Taban: `234883ce28b3760132f645b7f699b6a09e1fcb83` (Opus'un yeni main'i;
bu dal yalnız test ve belge değiştirir). Gerçek yerel HTML SHA-256:
`894e2ba2dcd28f0b6c1de5926e71b9aac6162143679fa1d10039bff7b46040c1`.
Chromium 159.0.8154.112, yazılım çizicili yerel test, ağ kapalı. Üretim kodu,
oyuncu kayıtları ve ganimet kuralları değişmedi. 47. kat gerçek regresyon
kanıtı ayrı `dot/v10-c2-real-defect` dalındadır; iki dalın belge dosyası farklıdır.

## Kök neden ve sınır

C2 ilk sürümünün genel Cadı tekrarında 21 RNG farkı yeniden üretildi: yeni
main'de, açılış saatini tek başına sabitleyince 0/3000 ms hazırlıklarında ilk
kare 950/971, son kare 16200/8105. Önceki kaynak incelemesindeki 702 dilimli
dekor işi hâlâ bir başlangıç koşuluydu. Saat bağımlı 415 ganimet kararı da
Morwe çalışmasında ayrıştırılmıştı.

Yeni şema 2, sentetik başlangıç zamanını oyun yüklenmeden önce sabitler ve
oynanış başlamadan önce mevcut 702 işini (gerçek `XTICK` callback'i) tamamlar.
Bu çalışma dekor birleştirmesinin üretimdeki davranışını değiştirmez. Hazırlık
öncesi/sonrası `PERSIST`, kahraman kaynakları/konumu, düşmanlar, yerdeki ödül
özetleri ve oyun zamanı eşleşmek zorunda; iş kalırsa veya hata verirse test
başarısız olur. Sonra normal QA tohum sınırı yeniden uygulanır. Her karede
native güncelleme ve beceriler çalışır; denetim imzası artık envanter ve
kuşanılan eşyaların gerçek JSON alanlarını, para/malzeme ve yerdeki eşya
özetlerini de kapsar. İçe aktarılan iz sadece kapalı eylem listesini ve
imzaları taşır; ham kullanıcı hesabı, kayıt, girdi geçmişi veya ağ yoktur.

Şema 1 ve önceki Kül Şövalyesi yolu korunur; eski şema hâlâ Cadıyı reddeder.
Şema 2 yalnız Cadı için kabul edildi; açık `--clocked` seçeneği ve sabit epoch kullanır.
Kayıt komutu farklı hazırlık beklemeleriyle 0/3000/1000/6000 ms dört bağımsız
geçici bağlamı karşılaştırır. Rastgele sayı farkını yok saymaz. Bütün çevrimiçi
oyun, gerçek olay zamanlaması, fiziksel FPS, tüm sınıflar/katlar veya genel
hatadan bağımsız oturum tekrarlanabilirliği iddiası değildir.

```sh
python3 tools/tests/v10_c2_replay.py --host-only
python3 tools/tests/v10_c2_replay.py --hero cadi --clocked --record /tmp/c2-cadi.json
python3 tools/tests/v10_c2_replay.py --replay /tmp/c2-cadi.json
python3 tools/tests/v10_c2_replay.py --hero sovalye --record /tmp/c2-legacy.json
```

## Ölçüm

- Ön deney, yalnız saat + gerçek 702 işi, dört bağımsız Cadı bağlamında
  aynı 120 kare/123 kontrol noktası; ilk RNG950, son RNG16200.
- Son genişletilmiş şema 2: Cadı dört bağımsız bağlam, 120 kare/123 imza,
  ilk RNG950, son RNG16200, hiçbir sapma. Son imza
  `62af94885f7debe39a357f0222d2db3d04aee4a700af5c0e0d5216e77626fc97`.
  JSON SHA-256 `2815b642cabb400c378d496e1717233c67c903c28acd194b44c27e92024a79bd`.
  Ayrı süreçte içe aktarma da geçti; değiştirilen başlangıç epoch'u tarayıcı
  açılmadan reddedildi. Dekor hazırlığı dört seferde de bekleyen işi bitirdi,
  oyun durumu kontrolünde fark yok.
- Legacy Şövalye: 2 bağımsız bağlam, 120 kare/123 imza, son RNG9821, sapma
  yok. Son imza `07e6ad7028f6b85ef8a12fc9442ebbeec3d1e562323ee97fd1ea768e0ac2da37`.

- Deneysel şema 2 Şövalye koşusu ilk karede RNG1088/950 ayrıştı. Bu nedenle
  genişletilmiş saatli şema Şövalye için teslim edilmez ve doğrulayıcı onu
  reddeder. Şövalye yalnız önceki başarılı şema 1 yolunu kullanır.
