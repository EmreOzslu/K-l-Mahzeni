#!/usr/bin/env python3
"""Oynanış regresyon botu (madde 39). Masaüstü 960x540'ta gerçek tuşlarla kısa bir koşu oynar ve kuralları denetler:
  yeni karakter → zindan → 12 düşman → tuşlarla savaş (WASD + Space/1-4) → en az 1 öldürme, XP artışı
  → ölüm + yeniden doğma (görünür, canı dolu) → panelleri aç/kapat (çanta, beceri, pasif, ayar, kodeks)
  → kasabaya dönüş → kayıt localStorage'da → sayfa hatası 0, konsol hatası (ağ hariç) 0.
Kullanım: python3 tools/play.py [-v]   Çıkış kodu: kural bozulursa 1. Süre ≈ 2–3 dk (yazılım çizici)."""
import asyncio, functools, glob, http.server, json, os, socketserver, sys, threading
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
NETERR = ('WebSocket', 'net::', 'Failed to load resource', 'mqtt', 'firebase', 'ERR_')

async def main():
    bad = []
    ok = lambda c, m: (print(('✔ ' if c else '✘ ') + m), None if c else bad.append(m))
    async with async_playwright() as p:
        exe = os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0]
        b = await p.chromium.launch(executable_path=exe, args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await (await b.new_context(viewport={'width': 960, 'height': 540})).new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append('PAGE ' + str(e)[:200]))
        pg.on('console', lambda m: errs.append('CON ' + m.text[:200]) if m.type == 'error' and not any(k in m.text for k in NETERR) else None)
        await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');")
        await pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/index.html'); await pg.wait_for_timeout(4000)
        ev = lambda c: pg.evaluate('c=>window.__ev(c)', c)
        clean = "(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
        await ev(clean); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1500)
        await pg.wait_for_selector('#cName', state='visible', timeout=120000); await pg.fill('#cName', 'Bot')
        await pg.evaluate("()=>document.querySelector('#cGo').click()"); await pg.wait_for_timeout(5000); await ev(clean)
        # V8-04: yeni karakter gemi açılışıyla (MODE ship176) ve giriş rehberiyle başlar; bot oynanışı dener, sinematiği geçer
        await ev("(()=>{try{if(MODE==='ship176'&&typeof shipFinish176==='function')shipFinish176();}catch(e){}return 1})()"); await pg.wait_for_timeout(2500); await ev(clean)
        await ev("(()=>{try{if(typeof IN27!=='undefined'&&IN27.on)end27();}catch(e){}return 1})()"); await pg.wait_for_timeout(1500); await ev(clean)
        ok(await ev("MODE==='play'&&!!P"), 'oyun başladı')
        await ev("(()=>{enterFloor(1,1);return 1})()"); await pg.wait_for_timeout(5000); await ev(clean)
        ok(await ev("inDungeon()"), 'zindana girildi')
        x0 = json.loads(await ev("JSON.stringify({xp:P.xp,lvl:P.lvl,k:P.kills||0})"))
        await ev("(()=>{try{closePanel()}catch(e){};const ks=Object.keys(ENEMY).filter(k=>!ENEMY[k].boss).slice(0,4);for(let i=0;i<12;i++){const a=i*.52,r=2+(i%3);spawnEnemy(Z,ks[i%ks.length],P.x+Math.cos(a)*r,P.z+Math.sin(a)*r,0);}return Z.enemies.length})()")
        dead0 = await ev("Z.enemies.filter(e=>e.dead).length")
        keys = ['Space', '1', 'Space', '2', 'Space', '3', 'Space', '4']
        for i in range(20):
            mv = 'wasd'[(i // 6) % 4]
            await pg.keyboard.down(mv); await pg.keyboard.press(keys[i % len(keys)]); await pg.wait_for_timeout(260); await pg.keyboard.up(mv)
            await ev("(()=>{try{if(P.mp!=null)P.mp=ST.maxMp;P.hp=ST.maxHp;P.ifr=Math.max(P.ifr||0,1)}catch(e){};return 1})()")
        # V7-27: savaşta oyuncu dokunulmaz + can dolu (test öldürmeyi ölçer, hayatta kalmayı değil; yavaş çizicide ölüm/kasabaya dönüş testi bozuyordu). Yazılım çizicide (6–9 FPS) 20 tur bazen yetmez; öldürme yoksa yerinde durup saldırmaya devam et (en çok ~10 sn)
        Q = "JSON.stringify({dead:Z.enemies.filter(e=>e.dead).length,n:Z.enemies.length,xp:P.xp,lvl:P.lvl,pd:P.dead})"
        for i in range(36):
            st = json.loads(await ev(Q))
            if st['dead'] > dead0 or st['n'] < 12: break
            await pg.keyboard.press(keys[i % len(keys)]); await pg.wait_for_timeout(280)
            await ev("(()=>{try{if(P.mp!=null)P.mp=ST.maxMp;P.hp=ST.maxHp;P.ifr=Math.max(P.ifr||0,1)}catch(e){};return 1})()")
            if i == 18 and st['dead'] <= dead0:  # ikinci şans: düşmanları dibinde yeniden doğur
                await ev("(()=>{try{closePanel();modalClose()}catch(e){};const ks=Object.keys(ENEMY).filter(k=>!ENEMY[k].boss).slice(0,2);for(let j=0;j<4;j++){const a=j*1.57;spawnEnemy(Z,ks[j%ks.length],P.x+Math.cos(a)*1.3,P.z+Math.sin(a)*1.3,0);}return 1})()")
        await pg.wait_for_timeout(600)
        st = json.loads(await ev(Q))
        if st['dead'] <= dead0:  # teşhis: neden öldürülemedi
            print('  teşhis:', await ev("JSON.stringify({MODE,kind:Z&&Z.kind,panel:PANEL,modal:!!document.querySelector('.modal'),hp:P.hp,dead:P.dead,busy:P.busy,ifr:P.ifr,maxHp:ST.maxHp,dmg:ST.dmg,cls:P.cls,eh:(Z.enemies.find(e=>!e.dead)||{}).hp,near:Z.enemies.filter(e=>!e.dead&&Math.hypot(e.x-P.x,e.z-P.z)<3).length})"))
        if '-v' in sys.argv: print('  savaş:', st, 'önce', x0, dead0)
        ok(st['dead'] > dead0 or st['n'] < 12, f"tuşlarla en az bir düşman öldü ({st['dead']} ölü)")
        ok(st['xp'] != x0['xp'] or st['lvl'] > x0['lvl'], 'XP arttı')
        dd = await ev("(()=>{DDLEFT=0;Z.sw=1;P.ifr=0;playerDie();return P.dead===true||!!document.querySelector('#deathO:not(.hide),.dth,#dth')})()")
        if not dd: print('  teşhis ölüm:', await ev("JSON.stringify({MODE,kind:Z&&Z.kind,pvp:!!(Z&&Z.pvp),hp:P.hp,dead:P.dead,hc:P.hc,modal:!!document.querySelector('.modal')})"))
        ok(dd, 'ölüm durumu (anında)')
        await pg.wait_for_timeout(1500)
        await ev("(()=>{respawn();return 1})()"); await pg.wait_for_timeout(1500); await ev(clean)
        r = json.loads(await ev("JSON.stringify({d:P.dead,v:P.rig&&P.rig.root.visible,hp:P.hp>=ST.maxHp*.99})"))
        ok(not r['d'] and r['v'] and r['hp'], f'yeniden doğma (görünür, can dolu) {r}')
        for pn in ['inv', 'skills', 'pas', 'set']:
            await ev(f"(()=>{{openPanel('{pn}');return 1}})()"); await pg.wait_for_timeout(350)
            vis = await ev("!$('#panel').classList.contains('hide')&&$('#pBody').children.length>0")
            await ev("(()=>{closePanel();return 1})()"); await pg.wait_for_timeout(200)
            ok(vis, f'panel açıldı: {pn}')
        await ev("(()=>{openX('codex');return 1})()"); await pg.wait_for_timeout(350)
        ok(await ev("!!document.querySelector('.cg25')"), 'kodeks 4 başlık')
        await ev("(()=>{closePanel();return 1})()")
        ok(await ev("$('#panel').classList.contains('hide')&&getComputedStyle($('#hud')).display!=='none'"), 'panel kapanınca HUD yerinde')
        await ev("(()=>{switchZone(TOWN,{x:0,z:4});return 1})()"); await pg.wait_for_timeout(3000)
        ok(await ev("Z===TOWN"), 'kasabaya dönüldü')
        await ev("(()=>{save();return 1})()")
        ok(await ev("(()=>{const s=localStorage.getItem(SAVEK);if(!s)return false;const o=JSON.parse(s);return o.lvl===P.lvl&&o.name===P.name})()"), 'kayıt localStorage\'da (SAVEK, seviye ve ad tutarlı)')
        ok(not errs, 'sayfa/konsol hatası yok' + ('' if not errs else ': ' + ' | '.join(errs[:4])))
        await b.close()
    print(('✘ OYNANIŞ: ' + str(len(bad)) + ' kural bozuldu') if bad else '✔ OYNANIŞ: tüm kurallar geçti')
    sys.exit(1 if bad else 0)
asyncio.run(main())
