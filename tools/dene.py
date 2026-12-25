#!/usr/bin/env python3
"""dene · yalnız değişikliğin dokunduğu testler, paralel, tek ekran sonuç.

  python3 tools/dene.py                  origin/main'e göre değişen dosyalar + kaydedilmemiş işler
  python3 tools/dene.py DOSYA…           verilen dosyaların testleri
  python3 tools/dene.py --liste          çalıştırmadan listele
  python3 tools/dene.py --web            tarayıcılı testler de (ikişer ikişer, dakikalar sürer)
  python3 tools/dene.py --hepsi          tarayıcısız bütün .cjs testleri (~3 dk)

Derlemeyi (build.py --check) ve ortak kritik regresyonu kendisi koşar. Kırmızı test ana dalda da kırmızıysa "eskiden kırmızı" yazar
ve çıkış kodunu bozmaz. Ana dalın sonucu commit başına bir kez ölçülür (qa_out/dene/ana.json).
Kırmızı test bir kez daha tek başına koşar: geçerse "kararsız" (makine yükü) diye yazılır, yeşil sayılmaz ama çıkış kodunu bozmaz. Zaman aşımı kırmızıdır. Tarayıcılı testler atlandıysa adıyla söyler. Teslim kapılarının (qa, perf, hud) yerini tutmaz.
Tam günlük: qa_out/dene/<test>.log"""
import concurrent.futures as F, glob, json, os, re, shutil, subprocess, sys, tempfile, time
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOG = os.path.join(ROOT, 'qa_out', 'dene')
SURE, SURE_WEB, EN_COK = 90, 420, 24
ISCI = min(4, os.cpu_count() or 2)
_T = None


def git(*a):
    return subprocess.run(['git', '-C', ROOT, *a], capture_output=True, text=True).stdout


def testler():
    """test yolu → (metni, tarayıcı ister mi)"""
    global _T
    if _T is None:
        _T = {}
        for p in glob.glob(os.path.join(ROOT, 'tools', 'tests', '*.*')):
            if p.endswith(('.cjs', '.mjs', '.py')):
                s = open(p, encoding='utf-8', errors='replace').read()
                _T[os.path.relpath(p, ROOT)] = (s, bool(re.search(r'playwright|chromium|puppeteer|KM_CHROM', s)))
    return _T


def ilgili(D):
    """Dosyayı adıyla okuyan ya da adında aynı modül numarasını taşıyan testler; önce en az dosyaya bakan (en özel) test."""
    P = []
    for d in D:
        b = os.path.basename(d); no = re.match(r'(\d{3,4})_', b)
        for t, (s, w) in testler().items():
            if d == t: P.append((-1, t)); continue
            if not d.startswith(('src/', 'tools/', 'ops/')): continue
            n = b in s or (no and re.search(r'(?<!\d)' + no.group(1) + r'(?!\d)', os.path.basename(t)))
            if n: P.append((len(set(re.findall(r'\w+\.js\b', s))), t))
    return list(dict.fromkeys(t for _, t in sorted(P)))


def degisen():
    k = git('merge-base', 'HEAD', 'origin/main').strip() or 'HEAD'
    L = git('diff', '--name-only', '--diff-filter=d', k).split('\n') + git('ls-files', '--others', '--exclude-standard').split('\n')
    return [x for x in dict.fromkeys(L) if x and x != 'index.html' and not x.startswith('docs/')]


def sureler(yaz=None):
    """test → son süre (sn): uzun testler önce başlar, havuzun sonunda tek uzun test beklenmez."""
    y = os.path.join(LOG, 'sure.json')
    try: D = json.load(open(y))
    except (OSError, ValueError): D = {}
    if yaz: D.update(yaz); json.dump(D, open(y, 'w'), indent=0, sort_keys=True)
    return D


def anadal(K, T):
    """Kırmızı testlerin ana daldaki sonucu: {test: kırmızı mı}. Aynı commit için saklanır, eksikler paralel koşar."""
    taban = git('merge-base', 'HEAD', 'origin/main').strip() or git('rev-parse', 'HEAD').strip()
    y = os.path.join(LOG, 'ana.json')
    try: D = json.load(open(y))
    except (OSError, ValueError): D = {}
    R = D.get('testler', {}) if D.get('taban') == taban else {}
    eksik = [t for t in K if t not in R]
    if eksik:
        tmp = tempfile.mkdtemp(); A = os.path.join(tmp, 'a')
        try:
            git('worktree', 'add', '-q', '--detach', A, taban)
            var = [t for t in eksik if os.path.exists(os.path.join(A, t))]
            R.update({t: False for t in eksik if t not in var})
            R.update({x[0]: bool(x[1]) for x in havuz([t for t in var if not T[t][1]], ISCI, kok=A)})
            R.update({x[0]: bool(x[1]) for x in havuz([t for t in var if T[t][1]], 2, kok=A, web=True)})
        finally:
            git('worktree', 'remove', '--force', A); shutil.rmtree(tmp, ignore_errors=True)
        json.dump({'taban': taban, 'testler': R}, open(y, 'w'), indent=0)
    return R


