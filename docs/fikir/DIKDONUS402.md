# Kül Şövalyesi · 90° yürüyüş dönüşünde gövde
Kasabada analog yürüyüşten gelen dik yön değişiminde üst gövde ve omuzlar bir defa toparlanır. Tam vücut, diz, ayak, yön, hız ve kamera mevcut yürüme sistemiyle kalır. En küçük dönüşler için zaten var olan 45° sürücüsü değişmez. Düşük grafik ve azaltılmış hareket 402 pozunu yazmaz.

İki farklı [ACCAD Open Motion Project, The Ohio State University](https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data) kaydı, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/): Atölyedeki `Male1_B9_WalkToTurnLeft90` kareleri 80–123 ve `Male1_B12_WalkTurnRight90` kareleri 72–112. Kaynaktaki omuz, boyun ve omurga duruşları ölçeklenip oyun iskeletine uyarlandı. Bu yeni tam vücut klibi değildir.

`python3 -B tools/tests/game_dikdonus402.py` dört profilde gerçek model, ayak, kamera ve yön ölçümlerini karşılaştırır. Bu bir fiziksel cihaz FPS testi değildir.
