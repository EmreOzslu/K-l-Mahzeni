# Meshy ile ciddi (Diablo/PoE) kahraman · Kül Şövalyesi ilk örnek

Hedef: prosedürel torna kahramanın yerine yaratma ekranında (ilk adım), sonra oyunda gerçekçi oranlı, pişmiş dokulu, rigli kahraman.
Akış: **konsept görsel → Meshy (Image to 3D) → Meshy Auto-Rig → `tools/meshy.py isle` (Blender) → `tools/vitrin.py` (oyunda önce/sonra) → onay → oyuna bağlama.**

## 1 · Sanat yönü (her sınıf için aynı kurallar)
- **Oran:** gerçekçi, 7,5 baş boyu. Chibi, iri kafa ve oyuncak hissi yok.
- **Malzeme:** yıpranmış ve kirli. Kurum, is, çizik, ezik, eskimiş pirinç kenarlar; kumaşta püskül ve yırtık etek.
- **Renk:** düşük doygunluk. Kül grisi, kurum siyahı ve yağlı deri kahvesi taban renkleri. Kor turuncusu ve sınıf rengi yalnız vurgu olarak kullanılır.
- **Siluet:** uzaktan tanınmalı. Şövalye için bunlar: büyük kat kat omuzluk, kapalı miğfer üstünde kısa kızıl at kılı tepelik, dize inen kızıl tabard.
- **Poz:** A-pozu (kollar 45°, avuçlar açık ve boş, parmaklar ayrı). Elde silah ve kalkan yok; silah sistemi elde ayrı takılıyor (`setWeapon`).
- **Pelerin:** kolları ve bacakları örtmesin. Rigde uzuvlara yapışır; gerekirse sonra ayrı bir ağ olarak eklenir.

## 2 · Konsept görsel (önce bunu üret; Image to 3D tarif yazmaktan çok daha iyi sonuç verir)
Meshy Text to Image, Midjourney, ChatGPT ya da Gemini ile üretilebilir. Kare biçim, düz koyu gri fon, tam boy, önden görünüm:
```
Full body character concept, front view, A-pose, arms 45 degrees, empty open hands, neutral plain dark grey background,
grim dark fantasy "Ash Knight", realistic human proportions, blackened battle-worn full plate armor with ash-grey patina,
soot stains, dents and scratches, faint ember-orange glow seeping through cracks in the breastplate, riveted chainmail at
elbows and knees, heavy layered pauldrons with worn brass rims, dark oiled leather straps and belt, tattered deep blood-red
wool tabard to the knees with frayed hem, closed great helm with narrow eye slit and short red horsehair crest,
Diablo IV and Path of Exile 2 art style, painterly realistic, highly detailed, even studio lighting, no weapon, no shield,
no cape, no text
```
Olumsuz tarif (araç destekliyorsa): `cartoon, chibi, anime, cute, big head, toy, weapon, sword, shield, cape, cloak, cropped, multiple views, text, watermark`

İsteğe bağlı **miğfersiz kafa** (oyunda miğfer kapatılabiliyor: `eqHelm`):
`... same knight without helmet: weathered man in his forties, short dark hair with grey, short beard, scar across left eyebrow, tired stern eyes, soot on face ...`

## 3 · Meshy ayarları
**Image to 3D (önerilen):**
- Görsel: yukarıdaki konsept.
- Model: en yeni sürüm (Meshy 5 / 6 ya da "latest").
- Topoloji: **Triangle**. Hedef poligon **30 000**; mobil bütçesine (15 000) biz indiriyoruz, yüksekten inmek daha temiz sonuç verir.
- **Symmetry: On**, **Pose: A-pose**.
- Doku: açık, **PBR açık** (metal, pürüzlülük ve normal haritaları gelir).
- Texture prompt:
  `blackened steel with ash grey patina, soot, scratches, worn brass trims, dark oiled leather, deep blood red wool tabard with frayed hem, faint ember orange glow in breastplate cracks`

**Text to 3D (görsel yoksa):** tarif ve olumsuz tarif `tools/meshy.py` içindeki `TARIF['sovalye']` ve `NEG` alanlarında. Sanat stili Realistic seçilmeli. Önce önizleme (Preview), sonra Refine; Refine'da PBR açık olmalı.

**Rig:** Meshy'nin **Animate / Auto-Rig** adımında insansı (humanoid) seçilir, boy 1,8 m girilir. Kütüphaneden önerilen klipler: Idle, Walk, Run, 1H attack (slash), Hit, Death, Cast. Dışa aktarım **GLB** ile yapılır, rigli model ve klipler aynı dosyada ya da ayrı ayrı olabilir.

**Lisans:** Meshy'nin güncel kullanım şartlarına bakılmalı. Hatırladığım kadarıyla ücretsiz planda üretilen içerik CC BY 4.0 (atıf zorunlu), ücretli planda kullanıcıya ait; bu doğrulanmadı. Ticari yayın için ücretli plan güvenli taraftır. Bağlamadan önce `assets/CREDITS.md` içine satır eklenir.

