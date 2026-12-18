# 430 · Fırtına Cadısı: kadın mocap ile yürüyüş ve koşu

Duruş main'deki `427_cadi_durus` (IDLE427, aynı Female1_A02_Sway) ile oynar; 430 durunca söner ve duruşu ona bırakır. `SET.durus427=false` olursa 430'daki duruş klibi yedek olarak devreye girer.

## Kaynak

ACCAD Open Motion Project, The Ohio State University. Lisans CC BY 3.0. Atölye örneği `editor/mocap` içinde.

| Hareket | Kayıt | Kare aralığı |
|---|---|---|
| Duruş | `Female1_A02_Sway` (ağırlık aktarma) | 12 sn döngü |
| Yürüyüş | `Female1_B03_Walk1` | 49–72 (tam adım çifti) |
| Koşu | `Female1_C02_RunToStand` | 1–15 (yavaşlamadan önceki tam döngü) |

- `Female1_C03_Run` tek adımlık olduğu için kullanılmadı.

## Pişirme

`tools/mocap_cadi430.py` (`--write` ile yeniden pişirir, argümansız doğrular).

- **İskelet:** cadi.glb'den okunur. Şövalyedeki 375 (duruş: iki kemik IK, sabit ayak) ve 379 (adım: düzleştirilmiş yol, kapalı dikiş) ile aynı yöntem.
- **Kadın tabanı:** ayaklar kalça genişliğinde, bir ayak hafif önde. Kollara cüppe payı verildi.
- **Koşu kolu:**
  - Kayıttaki kollar yana fazla açılıyor ve ön kol omuz hizasına kalkıyordu (18 Hz örnek, işaretçi gürültüsü).
  - Bu yüzden kol, aynı taraftaki bacağın evresinden kuruldu: ±35° önden arkaya, dirsek ~85°, üst sınır yataydan biraz aşağı.
  - Gövde, kalça ve bacaklar kayıttan.

## Oynatma

`src/js/x/430_cadi_mocap.js`:

- **Kemik sahipliği:** 20 yerel kemik kayda geçer. Yalnız çizilen model kayar; dünya konumu, hız, çarpışma ve girdi değişmez.
- **Evre:**
  - duruş zamanla ilerler;
  - yürüyüş ve koşu katedilen mesafe / adım boyu ile ilerler (ayak kaymaz).
- **Hız eşikleri:**
  - yürüyüş 0,25–2,2 m/sn;
  - 2,2–3,0 arası yürüyüşten koşuya geçiş;
  - üstü koşu (tam girdi 4,2).
- **Hız yumuşatma:** `P.moving` bazı karelerde 0 veriyor; 120 ms ile yumuşatıldı, yoksa yürüyüş titriyordu.
- **Kaydın söndüğü durumlar** (yerel pozlar devralır):
  - büyü, saldırı, yuvarlanma, sersemleme, binek;
  - zindanda 9 m içinde düşman;
  - pil tasarrufu, LOW profil, hareket azaltma tercihi.
- **Kapatma:** `SET.cadi430=false`.

## Test

`tools/tests/cadi430.py`:

- Kliplerin çözülmesi.
- Yarım çubukla yürüyüş ve tam çubukla koşu ağırlığının 1'e çıkması.
- Durunca duruşa geçiş.
- Kapatınca sönme.
- Sayfa hatası 0.

## Açık

- **Cihazda ölçülmedi.** Headless swiftshader ~12 FPS; geçiş yumuşaklığı gerçek 60/90 FPS'te ayrıca bakılmalı.
- **Kapsam dışı (henüz yok):**
  - dönüşler (ACCAD B09–B16 / C11–C18);
  - başla/dur geçişleri (B01/B02, C02 sonu);
  - etrafa bakma (A04_Look);
  - yerden alma (A05/B19).
- **Şövalyeyle fark:** şövalyenin karşılıkları (382, 384, 387, 398, 399, 402, 417) erkek Male1 kayıtlarından.
