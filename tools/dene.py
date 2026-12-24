#!/usr/bin/env python3
"""dene · yalnız değişikliğin dokunduğu testler, paralel, tek ekran sonuç.

  python3 tools/dene.py                  origin/main'e göre değişen dosyalar + kaydedilmemiş işler
  python3 tools/dene.py DOSYA…           verilen dosyaların testleri
  python3 tools/dene.py --liste          çalıştırmadan listele
  python3 tools/dene.py --web            tarayıcılı testler de (ikişer ikişer, dakikalar sürer)
  python3 tools/dene.py --hepsi          tarayıcısız bütün .cjs testleri (~3 dk)

Derlemeyi (build.py --check) ve ortak kritik regresyonu kendisi koşar. Kırmızı test ana dalda da kırmızıysa "eskiden kırmızı" yazar
ve çıkış kodunu bozmaz. Zaman aşımı kırmızıdır. Tarayıcılı testler atlandıysa adıyla söyler. Teslim kapılarının (qa, perf, hud) yerini tutmaz.
Tam günlük: qa_out/dene/<test>.log"""
import concurrent.futures as F, glob, os, re, shutil, subprocess, sys, tempfile, time
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOG = os.path.join(ROOT, 'qa_out', 'dene')
SURE, SURE_WEB, EN_COK = 90, 420, 24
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


def kos(t, kok=ROOT, web=False):
    c = [sys.executable] if t.endswith('.py') else ['node', '--expose-gc']
    s = time.time(); y = os.path.join(LOG, os.path.basename(t) + ('' if kok == ROOT else '.ana') + '.log')
    e = dict(os.environ); e.setdefault('KM_CHROMIUM', '/opt/pw-browsers/chromium')
    with open(y, 'w') as f:
        p = subprocess.Popen(c + [t], cwd=kok, stdout=f, stderr=subprocess.STDOUT, env=e, start_new_session=True)
        try: r = p.wait(SURE_WEB if web else SURE)
        except subprocess.TimeoutExpired: os.killpg(p.pid, 9); p.wait(); r = 124
    return t, r, time.time() - s, y


def neden(y, r):
    if r == 124: return 'zaman aşımı'
    s = open(y, errors='replace').read()
    m = re.search(r'^(?:\s*\w*Error\b.*|.*\bError: .*|.*✘.*|not ok.*)$', s, re.M)
    return (m.group().strip() if m else (s.strip().split('\n') or [''])[-1])[:130]


def havuz(L, n, **k):
    with F.ThreadPoolExecutor(n) as x: return list(x.map(lambda t: kos(t, **k), L))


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
    R = havuz(N, min(4, os.cpu_count() or 2))
    if '--web' in a: R += havuz(W, 2, web=True)
    K = [x for x in R if x[1]]
    if K:   # kırmızı benden mi? aynı testi ana daldaki temiz kopyada koş
        tmp = tempfile.mkdtemp(); A = os.path.join(tmp, 'a')
        try:
            taban = git('merge-base', 'HEAD', 'origin/main').strip() or 'HEAD'; git('worktree', 'add', '-q', '--detach', A, taban)
            for t, r, s, y in K:
                e = None
                if os.path.exists(os.path.join(A, t)): e = kos(t, A, T[t][1])[1]
                eski = bool(e); kotu += not eski
                print(f"{'· eskiden kırmızı' if eski else '✘'} {os.path.basename(t)} · {neden(y, r)}")
        finally:
            git('worktree', 'remove', '--force', A); shutil.rmtree(tmp, ignore_errors=True)
    print(f'{len(R) - len(K)}/{len(R)} yeşil · {time.time() - t0:.0f} sn')
    if artan: print(f'sınır {EN_COK}: koşulmayan {len(artan)} hızlı test var (--liste ile gör, --hepsi ile koş)')
    if W and '--web' not in a: print('koşulmadı (--web): ' + ', '.join(os.path.basename(t) for t in W[:6]) + (f' +{len(W) - 6}' if len(W) > 6 else ''))
    return 1 if kotu else 0


if __name__ == '__main__':
    if '-h' in sys.argv or '--help' in sys.argv: print(__doc__)
    else: sys.exit(main(sys.argv[1:]))
