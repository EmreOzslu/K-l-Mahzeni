#!/usr/bin/env python3
"""Yutulan hatalar: oyunu üç kipte gezer (paneller, sekiz katta dövüş, çizimli telefon) ve 1016 defterine düşen KOD hatalarını döker.

Boş catch'lerde kalan hata oyuncuya da bize de görünmez; build.py onları deftere bağlar, bu araç defteri okur.
Kullanım: python3 tools/yutulan.py [--kapi]   (--kapi: tek kod hatası bile varsa çıkış 1). Ses izni, ağ, iptal gibi ortam hataları sayılmaz.
Öz sınama: her sayfada deftere bilerek hata atılır; görünmezse araç kördür ve kırmızı verir (~100 sn)."""
import asyncio, functools, http.server, json, os, sys, threading
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(KOK, 'tools'))
from lib import oyun
from playwright.async_api import async_playwright
KOD = ('TypeError', 'ReferenceError', 'RangeError', 'SyntaxError')


async def gez(b, url, ne, mob):
    c = await b.new_context(viewport={'width': 844, 'height': 390} if mob else {'width': 1280, 'height': 720}, has_touch=mob, is_mobile=mob, locale='en-US' if ne == 'panel' else 'tr-TR', service_workers='block')
    pg = await c.new_page(); ev = await oyun.gir(pg, url, ciz=ne == 'ciz')
    if ne == 'panel':
        await ev("(()=>{P.lvl=40;P.gold=1e6;P.maxFloor=30;calcStats();return 1})()")
        L = [f"openPanel('{k}')" for k in ('inv', 'skills', 'pas', 'set', 'net')] + [f"openNpc('{n}')" for n in ('smith', 'alch', 'device', 'occ', 'wp', 'tier', 'stash')]
        L += [f"openX('{k}')" for k in json.loads(await ev('JSON.stringify(Object.keys(XP))'))] + ['mapOpen114()', 'K3qBook()', 'lordBook()', 'kbOpen12()']
        for a in L:
            await ev("(()=>{try{closePanel();modalClose();mapClose114();}catch(e){}try{%s}catch(e){KH(e)}return 1})()" % a); await oyun.kare(pg, 4)
            n = await ev("[...document.querySelectorAll('#panel [data-tab]')].filter(b=>b.offsetParent).length")
            for i in range(min(n, 9)):
                await ev("(()=>{const b=[...document.querySelectorAll('#panel [data-tab]')].filter(b=>b.offsetParent)[%d];if(b)b.click();return 1})()" % i); await oyun.kare(pg, 3)
    elif ne == 'kat':
        await asyncio.sleep(4)
        for k in (1, 3, 5, 6, 10, 18, 25, 33):
            await oyun.kat(pg, k, 40 + k)
            await ev("(()=>{P.lvl=60;calcStats();P.hp=ST.maxHp;for(const e of Z.enemies.slice(0,14)){e.x=P.x+Math.random()*4-2;e.z=P.z+Math.random()*4-2;e.aggro=true;}INP.hold[0]=true;return 1})()")
            for _ in range(4):
                for t in ('Digit1', 'Digit2', 'ShiftLeft', 'KeyF', 'KeyQ', 'KeyZ'): await pg.keyboard.press(t)
                await asyncio.sleep(.5)
            await ev("(()=>{INP.hold[0]=false;for(const e of Z.enemies.slice(0,10))try{killEnemy(e)}catch(x){KH(x)}return 1})()"); await asyncio.sleep(.6); await ev(oyun.TEMIZ)
        await ev("(()=>{townPortal();save();return 1})()"); await asyncio.sleep(2)
    else:
        await asyncio.sleep(9); await oyun.kat(pg, 2, 5); await asyncio.sleep(9)
    r = json.loads(await ev("(()=>{KH(new TypeError('ozSinama'));return JSON.stringify([__hatalar(),ERR10])})()")); await c.close(); return r


async def main():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=KOK)); srv.daemon_threads = True; srv.handle_error = lambda *a: None
    threading.Thread(target=srv.serve_forever, daemon=True).start(); url = f'http://127.0.0.1:{srv.server_port}/index.html'
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'], executable_path=os.getenv('KM_CHROME') or None)
        R = await asyncio.gather(gez(b, url, 'panel', False), gez(b, url, 'kat', False), gez(b, url, 'ciz', True)); await b.close()
    H, konsol, oz, ortam = {}, {}, 0, 0
    for L, g in R:
        for h in L:
            if 'ozSinama' in h['ileti']: oz += 1; continue
            if not h['ileti'].startswith(KOD): ortam += h['n']; continue
            q = H.setdefault(h['ileti'], {'n': 0, 'yer': h['yer']}); q['n'] += h['n']
        for x in g: k = x['m'].split('\n')[0][:180]; konsol[k] = konsol.get(k, 0) + x['n']
    if oz < 3: print(f'✘ öz sınama: {oz}/3 sayfada görüldü, araç kör'); return 2
    print(f"{'✘' if H else '✔'} yutulan {len(H)} farklı kod hatası · {ortam} ortam hatası (ses izni, ağ, iptal)")
    for k, o in sorted(H.items(), key=lambda x: -x[1]['n']): print(f"  ×{o['n']:<5} {k}\n         {o['yer'][:300]}")
    if konsol: print('konsola düşen uyarılar:')
    for m, n in sorted(konsol.items(), key=lambda x: -x[1]): print(f'  ×{n:<5} {m}')
    return 1 if '--kapi' in sys.argv and H else 0
sys.exit(asyncio.run(main()))
