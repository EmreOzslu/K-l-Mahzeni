# Akrobatik Dövüş ve gerçek hareket kaynakları

[Atölye](../editor/akrobatik-kaynak361.html) üç ayrı durum gösterir: indirilen ve oynatılan mocap, yalnız görsel referans, oyun klibi + elle yazılmış yeni gövde pozundan hibrit. 16 yeni hibrit, sekiz sınıfa ikişer. Önceki 56 dövüş provası değişmez. Oyun entegrasyonu iddiası yok.

Yeni BVH’ler ACCAD / The Ohio State University Open Motion Project, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). [Yayıncı](https://accad.osu.edu/research/motion-lab/mocap-system-and-data). Ham arşivler oyuna veya repoya eklenmez. Aşağıdaki kesitler 18 Hz civarında yeniden örneklendi, zemin/ölçek normalize edildi. Tam ZIP SHA-256 ve ham BVH SHA-256 önizleme indeksinde kayıtlı.

| Arşiv | Dosya | Kullanılan kaynak kareleri (0 tabanlı) |
|---|---|---:|
| quickwalk_BVH.ZIP | eric1.bvh | 585–860 |
| sprint_BVH.ZIP | ericrun.bvh | 12–216 |
| swagger_BVH.ZIP | swagger.bvh | 133–445 |

Kare kapasitesinin sonunda tekrarlanan doldurma boşlukları kullanılmadı. KareenBalsam03.c3d kaynağı doğrulanmış ZIP olarak indirildi, ancak iskelet uyarlamasına dahil edilmedi. ACCAD cartwheel/handspring daha önce eklenmişti; yeniden sayılmaz. Oyuna yalnız rig, ayak teması, giriş ve çıkış, hız ve mevcut mekanikler gerçek tarayıcıda korunursa alınır. Hızlı kurgu oyun hareketi ile gerçek silah kullanımı ayrı tutulur.
