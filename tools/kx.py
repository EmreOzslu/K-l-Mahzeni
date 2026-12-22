#!/usr/bin/env python3
"""kx · ajanlar için ucuz kod gezgini (token tasarrufu).

Kaynak satırları çok uzun (1600+ satır >2000 karakter), düz grep tüm satırı basar.
Bu araç yalnız eşleşmenin çevresini, dosya:satır ile verir; veri dosyalarını (ses/görsel base64) atlar.

  kx.py --kisa {g,d,s,m} ...                         dar arama; çıktı en çok 2400 karakter
  kx.py plan                                        tek sayfa plan: durum, sıradaki iş, bekleyen hatalar (docs/PLAN.md)
  kx.py g  DESEN [-w 80] [-n 40] [-f dosya_parcasi]   regex ara, ±w karakter bağlam, en çok n sonuç
  kx.py d  AD                                       AD nerede tanımlı + kimler sarmalıyor/üzerine yazıyor
  kx.py s  DOSYA:SATIR [-c 600] [-o ofset]           o satırın bir dilimini ';' ile bölerek göster
  kx.py pk PAKET                                    paket kartı: PROMPTS60'tan paketin görevleri tam metin (ör. K7; eski H1, S2)
  kx.py t  KOD...                                   tek görev(ler)in tam satırı (ör. A12 B21 E6 P3)
  kx.py m  DESEN                                    modül haritasından eşleşen dosyalar (docs/oto/MODULES.md)
"""
import os, re, sys, glob, signal
from contextlib import redirect_stdout
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import srcmap
signal.signal(signal.SIGPIPE, signal.SIG_DFL)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = os.path.join(ROOT, 'src', 'js')
SKIP_KB = 150  # bundan büyük dosyalar gömülü veri: atla
P60 = os.path.join(ROOT, 'docs', 'arsiv', 'PROMPTS60.md')


def files(part=None):
    out = []
    for p in srcmap.js_modules(ROOT) + srcmap.css_files(ROOT) + [os.path.join(ROOT, 'src', 'template.html')]:
        if os.path.getsize(p) > SKIP_KB * 1024:
            continue
        if part and part not in os.path.basename(p):
            continue
        out.append(p)
    return out


def opt(a, k, d):
    if k in a:
        i = a.index(k); v = a[i + 1]; del a[i:i + 2]; return type(d)(v)
    return d


def grep(a):
    w = opt(a, '-w', 80); n = opt(a, '-n', 40); f = opt(a, '-f', '')
    rx = re.compile(a[0]); c = 0
    for p in files(f or None):
        for i, line in enumerate(open(p, encoding='utf-8', errors='replace'), 1):
            for m in rx.finditer(line):
                s = max(0, m.start() - w); e = min(len(line), m.end() + w)
                print(f'{os.path.relpath(p, ROOT)}:{i}@{m.start()}: …{line[s:e].strip()}…')
                c += 1
                if c >= n:
                    print(f'[+ daha fazlası var; -n ile artır ya da -f ile daralt]'); return


def define(a):
    name = re.escape(a[0])
    pats = [(r'\bfunction\s+' + name + r'\s*\(', 'tanım'), (r'\b(?:const|let|var)\s+' + name + r'\s*=', 'tanım'),
            (r'\bconst\s+_\w+\s*=\s*' + name + r'\s*;\s*' + name + r'\s*=', 'sarmalayıcı'),
            (r'(?<![.\w])' + name + r'\s*=\s*function', 'atama')]
    seen = set()
    for p in files():
        for i, line in enumerate(open(p, encoding='utf-8', errors='replace'), 1):
            for rx, kind in pats:
                for m in re.finditer(rx, line):
                    k = (p, i, m.start())
                    if any(abs(m.start() - s[2]) < 40 and s[:2] == (p, i) for s in seen):
                        continue
                    seen.add(k)
                    print(f'{kind:11} {os.path.relpath(p, ROOT)}:{i}@{m.start()}: {line[m.start():m.start() + 140].strip()}')


def show(a):
    c = opt(a, '-c', 600); o = opt(a, '-o', 0)
    fp, ln = a[0].rstrip(':').rsplit(':', 1)
    if '@' in ln:
        ln, o = ln.split('@'); o = max(0, int(o) - 100)
    p = fp if os.path.isabs(fp) else os.path.join(ROOT, fp)
    if not os.path.exists(p):
        p = os.path.join(JS, os.path.basename(fp))
    line = open(p, encoding='utf-8', errors='replace').read().split('\n')[int(ln) - 1]
    print(f'[{len(line)} karakter, gösterilen {o}–{o + c}]')
    print(re.sub(r';(?=\S)', ';\n', line[o:o + c]))


