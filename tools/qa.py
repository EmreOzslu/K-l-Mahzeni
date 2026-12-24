#!/usr/bin/env python3
"""Kül Mahzeni otomatik kalite kontrolü (Playwright).

Üç görünümde (yatay mobil 851x393, dikey mobil 393x851, masaüstü 1280x720):
yeni karakter → kasaba → zindan → çanta → pasif ağaç → arena hazırlığı akışını açar;
sayfa hatası olmadığını ve mobil HUD düğmelerinin birbirine binmediğini doğrular.

Kurulum:  oturum başı kancası (.claude/hooks/basla.sh) kendiliğinden kurar; elle: pip install playwright==<node playwright sürümü>
Kullanım: python3 tools/qa.py [--quick: yalnız yatay mobil]           (kökte derlenmiş index.html'i kendi sunucusuyla test eder)
Çıkış kodu: hata varsa 1. Ekran görüntüleri: qa_out/
"""
import asyncio, functools, http.server, os, sys, threading

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'qa_out')
VIEWS = [('yatay-mobil', 851, 393, True), ('dikey-mobil', 393, 851, True), ('masaustu', 1280, 720, False)]
UA = 'Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36'
HUD = ['s0', 's1', 's2', 's3', 's4', 'sR', 'mpot', 'mpot2', 'mmw', 'orb9', 'plate']


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    h = functools.partial(Quiet, directory=ROOT)
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), h)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s, s.server_address[1]


async def run(p, port, name, w, h, mob):
    from playwright.async_api import Error
    b = await p.chromium.launch(executable_path=os.environ.get('KM_CHROME') or next(iter(sorted(__import__('glob').glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))), None), args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
    ctx = await b.new_context(viewport={'width': w, 'height': h}, is_mobile=mob, has_touch=mob, user_agent=UA if mob else None)
    pg = await ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:240]))
    # Ağı kısıtlı ortamlarda (bulut ajanı) çevrimiçi aracı (MQTT/WebSocket) bağlanamaz; bu kod hatası değildir.
    pg.on('console', lambda m: errs.append('konsol: ' + m.text[:200]) if m.type == 'error' and not ('WebSocket connection' in m.text and '/mqtt' in m.text) else None)
    pg.on('response', lambda r: errs.append(f'HTTP {r.status}: {r.url[-90:]}') if r.status >= 400 else None)
    await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')")
    ev = lambda c: pg.evaluate('c=>window.__ev(c)', c)

    async def hazir(ad, kosul, sn=120):
        """Sabit bekleme yerine: koşul doğru ve yükleme kartı kalkmış olana dek bekle. Olmazsa ekran doğrulanmadı = kırmızı."""
        k = f"(()=>{{const y=document.getElementById('kmWellLoad297');return !!({kosul})&&(!y||y.hidden)}})()"
        try:
            await pg.wait_for_function('c=>window.__ev&&window.__ev(c)', arg=k, timeout=sn * 1000, polling=250)
            await pg.wait_for_timeout(700)
        except Error:
            errs.append(f'{ad}: {sn} sn içinde açılmadı (yükleme ekranında kaldı)')
    await pg.goto(f'http://127.0.0.1:{port}/index.html', timeout=90000, wait_until='commit')
    await hazir('menü', "document.querySelector('#bNew')")
    clean = "(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
    await ev(clean)
    await pg.evaluate("()=>document.querySelector('#bNew').click()")
    await pg.wait_for_selector('#cName', state='visible', timeout=120000); await pg.fill('#cName', 'QA')
    for deneme in range(6):   # ilk 'Maceraya başla' basışı ara sıra yutuluyor (nedeni açık); yeniden bas ama raporla
        await pg.evaluate("()=>document.querySelector('#cGo')?.click()")
        try:
            await pg.locator('#shipIntro176 .shipSkip176').click(timeout=8000)
            if deneme:
                print(f'  uyarı {name}: "Maceraya başla" {deneme + 1}. basışta çalıştı')
            break
        except Error:
            if deneme == 5 or await ev("MODE") not in ('create', 'ship176'):
                raise
    await hazir('kasaba', "MODE==='play'&&Z&&Z.kind==='town'")
    await ev(clean)
    os.makedirs(OUT, exist_ok=True)
    await pg.screenshot(path=os.path.join(OUT, f'{name}-kasaba.png'))
    await ev("(()=>{enterFloor(2,55);return 1})()")
    await hazir('zindan', "MODE==='play'&&Z&&Z.kind!=='town'")
    await ev(clean)
    await pg.screenshot(path=os.path.join(OUT, f'{name}-zindan.png'))
    overlaps = []
    if mob:
        boxes = await pg.evaluate("ids=>ids.map(id=>{const e=document.getElementById(id);if(!e)return null;const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden'||+s.opacity===0)return null;const r=e.getBoundingClientRect();return r.width&&r.height?[id,r.left,r.top,r.right,r.bottom]:null}).filter(Boolean)", HUD)
        for i in range(len(boxes)):
            for j in range(i + 1, len(boxes)):
                a, c = boxes[i], boxes[j]
                if a[0] in ('orb9', 'plate') and c[0] in ('orb9', 'plate'):
                    continue
                ix = min(a[3], c[3]) - max(a[1], c[1])
                iy = min(a[4], c[4]) - max(a[2], c[2])
                if ix > 4 and iy > 4:
                    overlaps.append(f'{a[0]}×{c[0]}')
        off = [bx[0] for bx in boxes if bx[1] < -2 or bx[2] < -2 or bx[3] > w + 2 or bx[4] > h + 2]
        overlaps += [f'{o} ekran dışında' for o in off]
    for tab in ('inv', 'pas'):   # pas = yetenek ağacı
        try:
            await ev(f"(()=>{{openPanel('{tab}');return 1}})()")
            await pg.wait_for_timeout(1200)
            await pg.screenshot(path=os.path.join(OUT, f'{name}-{tab}.png'))
            if mob:
                # panel açıkken mobil aksiyon düğmeleri görünmemeli (pırpır kilidi, 92_fix10.js)
                vis = await pg.evaluate("()=>document.body.classList.contains('pnlo10')?['mpot','mpot2','ofk5','tsk','slots'].filter(id=>{const e=document.getElementById(id);return e&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none'}):['pnlo10 yok']")
                overlaps += [f'panel açıkken görünür: {v}' for v in vis]
            await ev("(()=>{closePanel();return 1})()")
            await pg.wait_for_timeout(200)
            if mob and await pg.evaluate("()=>document.body.classList.contains('pnlo10')"):
                overlaps.append('panel kapandı ama pnlo10 kaldı')
        except Error as e:
            errs.append(f'{tab}: {e}'[:200])
    await b.close()
    return errs, overlaps


async def main():
    from playwright.async_api import async_playwright
    srv, port = serve()
    bad = 0
    async with async_playwright() as p:
        for name, w, h, mob in (VIEWS[:1] if '--quick' in sys.argv else VIEWS):
            errs, ov = await run(p, port, name, w, h, mob)
            ok = not errs and not ov
            bad += not ok
            print(f"{'✔' if ok else '✘'} {name:12} hata {len(errs)} · çakışma {len(ov)}" + (f"  {errs[:2]} {ov[:4]}" if not ok else ''))
            if errs:
                print('   hata sayısı:', len(errs), '· ilk:', errs[0][:160])
    srv.shutdown()
    print(f'Ekran görüntüleri: {OUT}')
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    asyncio.run(main())
