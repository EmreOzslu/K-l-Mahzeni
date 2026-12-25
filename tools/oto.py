#!/usr/bin/env python3
"""V9-B30 · Otomatik oyuncu: bot katları sırayla oynar; takılma, hata ve dengeyi tek dosyada raporlar.
  python3 tools/oto.py                         1–50, dört oynanır sınıf dönüşümlü → docs/oto/OTO_OYUNCU.md + qa_out/oto.json
  python3 tools/oto.py --kat 1-10 --sinif avci --rapor yok
  --temiz  bütün düşmanları öldürmeden inmez · --sn 240 kat başına oyun süresi sınırı · --seviye doğal (varsayılan: katın beklenen seviyesine hazır karakter)
Çıkış 1: takılma, çökme ya da sayfa hatası varsa."""
import argparse, json, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tests'))
from ad710_ortak import kos, ROOT
ap = argparse.ArgumentParser(); ap.add_argument('--kat', default='1-50'); ap.add_argument('--sinif', default='sovalye,cadi')
ap.add_argument('--sn', type=int, default=300); ap.add_argument('--temiz', action='store_true'); ap.add_argument('--dogal', action='store_true'); ap.add_argument('--rapor', default='docs/oto/OTO_OYUNCU.md'); ap.add_argument('--tekrar', type=int, default=0); ap.add_argument('--is', dest='isci', type=int, default=4); ap.add_argument('--q', default='')  # ek adres seçeneği, ör. --q c1093ip=0 (A/B ölçümü)
A = ap.parse_args(); KAT = [k for g in A.kat.split(',') for k in (lambda u: range(int(u[0]), int(u[-1]) + 1))(g.split('-'))]; SINIF = A.sinif.split(',')
# katın beklenen karakteri: seviye, eşya ve ağaç oyunun kendi üreticilerinden
HAZIR = """(()=>{P.lvl=%d;P.xp=0;P.treePts=Math.max(0,P.lvl-1-P.tree.length);P.path=P.lvl>=5?'%s':null;P.yol710=1;
 let r=1234567+%d;const R=Math.random;Math.random=()=>{r=(r*16807)%%2147483647;return r/2147483647;};
 try{for(const s of ['weapon','helm','armor','gloves','boots','belt','amulet','ring1','ring2']){const sl=s.startsWith('ring')?'ring':s,rar=P.lvl<4?(s==='weapon'?1:0):P.lvl<10?1:2;let it,n=0;do{it=makeGear(Math.max(1,P.lvl),rar,sl);}while(sl==='weapon'&&it.cls!==P.cls&&n++<200);if(it){it.unid=false;P.eq[s]=it;}}}finally{Math.random=R;}
 const L=CLASSES[P.cls].sk.filter(k=>SKILLS[k].lvl<=P.lvl),C=CLASSES[P.cls].load;P.load=[C[0],...L.filter(k=>k!==C[0]).slice(0,4)];while(P.load.length<5)P.load.push(null);
 calcStats();P.hp=ST.maxHp;P.mp=ST.rage?0:ST.maxMp;return 1})()"""
out = []
async def oyna(t):
    if not await t.fn("return typeof BOT739!=='undefined'&&!!BOT739"): return t.ok(False, 'bot yok')
    if set(SINIF) - {'sovalye', 'cadi'}: await t.ev("classPlayable406=c=>!!CLASSES[c],1")  # 'çok yakında' sınıflar yalnız botta açılır
    for f, ilk in ((f, None) for f in KAT): await kat(t, f, ilk)
async def kat(t, f, ilk):
    c = SINIF[(f - 1 + A.tekrar) % len(SINIF)]
    await t.temiz()
    if await t.ev('P.cls') != c or not A.dogal:
        await t.fn(f"SHIP176.pass=1;setSlot(0);startGame(newPlayer('{c}','Bot',0),true);return 1"); await t.bekle(300); await t.temiz()
        await t.ev(HAZIR % (max(1, round(f * .85)), 'ab'[f % 2], f))
    try:
        await t.fn(f"SET.ara940=false;HAZIR297.kur(null);BOT739.gir({f});return 1")  # dokunma bekleyen kart açık kalırsa 297 bütün hasarı yutar, ölçüm yalan olur
        for _ in range(480):
            await t.bekle(250)
            if await t.ev(f"Z.floor==={f}&&Z.enemies.length>0&&MODE==='play'&&!HAZIR297.is()"): break
        else: raise RuntimeError('yükleme kartı kapanmadı')
        await t.temiz(); n = await t.fn(f"return BOT739.begin({f},{{temiz:{str(A.temiz).lower()}}})"); await t.bekle(250)
        gecen = 0
        while gecen < A.sn:
            await t.temiz(); son = await t.fn('return BOT739.tick(4)'); gecen += 4
            if son: break
        r = await t.fn('return BOT739.end()')
    except Exception as e: r = {'kat': f, 'sinif': c, 'sonuc': 'çöktü', 'hata': [str(e)[:200]]}
    if t.err: r.setdefault('hata', []).extend(t.err); t.err.clear()
    # katlar rastgele kurulur, bot da takılabilir: ilk sonuç kötüyse bir kez daha oynanır; hata yalnız iki kez takılırsa sayılır
    if ilk is None and r['sonuc'] in ('takıldı', 'süre bitti'):
        return await kat(t, f, r)
    if ilk: r['ilk'] = ilk['sonuc']; r['hata'] = ilk.get('hata', []) + r.get('hata', [])
    out.append(r); os.environ.get('OTO_CIK') and json.dump(out, open(os.environ['OTO_CIK'], 'w'), ensure_ascii=False); print(json.dumps(r, ensure_ascii=False), flush=True)
