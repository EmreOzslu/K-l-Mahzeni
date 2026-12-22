# Otomatik oyuncu raporu

`python3 tools/oto.py --kat 1-50` üretir; elle düzenleme. 50 kat: geçti 50, öldü 0, süre bitti 0, takıldı 0, çöktü 0.

Bot sıradan bir oyuncudan kötü oynar; ölüm tek başına hata değildir. Bakılacak yer: komşu katlara göre sıçrama, takılma ve hata.

| Kat | Sınıf | Sv | Sonuç | Süre sn | Ölen/Düşman | Öldürme sn (sıradan/seçkin/patron) | Alınan hasar (can katı) | En çok vuran | Hata |
|--|--|--|--|--|--|--|--|--|--|
| 1 | sovalye | 1 | geçti | 81 | 43/43 | 1.2/6.2/0 | 0.64 | archer:31% knight:25% caster:8% |  |
| 2 | cadi | 2 | geçti | 100 | 57/47 | 0.9/4.2/0 | 0.4 | alan:16% cultist:12% archer:11% |  |
| 3 | avci | 3 | geçti (ilk deneme: süre bitti) | 110 | 35/33 | 1.9/3.5/0 | 1.47 | v_brute:40% alan:38% v_archer:26% |  |
| 4 | rahip | 3 | geçti | 117 | 31/27 | 1.1/1.2/0 | 2.25 | brute:81% v_archer:65% caster:40% |  |
| 5 | sovalye | 4 | geçti (ilk deneme: süre bitti) | 131 | 61/34 | 0.8/3.6/0 | 2.4 | v_caster:121% cultist:40% alan:36% |  |
| 6 | cadi | 5 | geçti | 59 | 21/21 | 1.7/1.5/0 | 0.21 | v_cultist:15% alan:6% |  |
| 7 | avci | 6 | geçti (ilk deneme: süre bitti) | 69 | 24/21 | 1.3/3.9/0 | 0 |  |  |
| 8 | rahip | 7 | geçti | 100 | 48/33 | 1.1/0.9/0 | 0.84 | alan:33% v_archer:12% v_brute:12% |  |
| 9 | sovalye | 8 | geçti | 88 | 28/30 | 1.7/3.4/0 | 0.92 | alan:75% caster:17% |  |
| 10 | cadi | 8 | geçti | 72 | 40/35 | 1.4/0.8/0 | 0.38 | v_cultist:15% archer:13% alan:10% |  |
| 11 | avci | 9 | geçti | 77 | 90/86 | 0.9/3.3/0 | 1.26 | v_archer:49% caster:37% alan:23% |  |
| 12 | rahip | 10 | geçti | 98 | 87/76 | 1/1.3/0 | 1.98 | alan:111% caster:31% v_archer:29% |  |
| 13 | sovalye | 11 | geçti | 164 | 91/83 | 0.8/1.6/0 | 1.54 | alan:58% caster:39% v_cultist:24% |  |
| 14 | cadi | 12 | geçti | 124 | 116/74 | 0.9/4/0 | 0.21 | v_archer:10% caster:7% arbalist12:4% |  |
| 15 | avci | 13 | geçti | 68 | 51/41 | 1/1.7/0 | 0.39 | v_cultist:20% alan:10% v_archer:9% |  |
| 16 | rahip | 14 | geçti | 276 | 124/117 | 1.2/1.5/0 | 1.9 | alan:66% v_knight:33% v_brute:24% |  |
| 17 | sovalye | 14 | geçti | 155 | 131/117 | 1.2/1.7/0 | 2.47 | alan:130% v_cultist:31% v_archer:23% |  |
| 18 | cadi | 15 | geçti | 144 | 143/129 | 0.7/0.7/22.6 | 0.76 | v_caster:29% v_cultist:18% alan:17% |  |
| 19 | avci | 16 | geçti | 126 | 113/109 | 0.6/9.5/0 | 0.87 | v_caster:26% arbalist12:20% v_knight:19% |  |
| 20 | rahip | 17 | geçti | 110 | 94/85 | 1.1/1.2/0 | 1.47 | arbalist12:34% v_caster:33% v_bomber:28% |  |
| 21 | sovalye | 18 | geçti | 115 | 50/51 | 1.6/0.9/0 | 2.41 | helmskel12:86% alan:40% v_caster:32% |  |
| 22 | cadi | 19 | geçti | 60 | 60/55 | 0.5/3.4/0 | 0.43 | v_brute:25% v_cultist:18% |  |
| 23 | avci | 20 | geçti | 82 | 72/61 | 1/2.2/0 | 0.38 | ghoul12:12% v_crawler:11% v_archer:9% |  |
| 24 | rahip | 20 | geçti | 66 | 70/54 | 0.5/2.1/0 | 0.32 | alan:13% helmskel12:12% caster:7% |  |
| 25 | sovalye | 21 | geçti | 151 | 133/111 | 1/0/1 | 1.57 | alan:52% v_cultist:39% helmskel12:27% |  |
| 26 | cadi | 22 | geçti | 75 | 105/87 | 0.8/0.5/0 | 0.38 | v_cultist:35% alan:3% |  |
| 27 | avci | 23 | geçti | 130 | 95/81 | 1/1.2/0 | 1.45 | rustknight12:77% v_knight:31% alan:24% |  |
| 28 | rahip | 24 | geçti | 118 | 109/97 | 1.9/1.2/0 | 1.27 | alan:41% caster:31% v_bomber:22% |  |
| 29 | sovalye | 25 | geçti | 129 | 97/85 | 1.1/2.3/0 | 1.89 | v_archer:53% alan:37% arbalist12:35% |  |
| 30 | cadi | 26 | geçti | 49 | 94/97 | 0.8/0.8/0 | 0.09 | alan:9% |  |
| 31 | avci | 26 | geçti | 51 | 48/42 | 2.3/2.2/0 | 0.17 | alan:17% |  |
| 32 | rahip | 27 | geçti | 84 | 68/55 | 0.1/1.6/0 | 0.33 | alan:20% archer:8% caster:6% |  |
| 33 | sovalye | 28 | geçti | 114 | 52/50 | 0.8/6.6/8.6 | 0.19 | archer:19% |  |
| 34 | cadi | 29 | geçti | 88 | 54/53 | 0.7/0.7/0 | 0.17 | cultist:10% helmskel12:8% |  |
| 35 | avci | 30 | geçti | 103 | 122/90 | 0.8/1.9/0 | 0.45 | caster:21% alan:9% helmskel12:8% |  |
| 36 | rahip | 31 | geçti | 272 | 141/159 | 1/0/0 | 4.22 | arbalist12:182% archer:82% alan:67% |  |
| 37 | sovalye | 31 | geçti | 84 | 182/176 | 0.7/2.3/4.4 | 0.67 | alan:23% helmskel12:20% caster:13% |  |
| 38 | cadi | 32 | geçti | 76 | 187/176 | 0.7/0.2/0 | 0.45 | alan:21% archer:13% helmskel12:11% |  |
| 39 | avci | 33 | geçti | 95 | 172/175 | 0.6/0.6/0 | 0.19 | arbalist12:11% alan:8% |  |
| 40 | rahip | 34 | geçti (ilk deneme: takıldı) | 58 | 87/91 | 1.2/1.8/0 | 0 |  |  |
| 41 | sovalye | 35 | geçti (ilk deneme: süre bitti) | 90 | 179/174 | 0.7/0.7/0 | 0.34 | alan:17% v_archer:9% caster:8% |  |
| 42 | cadi | 36 | geçti | 108 | 207/174 | 1.7/1.7/0 | 0.1 | alan:10% |  |
| 43 | avci | 37 | geçti | 78 | 172/172 | 1.3/2.6/0 | 0.37 | archer:23% caster:14% |  |
| 44 | rahip | 37 | geçti | 135 | 184/186 | 1.1/2/0 | 1.99 | v_caster:75% alan:45% archer:44% |  |
| 45 | sovalye | 38 | geçti | 100 | 130/117 | 0.7/0.3/0 | 0.63 | caster:27% v_caster:18% cultist:13% |  |
| 46 | cadi | 39 | geçti | 63 | 147/169 | 0.8/0.5/0 | 0.21 | cultist:21% |  |
| 47 | avci | 40 | geçti | 45 | 144/141 | 2.1/4.2/0 | 0.1 | alan:10% |  |
| 48 | rahip | 41 | geçti | 51 | 128/136 | 1.8/2.8/0 | 0.13 | alan:13% |  |
| 49 | sovalye | 42 | geçti (ilk deneme: süre bitti) | 49 | 178/183 | 2/0.9/0 | 0 |  |  |
| 50 | cadi | 42 | geçti | 19 | 8/0 | 0/0/8.6 | 0 |  |  |
