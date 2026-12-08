# RETARGET · skinli GLB klibi → prosedürel rig (V1-02)

Kaynak: Quaternius "adventurer" (62 kemik, 24 klip), CC0 (npm `@netforge/asset-library-files` 0.2.0). GLB depoya girmez; yalnız türetilmiş `assets/anim/q_*.json` girer (Walk 9 KB, Idle 11 KB, Run 6 KB).

## Araç
- `python3 tools/retarget.py kemik DOSYA.glb` — kemik ağacı, bağlama konumları, yön denetimi, önerilen eşleme, klip listesi.
- `python3 tools/retarget.py cevir DOSYA.glb --klip Walk --ad q_walk [--fps 30]` — `assets/anim/q_walk.json`. numpy + node gerekir (kaynak meshopt sıkıştırılmış; `vendor/three-r147` çözücüsü node ile çağrılır).
- JSON: `fps, kare, sure, olcek(32767), parca[], veri{parça: [x,y,z,w, …]}`; her parçanın **yerel** kuaterniyonu (rig'in dinlenme dönüşü kimlik). Döngü: son kare ilkine eşit sayılıp atılır.

## Yöntem
Kaynak bağlama (IBM⁻¹, kaplama düğümünün Z→Y dönüşüyle Y-yukarı, +z bakar: Shoulder.L x>0) dönüşü `W_rest`; klip örneği (düğüm hiyerarşisi + slerp) `W_anim`.
`D = W_anim · W_rest⁻¹` (dünya farkı). Kaynak dinlenmesi T-duruşu, bizimki kollar/bacaklar aşağı: `Sb` = kemiğin çocuğa baktığı yönden bizim dinlenme yönüne (0,-1,0) en kısa yay. Hedef dünya dönüşü `Dt = D · Sb⁻¹` (kemik "aşağı sarkmış" hâlinden animdeki hâline). Yerel = `Dt(ata)⁻¹ · Dt(parça)`. Gövde/kalça/baş için `Sb = I`.
Taraf, kaynak adına değil bağlama x işaretine göre: x>0 = bizim R (armR, legR…). Kaynak ".L" kemiği x>0'da olduğu için bizim R'ye düşer.

## Eşleme tablosu
| Kaynak kemik | Bizim parça (`r.*`) | Ata | Sb | Not |
|---|---|---|---|---|
| Hips | hips (pelvis) | – | I | Abdomen/Torso kalçaya katılmaz |
| Chest (Abdomen+Torso birikimi) | chest (waist) | hips | I | omurga zinciri tek parçada |
| Head (Neck dahil) | head | chest | I | |
| UpperArm.L/.R | armR/armL | chest | ±90° z (x→-y) | Shoulder atlanır |
| LowerArm.L/.R | elbowR/elbowL | arm | ±90° z | |
| UpperLeg.L/.R | legR/legL | hips | ≈84° x | |
| LowerLeg.L/.R | kneeR/kneeL | leg | ≈84° x | |
Eşlenmeyenler: Wrist/parmaklar (rig'de el yok), Foot/PT (ayak bacak grubunun içinde), Shoulder, Root/Body, kalça ötelemesi.

Bizim eksenler (`04_rig.js`, `91_rig10.js`): +z ileri, +y yukarı, dinlenmede tüm gruplar kimlik; kol/bacak −y'ye uzanır, ileri sallanma x'te negatif; dirsek/diz grupları `splitLimb10` ile kol/bacak altında. Hero (`r.knee10`) dışı rig'lerde diz/dirsek yok, o parçalar atlanır.

## Oyunda
`src/js/x/125_klip.js`: varsayılan kapalı. `?klip=q_walk` ya da konsolda `klip125.oynat('q_run')` / `klip125.durdur()`. İlk çağrıda `animRig`'e son katman sarmalayıcı kurulur; yalnız `P.rig`'e uygular (prosedürel animasyondan sonra yerel kuaterniyonları ezer, kare başına tahsis yok). Kapalıyken sarmalayıcı bile kurulmaz.

## Bilinen sapmalar
- Kollar kaynakta biraz dışa açık yürür (eller x≈±0.5 vs bizim ±0.25): rig'in omuz/gövde oranı farklı; V1-03'te omuz açısı sıkıştırılabilir.
- Kalça yüksekliği/ötelemesi aktarılmıyor: ayak kayması ve zemin teması yok; diz bükümünde kalça `hips.position.y` prosedürel kalır.
- Kaynak oranları (uzun bacak) farklı; döngü hızı oyuncu hızına bağlı değil (sabit sure).
- Tek eksenli eklem sınırı yok: dirsek/diz geriye bükülürse (Run) elle sınırlanmalı.
- Silah/tutuş (grip) katmanları klip altında kalır; el konumu klibe uymaz.
- Sadece Walk/Idle/Run; saldırı klipleri (Sword_Slash) hazır ama oyun duruma bağlı değil.

## V1-03 için
1. Klibi duruma bağla (`P.spd` → Idle/Walk/Run karışımı, geçişte slerp harmanı) ve döngü hızını yürüme hızına eşle.
2. Kalça ötelemesi + ayak kilidi (IK-lite) ile kayma giderme.
3. Dirsek/diz eksen sınırı, omuz kapama; `Sword_Slash` → `swing` eşlemesi; klip + prosedürel harman ağırlığı.
4. Düşman rig'leri (`hum`, `skel`) için aynı JSON'u parça alt kümesiyle çal.
