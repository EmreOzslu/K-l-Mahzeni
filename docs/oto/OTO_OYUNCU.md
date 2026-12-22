# Otomatik oyuncu raporu

`python3 tools/oto.py --kat 1-50` üretir; elle düzenleme. 50 kat: geçti 43, öldü 3, süre bitti 3, takıldı 1, çöktü 0.

Bot sıradan bir oyuncudan kötü oynar; ölüm tek başına hata değildir. Bakılacak yer: komşu katlara göre sıçrama, takılma ve hata.

| Kat | Sınıf | Sv | Sonuç | Süre sn | Ölen/Düşman | Öldürme sn (sıradan/seçkin/patron) | Alınan hasar (can katı) | En çok vuran | Hata |
|--|--|--|--|--|--|--|--|--|--|
| 1 | sovalye | 1 | geçti | 93 | 38/43 | 2.6/7/0 | 1.78 | cultist:51% archer:31% caster:31% |  |
| 2 | cadi | 2 | geçti | 88 | 47/47 | 1/5.9/0 | 0.85 | alan:47% archer:28% caster:10% |  |
| 3 | avci | 3 | geçti | 150 | 46/39 | 2/9/0 | 6.62 | v_caster:261% caster:113% alan:101% |  |
| 4 | rahip | 3 | öldü | 32 | 6/24 | 4.4/2.6/0 | 1.76 | knight:87% brute:57% caster:18% |  |
| 5 | sovalye | 4 | geçti | 109 | 57/31 | 1.4/4/0 | 2.6 | v_caster:147% caster:84% alan:12% |  |
| 6 | cadi | 5 | takıldı | 238 | 31/22 | 0.7/1.7/0 | 0.58 | alan:30% caster:19% v_cultist:9% | error: THREE.WebGLProgram: Shader Error 0 - VALIDATE_STATUS false

