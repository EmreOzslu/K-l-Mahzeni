"""V9-B ortak test düzeneği: oyunu açar, karakter kurar, kod çalıştırır, sayfa hatalarını toplar.
Kullanım: from ad710_ortak import kos;  kos(async_fn, cls='avci')  → fn(T) içinde T.ev(js), T.ok(şart, mesaj), T.foto(ad)."""
import asyncio, functools, glob, http.server, os, socketserver, sys, threading
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
AG = ('GL Driver', 'WebSocket', 'net::', 'Failed to load resource', 'mqtt', 'firebase', 'ERR_', 'gsi', 'identity')
CLEAN = "(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};try{if(typeof SHIP176!=='undefined'&&SHIP176.active)shipFinish176()}catch(e){};try{if(IN27.on)end27()}catch(e){};return 1})()"
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
class T:
    def __init__(s, pg): s.pg, s.bad, s.err = pg, [], []
    async def ev(s, js): return await s.pg.evaluate('c=>window.__ev(c)', js)
    async def fn(s, js): return await s.ev('(()=>{' + js + '})()')
    async def bekle(s, ms): await s.pg.wait_for_timeout(ms)
    async def temiz(s): await s.ev(CLEAN)
    async def kat(s, f, seed=7):
        await s.ev(f'(()=>{{enterFloor({f},{seed});return 1}})()'); await s.bekle(2500); await s.temiz()
    def ok(s, c, m):
        print(('✔ ' if c else '✘ ') + m, flush=True)
        if not c: s.bad.append(m)
    async def foto(s, ad):
        d = os.path.join(ROOT, 'qa_out'); os.makedirs(d, exist_ok=True); p = f'{d}/{ad}.png'
        await s.ev('window.__ciz&&(render=window.__ciz),1'); await s.bekle(1500)
        await s.pg.screenshot(path=p); await s.ev('window.__ciz&&(render=()=>{}),1'); return p
async def _kos(f, cls, w, h, q, mob, raf=0):
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        ex = os.environ.get('KM_CHROME') or (sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome')) or [None])[0]
        b = await p.chromium.launch(executable_path=ex, args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'])
        kw = dict(is_mobile=True, has_touch=True, user_agent='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36') if mob else {}
        c = await b.new_context(viewport={'width': w, 'height': h}, service_workers='block', **kw)
        pg = await c.new_page(); t = T(pg)
        pg.on('pageerror', lambda e: t.err.append(str(e)[:200]))
        pg.on('console', lambda m: t.err.append(m.type + ': ' + m.text[:200]) if (m.type == 'error' or (m.type == 'warning' and '7' in m.text and any(f'{n}' in m.text for n in range(710, 740)))) and not any(k in m.text for k in AG) else None)
        await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3')")
        if raf: await pg.add_init_script(f"window.requestAnimationFrame=cb=>setTimeout(()=>cb(performance.now()),window.__raf??{raf});window.cancelAnimationFrame=clearTimeout")  # çizimi seyrelt: iş gücü oyuna kalsın
        await pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/index.html{q}', wait_until='domcontentloaded', timeout=120000)
        await pg.wait_for_function('()=>window.__ev', timeout=120000); await pg.wait_for_timeout(3000)
        if cls:
            if cls not in ('sovalye', 'cadi'): await t.ev("classPlayable406=c=>!!CLASSES[c],1")  # 'çok yakında' sınıflar yalnız testte açılır
            await t.fn(f"SHIP176.pass=1;setSlot(0);SELCLS='{cls}';startGame(newPlayer('{cls}','Vael',0),true);SHIP176.pass=0;return 1")
            await pg.wait_for_timeout(3500); await t.temiz()
        if raf: await t.ev('window.__ciz=render,render=()=>{},1')  # yazılım çizimi işlemciyi yutuyor: yalnız foto alırken çizilir
        try: await f(t)
        except Exception as e: t.ok(False, 'test çöktü: ' + str(e)[:400])
        for e in dict.fromkeys(t.err): print('  hata:', e)
        t.ok(not t.err, 'sayfa hatası yok')
        await b.close()
    return t.bad
def kos(f, cls='sovalye', w=960, h=540, q='', mob=False, cik=True, raf=0):
    bad = asyncio.run(_kos(f, cls, w, h, q, mob, raf))
    if cik: sys.exit(1 if bad else 0)
    return bad
