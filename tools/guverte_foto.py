#!/usr/bin/env python3
"""1089 güverte vitrininden sınıf karesi çeker: qa_out/guverte/class-<sınıf>.webp (384x512).
Oyundaki portreler boyalıdır (Emre, 25 Ara); bu araç onların üstüne yazmaz.
Kullanım: python3 tools/build.py && python3 tools/guverte_foto.py [sovalye cadi]"""
import asyncio, functools, http.server, io, sys, threading
from pathlib import Path
from PIL import Image
from playwright.async_api import async_playwright

KOK = Path(__file__).resolve().parent.parent

class Sessiz(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

async def cek(siniflar):
    (KOK / 'qa_out/guverte').mkdir(parents=True, exist_ok=True)
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Sessiz, directory=str(KOK)))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        g = await b.new_page(viewport={'width': 768, 'height': 1024}, reduced_motion='reduce')
        await g.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')")
        await g.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html?c1089=1', wait_until='commit')
        await g.wait_for_function("()=>window.__ev&&document.querySelector('#bNew')", timeout=60000)
        await g.wait_for_timeout(1000)
        await g.evaluate("()=>document.querySelector('#bNew').click()")
        await g.add_style_tag(content='body *{visibility:hidden!important}body canvas.tuval1089{visibility:visible!important}')
        await g.evaluate("()=>window.__ev('VIT1089.S.foto=1')")
        for c in siniflar:
            await g.evaluate("c=>document.querySelector(`#clsCards [data-cls=${c}]`).click()", c)
            await g.wait_for_function("c=>window.__ev(`(()=>{const k=VIT1089.S.sec;return !!(k&&k.c==='${c}'&&k.r.kg170)})()`)", arg=c, timeout=40000)
            await g.wait_for_timeout(5000)
            im = Image.open(io.BytesIO(await g.screenshot())).convert('RGB').resize((384, 512), Image.LANCZOS)
            y = KOK / f'qa_out/guverte/class-{c}.webp'
            im.save(y, quality=86, method=6)
            print(y.relative_to(KOK), y.stat().st_size, 'bayt')
        await b.close()
    s.shutdown()

asyncio.run(cek(sys.argv[1:] or ['sovalye', 'cadi']))
