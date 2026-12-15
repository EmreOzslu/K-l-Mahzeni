#!/usr/bin/env python3
"""Gece sondası: oyunu tarayıcıda gerçek akışlarla dolaştırır, sayfa hatalarını yığınlarıyla toplar.
İki sınıf × (kasaba panelleri, NPC'ler, mahzen katları, savaş, beceri, ganimet, ölüm/dirilme, bölge geçişi).
Kullanım: python3 tools/tests/gece_sonda.py   (KM_CHROME gerekir). Çıkış: hata varsa 1; özet stdout'a.
"""
import asyncio, functools, glob, http.server, os, socketserver, sys, threading, json

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
UA = 'Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36'


def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    s = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s, s.server_address[1]


STEPS = [
    ('paneller', "['inv','pas','skills','set','x'].forEach(k=>{try{openPanel(k);closePanel();}catch(e){throw new Error('panel '+k+': '+e.message)}})"),
    ('npc', "['smith','alch','stash','wp','tier','device','vendor','gamble','merc','jewel'].forEach(k=>{try{openNpc(k);}catch(e){if(!/undefined|not a function/.test(e.message))throw e}try{closePanel();modalClose();}catch(e){}})"),
    ('kat1', "enterFloor(1,11)"),
    ('savas', "(()=>{const t=Object.keys(ENEMY);for(let i=0;i<14;i++)spawnEnemy(Z,t[i%t.length],P.x+3+Math.cos(i)*4,P.z+Math.sin(i)*4,i%5===0?2:i%3===0?1:0);return Z.enemies.length})()"),
    ('beceri', "(()=>{for(let r=0;r<6;r++)for(let i=0;i<5;i++){try{P.cd&&(P.cd[i]=0);useSkill(i)}catch(e){throw new Error('useSkill '+i+': '+e.message)}}return 1})()"),
    ('bekle', None),
    ('oldur', "(()=>{for(const e of Z.enemies.slice())if(!e.dead)killEnemy(e,null,{});return Z.ground?Z.ground.length:0})()"),
    ('bekle', None),
    ('ganimet', "(()=>{let n=0;for(const o of (Z.ground||[]).slice()){try{pickup(o,true);n++}catch(e){throw new Error('pickup: '+e.message)}}return n})()"),
    ('canta', "(openPanel('inv'),closePanel())"),
    ('giyin', "(()=>{smartEquip();return P.inv.length})()"),
    ('iksir', "(()=>{P.hp=1;flask(0);flask(1);return P.fl.join(',')})()"),
    ('xp', "(()=>{gainXp(5000);return P.lvl})()"),
    ('sok', "(()=>{const it=P.inv.find(i=>i.kind==='gear'&&!i.lock);if(it)salvage(it);return P.inv.length})()"),
    ('binek', "(()=>{try{toggleMount()}catch(e){throw e}return !!P.riding})()"),
    ('ayarlar', "(()=>{openPanel('set');const b=[...document.querySelectorAll('#panel input[type=checkbox]')].slice(0,40);b.forEach(x=>{x.click();x.click()});closePanel();return b.length})()"),
    ('sekmeler', "(()=>{let n=0;const run=(open)=>{open();const seen=new Set();for(let g=0;g<30;g++){const b=[...document.querySelectorAll('#pTabs [data-tab], #panel [data-tab]')].find(x=>!seen.has(x.dataset.tab)&&x.offsetParent!==null);if(!b)break;seen.add(b.dataset.tab);try{b.click();n++}catch(e){throw new Error('sekme '+b.dataset.tab+': '+e.message)}}closePanel();};['inv','pas','skills','x','set'].forEach(k=>run(()=>openPanel(k)));['smith','alch','occ','device','wp','stash','tier','vendor','gamble','merc','jewel'].forEach(k=>run(()=>openNpc(k)));return n})()"),
    ('kayit', "(()=>{save();const r=loadSave();return typeof r})()"),
    ('olu_panel', "(()=>{P.hp=0;playerDie();openPanel('inv');closePanel();openNpc('smith');closePanel();for(let i=0;i<5;i++)useSkill(i);respawn();return P.hp>0})()"),
    ('cift_kat', "(()=>{enterFloor(3,31);enterFloor(4,41);return Z.enemies.length})()"),
    ('binek_savas', "(()=>{toggleMount();for(let i=0;i<5;i++)useSkill(i);toggleMount();return 1})()"),
    ('dogal_olum', "(()=>{const t=Object.keys(ENEMY);for(let i=0;i<20;i++)spawnEnemy(Z,t[(i*7)%t.length],P.x+1+Math.cos(i),P.z+Math.sin(i),2);P.hp=Math.min(P.hp,5);return Z.enemies.length})()"),
    ('bekle', None),
    ('bekle', None),
    ('dirilme2', "(()=>{if(P.dead)respawn();return P.dead?0:1})()"),
    ('kasaba_hizli', "(()=>{enterFloor(2,21);const t=Object.keys(ENEMY);for(let i=0;i<10;i++)spawnEnemy(Z,t[i%t.length],P.x+2,P.z+2,1);goTown();return 1})()"),
    ('bekle', None),
    ('kat5', "enterFloor(5,55)"),
    ('in', "(()=>{descend();return Z.floor})()"),
    ('kat10', "enterFloor(10,66)"),
    ('patron', "(()=>{const b=Object.keys(BOSS||{});if(b.length){const e=spawnEnemy(Z,b[0],P.x+4,P.z,2,{boss:1});if(e)killEnemy(e,null,{});}return b.length})()"),
    ('bekle', None),
    ('olum', "(()=>{P.hp=0;playerDie();return 1})()"),
    ('bekle', None),
    ('dirilme', "respawn()"),
    ('kasaba', "goTown()"),
    ('bekle', None),
]