Program Info Log: Vertex shader is not compiled.
VERT @['Kül Böceği', 26.6, 11] |
| 7 | avci | 6 | geçti | 96 | 34/21 | 1.9/2.5/0 | 1.12 | knight:82% v_archer:14% caster:13% |  |
| 8 | rahip | 7 | geçti | 105 | 54/30 | 1.4/2.1/0 | 1.01 | v_archer:41% v_bomber:28% v_brute:20% |  |
| 9 | sovalye | 8 | geçti | 113 | 45/29 | 0.5/1.8/0 | 0.31 | alan:11% v_fiend:10% caster:10% |  |
| 10 | cadi | 8 | geçti | 82 | 51/36 | 1.1/2.1/0 | 0.24 | helmskel12:14% alan:9% |  |
| 11 | avci | 9 | süre bitti | 303 | 79/86 | 0.7/0.5/0 | 2.8 | v_caster:114% brute:61% caster:35% |  |
| 12 | rahip | 10 | geçti | 125 | 92/81 | 0.8/2.6/0 | 1.9 | caster:63% alan:58% v_cultist:18% |  |
| 13 | sovalye | 11 | öldü | 151 | 70/75 | 1.2/10.1/0 | 12 | bishop:485% v_cultist:314% v_archer:137% |  |
| 14 | cadi | 12 | geçti | 69 | 85/74 | 0.8/0.9/0 | 0.18 | v_archer:12% kirik716:6% |  |
| 15 | avci | 13 | geçti | 61 | 43/41 | 1.3/2.6/0 | 0.75 | v_caster:47% alan:19% v_cultist:9% |  |
| 16 | rahip | 14 | geçti | 182 | 126/117 | 2.6/1.2/0 | 4.34 | v_caster:106% helmskel12:76% caster:66% |  |
| 17 | sovalye | 14 | geçti | 150 | 136/119 | 0.9/2.1/0 | 1.3 | alan:58% helmskel12:20% v_caster:19% |  |
| 18 | cadi | 15 | süre bitti | 303 | 119/132 | 1.2/0/0 | 8.11 | nun:739% alan:33% knight:27% |  |
| 19 | avci | 16 | geçti | 134 | 122/113 | 1.3/4.8/0 | 0.69 | alan:21% caster:21% v_caster:13% |  |
| 20 | rahip | 17 | geçti | 117 | 96/86 | 0/1.1/0 | 1.43 | v_bomber:47% v_caster:25% arbalist12:20% |  |
| 21 | sovalye | 18 | geçti | 109 | 54/52 | 1.2/1.9/0 | 1.41 | arbalist12:61% v_bomber:29% v_brute:21% |  |
| 22 | cadi | 19 | geçti | 45 | 58/56 | 0.6/2.2/0 | 0.5 | v_brute:24% v_cultist:11% caster:8% |  |
| 23 | avci | 20 | geçti | 51 | 65/61 | 1/3.8/0 | 0.74 | v_brute:36% alan:30% crawler:9% |  |
| 24 | rahip | 20 | süre bitti | 303 | 61/55 | 1.3/5.4/0 | 1.48 | helmskel12:64% alan:57% v_brute:21% |  |
| 25 | sovalye | 21 | geçti | 102 | 81/111 | 0.9/1.8/0.7 | 2.67 | king:74% arbalist12:40% v_bomber:31% |  |
| 26 | cadi | 22 | geçti | 82 | 102/86 | 0.8/1.5/0 | 0.29 | alan:23% v_fiend:6% |  |
| 27 | avci | 23 | geçti | 103 | 100/83 | 1.3/2.1/0 | 0.49 | rustknight12:22% helmskel12:19% archer:8% |  |
| 28 | rahip | 24 | geçti | 135 | 110/98 | 1.2/0.7/0 | 2.36 | alan:81% v_cultist:55% caster:35% |  |
| 29 | sovalye | 25 | geçti | 123 | 103/91 | 1.2/2.8/0 | 0.6 | arbalist12:29% caster:11% v_cultist:11% |  |
| 30 | cadi | 26 | geçti | 115 | 120/97 | 1.1/1.1/0 | 1.33 | alan:49% caster:33% cultist:26% |  |
| 31 | avci | 26 | geçti | 49 | 48/43 | 1.4/1.3/0 | 0.1 | alan:10% |  |
| 32 | rahip | 27 | geçti | 56 | 66/56 | 2.7/0.6/0 | 0.2 | caster:7% helmskel12:6% alan:6% |  |
| 33 | sovalye | 28 | geçti | 114 | 59/46 | 0.6/3.5/0 | 0.76 | alan:62% archer:10% fiend:3% |  |
| 34 | cadi | 29 | geçti | 76 | 53/53 | 0/1.3/0 | 0.21 | caster:12% cultist:10% |  |
| 35 | avci | 30 | geçti | 97 | 119/90 | 0.8/1.1/0 | 0.27 | alan:20% helmskel12:8% |  |
| 36 | rahip | 31 | geçti | 73 | 172/159 | 0.6/0.6/0 | 0.28 | arbalist12:11% alan:10% helmskel12:7% |  |
| 37 | sovalye | 31 | öldü | 137 | 188/177 | 0.9/1.4/0 | 6.95 | singvar80:594% arbalist12:28% archer:26% |  |
| 38 | cadi | 32 | geçti | 131 | 179/176 | 0.7/1.9/0 | 0.75 | cultist:29% helmskel12:23% arbalist12:13% |  |
| 39 | avci | 33 | geçti | 84 | 189/179 | 0.8/1.8/0 | 0.44 | knight:31% arbalist12:13% |  |
| 40 | rahip | 34 | geçti | 70 | 98/91 | 1.2/0.7/0 | 0.38 | nun:21% arbalist12:7% helmskel12:6% |  |
| 41 | sovalye | 35 | geçti | 94 | 180/171 | 0.8/0.4/0 | 0.59 | alan:25% caster:17% cultist:10% |  |
| 42 | cadi | 36 | geçti | 107 | 195/169 | 1.8/1.6/0 | 0 |  |  |
| 43 | avci | 37 | geçti | 75 | 182/173 | 1.2/1.1/0 | 0.11 | archer:11% |  |
| 44 | rahip | 37 | geçti | 101 | 175/184 | 0.5/0.9/0 | 1.66 | archer:51% alan:41% brute:25% |  |
| 45 | sovalye | 38 | geçti | 80 | 131/117 | 0.6/0.8/0 | 0.18 | cultist:13% alan:5% |  |
| 46 | cadi | 39 | geçti | 76 | 163/164 | 0.9/1.9/0 | 0.21 | v_archer:12% alan:9% |  |
| 47 | avci | 40 | geçti | 38 | 143/141 | 2.1/2.8/0 | 0 |  |  |
| 48 | rahip | 41 | geçti | 59 | 150/146 | 2.6/1/0 | 0.99 | bomber:53% brute:35% alan:11% |  |
| 49 | sovalye | 42 | geçti | 47 | 186/190 | 2.5/2.2/0 | 0 |  |  |
| 50 | cadi | 42 | geçti | 19 | 19/0 | 1.4/1.2/0 | 0 |  | error: onarım: mermi TypeError: Cannot read properties of undefined (reading 'm')
    at killProj (http://127.0.0.1:4564 |
