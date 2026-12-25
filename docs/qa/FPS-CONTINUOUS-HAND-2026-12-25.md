# FPS · nötr bileğin fazladan dönüş hesabı (25 Aralık 2026)

Kapsam: 760 Yontu insansı rigleri, duruş katmanının bilek sıfırlaması.
Yalnızca Euler XYZ ve quaternion tamamen nötr (pozitif sıfırlar ve w=1)
ise, Three r147'nin yerleşik ve değişmemiş geri çağrısında tekrar sıfırlama
atlanıyor. Duruş, saldırı, poz geçişi, silah tutuşu ve kalite değişmiyor.
Negatif sıfır, farklı Euler sırası, haricî quaternion yazımı, özel geri çağrı
ve özel yazıcılar önceki yolu koruyor.

- Gerçek mahzen ölçümü: 67 düşman, 96 sabit oyun adımı. 4652 bilek
  sıfırlamasının 3517'si zaten nötr (yüzde 75,6). Yerleşik quaternion
  dönüşümleri 115.373 → 111.856, tam 3517 az (toplam yüzde 3,05).
  1229 Yontu düğümünün Euler/quaternion/dünya matrisi ve duruş ağırlığı,
  oyuncu/düşman durumu, RNG, çizim çağrıları/üçgenler birebir. GL/JS hata 0.
- Native Three r147 Node: 720 poz, işaretli sıfır ve sıra dahil matris
  eşliği, özel/sonradan değişen callback'ler ve quaternion yazıcıları
  geçti. Nötr bilekte 3600 → 0 yerleşik dönüşüm. 360.000 nötr işlem
  ölçümleri 11,4–14,4 ms → 4,1–5,1 ms. Yüzde 75 nötr karışık
  senaryoda 216.000 işlem medyanı yaklaşık 9,0 → 5,5 ms. Bir koşuda
  sistem yükü zaman sapması görüldü; bu sayılar yalnız işlevin maliyetidir.
- Paralel yazılım çizici yükü nedeniyle toplam kare zamanı değişken;
  fiziksel cihazlarda FPS artışı iddia edilmiyor.
- Derleme/verify, 62/62 kritik test, 473 bağlantı, 1507 özel varlık ve
  açık/özel paket ön kontrolü geçti.

Host testi: `node tools/tests/fps_hand_reset760.cjs`.
Gerçek oyun ölçümü: `p45_reconcile_paired96_web.py` sabit sahnesi,
`Quaternion.setFromEuler` sayacı ve `B760.N` düğüm dönüşümleri.