async def run(p, port, cls, w, h, mob):
    exe = os.environ.get('KM_CHROME') or (sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome')) or [None])[0]
    b = await p.chromium.launch(executable_path=exe, args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'])
    ctx = await b.new_context(viewport={'width': w, 'height': h}, is_mobile=mob, has_touch=mob, user_agent=UA if mob else None)
    pg = await ctx.new_page()
    errs, cur, uy = [], ['yukleme'], []
    pg.on('pageerror', lambda e: errs.append({'adim': cur[0], 'hata': str(e)[:300], 'yigin': (getattr(e, 'stack', '') or '')[:900]}))
    pg.on('console', lambda m: errs.append({'adim': cur[0], 'hata': 'konsol: ' + m.text[:300]}) if m.type == 'error' and 'WebSocket' not in m.text and 'mqtt' not in m.text else (uy.append(cur[0] + ': ' + m.text[:260]) if m.type == 'warning' and ('Error' in m.text or m.text.startswith('ON') or 'undefined' in m.text) else None))
    await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')")
    await pg.goto(f'http://127.0.0.1:{port}/index.html')
    await pg.wait_for_timeout(4000)
    ev = lambda c: pg.evaluate('c=>window.__ev(c)', c)
    clean = "(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
    await ev(clean)
    await pg.evaluate("()=>document.querySelector('#bNew').click()")
    await pg.wait_for_timeout(1500)
    await pg.wait_for_selector('#cName', state='visible', timeout=120000)
    await pg.evaluate("c=>{const b=document.querySelector('[data-cls=\"'+c+'\"]');b&&b.click()}", cls)
    await pg.wait_for_timeout(500)
    await pg.fill('#cName', 'Sonda')
    await pg.evaluate("()=>document.querySelector('#cGo').click()")
    await pg.wait_for_timeout(5000)
    await ev(clean)
    for _ in range(30):
        await ev("(()=>{try{if(typeof shipFinish176==='function'&&SHIP176.active)shipFinish176()}catch(e){};return 1})()")
        if await ev("!!(P&&P.rig)"):
            break
        await pg.wait_for_timeout(1000)
        await ev(clean)
    res = {'baslangic': await ev("JSON.stringify({rig:!!(P&&P.rig),cls:P&&P.cls,z:Z&&Z.kind,town:typeof TOWN,mode:typeof MODE!=='undefined'?MODE:null,run:typeof RUN!=='undefined'?RUN:null,ekran:[...document.querySelectorAll('#title,#create,#charSel,#cScr')].map(x=>x.id+':'+getComputedStyle(x).display)})")}
    for name, code in STEPS:
        cur[0] = name
        if code is None:
            await pg.wait_for_timeout(2500)
            continue
        try:
            r = await ev(f"(()=>{{try{{const v=({code});return 'ok:'+(typeof v==='object'?'':v)}}catch(e){{return 'HATA:'+e.message+' @'+String(e.stack||'').split('\\n').slice(1,4).join(' | ')}}}})()")
        except Exception as e:
            r = 'HATA(pw):' + str(e)[:200]
        res[name] = r
        if str(r).startswith('HATA'):
            errs.append({'adim': name, 'hata': str(r)[:600]})
        await pg.wait_for_timeout(700)
        await ev(clean)
    try:
        fps = await ev("(()=>{let n=0;const t0=performance.now();return new Promise(r=>{function f(){n++;if(performance.now()-t0<3000)requestAnimationFrame(f);else r(n/3)}requestAnimationFrame(f)})})()")
    except Exception:
        fps = None
    res['uyarilar'] = sorted(set(uy))[:25]
    await b.close()
    return errs, res, fps


DIAG = "(()=>{const c=document.querySelector('#cName');const ch=[];let e=c;while(e&&e!==document.body){const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden'||+s.opacity===0)ch.push((e.id||e.className||e.tagName)+':'+s.display+'/'+s.visibility+'/'+s.opacity);e=e.parentElement}const t=document.elementFromPoint(innerWidth/2,innerHeight/2);return JSON.stringify({cName:!!c,gizleyen:ch,ortada:t&&(t.id||t.className||t.tagName),acik:[...document.querySelectorAll('body>*')].filter(x=>getComputedStyle(x).display!=='none').map(x=>x.id||x.className).slice(0,25)})})()"


async def tani(p, port, w, h, mob):
    exe = os.environ.get('KM_CHROME') or (sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome')) or [None])[0]
    b = await p.chromium.launch(executable_path=exe, args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'])
    ctx = await b.new_context(viewport={'width': w, 'height': h}, is_mobile=mob, has_touch=mob, user_agent=UA if mob else None)
    pg = await ctx.new_page()
    await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')")
    await pg.goto(f'http://127.0.0.1:{port}/index.html')
    await pg.wait_for_timeout(5000)
    print('  tanı açılış:', await pg.evaluate('c=>window.__ev(c)', DIAG))
    await pg.evaluate("()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());const b=document.querySelector('#bNew');b&&b.click()}")
    await pg.wait_for_timeout(5000)
    print('  tanı yeni:', await pg.evaluate('c=>window.__ev(c)', DIAG))
    await b.close()


async def main():
    from playwright.async_api import async_playwright
    srv, port = serve()
    bad = 0
    async with async_playwright() as p:
        if '--tani' in sys.argv:
            try:
                await tani(p, port, 393, 851, True)
            except Exception as e:
                print('  tanı hata', str(e)[:300])
        KAP = os.environ.get('SONDA_KAPSAM', '')  # ör. 'sovalye:yatay,cadi:yatay'; boşsa hepsi
        for cls in ('sovalye', 'cadi'):
            for vname, w, h, mob in (('yatay', 851, 393, True), ('masa', 1280, 720, False)):
                if KAP and f'{cls}:{vname}' not in KAP.split(','):
                    continue
                errs, res, fps = await run(p, port, cls, w, h, mob)
                bad += bool(errs)
                print(f"{'✔' if not errs else '✘'} {cls}/{vname} hata {len(errs)} · fps~{fps}", flush=True)
                print('  adımlar:', json.dumps(res, ensure_ascii=False)[:1500])
                seen = set()
                for e in errs:
                    k = e['hata'][:120]
                    if k in seen:
                        continue
                    seen.add(k)
                    print('  ✘', json.dumps(e, ensure_ascii=False)[:1400])
    srv.shutdown()
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    asyncio.run(main())
