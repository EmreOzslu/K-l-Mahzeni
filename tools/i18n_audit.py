#!/usr/bin/env python3
"""B30 · İngilizce modda ekranda kalan Türkçe metni listeler (gerçek panel anahtarlarıyla, bütün sekmelerde).
Yakalama iki yolla: Türkçe harf (ğüşıöç) + oyunun kendi sözlüğünden çıkan harfsiz Türkçe sözcükler ("Hareket", "Rehber", "Kasaba").
Kişi adları ve İngilizcede de geçen sözcükler sayılmaz.
Kullanım: python3 tools/i18n_audit.py [--tam: metni kesmeden] [--kapi: metin kaldıysa çıkış 1]"""
import asyncio, functools, http.server, json, os, socketserver, sys, threading
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import oyun
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIM = 1000 if '--tam' in sys.argv else 90
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); srv.daemon_threads = True
threading.Thread(target=srv.serve_forever, daemon=True).start()
PANELS = ['inv', 'skills', 'pas', 'set', 'net']
NPCS = ['smith', 'alch', 'device', 'occ', 'wp', 'tier', 'stash']
PENCERE = [('harita', 'mapOpen114()'), ('mühür kitabı', 'K3qBook()'), ('lord kitabı', 'lordBook()'), ('tuşlar', 'kbOpen12()')]
HUD = [('kasaba', None), ('kat1', (1, 7)), ('kat5', (5, 9)), ('kat6', (6, 2)), ('kat18', (18, 3))]
# Sözlük: anahtarlar Türkçe, değerler İngilizce. Yalnız Türkçe tarafta geçen sözcük kalıntıdır.
KUR = r"""(()=>{const tr=new Set(),en=new Set(),W=/[A-Za-zğüşıöçĞÜŞİÖÇâîû']{4,}/g,ek=(s,t)=>{for(const w of String(t).match(W)||[])s.add(w.toLocaleLowerCase(s===tr?'tr':'en'))};
const gez=o=>{for(const k in o){ek(tr,k);const v=o[k];if(typeof v==='string')ek(en,v);else if(v&&typeof v==='object')for(const x of Object.values(v))if(typeof x==='string')ek(en,x)}};
gez(EN12D.ui);gez(EN12D.itW);gez(EN12D.mats);gez(EN12D.cur);gez(EN12D.en);gez(EN12D.enPre);gez(EN12D.adj);
for(const k of ['sk','cap'])for(const x of Object.values(EN12D[k]))for(const y of [].concat(x))ek(en,y);
for(const w of 'kasaba bonuslar rekoru hareket rehber kademe seviye bekliyor yok sonra kapat kalan toplam sandık sisli mahzen katta savaş ganimet oduncu usta ustası dilencisi kâhya kalekâhya haftalık sefer deposu beta1'.split(' '))tr.add(w);
const ad=new Set('ashbelow brorest'.split(' '));self.__tr12=new Set([...tr].filter(w=>!en.has(w)&&!ad.has(w)));
for(const w of 'kill level item boss combo shop minimap normal tag modern ritual portal panel metal form total ember kolbein folki kasha skuli'.split(' '))__tr12.delete(w);self.trMi12=x=>!en.has(x.toLowerCase())&&(__tr12.has(x.toLocaleLowerCase('tr'))||__tr12.has(x.toLowerCase()));return __tr12.size})()"""
SCAN = r"""(()=>{const out=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.nodeValue.trim(),p=n.parentElement;if(t.length<3||!p||/SCRIPT|STYLE|TEXTAREA|OPTION/.test(p.tagName)||!p.getClientRects().length||p.closest('[lang=tr],[data-dil-serbest]'))continue;
const kotu=/[ğüşıöçĞÜŞİÖÇ]/.test(t)||(t.match(/[A-Za-zâîû']{3,}/g)||[]).some(trMi12);if(kotu)out.push(t.replace(/\s+/g,' ').slice(0,LIM))}return out})()""".replace('LIM', str(LIM))

