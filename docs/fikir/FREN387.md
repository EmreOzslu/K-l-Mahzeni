# Kül Şövalyesi · Koşudan duruşa
Sakin kasabada tam koşudan dururken son adımın ağırlığı kademeli iner. Kısa geçişte bir önceki diz/ayak pozundan doğal duruşa karışır; yeni bir yer teması veya kök hareketi eklenmez. Düşük grafik ve azaltılmış hareket eski hali kullanır. Çatışma, diğer sınıflar, NPC ve hareket hızı bu örneğin kapsamına girmez.

Gövdenin toparlanması [ACCAD Open Motion Project, The Ohio State University](https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data) kaynağındaki [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) lisanslı `Male1_C02_RunToStand.bvh` kaydının 59–87 arası karelerinden uyarlanmıştır. Kaynak SHA-256 `0ad2dbdfa9753f4d57a3eae73ca3592111df040dd124c2d47822bcd54a5c86a9`. Oynanış kökü ve mevcut ayak algoritması korunur; ayağın ilk 165 ms’deki küçük poz karışımı oyuna özeldir. Kayıt verisi yeniden ölçeklendi, filtrelendi ve sıkıştırıldı.

`python3 -B tools/tests/game_fren387.py` tarayıcıda dört profilde eşlemeli kontrolü çalıştırır. Ölçüm, iki ardışık karede görünür botun tabanı zemine 0,017 oyun biriminden yakınken destek ayağının hareketini ve eklem değişimini ölçer. Bu bir fiziksel cihaz FPS testi değildir.
