"""Kaynak haritası: derleyici, kx.py, hooks.py ve css_audit.py aynı sırayı kullanır.

JS yükleme sırası:
  1) src/js/<alan>/NN_ad.js eski modüller, DOSYA ADINA göre (alfabetik); alan klasörü sırayı etkilemez
                            alanlar: cekirdek oynanis dunya gorsel arayuz ses ag paket veri (src/js/README.md)
  2) src/js/x/NN_ad.js      yeni modüller, NN (sonek) sayısına göre; her zaman eskilerden sonra yüklenir
Yeni modül `python3 tools/plan.py sonek <ad>` ile ayrılan numarayla x/ altına açılır; böylece dosya adı sıralaması
için "99zzzzzzzz_" gibi sonsuz uzayan önekler gerekmez ve iki oturum aynı adı seçemez.

CSS sırası: src/style.css, sonra src/css/*.css (dosya adına göre). Yeni stil src/css/<NN>_<ad>.css dosyasına yazılır,
style.css'e eklenmez (aynı dosyanın sonuna iki oturum ekleyince her seferinde çakışma çıkıyordu).
"""
import glob, os, re


def _x(p):
    return os.sep + 'x' + os.sep in p


def js_modules(root):
    # alan klasörleri (cekirdek/, oynanis/, …) yalnız düzen içindir: sıra her zaman DOSYA ADINA göre
    legacy = sorted((p for p in glob.glob(os.path.join(root, 'src', 'js', '**', '[0-9]*.js'), recursive=True) if not _x(p)), key=os.path.basename)
    new = glob.glob(os.path.join(root, 'src', 'js', 'x', '**', '[0-9]*.js'), recursive=True)
    new.sort(key=lambda p: (int(re.match(r'\d+', os.path.basename(p)).group()), os.path.basename(p)))
    return legacy + new


def is_new(path):
    return _x(path)


def find(root, name):
    """Modülün yolunu dosya adından bulur (alan klasörü fark etmez): find(ROOT, '27_v103.js')."""
    for p in js_modules(root):
        if os.path.basename(p) == name:
            return p
    raise FileNotFoundError(name)


def css_files(root):
    base = os.path.join(root, 'src', 'style.css')
    return [base] + sorted(glob.glob(os.path.join(root, 'src', 'css', '*.css')), key=os.path.basename)