def rows(tasks=False):
    L = open(P60, encoding='utf-8').read().split('\n')
    if tasks:  # numaralı görevler yalnız "## A ·" bölümünden sonra
        L = L[next(i for i, l in enumerate(L) if l.startswith('## A ·')):]
    return [l for l in L if l.startswith('|')]


SEC = {'A': (1, 20), 'B': (21, 35), 'C': (36, 50), 'D': (51, 60)}


def task(code):
    code = code.strip()
    L, num = code[0], code[1:]
    for l in (rows() if L in 'EFPIY' else rows(True)):
        cells = [x.strip() for x in l.split('|')[1:]]
        if not cells:
            continue
        if L in 'EFPIY' and cells[0] == code:
            return l.rstrip()
        if L in SEC and cells[0] == num:
            return f'{code}: ' + l.rstrip()
    return f'{code}: bulunamadı'


def expand(spec):
    out = []
    for m in re.finditer(r'([ABCDEFPIY])(\d+)(?:[–-]\1?(\d+))?', spec):
        L, a, b = m.group(1), int(m.group(2)), int(m.group(3) or m.group(2))
        out += [f'{L}{i}' for i in range(a, b + 1)]
    return list(dict.fromkeys(out))


def pkg(a):
    key = a[0].upper()
    for l in rows():
        if re.search(r'\*\*' + re.escape(key) + r'\b', l):
            cells = [x.strip() for x in l.split('|')[1:-1]]
            print('# Paket', ' | '.join(cells))
            print('\nKurallar: docs/AGENT_QUICK.md (zaten okuduysan atla). Bitince: tools/ship.sh "mesaj"\n')
            codes = expand(cells[2])
            for l2 in rows():  # ilham maddeleri: 'Parça' sütunu bu paketi gösterenler
                c2 = [x.strip() for x in l2.split('|')[1:-1]]
                if len(c2) == 4 and re.fullmatch(r'I\d+', c2[0]) and c2[2] == key and c2[0] not in codes:
                    codes.append(c2[0])
            for c in codes:
                print('-', task(c))
            return
    print('paket bulunamadı; durum için: kx.py plan (docs/PLAN.md)')


def mods(a):
    rx = re.compile(a[0], re.I)
    mp = os.path.join(ROOT, 'docs', 'oto', 'MODULES.md')
    if not os.path.exists(mp):   # izlenmiyor: yerelde üret
        import build; build.modules_doc()
    for l in open(mp, encoding='utf-8'):
        if l.startswith('| `') and rx.search(l):
            print(l.rstrip()[:220])


SHORT_LIMIT = 2400
SHORT_NOTE = '\n[Çıktı sınırı. Dosya, desen veya kesiti daralt.]\n'


class ShortLimit(Exception):
    pass


class ShortOutput:
    def __init__(self, target):
        self.target = target
        self.left = SHORT_LIMIT - len(SHORT_NOTE)

    def write(self, value):
        if len(value) > self.left:
            self.target.write(value[:self.left])
            self.target.write(SHORT_NOTE)
            raise ShortLimit
        self.target.write(value)
        self.left -= len(value)
        return len(value)


def short(args):
    if len(args) < 2 or args[0] not in ('g', 'd', 's', 'm'):
        sys.exit('kullanım: kx.py --kisa {g,d,s,m} DESEN [seçenek]')
    cmd, rest = args[0], args[1:]
    if cmd == 'g':
        if '-n' not in rest:
            rest += ['-n', '8']
        if '-w' not in rest:
            rest += ['-w', '50']
    if cmd == 's' and '-c' not in rest:
        rest += ['-c', '450']
    try:
        with redirect_stdout(ShortOutput(sys.stdout)):
            {'g': grep, 'd': define, 's': show, 'm': mods}[cmd](rest)
    except ShortLimit:
        pass


def main():
    a = sys.argv[1:]
    if a and a[0] == '--kisa':
        short(a[1:]); return
    if not a or a[0] in ('-h', '--help'):
        print(__doc__); return
    cmd, rest = a[0], a[1:]
    {'plan': lambda r: (print(open(os.path.join(ROOT, 'docs', 'PLAN.md'), encoding='utf-8').read()), os.system('python3 ' + os.path.join(ROOT, 'tools', 'plan.py') + ' durum')),
     'g': grep, 'd': define, 's': show, 'pk': pkg, 'm': mods,
     't': lambda r: [print(task(c)) for c in r]}[cmd](rest)


if __name__ == '__main__':
    main()