ETIKET = r"""(()=>{const s=new Set();for(const l of Z.labels)for(const t of [l.t,l.sub])if(t)s.add(String(t).trim());for(const i of Z.inter||[])if(typeof i.label==='string')s.add(i.label.trim());
for(const L of LD_LORDS)s.add(L.n).add(L.pw.n).add(L.pw.d);for(const q of K3QS)for(const t of [q.n,q.goal,q.done,...q.giver])s.add(t);for(const k of KB12)s.add(k[0]);for(const b of BOONS.concat(WX))for(const t of [b.n,b.d])if(t)s.add(t.replace(/\{\w\}/g,'5'));for(const t in ET161)s.add('Vor, '+t);
return[...s].map(t=>trStr12(t)||t).filter(t=>/[ğüşıöçĞÜŞİÖÇ]/.test(t)||(t.match(/[A-Za-zâîû']{3,}/g)||[]).some(trMi12))})()"""

async def sayfa(b, isler, hud):
    pg = await (await b.new_context(viewport={'width': 1280, 'height': 720}, locale='en-US')).new_page()
    ev = await oyun.gir(pg, f'http://127.0.0.1:{srv.server_address[1]}/index.html?lang=en', ciz=False)
    if not await ev(KUR): raise RuntimeError('sözlük kurulamadı')
    gor = {}; acilmadi = []
    async def bak(yer):
        for t in await ev(SCAN): gor.setdefault(t, yer)
    if hud:
        # o an ekranda olmayanlar tek tek çevrilir: kale etiketleri, lord adları, mühür görevleri, tuş adları, elit unvanları
        for t in await ev(ETIKET): gor.setdefault(t, 'ad')
        for ad, k in HUD:
            if k: await oyun.kat(pg, *k)
            for _ in range(8): await asyncio.sleep(.6); await bak('hud:' + ad)
    for ad, ac in PENCERE if hud else []:
        await ev(oyun.TEMIZ); await ev('(()=>{try{closePanel();modalClose();mapClose114()}catch(e){}return 1})()')
        await ev('(()=>{%s;return 1})()' % ac); await oyun.kare(pg, 8); await asyncio.sleep(.2); await bak('pencere:' + ad)
    for ad, ac in isler:
        await ev(oyun.TEMIZ); await ev('(()=>{try{closePanel()}catch(e){}return 1})()')
        try: await ev('(()=>{%s;return 1})()' % ac)
        except Exception as e: acilmadi.append(f'{ad}: {str(e)[:70]}'); continue
        await oyun.kare(pg, 8); await asyncio.sleep(.15)
        if not await ev('PANEL'): acilmadi.append(ad + ': panel kapalı'); continue
        await bak(ad)
        sek = await ev("[...document.querySelectorAll('#panel [data-tab],#panel [data-cg25]')].filter(b=>b.offsetParent).length")
        for i in range(sek):
            await ev("(()=>{const b=[...document.querySelectorAll('#panel [data-tab],#panel [data-cg25]')].filter(b=>b.offsetParent)[%d];if(b)b.click();return 1})()" % i)
            await oyun.kare(pg, 6); await asyncio.sleep(.1); await bak(f'{ad}/{i}')
    return gor, acilmadi

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'])
        pg = await b.new_page(); ev = await oyun.gir(pg, f'http://127.0.0.1:{srv.server_address[1]}/index.html?lang=en', ciz=False)
        xp = json.loads(await ev('JSON.stringify(Object.keys(XP))')); await pg.close()
        isler = [(k, f"openPanel('{k}')") for k in PANELS] + [('npc:' + n, f"openNpc('{n}')") for n in NPCS] + [('x:' + k, f"openX('{k}')") for k in xp]
        N = 3; r = await asyncio.gather(*[sayfa(b, isler[i::N], i == 0) for i in range(N)])
        gor = {}; yok = []
        for g, a in r:
            for t, y in g.items(): gor.setdefault(t, y)
            yok += a
        for a in yok: print('· açılmadı', a)
        print(f'{len(gor)} Türkçe metin kaldı ({len(isler)} panel, {len(isler)-len(yok)} açıldı)')
        for t, y in sorted(gor.items(), key=lambda x: x[1]): print(f'  [{y}] {t}')
        await b.close()
        return 1 if gor and '--kapi' in sys.argv else 0
sys.exit(asyncio.run(main()))
