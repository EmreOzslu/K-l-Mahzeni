# P8 — Python araç doğruluğu (Ruff)

Kaynak `afd9846eff5f4564b2a0d6a2ca09cd4c09c8eeaa`. Resmi Ruff 0.13.2 Linux x86_64 arşivi resmi SHA-256 ile doğrulandı. Bütün Git-izli `tools/**/*.py` dosyaları (739) `--isolated --no-cache --target-version py312 --select F821,F822,F823,F811,E9` ile tarandı. Biçimlendirme/auto-fix uygulanmadı. CPython AST 739/739 parse başarılı. Mevcut Ruff bulguları: 3447 / 34 dosya (3442 F821; 4 F811; 1 Ruff parser uyumsuzluğu, CPython parse başarılı). Mevcut baseline ile yeni bulgu 0.

Sınıflandırma (tamamı gerçek hata olarak gösterilmez): 3174 Blender ortak ortam/exec kompozisyonu (19 dosya); 260 exec-composed browser fixture (2 dosya); 8 eski Blender çizme rutininde ilk dilim için mevcut nokta aralığına dayalı `or sl` fallback (doğal Blender doğrulaması yok); 5 başka tekil bulgu. Bu dosyaları körlemesine suppression/white-list yapmıyoruz. Yeni eklenen aynı tipte bulgular da regresyon gate'inden geçmelidir. `assets_ktx2_browser.py` Ruff soft-keyword `;match=` uyumsuzluğu gerçek Python syntax hatası değildir ve P7 claim alanına dokunulmadı. `game_kosudonus417.py` kontrol koşusu mevcut sırada adaydan önce çalışır; değişiklik yapılmadı.

Dar düzeltmeler (ayrı aday): `mocap_crouch347.py` ve `mocap_elden_alma380.py` ikinci aynı Slerp import'unu kaldırır; `deneyim.py` önceden `globals()` ile yazılan ONERI değerini aynı guard altında `globals()['ONERI']` olarak okur. Ruff seçili kurallar 3 dosya temiz. Gerçek kodun SciPy interpolasyon bloğu 50 synthetic fixture'da bit-identical; gerçek rapor fonksiyonu (ONERI yok/boş/dolu) 4 fixture'da çıktı dosyaları, stdout ve dönüş değeri byte-identical. Tam Blender/Playwright testinin yerine geçmez.

```sh
KM_RUFF_BIN=/path/to/verified/ruff python3 tools/repo_excellence/test_python_correctness_gate.py
python3 tools/repo_excellence/python_correctness_gate.py --root . --ruff /path/to/verified/ruff --base afd9846 --gate --out /tmp/python-correctness.json
# A/B doğrulaması için ayrı eski ve yeni checkout gereklidir; test yalnız gerçek sayısal ve rapor fonksiyon bloklarını çalıştırır.
python3 tools/repo_excellence/test_python_safe_corrections.py --old /path/to/old --new /path/to/new
```

8/8 Ruff gate fixture başarılı: exact version, parse, undefined name, tekrar, satır kaydırma, düzeltme, gerçek Git baseline ve unsafe path reddi. Yalnız _yeni_ fingerprint/adet gate'i bloklar. Ham mesaj/değer veya tam kaynak satırları rapora çıkmaz. Eski dosya/adet/rule konumları izlenir; repo geçmişine geniş yazma yoktur.

Lisans metadata ek araştırması: P5 envanterinde label eksik 20 exact
dependency-version kaydı; 14 resmi registry metadata erişimi (3 Google
AndroidX Maven POM Apache 2.0, 9 PyPI explicit/classifier/legacy text,
2 npm metadata'da license field yok); 6 erişim hatası unresolved.
license_metadata_verified_P8.json yalnız resmi metadata, hukuki lisans,
tam dependency graph veya bakım güvence iddiası değil. Yeni TypeScript
5.9.3 dev lock için gerçek npm audit tüm severity 0.

Root integration actual current game-independent tools gate: 751 Python
tracked candidate files, raw 3444 findings/31 files vs 3447/34 original,
3 safe corrections verified with real numeric and report parity.
New findings 0. Intentional dynamic Blender/exec globals and parser
candidate are not hidden or automatically changed.
