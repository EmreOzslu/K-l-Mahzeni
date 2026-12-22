# Kül Şövalyesi · Duruştan doğrudan koşuya
Sakin kasabada duruşa yerleşmiş şövalye doğrudan koşu girdisi aldığında gövdenin öne hazırlanışı uyarlanır. Normal yürüyüş, yürüyüşten hızlanma, 180° dönüş, düşük grafik ve azaltılmış hareket mevcut yolu kullanır. Ayaklar, oynanış kökü ve kamera korunur.

Kaynak: [ACCAD Open Motion Project, The Ohio State University](https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). `Male1_C01_StandToRun.bvh`, 41–71, 30 Hz. Kaynak SHA-256 `fa6b27ef00d00b238300898287f7cbb559b28ec0cc94b773a51827fb728349aa`. Gövde anahtarları süzülüp oyun iskeletine uyarlandı.

`python3 -B tools/tests/game_atil399.py` dört tarayıcı profilinde üç düz başlangıcı ölçer. `KM_399_REVERSE=1 KM_399_PROFILES=mid` görsel açılı dönüşte ana hareket sisteminin devraldığını sınar.
