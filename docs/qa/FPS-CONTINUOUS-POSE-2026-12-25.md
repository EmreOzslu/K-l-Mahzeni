# FPS · üç eksenli poz geçişi (25 Aralık 2026)

Kapsam: 77_r2.js içindeki 80–120 ms geçiş yumuşatması. Three r147
Object3D'nin yerleşik Euler geri çağrısı, her eksende quaternion'u
yeniden hesaplıyordu. Üç eksen aynı formülle tek `Euler.set` çağrısında
yazılıyor. Eşik, geçiş süresi, açı, animasyon sırası, model ve kalite aynı.
Varsayılan geri çağrıya sahip olmayan veya sonradan değiştirilen nesneler
(ör. hayvan kuyruğu ve özel quaternion yazıcıları) eski üçlü yolu koruyor.

- Native Three r147 / Node: altı Euler sırası, 11.520 poz, dönüş matrisi
  ve quaternion bütünü birebir. Özel geri çağrı, sonradan değiştirme ve
  özel quaternion yazıcısı aynı sırada çalıştı. 10.800 → 3.600
  quaternion dönüşümü; 6 dönüşümlü 216.000 poz hazırlığı ölçümü
  22,28–22,88 ms → 7,98–8,37 ms (yalnız geçiş hesabı).
- Aynı tohumlu gerçek mahzen, 67 düşman, 96 sabit adım: gerçek
  `Quaternion.setFromEuler` çağrısı 122.637 → 115.373 (7.264 az,
  toplam %5,9). 18 animasyonlu düşmandaki 397 düğümün Euler,
  quaternion, dünya matrisi ve geçiş geçmişi birebir. Oynanış
  durumu, RNG, çizim sayısı/üçgenler birebir. GL ve JS hatası 0.
- Tek ileri A/B koşusunda işlemci p50/p95 2,5/11,7 → 2,4/6,0 ms;
  işlemci+çizim p50/p95 6,5/17,5 → 6,3/13,2 ms. Yazılım çizicinin
  zaman gürültüsü nedeniyle genel FPS/cihaz kazanımı olarak sunulmaz.
- Kaynak derleme ve verify, 62/62 kritik test, 473 bağlantı,
  1507 özel paket varlığı, açık/özel yayın ön kontrolü geçti.

Tekrarlanabilir host testi: `node tools/tests/fps_pose_blend7.cjs`.
Oyun karşılaştırması `p45_reconcile_paired96_web.py` sabit sahnesinde
native quaternion çağrısı ve her düşmanın `bn7/pv7/bt7` dönüşümleri
ölçülerek yapıldı. Fiziksel iPad/Android/PC FPS ölçülmedi.
