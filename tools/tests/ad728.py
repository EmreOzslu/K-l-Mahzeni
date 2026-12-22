"""V9-B18 · okunur para, kafes ücreti, borç, 1–50 gelir gider eğrisi."""
import json, os, sys
from ad710_ortak import kos, ROOT
G = "const bek=async(f,n=150)=>{for(let i=0;i<n;i++){if(f())return 1;await new Promise(r=>setTimeout(r,100))}return 0};const wait=ms=>new Promise(r=>setTimeout(r,ms));const temiz=()=>{BOON_OPEN=false;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());};"
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    r = await J("return [gText11('60 altın'),gText11('340 altın'),gText11('+1200 altın aldın'),gText11('5 altın düştü'),PARA728.yaz(1250000),PARA728.yaz(100)]")
    t.ok(r[0] == '60 gümüş' and r[1] == '3 altın 40 gümüş' and r[2] == '+12 altın aldın' and ',' not in ''.join(r), f'okunur para {r}')
    r = await J("""P.gold=57;await bek(()=>/57/.test($('#gold').textContent));const a=$('#gold').textContent;P.gold=7300;await bek(()=>/^7[34]$/.test($('#gold').textContent));const b=$('#gold').textContent;P.inv.push(makeGear(12,2));SEL=null;openPanel('inv');await wait(700);const d=document.createElement('div');d.innerHTML='<button>Sat (47)</button><span><b>250</b> altın</span>';document.body.appendChild(d);await wait(300);const c=d.textContent;d.remove();closePanel();const kes=[...document.querySelectorAll('body *')].filter(e=>!e.children.length&&!/SCRIPT|STYLE/.test(e.tagName)&&/\\d,\\d+ altın/.test(e.textContent)).map(e=>e.textContent).slice(0,4);return [a,b,c,kes]""")
    t.ok(r[0] == '57 gümüş' and r[1] == '73' and 'Sat (47 gümüş)' in r[2] and '2 altın 50 gümüş' in r[2] and not r[3], f'sayaç, satış düğmesi ve yazı {r}')
    for _ in range(3):   # kata girerken rastgele altın düşerse ücret ondan ödenir, borç oluşmaz: yeniden dene
        r = await J("""P.para728=null;if(Z!==TOWN){goTown();await wait(2500)}temiz();P.gold=30;P.lvl=20;P.maxFloor=20;calcStats();await wait(400);const c=PARA728.kafes(20);enterFloor(20,5);for(let i=0;i<150&&Z.floor!==20;i++)await wait(100);const g=P.gold,b=P.para728.borc;goTown();for(let i=0;i<150&&Z!==TOWN;i++)await wait(100);temiz();P.gold=1e5;let od=0;const ko=kafesBorcu728;kafesBorcu728=n=>{od+=n;return ko(n)};for(let i=0;i<60&&P.para728.borc>0;i++)await wait(150);return [c,g,b,P.para728.borc,od]""")
        if r[2]: break
    t.ok(r[0] > 0 and r[2] == r[0] - 30 and r[3] == 0 and r[4] == r[2], f'kafes ücreti, borç ve ödeme {r}')
    r = await J("const L=[];for(let f=1;f<=50;f++)L.push([f,PARA728.gelir(f),PARA728.sepet(f)]);P.maxFloor=50;paraOpen269();const p=document.querySelector('.para269').textContent;modalClose();return [L,/ENDEKS/.test(p)]")
    L = r[0]; s = [(f, g, sum(x.values())) for f, g, x in L]; e = [c / g for _, g, c in s]
    print('  eğri', [(f, round(e[f-1], 2), L[f-1][2]) for f in (1, 3, 5, 10, 15, 20, 30, 40, 50)])
    t.ok(r[1] and all(.35 <= x <= 1.6 for x in e[4:]) and max(e[4:]) / min(e[4:]) < 2, f'1–50 gider/gelir: 5. kat {e[4]:.2f}, 25. {e[24]:.2f}, 50. {e[49]:.2f}')
    p = os.path.join(ROOT, 'qa_out/oto.json')
    if '--rapor' in sys.argv:
        O = {o['kat']: o.get('altin') for o in json.load(open(p))} if os.path.exists(p) else {}
        with open(os.path.join(ROOT, 'docs/oto/PARA.md'), 'w') as h:
            h.write('# 1–50 gelir ve gider\n\n`python3 tools/tests/ad728.py --rapor` üretir; elle düzenleme. Birim altın. Sepet: kafes, iksir, işçilik, yoldaş payı, mühür payı, inşaat payı. Bot sütunu otomatik oyuncunun o katta topladığıdır.\n\n| Kat | Beklenen gelir | Bot | Sepet | Sepet / gelir |\n|---|---|---|---|---|\n' + ''.join(f"| {f} | {g/100:.1f} | {('%.1f' % (O[f]/100)) if O.get(f) else ''} | {c/100:.1f} | {c/g:.2f} |\n" for f, g, c in s))
kos(f, q='?lang=tr', raf=30)