def parcala(L, kok=ROOT):
    """Başında "// parca: N" yazan test, N bağımsız dilim olarak koşar ("test.cjs@0/3" → argüman 0/3)."""
    R = []
    for t in L:
        m = re.search(r'^// parca: (\d+)', open(os.path.join(kok, t), errors='replace').read(400), re.M) if t.endswith('.cjs') else None
        R += [f'{t}@{i}/{m[1]}' for i in range(int(m[1]))] if m else [t]
    return R


def kos(tp, kok=ROOT, web=False, kat=1):
    t, _, p = tp.partition('@')
    c = [sys.executable] if t.endswith('.py') else ['node', '--expose-gc']
    s = time.time(); y = os.path.join(LOG, os.path.basename(t) + p.replace('/', '-') + ('' if kok == ROOT else '.ana') + '.log')
    e = dict(os.environ); e.setdefault('KM_CHROMIUM', '/opt/pw-browsers/chromium')
    with open(y, 'w') as f:
        w = subprocess.Popen(c + [t] + ([p] if p else []), cwd=kok, stdout=f, stderr=subprocess.STDOUT, env=e, start_new_session=True)
        try: r = w.wait((SURE_WEB if web else SURE) * kat)
        except subprocess.TimeoutExpired: os.killpg(w.pid, 9); w.wait(); r = 124
    return tp, r, time.time() - s, y


def neden(y, r):
    if r == 124: return 'zaman aşımı'
    s = open(y, errors='replace').read()
    m = re.search(r'^(?:\s*\w*Error\b.*|.*\bError: .*|.*✘.*|not ok.*)$', s, re.M)
    return (m.group().strip() if m else (s.strip().split('\n') or [''])[-1])[:130]


def havuz(L, n, **k):
    D = sureler(); L = sorted(parcala(L, k.get('kok', ROOT)), key=lambda t: -D.get(t, 0))
    with F.ThreadPoolExecutor(n) as x: R = list(x.map(lambda t: kos(t, **k), L))
    if k.get('kok', ROOT) == ROOT: sureler({t: round(s, 1) for t, r, s, y in R if r != 124})
    B = {}   # dilimleri tek sonuçta birleştir: biri kırmızıysa test kırmızı, süre toplam, günlük kırmızı olanınki
    for tp, r, s, y in R:
        t = tp.partition('@')[0]; o = B.get(t)
        B[t] = (t, r, s, y) if o is None else (t, o[1] or r, o[2] + s, o[3] if o[1] else y)
    return list(B.values())


def main(a):
    os.makedirs(LOG, exist_ok=True); t0 = time.time()
    D = [os.path.relpath(os.path.abspath(x), ROOT) for x in a if not x.startswith('--')] or degisen()
    T = testler(); L = [t for t in T if t.endswith('.cjs')] if '--hepsi' in a else ilgili(D)
    N, W = [t for t in L if not T[t][1]], [t for t in L if T[t][1]]
    artan = [] if '--hepsi' in a else N[EN_COK:]; N = N if '--hepsi' in a else N[:EN_COK]
    print(f'{len(D)} değişen dosya · {len(N)} hızlı test · {len(W)} tarayıcılı test')
    if '--liste' in a: print('\n'.join(N + ['[web] ' + t for t in W])); return 0
    kr = 'tools/tests/critical_regression.cjs'; src = any(d.startswith(('src/', 'vendor/', 'tools/build.py')) for d in D)
    kotu = 0
    if src:
        b = subprocess.run([sys.executable, 'tools/build.py', '--verify', '--check'], cwd=ROOT, capture_output=True, text=True)
        if b.returncode: kotu += 1; print('✘ derleme: ' + (b.stdout + b.stderr).strip()[-300:])
        if kr not in N: N.insert(0, kr)
    R = havuz(N, ISCI)
    if '--web' in a: R += havuz(W, 2, web=True)
    K = [x for x in R if x[1]]
    if K:   # kırmızı benden mi? ana dalda da kırmızıysa eski; değilse tek başına bir kez daha koş (yük altında zaman aşımı olmasın)
        tekrar = {x[0]: havuz([x[0]], ISCI, web=T[x[0]][1], kat=2)[0] for x in K}   # süre iki kat: yavaş makinede zaman aşımı kusur sayılmasın
        E = anadal([x for x in tekrar if tekrar[x][1]], T)
        for t, r, sn, y in K:
            ad = os.path.basename(t)
            if tekrar[t][1] == 0: print(f'~ kararsız {ad} · yük altında kırmızı, tek başına yeşil')
            elif E.get(t): print(f'· eskiden kırmızı {ad} · {neden(tekrar[t][3], tekrar[t][1])}')
            else: kotu += 1; print(f'✘ {ad} · {neden(tekrar[t][3], tekrar[t][1])}')
    print(f'{len(R) - len(K)}/{len(R)} yeşil · {time.time() - t0:.0f} sn')
    if artan: print(f'sınır {EN_COK}: koşulmayan {len(artan)} hızlı test var (--liste ile gör, --hepsi ile koş)')
    if W and '--web' not in a: print('koşulmadı (--web): ' + ', '.join(os.path.basename(t) for t in W[:6]) + (f' +{len(W) - 6}' if len(W) > 6 else ''))
    return 1 if kotu else 0


if __name__ == '__main__':
    if '-h' in sys.argv or '--help' in sys.argv: print(__doc__)
    else: sys.exit(main(sys.argv[1:]))
