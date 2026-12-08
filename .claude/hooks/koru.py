#!/usr/bin/env python3
"""Kül Mahzeni koruma kancası (PreToolUse). Çıkış 2 = işlem durur, stderr Claude'a gider.
Engeller: üretilmiş/gömülü dev dosyaları okuma-düzenleme, docs/oto elle düzenleme, yeni 99z… modül."""
import json, os, re, sys

VERI = {'01b_samples.js', '01c_eleven.js', '03b_vfxtex.js', '09a_hudimg.js', '49z_s1img.js', '58_sfx2.js',
        '59_music.js', '59b_bossmusic.js', '41_thyra.js'}   # dosya adı: hangi klasörde olursa olsun
URETILEN = {'index.html', 'editor/index.html'}

def rel(p):
    if not p: return ''
    root = os.environ.get('CLAUDE_PROJECT_DIR') or os.getcwd()
    p = os.path.normpath(os.path.join(root, p))
    return os.path.relpath(p, root).replace(os.sep, '/')

def dur(m):
    print('koru: ' + m, file=sys.stderr); sys.exit(2)

try: os.chdir(os.environ.get('CLAUDE_PROJECT_DIR') or '.')
except Exception: pass
try: d = json.load(sys.stdin)
except Exception: sys.exit(0)
t, i = d.get('tool_name', ''), d.get('tool_input') or {}

if t in ('Read', 'Edit', 'Write', 'MultiEdit', 'NotebookEdit'):
    f = rel(i.get('file_path') or i.get('notebook_path'))
    if f in URETILEN:
        dur(f + ' derleme çıktısıdır (5 MB): okunmaz, elle düzenlenmez. Kaynak src/, derleme tools/build.py. Arama: python3 tools/kx.py')
    if f.startswith('src/js/') and os.path.basename(f) in VERI:
        dur(f + ' gömülü veri modülüdür (MB\'larca base64, tek satır): okunmaz, düzenlenmez.')
    if f == 'docs/oto/CHANGELOG.md' or (t != 'Read' and f.startswith('docs/oto/') and f != 'docs/oto/EKONOMI.md'):
        dur(f + ' araçların ürettiği dosyadır; elle yazılmaz, okunmaz (CHANGELOG).')
    if t == 'Read' and f.startswith('src/js/') and f.endswith('.js') and not i.get('limit') and os.path.getsize(f) > 40000 if os.path.exists(f) else False:
        dur(f + ' satırları çok uzun: tüm dosyayı okuma. python3 tools/kx.py d AD / g desen -f dosya / s dosya:satır@ofset kullan (ya da Read limit ver).')
    if t == 'Write' and re.match(r'src/js/(\w+/)?99z', f) and not os.path.exists(f):
        dur('yeni 99z… modülü açılmaz. python3 tools/plan.py sonek <ad> → src/js/x/<NN>_<ad>.js')
    if t == 'Write' and f.startswith('src/css/') and os.path.basename(f) == 'style.css':
        dur('style.css\'e eklenmez; yeni stil src/css/<NN>_<ad>.css')

elif t == 'Bash':
    c = i.get('command', '')
    hedef = '|'.join(re.escape(x) for x in sorted(URETILEN | {'docs/oto/CHANGELOG.md'}, key=len, reverse=True))
    veri = '|'.join(re.escape(x) for x in sorted(VERI))
    satirlar, son = [], None
    for ln in c.split('\n'):   # heredoc gövdesi komut değildir (yazılan metin)
        if son is not None:
            if ln.strip() == son: son = None
            continue
        satirlar.append(ln)
        m = re.search(r"<<-?\s*['\"]?(\w+)['\"]?", ln)
        if m: son = m.group(1)
    okur = re.compile(r'\b(cat|less|more|head|tail|sed|awk|grep|rg|nl|bat|vim?|nano)\b.*?((?<![\w/])(\./)?(' + hedef + r')\b|(?<![\w])(' + veri + r')\b)')
    for parca in re.split(r'[|;&\n]', '\n'.join(satirlar)):
        if re.match(r'\s*cat\s*>', parca): continue   # cat > dosya: yazma
        if re.match(r'\s*(python3?|printf|echo)\b', parca):   # metin argümanı okuma değildir
            parca = re.sub(r"""(['"]).*?\1""", '', parca)
        if okur.search(parca):
            dur('bu komut dev/üretilmiş bir dosyayı okuyor. Arama: python3 tools/kx.py g \'desen\' (veri modülleri zaten dışarıda).')
    if re.search(r'git\s+push\b[^;&|]*\s(-f|--force)(\s|$)', c):
        dur('zorla push yok; çakışmada tools/sync.sh.')
sys.exit(0)
