# 674 · Savaşta takılma

Ölçüm: ekran kartsız test makinesi (yazılım çizici), 6. kat, 20-37 düşman. FPS değeri gerçek cihazı göstermez; çizim sayısı ve JS süresi gösterir.

| Ne | Önce | Sonra |
|---|---|---|
| Savaşta düşman çizimi (kare başına) | 287-336 | 43-60 |
| Savaşta toplam çizim | 432-534 | 160-214 |
| Mezar köpeği / sürüngen | 27 (seçkin 54) | 3 (seçkin 4 civarı) |
| `dealHit` sert vuruş payı (12 sn) | 182 ms | profilde yok |

- **Düşman gövdesi:** 635 birleşik gövdeyi söküp geri birleştirmiyordu. 674 görünüm oturunca birleştirir (kare başına 2,5 ms tavan).
- **Ön ısıtma:** `renderer.compile` ekran için derliyordu, sahne birleştirici hedefine çiziliyor (başka program). Birleştirici açıkken hedefe göre derlenir; derlenen program oturum boyunca tutulur; efekt malzemeleri girişte derlenir.
- **Zorla yerleşim:** `tazele674` animasyonu `offsetWidth` okumadan yeniden başlatır; `innerWidth/innerHeight` saklanır.
- Seçkin dış hattı artık birleşik kabuk: eskisi kadar kalın değil, yüzü ve kemikleri kapatmaz.
- Kapatma: `?p674=0` (`tazele674` hariç). Test: `python3 tools/tests/perf674.py [türler] [nadirlik]`.
