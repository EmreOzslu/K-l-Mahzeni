#!/usr/bin/env python3
"""Kül Mahzeni derleyicisi.

src/js/NN_*.js modüllerini ada göre sıralı birleştirir, src/style.css ile
src/template.html içine yerleştirir, three.js r128 betiklerini vendor/ klasöründen
satır içine gömer ve depo kökündeki index.html'i (çevrimdışı tek dosya) üretir.

Kullanım:
  python3 tools/build.py            # index.html üret
  python3 tools/build.py --check    # ayrıca JS sözdizimini node ile denetle
  python3 tools/build.py --verify   # üretmeden, mevcut index.html güncel mi bak
"""
import glob, os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, VENDOR, OUT = (os.path.join(ROOT, p) for p in ('src', 'vendor/three-r128', 'index.html'))


def read(p):
    with open(p, encoding='utf-8') as f:
        return f.read()


def modules():
    return sorted(glob.glob(os.path.join(SRC, 'js', '[0-9]*.js')), key=os.path.basename)


def vendor_script(m):
    url = m.group(1)
    rel = 'build/three.min.js' if url.endswith('three.min.js') else url.split('three@0.128.0/')[1]
    return '<script>' + read(os.path.join(VENDOR, rel)).replace('</script', '<\\/script') + '</script>'


def build():
    js = '\n'.join(read(f) for f in modules())
    html = read(os.path.join(SRC, 'template.html')).replace('/*CSS*/', read(os.path.join(SRC, 'style.css'))).replace('/*JS*/', js)
    html = re.sub(r'<script src="([^"]+)"[^>]*></script>', vendor_script, html)
    if 'src="https' in html:
        sys.exit('hata: gömülmemiş harici betik kaldı')
    return js, html


def changelog():
    """docs/CHANGELOG.md'yi oyun içi sürüm notlarından (27_v103.js) üretir: tek kaynak."""
    import html as H
    src = read(os.path.join(SRC, 'js', '27_v103.js'))
    out = ['# Sürüm Notları', '', 'Bu dosya `tools/build.py` tarafından `src/js/27_v103.js` içindeki oyun içi notlardan üretilir; elle düzenleme. Daha eskisi git geçmişinde.', '']
    for t, ul in re.findall(r'<div class="s">(.*?)</div>\s*<ul>(.*?)</ul>', src, re.S):
        out += ['## ' + H.unescape(re.sub('<[^>]+>', '', t)).strip(), '']
        for li in re.findall(r'<li>(.*?)</li>', ul, re.S):
            li = re.sub(r'<b>(.*?)</b>', r'**\1**', li).replace("\\'", "'")
            out.append('- ' + H.unescape(re.sub('<[^>]+>', '', li)).strip())
        out.append('')
    with open(os.path.join(ROOT, 'docs', 'CHANGELOG.md'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(out))


def check(js):
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as t:
        t.write('(function(){' + js + '})();')
    try:
        subprocess.run(['node', '--check', t.name], check=True)
    finally:
        os.unlink(t.name)


def main():
    js, html = build()
    if '--verify' in sys.argv:
        same = os.path.exists(OUT) and read(OUT) == html
        print('index.html güncel' if same else 'index.html kaynakla uyuşmuyor: python3 tools/build.py çalıştır')
        sys.exit(0 if same else 1)
    if '--check' in sys.argv:
        check(js)
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write(html)
    changelog()
    print(f'index.html · {len(html)/1e6:.1f} MB · {len(modules())} modül')


if __name__ == '__main__':
    main()
