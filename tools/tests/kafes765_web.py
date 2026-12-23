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
TASMA = """()=>{const P=document.getElementById('panel'),B=document.getElementById('pBody'),r=[],b=B.getBoundingClientRect();if(B.scrollWidth>B.clientWidth+2)r.push('panel yatay taşıyor '+B.scrollWidth+'/'+B.clientWidth);
for(const e of P.querySelectorAll('.k765as button,.k765in button,.k765k>b,.k765k>small,.k765h,.k765e')){const q=e.getBoundingClientRect();if(!q.width)continue;if(q.right>b.right+1||q.left<b.left-1)r.push('dışarı: '+e.textContent.slice(0,30));if(e.scrollWidth>e.clientWidth+2)r.push('metin sığmıyor '+e.scrollWidth+'/'+e.clientWidth+': '+e.textContent.slice(0,40));if(e.tagName==='BUTTON'&&q.height<34)r.push('küçük düğme '+Math.round(q.height)+': '+e.textContent.slice(0,20));}
const K=[...P.querySelectorAll('.k765as,.k765in,.w627route,.k765tb')].map(e=>[e.className,e.getBoundingClientRect()]);for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++){const x=K[i][1],y=K[j][1],w=Math.min(x.right,y.right)-Math.max(x.left,y.left),h=Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top);if(w>2&&h>2)r.push('üst üste: '+K[i][0]+' / '+K[j][0]);}return r;}"""
OLCU = """()=>{const f=e=>{const q=e.getBoundingClientRect();return [Math.round(q.left),Math.round(q.top),Math.round(q.width),Math.round(q.height)]};return JSON.stringify({ekran:[innerWidth,innerHeight],govde:f(document.getElementById('pBody')),kaydir:document.getElementById('pBody').scrollHeight,b:Object.fromEntries(['.w626art','.w627route','.w626go','.k765as','.k765in','.k765tb','.k765c'].map(s=>[s,document.querySelector('#panel '+s)?f(document.querySelector('#panel '+s)):0])),satir:[...document.querySelectorAll('#panel .k765k')].map(f)})}"""
async def main():
    bad = []
    async with async_playwright() as p:
        exe = os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0]
        b = await p.chromium.launch(executable_path=exe, args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'])
        pg = await (await b.new_context(**CTX)).new_page(); pg.set_default_timeout(180000)
        pg.on('pageerror', lambda e: bad.append('sayfa hatası ' + str(e)[:300])); pg.on('console', lambda m: print('  uyarı', m.text[:240]) if '765' in m.text or '766' in m.text else None)
        await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');")
        await pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/index.html?lang=tr', wait_until='domcontentloaded'); await pg.wait_for_function('()=>!!window.__ev'); await pg.evaluate("()=>{window.YUT=[];for(const f of ['stopImmediatePropagation','stopPropagation']){const o=Event.prototype[f];Event.prototype[f]=function(){if(this.type==='click'&&window.BSN)YUT.push(f+' '+Math.round(performance.now())+' '+(new Error().stack||'').split(String.fromCharCode(10)).slice(2,4).map(x=>x.trim().slice(0,90)).join(' < '));return o.apply(this,arguments);};}window.BAS=e=>{window.BSN=1;e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerType:'touch',pointerId:9}));e.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerType:'touch',pointerId:9}));e.click();window.BSN=0;};}"); await pg.wait_for_timeout(5000)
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
            await ses('kuyu0'); await ev("openNpc('wp');1"); await pg.wait_for_timeout(1500); await ses('panel0')
            print('durum', await ev("JSON.stringify({PANEL,NPCK,cls:document.getElementById('panel').className,son:!!KAFES765.U.son,k:document.querySelectorAll('#panel [data-k765]').length,mod:MODE,kat:Z.kind,g:guestNet()})"))
            for i in range(12 if EK == 'masa' else 2):
                o = await pg.evaluate("()=>{const e=document.querySelector('#panel [data-k765=\"l:ac\"]');const a=__ev('KAFES765.U.sec');BAS(e);return [!!a,!!__ev('KAFES765.U.sec')]}"); await pg.wait_for_timeout(350)
                n = await pg.evaluate("()=>[!!__ev('KAFES765.U.sec'),document.querySelectorAll('#panel .k765l').length]")
                if o[0] == o[1] or n[0] != o[1] or n[1] != int(o[1]): bad.append(f'taş listesi {i}: {o} {n}')
            print('yutulan', await pg.evaluate("()=>JSON.stringify([YUT.slice(0,6),__ev('[UI20.pd,GSHOW.get(document.getElementById(\"panel\")),GFX69.lost,performance.now()].map(String)')])"))
            for k in ('t:1', 'm:kapak', 'n:1', 'l:ac', 'c:tas', 'c:av'):
                
                if not await pg.evaluate("k=>{const e=document.querySelector(`#panel [data-k765=\"${k}\"]`);if(e)BAS(e);return !!e}", k): bad.append('düğme yok ' + k + ' ' + await ev("JSON.stringify([PANEL,NPCK,document.getElementById('panel').className,document.getElementById('pBody').innerText.slice(0,200)])"))
                await pg.wait_for_timeout(400)
            await pg.wait_for_timeout(900); await ses('panel1'); print('ölçü', await pg.evaluate(OLCU)); bad += await pg.evaluate(TASMA)
            await pg.evaluate("()=>BAS(document.querySelector('#panel [data-k765=\"l:ac\"]'))"); await pg.wait_for_timeout(700); await ses('panel2'); print('ölçü sade', await pg.evaluate(OLCU)); bad += await pg.evaluate(TASMA)
            await pg.evaluate("()=>BAS(document.querySelector('#panel [data-k765=\"r:hiz\"]'))"); await pg.wait_for_timeout(300); await pg.evaluate("()=>{const e=document.querySelector('.k765in');e.scrollIntoView({block:'end'})}"); await pg.wait_for_timeout(500); await ses('panel3'); bad += await pg.evaluate(TASMA)
            for s in ('.k765as', '.k765in', '.w627route', '.k765tb', '.k765c'):
                if not await pg.evaluate("s=>{const e=document.querySelector('#panel '+s);return !!e&&e.getBoundingClientRect().width>20}", s): bad.append('eksik bölüm ' + s)
            await ev("closePanel();1"); await pg.wait_for_timeout(2500); await ses('kuyu1')
        await b.close()
    bad = sorted(set(bad)); print('✘ ' + '\n✘ '.join(bad) if bad else '✔ kafes 765 ' + EK); sys.exit(1 if bad else 0)
asyncio.run(main())
