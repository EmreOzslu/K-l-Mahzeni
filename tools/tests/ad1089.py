#!/usr/bin/env python3
"""1089 · güverte vitrini: varsayılan (kapali) boyalı portre; ?c1089=1 (acik) şövalye ve cadı oyundaki modelle.
python3 tools/tests/ad1089.py acik|kapali|bozuk [GENİŞLİK YÜKSEKLİK MOBİL] [GÖRÜNTÜ_KLASÖRÜ]   Çıkış 1: hata."""
import asyncio, functools, http.server, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright
KOK = Path(__file__).resolve().parents[2]
M = sys.argv[1] if len(sys.argv) > 1 else 'acik'
W, H, MOB = (int(sys.argv[2]), int(sys.argv[3]), sys.argv[4] == '1') if len(sys.argv) > 4 else (1280, 720, False)
OUT = sys.argv[5] if len(sys.argv) > 5 else ''
KOT = []

def A(k, m):
    print('✔' if k else '✘', m)
    if not k: KOT.append(m)

class Sessiz(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

async def ana():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Sessiz, directory=str(KOK)))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        g = await (await b.new_context(viewport={'width': W, 'height': H}, has_touch=MOB, is_mobile=MOB)).new_page()
        hata = []; g.on('pageerror', lambda e: hata.append(str(e)[:200]))
        await g.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')")
        await g.goto(f"http://127.0.0.1:{s.server_address[1]}/index.html{'' if M == 'kapali' else '?c1089=1'}", wait_until='commit')
        await g.wait_for_function("()=>window.__ev&&document.querySelector('#bNew')", timeout=60000)
        await g.wait_for_timeout(1000)
        ev = lambda c: g.evaluate('c=>window.__ev(c)', c)
        sec = lambda c: g.evaluate("c=>document.querySelector(`#clsCards [data-cls=${c}]`).click()", c)
        if M == 'bozuk': await ev("shipScene175=()=>{throw Error('deneme')};1")
        await g.evaluate("()=>document.querySelector('#bNew').click()")
        RESIM = "document.querySelector('.classArt174 img')?.getAttribute('src')||''"
        async def bekle(k, sn=30):
            for _ in range(sn * 4):
                if await ev(k): return True
                await g.wait_for_timeout(250)
            return False
        if M != 'acik':
            A(await bekle(f"({RESIM}).includes('class-sovalye')"), 'şövalye portresi yedekte duruyor')
            await g.wait_for_timeout(1500)  # 68_guard: yeni açılan ekranda ilk dokunuşu yutar
            await sec('cadi'); A(await bekle(f"({RESIM}).includes('class-cadi')"), 'cadı portresi yedekte duruyor')
            A(await ev("!VIT1089.S.sahne&&!document.body.classList.contains('vit1089')"), '3B sahne yok')
        else:
            for c in ('sovalye', 'cadi'):
                await sec(c)
                A(await bekle(f"!!(VIT1089.S.sec&&VIT1089.S.sec.c==='{c}'&&VIT1089.S.sec.r.kg170)"), c + ': oyundaki model güvertede')
                await g.wait_for_timeout(1500)
                A(await ev(f"!({RESIM})&&getComputedStyle(renderer.domElement).visibility==='visible'"), c + ': boyalı portre yok, tuval görünüyor')
                A(await ev("P.cls===SELCLS&&!P.rig&&VIT1089.S.sec.p!==P"), c + ': oyuncunun kendi verisine dokunmadı')
                q = await ev("""(()=>{const k=VIT1089.S.sec.r,r=k.kg170.s,v=new THREE.Vector3(),c=k.root.parent.parent.children.find(x=>x.isCamera)||null;let lo=9;r.traverse(m=>{if(!m.isSkinnedMesh||m.name!=='yg_cizme')return;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i+=2){v.fromBufferAttribute(p,i);m.boneTransform(i,v);v.applyMatrix4(m.matrixWorld);k.root.parent.worldToLocal(v);lo=Math.min(lo,v.y)}});return +lo.toFixed(3)})()""")
                A(abs(q) < .04, f'{c}: çizme tabanı güvertede ({q})')
                if OUT: await g.screenshot(path=f'{OUT}/{c}-{W}.png')
            a = await ev("VIT1089.S.don"); x, y = W * .22, H * .45
            await g.mouse.move(x, y); await g.mouse.down()
            for i in range(1, 6): await g.mouse.move(x + i * 24, y)
            d = await ev("VIT1089.S.don"); await g.mouse.up(); A(d - a > .4, f'sürükleyince yolcu döndü ({d - a:.2f})')
            for i in range(3): await ev(f"SELCLOAK={i + 1};1"); await g.wait_for_timeout(1500)
            await ev("SELCLOAK=0;1"); A(await ev("VIT1089.S.kisi.size<=2"), 'bellekte en çok iki yolcu')
            await sec('avci'); A(await bekle(f"({RESIM}).includes('class-avci')&&!VIT1089.S.sahne&&!VIT1089.S.kisi.size"), "'Yakında' sınıfı boyalı portresinde, 3B sahne silindi")
            await sec('sovalye'); A(await bekle("!!(VIT1089.S.sahne&&VIT1089.S.sec&&VIT1089.S.sec.r.kg170)"), 'geri dönünce sahne yeniden kuruldu')
            await ev("P.name='Deneme';startGame(newPlayer('sovalye','Deneme',0),true);1")
            A(await bekle("MODE!=='create'&&!VIT1089.S.sahne&&!VIT1089.S.kisi.size"), 'maceraya başlayınca vitrin silindi ' + str(await ev("[MODE,!!VIT1089.S.sahne,VIT1089.S.kisi.size,!!P.rig,!!P.rig&&P.rig.root.parent===scene].join()")))
            A(await ev("!document.body.classList.contains('vit1089')&&!VIT1089.S.err"), 'iz kalmadı ' + str(await ev("VIT1089.S.err||''")))
        A(not hata, 'sayfa hatası yok ' + ' | '.join(hata[:3]))
        await b.close()
    s.shutdown()

asyncio.run(ana()); print('HATA' if KOT else 'TAMAM', M, W, H); sys.exit(bool(KOT))
