#!/usr/bin/env python3
"""tezgah.py çıktısını kısa Markdown özete çevirir. Kullanım: python3 tools/perf101/ozet.py ÇIKTI_DİZİNİ"""
import json, os, sys
d=sys.argv[1]
def oku(a):
    p=os.path.join(d,a)
    return json.load(open(p,encoding='utf8')) if os.path.exists(p) else None
f=lambda s,k: '-' if not s or not s.get('n') else f"{s[k]:.1f}"
sha=open(os.path.join(d,'sha.txt')).read().strip()[:10] if os.path.exists(os.path.join(d,'sha.txt')) else '?'
print(f"### {os.path.basename(d)} · {sha} · SwiftShader ana makine benzetimi (cihaz değil)\n")
oz=oku('ozet.json')
if oz: print('Senaryolar: '+', '.join(f"{k} {v['durum']} ({v['sure_sn']} sn)" for k,v in oz['senaryolar'].items())+'\n')
r=oku('rota.json')
if r:
    print('| sınıf | tur | aşama | kare | p50 | p95 | p99 | >33 | >50 | kaçan dizi | işlemci p95 | çizim p95 | GPU |')
    print('|---|---|---|---|---|---|---|---|---|---|---|---|---|')
    for x in r:
        R=x['rapor']
        for a in R['asamalar']:
            g=a['gpu']; gs=f"{g['p95']:.1f}" if g else R['gpu']['neden'] or '-'
            print(f"| {x['sinif']} | {x['tur']} | {a['asama']} | {a['kare']} | {f(a['aralik'],'p50')} | {f(a['aralik'],'p95')} | {f(a['aralik'],'p99')} | {a['ust33']} | {a['ust50']} | {a['kacan']['maxRun']} | {f(a['islemci'],'p95')} | {f(a['cizim'],'p95')} | {gs} |")
    for x in r:
        R=x['rapor']; print(f"- {x['sinif']}/{x['tur']}: bölge geçişleri "+'; '.join(f"{z['fn']} kurulum {z['kurulumMs']} ms, ilk kare {z['ilkKareMs']} ms" for z in R['bolgeler'])+f" · ölçüm maliyeti {R['olcumMaliyeti']['kareBasiMs']} ms/kare · yığın tepe {R['yigin']['tepeMB']} MB · hata {len(x['hata'])}")
c=oku('cevrim.json')
if c: print('\nP113 20 çevrim: '+', '.join(f"{k} artış {v['artis']} ({v['5-10 tepe']}→{v['15-20 tepe']})" for k,v in c['duzluk'].items())+f" · her geçişte çizim var: {c['kare_cizildi']} · hata {len(c['hata'])}")
b=oku('baglam.json')
if b: print(f"\nP114 bağlam: uzantı {b['uzanti']}, geçti {b['gecti']} · "+'; '.join(f"{s['durum']}: sonra kayıp={s['sonra']['lost']}, çizim {s['sonra']['calls']}, döngü/kare {s['dongu_kare_orani']}, kip {s['sonra']['mode']}" for s in b['adimlar'])+f" · hata {b['hata'][:2]}")
g=oku('rng.json')
if g and 'oturum_farki' in g:
    print(f"\nP127 tohum (2 düşük + 2 yüksek oturum): aynı kalitede oyun alanları aynı: {g['oturum_oyun_ayni']} · kaliteye bağlı oyun farkı yok: {g['kalite_oyun_ayni']}")
    for n in map(str,range(1,6)):
        print(f"- kat {n}: oturuma bağlı {','.join(g['oturum_farki'][n]) or 'yok'} · yalnız kaliteye bağlı {','.join(g['yalniz_kaliteye_bagli'][n]) or 'yok'}")
i=oku('girdi.json')
if i:
    for x in i:
        G=x['girdi'] or {}; k=G.get('kabul') or {}; s=G.get('sunum') or {}
        print(f"\nP119 {x['sinif']}: kabul {k.get('n',0)}, reddedilen {G.get('reddedilen')} · tuş→kabul p50 {f(k,'p50')} p95 {f(k,'p95')} ms · tuş→ilk çizim p50 {f(s,'p50')} p95 {f(s,'p95')} ms")
z=oku('sizinti.json')
if z:
    print("\nP113 dispose edilmeden sahneden çıkanlar (2. çevrimden sonra doğan, 8 çevrim):")
    for k,n in z['geo'][:12]: print(f"- geo ×{n}: {k}")
    for k,n in z['tex'][:8]: print(f"- doku ×{n}: {k}")