## 4 · Bizim tarafımız (komutlar)
```
# bir kez: Blender'ın Python modülü
python3 -m venv ~/.kmbpy && ~/.kmbpy/bin/pip install bpy==5.3.1

# Meshy'den inen GLB'yi oyuna hazırla → assets/hero/sovalye.glb
python3 tools/meshy.py isle ~/Downloads/ash_knight_rigged.glb --sinif sovalye            # rigliyse iskelet ve klipler korunur
python3 tools/meshy.py isle ash_knight.glb --sinif sovalye --rigsiz                         # rigsizse bizim iskelet + otomatik ağırlık + rölanti
#   seçenekler: --ucgen 15000 --doku 1024 --boy 1.8 --dondur 180 (model arkasını dönüyorsa)

# oyunda önce/sonra + yakın çekim (kod değiştirmez) → qa_out/vitrin/karsilastirma.png
python3 tools/vitrin.py sovalye=assets/hero/sovalye.glb [--klip Idle]
```
API ile (ücretli Meshy planı; `api.meshy.ai` ve `assets.meshy.ai` ağ izni + anahtar gerekir):
```
python3 tools/meshy.py uret sovalye --resim konsept.png     # resimden 3D + PBR → qa_out/meshy/sovalye_ham.glb
python3 tools/meshy.py rig <görev_id>                         # otomatik rig + yürü/koş klipleri
python3 tools/meshy.py kutuphane --ara attack                  # klip kimlikleri
python3 tools/meshy.py anim <rig_görev_id> 12,34,56           # kütüphaneden klipler (tek dosyada)
```
API alanları docs.meshy.ai ile doğrulandı (2026-12-11). **API ücretsiz planda çalışmaz (402)**; ücretsiz planda web arayüzünden üretip GLB'yi indirmek yeterli.
`python3 tools/meshy.py kutuphane --ara slash` animasyon kütüphanesindeki `action_id`'leri listeler.

## 5 · Bütçe ve oyuna bağlama (onaydan sonra)
- **Kahraman bütçesi:** ≤ 15 000 üçgen, 1 malzeme ya da 1 atlas, doku 1024 webp (renk, normal, metal/pürüzlülük). GLB ≤ 1,5 MB (kliplerle ≤ 3 MB).
- **Aşama 1, yaratma ekranı ve kasaba vitrini:** `vitrin.py`'deki takma mantığı bir modüle taşınır (`plan.py sonek kahraman_glb`). FPS'e etkisi yalnız o ekranda olur.
- **Aşama 2, oyun içi:** prosedürel rig (`buildRig`) gövde kemiği olarak kalır; GLB iskeleti bu kemiklere eşlenir. Eşleme `tools/retarget.py`'deki `MAP` tablosuyla yapılır (`Hips`→hips, `UpperArm`→arm …). Ya da kliplerin kendisi oynatılır. Silah `hand.R` kemiğine takılır, zırh renkleri `CLOAKS` ile pelerin/tabard malzemesine yansır.
- **Kapılar:** `perf.py` (kasaba + `--war`), `beden.py --kapi`, `lisans.py`, `gorsel.py --ref`.

## 6 · Sıradaki sınıflar (aynı kurallarla, kısa tarifler)
- **Fırtına Cadısı:** koyu lacivert ağır yünlü cübbe, gümüş işleme, derin kukuleta, gümüş saç, turkuaz şimşek izi gibi damar dövmeleri.
- **Gölge Avcısı:** yağlı deri zırh, koyu yeşil yırtık kukuleta, yüz maskesi, sırtta ok kılıfı, kemer çantaları.
- **Kan Rahibi:** koyu bordo cübbe, omuzda kemik kafes ve kafatası, kanlı sargılar, solgun ten.
- **Demir Arbaletçi:** kapitone gambeson, demir omuzluk, kepçe miğfer, çapraz barut fişekliği.

## Ücretsiz yol (uygulandı, 2026-12-11): Blender + MakeHuman CC0
Ücretli Meshy yerine Kül Şövalyesi tamamen bedava araçlarla üretildi:
- **Gövde:** `tools/blender/mh.py` MakeHuman/MPFB2 CC0 veri dosyalarını (base.obj, hedefler, game_engine iskeleti + ağırlıklar) kod çalıştırmadan okur → gerçekçi, rigli erkek (1.82 m).
- **Zırh:** `tools/blender/sovalye.py` gövdeden kabuk alıp düzlemlerle temiz keser (göğüs, 4 katlı omuzluk, lameller, dirsek/diz, baldır, çizme), pirinç kenar + perçin, zincir zırh, kor çatlaklı göğüs, büyük miğfer + at kılı, tabard arması, pelerin, kemer muskası, miğferde kor gözler; parmaklar kabza tutar biçimde kıvrık.
- **Pişirme:** ~210K üçgen → 26K üçgen; renk/normal/ORM/ışıma dokuları 2048. Çıktı `assets/hero/sovalye.glb` (sıkıştırma sonraya: meshopt + doku küçültme).
- **Oyunda:** `src/js/x/170_sovalye.js` GLB iskeletini prosedürel rig'e bağlar (animasyonlar aynen), silah/kalkan GLB eline taşınır. Kapatma `SET.kg170=false`.
- Diğer sınıflar aynı betikle: malzeme/parça listesi değiştirilerek.
