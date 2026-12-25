#!/usr/bin/env python3
"""1090 + 1091 · lonca evrakı, ağaç baskı ve anıt kuyu.
python3 tools/tests/ad1090.py acik|kapali [GENİŞLİK YÜKSEKLİK MOBİL]   Çıkış 1: hata. ~50 sn"""
import asyncio, functools, http.server, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright
KOK = Path(__file__).resolve().parents[2]
M = sys.argv[1] if len(sys.argv) > 1 else 'acik'
W, H, MOB = (int(sys.argv[2]), int(sys.argv[3]), sys.argv[4] == '1') if len(sys.argv) > 4 else (1100, 620, False)
AC = M != 'kapali'; KOT = []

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
        g = await (await b.new_context(viewport={'width': W, 'height': H}, has_touch=MOB, is_mobile=MOB, service_workers='block')).new_page()
        hata, eksik = [], []
        g.on('pageerror', lambda e: hata.append(str(e)[:200]))
        g.on('response', lambda r: eksik.append(r.url) if r.status == 404 and 'baski1090' in r.url else None)
        await g.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,lang:'tr'}))")
        await g.goto(f"http://127.0.0.1:{s.server_address[1]}/index.html?lang=tr&c1087=0{'' if AC else '&c1090evrak=0&c1091anit=0'}", wait_until='commit')
        ev = lambda c: g.evaluate('c=>window.__ev(c)', c)
        await g.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'", timeout=60000)
        yol = await ev("[GORSEL744.yol('assets/ic12/sk1.webp'),GORSEL744.yol('assets/equip547/gear-model-00.png'),GORSEL744.yol('assets/ic12/yok.webp')].join('|')")
        A('baski1090' not in yol and 'yok.webp' in yol.split('|')[2], f'renkli asıllar (baskı varsayılan kapalı): {yol[:90]}')
        await ev("(()=>{SHIP176.pass=true;setSlot(0);const p=newPlayer('sovalye','Emin',0);p.intro27=1;p.prolog10=1;startGame(p,true);return 1})()")
        await g.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")", timeout=60000)
        A(await ev("typeof acik1091==='function'&&acik1091()") == AC, 'anıt anahtarı')
        A(await ev("!!TOWN.an1091") == AC, 'kasaba anıtı kuruldu')
        await ev("openPanel('inv');1"); await g.wait_for_timeout(700)
        f = await g.evaluate("()=>{const e=document.querySelector('.evrak90');return e?[e.textContent,getComputedStyle(e).display,document.querySelector('#panel>.ph').scrollWidth-document.querySelector('#panel>.ph').clientWidth]:null}")
        A(bool(f and 'Form 3' in f[0]) == AC, f'form başlığı: {f}')
        if f and f[1] != 'none': A(f[2] <= 1, 'başlık taşmıyor')
        A(not AC or await ev("DEFTER1090.SIRA.length>100&&Object.keys(ENEMY).filter(k=>ENEMY[k].n&&!/dummy|pvp|mimic|kulsutun/.test(k)&&!DEFTER1090.css(k)).length<8"), 'canavar defteri eşlemesi')
        await ev("closePanel();levelUpFx();1"); await g.wait_for_timeout(300)
        A('sicile işlendi' in await g.evaluate("()=>document.querySelector('#lvlfx').textContent"), 'seviye mührü')
        await ev("closePanel();playerDie(null);1"); await g.wait_for_timeout(1500)
        k = await g.evaluate("()=>[...document.querySelectorAll('#kayit90 li')].map(x=>x.textContent)")
        A((len(k) == 2 and 'Emin' in k[0]) == AC, f'ölüm kaydı: {k}')
        if AC:
            await ev("P.dead=false;P.hp=ST.maxHp;document.querySelector('#deadO').classList.add('hide');enterFloor(1);1")
            for _ in range(120):
                if await ev("Z!==TOWN&&!HAZIR297.is()"): break
                await g.wait_for_timeout(300)
            A(await ev("(()=>{const x=Math.floor(Z.start.x),y=Math.floor(Z.start.z);let n=0;for(const[a,b]of[[1,0],[-1,0],[0,-1],[0,1]])n+=Z.grid[(y+b)*Z.W+x+a]===0;return n>=3&&!Z.inter.some(i=>i.kind==='curse5')})()"), 'ilk oda: çıkış açık, rastgele sunak yok')
        A(not hata, f'sayfa hatası yok {hata[:2]}'); A(not eksik, f'eksik baskı dosyası yok {eksik[:3]}')
        await b.close()
    s.shutdown()
asyncio.run(ana()); sys.exit(1 if KOT else 0)
