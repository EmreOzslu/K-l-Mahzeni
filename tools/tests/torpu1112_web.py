#!/usr/bin/env python3
"""1112-1115 · Törpü paketi: pencere tuşları, kale etiketleri, ganimet günlüğü okunurluğu, kesik yazı, doku bütçesi, elit unvan çevirisi.
Kullanım: python3 tools/tests/torpu1112_web.py"""
import asyncio, functools, http.server, os, sys, threading
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, os.path.join(KOK, 'tools'))
from lib import oyun
from playwright.async_api import async_playwright
hata = []
def ok(ad, v, ek=''):
    print('✔' if v else '✘', ad, '' if v else ek, flush=True)
    if not v: hata.append(ad)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=KOK)); srv.daemon_threads = True
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_port}/index.html?lang=en'
MODAL = "(()=>{const o=document.getElementById('rcO');return!!o&&!o.classList.contains('hide')})()"
# kutusuna sığmayan ya da panelin altında kalan yazı
KESIK = """[...document.querySelectorAll('#pBody .skt b')].filter(e=>e.offsetHeight&&(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflowX!=='visible'||e.getBoundingClientRect().right>e.parentElement.getBoundingClientRect().right+1||e.getBoundingClientRect().left<e.parentElement.getBoundingClientRect().left-1)).map(e=>e.textContent)"""
GUNLUK = """(()=>{const L=document.getElementById('lootlog');L.textContent='';llPush('Realm law: enemies move 20% faster while you stand in the dark hall of the king');llPush('Iron Boots +3 gold');
const isik=c=>{const v=c.match(/[\\d.]+/g).map(Number);return(.2126*v[0]+.7152*v[1]+.0722*v[2])/255};
return[...L.children].filter(e=>e.offsetHeight).map(e=>{const c=getComputedStyle(e),a=(c.backgroundColor.match(/[\\d.]+/g)||[])[3];return{op:+c.opacity,px:parseFloat(c.fontSize)*(e.currentCSSZoom||1),yazi:isik(c.color),zemin:isik(c.backgroundColor),alfa:a==null?1:+a,satir:Math.floor(e.offsetHeight/parseFloat(c.lineHeight)),kesik:e.offsetTop+e.offsetHeight>L.offsetTop+L.offsetHeight+1&&e.offsetTop+e.offsetHeight>L.clientHeight+1||e.offsetHeight<parseFloat(c.lineHeight)}})})()"""

async def ac(b, mob):
    c = await b.new_context(viewport={'width': 844, 'height': 390} if mob else {'width': 1280, 'height': 720}, has_touch=mob, is_mobile=mob, locale='en-US', service_workers='block')
    pg = await c.new_page(); js = []; pg.on('pageerror', lambda e: js.append(str(e)[:200]))
    return pg, await oyun.gir(pg, URL, ciz=False), js

async def gunluk(ev, ad):
    r = await ev(GUNLUK)
    ok(f'{ad}: günlük satırı opak, koyu şeritte, en çok iki satır, kesilmez', bool(r) and all(x['op'] >= .99 and x['yazi'] - x['zemin'] > .6 and x['alfa'] >= .85 and x['satir'] <= 2 and not x['kesik'] for x in r), r)

