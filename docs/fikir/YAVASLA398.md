# Kül Şövalyesi · Koşudan yürüyüşe
Yalnız kasabada yerleşmiş koşudan analog yürüyüşe geçilirken kısa bir omuz ve gövde kapanışı eklenir. Alt beden ve yürüyüş saati mevcut Omuzlu yürüyüşte kalır. İkinci bir geçiş veya adım sahipliği eklenmez. Düşük grafik, hareket azaltma, dövüş ve menüde eski yol değişmez.

Kaynak: [ACCAD Open Motion Project, The Ohio State University](https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). `Male1_C04_RunToWalk.bvh`, 32–61, 30 Hz, SHA-256 `fc7fa1631e97771c33e4f245a0c6c3485b041df50cdd089999ab893b7a9c8040`. Omuz ve üst gövde anahtarları sıkıştırılarak oyun iskeletine uyarlandı.

`python3 -B tools/tests/game_yavasla398.py` gerçek kasaba rig'i üzerinden mevcut sürümle karşılaştırır. `KM_398_RESTART=1 KM_398_PROFILES=mid` kısa dönüşleri sınar. Ayak, görsel değişim, mekanikler ve düşük grafik için ayrı ölçüm yapılır; fiziksel cihaz FPS ölçümü değildir.
