#!/usr/bin/env python3
"""766 + 765 · gerçek tarayıcı kabulü: Kafese as paneli (telefon, küçük telefon, tablet, masaüstü; oyun dik telefonda açılmaz) ve manga görüntüsü.
python3 tools/tests/kafes765_web.py telefon|kucuk|tablet|masa|savas ÇIKTI_KLASÖRÜ   Çıkış 1: sayfa hatası, taşan düğme ya da eksik bölüm."""
import asyncio, glob, http.server, os, sys, threading, functools, json
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
EK, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
MOB = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
CTX = {'telefon': dict(viewport={'width': 844, 'height': 390}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=MOB),
       'kucuk': dict(viewport={'width': 667, 'height': 375}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=MOB),
       'tablet': dict(viewport={'width': 1180, 'height': 820}, is_mobile=True, has_touch=True, user_agent=MOB.replace('iPhone; CPU iPhone OS', 'iPad; CPU OS')),
       'masa': dict(viewport={'width': 1280, 'height': 720}), 'savas': dict(viewport={'width': 1280, 'height': 720})}[EK]
TASMA = """()=>{const B=document.getElementById('pBody'),r=[],b=B.getBoundingClientRect(),dok=matchMedia('(pointer:coarse)').matches;if(B.scrollWidth>B.clientWidth+2)r.push('panel yatay taşıyor '+B.scrollWidth+'/'+B.clientWidth);
const I=B.querySelector('.q4ic0');if(I.scrollWidth>I.clientWidth+1)r.push('sekme yatay taşıyor '+I.scrollWidth+'/'+I.clientWidth);
const L=[...B.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().width);for(const e of L){const q=e.getBoundingClientRect(),a=e.textContent.trim().slice(0,18);if(q.right>b.right+1||q.left<b.left-1)r.push('düğme dışarıda '+a);if(dok&&Math.min(q.width,q.height)<43.5)r.push('küçük dokunma '+a+' '+(q.width|0)+'x'+(q.height|0));if(!e.closest('.q4ic0')&&(q.bottom>b.bottom+1||q.top<b.top-1))r.push('sabit düğme taşıyor '+a);}
const S=[...B.querySelectorAll('.q4st')].map(e=>e.getBoundingClientRect());for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){const x=S[i],y=S[j];if(Math.min(x.right,y.right)-Math.max(x.left,y.left)>4&&Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>4)r.push('durak çakışması '+i+'/'+j);}
return r}"""
async def main():
    bad = []
    async with async_playwright() as p:
        exe = os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0]
        b = await p.chromium.launch(executable_path=exe, args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'])
        pg = await (await b.new_context(**CTX)).new_page(); pg.set_default_timeout(180000)
        pg.on('pageerror', lambda e: bad.append('sayfa hatası ' + str(e)[:300])); pg.on('console', lambda m: print('  uyarı', m.text[:240]) if '765' in m.text or '766' in m.text else None)
        await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');")
        await pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/index.html?lang=tr', wait_until='domcontentloaded'); await pg.wait_for_function('()=>!!window.__ev'); await pg.evaluate("()=>{window.BAS=e=>{e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerType:'touch',pointerId:9}));e.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerType:'touch',pointerId:9}));e.click();};}"); await pg.wait_for_timeout(5000)
        ev = lambda c: pg.evaluate('c=>window.__ev(c)', c)
        temiz = "(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};BOON_OPEN=false;return 1})()"
        ses = lambda ad: pg.screenshot(path=f'{OUT}/{EK}-{ad}.png', timeout=180000)
        await ev("SHIP176.pass=1;setSlot(0);startGame(newPlayer('sovalye','Deneme',0),true);1"); await pg.wait_for_timeout(9000); await ev(temiz)
        await ev("(()=>{try{if(MODE==='ship176')shipFinish176();}catch(e){}try{if(IN27.on)end27();}catch(e){}P.lvl=42;P.maxFloor=50;P.acts=1;P.tiersOpen=3;gateSeed27();calcStats();P.hp=ST.maxHp;return 1})()"); await pg.wait_for_timeout(4000); await ev(temiz)
        if EK == 'savas':
            for f in (24, 43):
                await ev(f"P.hp=ST.maxHp=1e7;enterFloor({f},{f*31+5});1"); await pg.wait_for_function(f"()=>window.__ev('Z.floor==={f}')"); await pg.wait_for_timeout(6000); await ev(temiz)
                print(await ev("JSON.stringify({once:Z.mng766.once,simdi:Z.enemies.length,manga:Z.mng766.manga.length})"))
                await ev("(()=>{const M=Z.mng766.manga.find(M=>M.length>=4&&M.some(e=>e.kal766)&&M.some(e=>e.hab766))||Z.mng766.manga[0],a=M[0],d=Math.hypot(Z.start.x-a.x,Z.start.z-a.z)||1,p=freeSpot(Z,a.x+(Z.start.x-a.x)/d*3.6,a.z+(Z.start.z-a.z)/d*3.6);P.x=p.x;P.z=p.z;P.ifr=99;return 1})()")
                await pg.wait_for_timeout(1500); await ses(f'manga{f}'); await pg.wait_for_timeout(5000); await ses(f'manga{f}b')
        else:
            # yükleme kartı (297) açıkken oyun bütün basışları bilerek yutar
            await pg.wait_for_function("()=>{const c=document.getElementById('kmWellLoad297');return !c||c.hidden}", timeout=60000)
            await ses('kuyu0'); await ev("openNpc('wp');1"); await pg.wait_for_timeout(1500); await pg.wait_for_function("()=>{const c=document.getElementById('kmWellLoad297');return !c||c.hidden}", timeout=60000); await ses('panel0')
            print('durum', await ev("JSON.stringify({PANEL,NPCK,cls:document.getElementById('panel').className,son:!!KAFES765.U.son,k:document.querySelectorAll('#panel [data-k765]').length,mod:MODE,kat:Z.kind,g:guestNet()})"))
            # 997: taşlar "Zorluk", koşular "Özel inişler" sekmesinde
            sek = lambda k: pg.evaluate("k=>{const e=document.querySelector(`#panel [data-t997=\"${k}\"]`);if(e)BAS(e);return !!e}", k)
            if not await sek('zo'): bad.append('sekme yok zo')
            await pg.wait_for_timeout(600)
            for i in range(4):
                o = await pg.evaluate("()=>{const e=document.querySelector('#panel [data-k765=\"l:ac\"]');const a=__ev('KAFES765.U.sec');BAS(e);return [!!a,!!__ev('KAFES765.U.sec')]}"); await pg.wait_for_timeout(450)
                n = await pg.evaluate("()=>[!!__ev('KAFES765.U.sec'),document.querySelectorAll('#panel .q4ln').length]")
                if o[0] == o[1] or n[0] != o[1] or n[1] != int(o[1]): bad.append(f'taş listesi {i}: {o} {n}')
            for k in ('t:1', 'm:kapak', 'n:1', 'l:ac', 'c:tas', 'c:av'):
                if not await pg.evaluate("k=>{const e=document.querySelector(`#panel [data-k765=\"${k}\"]`);if(e)BAS(e);return !!e}", k): bad.append('düğme yok ' + k)
                await pg.wait_for_timeout(400)
            st = await ev("[P.tier,P.ct63.k,P.ch25.nm,P.kafes765.l.join('+')].join()"); print('taşlar', st)
            if st != '1,kapak,true,tas+av': bad.append('taş durumu ' + st)
            await ses('panel1'); bad += await pg.evaluate(TASMA)
            for k in ('oz', 'sr', 'in'):
                if not await sek(k): bad.append('sekme yok ' + k)
                await pg.wait_for_timeout(500); await ses('panel-' + k); bad += [k + ' ' + x for x in await pg.evaluate(TASMA)]
            for s in ('.q4ku', '.q4kf svg', '.haz.w627route,.q4haz.w627route', '.q4git', '[data-w626-f]'):
                if not await pg.evaluate("s=>{const e=document.querySelector('#panel '+s.split(',').join(',#panel '));return !!e&&e.getBoundingClientRect().width>20}", s): bad.append('eksik bölüm ' + s)
            await ev("closePanel();1"); await pg.wait_for_timeout(2500); await ses('kuyu1')
        await b.close()
    bad = sorted(set(bad)); print('✘ ' + '\n✘ '.join(bad) if bad else '✔ kafes 765 ' + EK); sys.exit(1 if bad else 0)
asyncio.run(main())