async def masaustu(b):
    pg, ev, js = await ac(b, False)
    # kale etiketleri: kalenin içinde birkaç durakta en çok iki yazılı ad ve çakışma yok
    kotu = []
    for x, z in [(30, 32), (30, 41), (38, 38), (22, 36), (46, 40)]:
        await ev(f"(()=>{{P.x={x};P.z={z};return 1}})()"); await asyncio.sleep(1.3)
        # etiket turu 300 ms'de bir; iki tur arasında beliren ad bir sonrakinde ayıklanır
        for _ in range(4):
            r = await ev("""(()=>{const g=Z.labels.filter(l=>l.el&&l.el.style.display!=='none'&&getComputedStyle(l.el).visibility!=='hidden'),k=g.map(l=>l.el.getBoundingClientRect());let c=0;
for(let i=0;i<k.length;i++)for(let j=i+1;j<k.length;j++)if(ov126(k[i],k[j],-2))c++;return[g.filter(l=>!l.el._far).length,c]})()""")
            if r[0] <= 2 and not r[1]: break
            await asyncio.sleep(.4)
        if r[0] > 2 or r[1]: kotu.append([x, z, r])
    ok('kalede en çok 2 yazılı etiket, çakışma yok', not kotu, kotu)
    await gunluk(ev, 'masaüstü')
    await ev("(()=>{openPanel('skills');return 1})()"); await asyncio.sleep(.6)
    r = await ev(KESIK); ok('beceri adları kesilmez', not r, r)
    await ev("(()=>{openPanel('inv');return 1})()"); await asyncio.sleep(.6)
    r = await ev("(()=>{const p=document.getElementById('pBody').getBoundingClientRect(),s=[...document.querySelectorAll('#pBody .st5 .sb5')].map(e=>e.getBoundingClientRect());return[s.length,Math.max(...s.map(x=>x.bottom))-p.bottom]})()")
    ok('çanta özetinin son satırı panelin içinde', r[0] >= 5 and r[1] <= 0, r)
    await ev('(()=>{closePanel();return 1})()')
    # tuşlar
    async def bas(k): await pg.keyboard.press(k); await asyncio.sleep(.35)
    for k, d in [('KeyI', 'PANEL'), ('KeyK', 'PANEL'), ('KeyP', 'PANEL'), ('KeyM', 'MAP114.on'), ('KeyL', MODAL), ('KeyN', MODAL)]:
        r = []
        for t in (k, k, k, 'Escape'):
            if t == 'Escape': await asyncio.sleep(.5)  # yeni açılan pencere ilk 0,4 sn tıklamayı bilerek yutar
            await bas(t); r.append(bool(await ev(d)))
        ok(f'{k} açar, kapatır; Esc kapatır', r == [True, False, True, False], r)
        await ev(oyun.TEMIZ)
    await oyun.kat(pg, 6, 2)
    await ev("(()=>{P.lvl=30;self.__o=[];ON.add('skill',i=>__o.push('beceri'+i),0,'t1112');ON.add('roll',()=>__o.push('takla'),0,'t1112');return 1})()")
    for ad, k in [('çanta', 'KeyI'), ('harita', 'KeyM'), ('kitap', 'KeyL')]:
        await ev('(()=>{__o.length=0;P.rollCd=0;return 1})()'); await bas(k)
        for t in ('ShiftLeft', 'Digit1', 'KeyT', 'KeyH'): await bas(t)
        r = [await ev('__o.join()'), await ev('Z.kind')]; ok(f'{ad} açıkken savaş ve kale tuşu çalışmaz', r == ['', 'dungeon'], r); await bas(k)
    await ev('(()=>{P.rollCd=0;return 1})()'); await bas('ShiftLeft'); r = await ev('__o.join()'); ok('pencere kapanınca takla çalışır', 'takla' in r, r)
    # doku bütçesi: boşta doku bütçeye iner, sahnedekine dokunulmaz, aynı kat yeniden kurulur
    for k in (20, 30, 13): await oyun.kat(pg, k, k); await asyncio.sleep(.8)
    r = await ev("""(()=>{const s=dokuTopla1113(scene,new Set()),on=[...s].filter(dokuYuklu1113).length,h=DOKU1113.butce;DOKU1113.butce=4*1048576;const n=dokuBudaj1113();DOKU1113.butce=h;return[n,on===[...s].filter(dokuYuklu1113).length,DOKU1113.butce/1048576]})()""")
    ok('boştaki model dokusu bırakılır, sahnedekiler durur', r[0] > 0 and r[1] and r[2] <= 64, r)
    # çeviri: elit unvanı ve birleşik metin
    r = await ev("[trStr12('· Vorgar, Gölge Dilencisi ödüllü · 90 sn içinde tam ödül'),trStr12('hedef ~15.5 sa'),trStr12('Kemik Kıran Sılık bu katta dolaşıyor')]")
    ok('birleşik metinler çevrilir', r[0] == '· Vorgar, Shadow Beggar bounty · full reward within 90 s' and r[1] == 'target ~15.5 h' and r[2] == 'Silik the Bonebreaker roams this floor', r)
    ok('masaüstü: sayfa hatası yok', not js, js[:3])

async def telefon(b):
    pg, ev, js = await ac(b, True)
    await gunluk(ev, 'telefon')
    await ev("(()=>{openPanel('skills');return 1})()"); await asyncio.sleep(.6)
    r = await ev(KESIK); ok('telefon: beceri adları kesilmez', not r, r)
    ok('telefon: sayfa hatası yok', not js, js[:3])

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'], executable_path=os.getenv('KM_CHROME') or None)
        await asyncio.gather(masaustu(b), telefon(b)); await b.close()
asyncio.run(main())
print('KALDI: ' + ', '.join(hata) if hata else 'GEÇTİ'); sys.exit(1 if hata else 0)