os.makedirs(f'{ROOT}/qa_out', exist_ok=True)
if A.isci > 1 and len(KAT) > 1:   # aynı anda birkaç tarayıcı; her biri kendi kat dilimi
    import subprocess
    n = min(A.isci, len(KAT)); P = []
    for w in range(n):
        ks = KAT[w::n]; env = dict(os.environ, OTO_KAT=','.join(map(str, ks)), OTO_CIK=f'{ROOT}/qa_out/oto_{w}.json')
        try: os.remove(env['OTO_CIK'])
        except OSError: pass
        P.append((subprocess.Popen([sys.executable, __file__, *[x for x in sys.argv[1:]], '--is', '1'], env=env, stdout=subprocess.DEVNULL), env['OTO_CIK'], ks))
    for p, f, ks in P:
        p.wait(); L = json.load(open(f)) if os.path.exists(f) else []
        var = {r['kat'] for r in L}; out += L + [{'kat': k, 'sinif': '?', 'sonuc': 'çöktü', 'hata': ['işçi düştü']} for k in ks if k not in var]
    out.sort(key=lambda r: r['kat'])
    for r in out: print(json.dumps(r, ensure_ascii=False), flush=True)
else:
    if os.environ.get('OTO_KAT'): KAT = [int(x) for x in os.environ['OTO_KAT'].split(',')]
    kos(oyna, cls=SINIF[0], q='?lang=tr' + (A.q and '&' + A.q), cik=False, raf=400)
    if os.environ.get('OTO_CIK'): json.dump(out, open(os.environ['OTO_CIK'], 'w'), ensure_ascii=False); sys.exit(0)
json.dump(out, open(f'{ROOT}/qa_out/oto.json', 'w'), ensure_ascii=False)
say = lambda s: sum(r['sonuc'] == s for r in out)
if A.rapor != 'yok':
    with open(os.path.join(ROOT, A.rapor), 'w') as h:
        h.write(f"# Otomatik oyuncu raporu\n\n`python3 tools/oto.py --kat {A.kat}` üretir; elle düzenleme. {len(out)} kat: geçti {say('geçti')}, öldü {say('öldü')}, süre bitti {say('süre bitti')}, takıldı {say('takıldı')}, çöktü {say('çöktü')}.\n\nBot sıradan bir oyuncudan kötü oynar; ölüm tek başına hata değildir. Bakılacak yer: komşu katlara göre sıçrama, takılma ve hata.\n\n| Kat | Sınıf | Sv | Sonuç | Süre sn | Ölen/Düşman | Öldürme sn (sıradan/seçkin/patron) | Alınan hasar (can katı) | En çok vuran | Hata |\n|--|--|--|--|--|--|--|--|--|--|\n")
        for r in out: h.write(f"| {r['kat']} | {r['sinif']} | {r.get('lvl','')} | {r['sonuc']}{' (ilk deneme: ' + r['ilk'] + ')' if r.get('ilk') else ''} | {r.get('sn','')} | {r.get('olen','')}/{r.get('dusman','')} | {r.get('ttk','')}/{r.get('ttkSeckin','')}/{r.get('ttkPatron','')} | {r.get('alinan','')} | {r.get('kaynak','')} | {'; '.join(r.get('hata',[]))[:120].replace('|','/')}{' @'+str(r['hedef']) if r.get('hedef') else ''} |\n")
print(f"özet: geçti {say('geçti')} · öldü {say('öldü')} · süre {say('süre bitti')} · takıldı {say('takıldı')} · çöktü {say('çöktü')}")
sys.exit(1 if say('takıldı') or say('çöktü') or any(r.get('hata') for r in out) else 0)
