#!/usr/bin/env python3
"""V8-12 · İlk 15 dakika ölçümü: yeni karakterle açılış → kale → kat 1 → kat 2 boyunca oyuncunun önüne çıkan
açılır pencere / yazı sayısı. Sayılanlar: modal (pencere), banner (ekran ortası başlık), msg (sol akışa eklenen satır),
say (NPC konuşma satırı), tip (ipucu kartı), ntfMid10 (orta bildirim). Her biri için aşama başına sayı, toplam karakter
ve en sık metinler. Oyun gerçek oynanmaz: aşamalar arası düşmanlar killEnemy ile öldürülür (savaş mesajları dahil olur).
Kullanım: python3 tools/ilk15.py [--json] [--taban] [--kapi]
  --taban: sonucu tools/ilk15_taban.json'a yazar; --kapi: toplam tabandan fazlaysa çıkış 1."""
import asyncio, functools, http.server, socketserver, threading, os, sys, glob, json
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TABAN = os.path.join(ROOT, 'tools', 'ilk15_taban.json')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
CLEAN = "(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
HOOK = r"""(()=>{if(window.__I15)return 1;const I={ph:'acilis',ev:[]};window.__I15=I;
 const txt=h=>{const d=document.createElement('div');d.innerHTML=String(h==null?'':h);return (d.textContent||'').replace(/\s+/g,' ').trim();};
 const rec=(k,t)=>{I.ev.push({k,ph:I.ph,t:txt(t).slice(0,90),n:txt(t).length});};
 const W=(name,fn)=>{try{const f=eval(name);if(typeof f!=='function'||f.__i15)return;const g=function(){try{fn.apply(this,arguments);}catch(e){}return f.apply(this,arguments);};g.__i15=1;eval(name+'=g');}catch(e){}};
 W('modal',h=>rec('modal',h));W('banner',(t,s)=>rec('banner',(t||'')+' · '+(s||'')));/* msg: oyuncunun gördüğü satır sayılır (#lootlog .ll ya da #msgs .msg; msg() oyunda ganimet günlüğüne yazar); birleştirilen tekrarlar sayılmaz */const mo=new MutationObserver(L=>{for(const m of L)for(const n of m.addedNodes)if(n.nodeType===1&&n.classList&&n.parentNode&&((n.classList.contains('ll')&&n.parentNode.id==='lootlog')||(n.classList.contains('msg')&&n.parentNode.id==='msgs')))rec('msg',n.innerHTML);});mo.observe(document.body,{childList:true,subtree:true});
 W('say',(n,lines)=>{for(const l of (lines||[]))rec('say',(n||'')+': '+l);});W('tip',(k,t)=>{if(!(P&&P.tips&&P.tips[k]))rec('tip',t);});W('ntfMid10',t=>rec('ntf',t));
 return 1;})()"""
SKIP = "(()=>{try{if(MODE==='ship176'&&typeof shipFinish176==='function')shipFinish176();}catch(e){}try{if(typeof IN27!=='undefined'&&IN27.on)end27();}catch(e){}return 1})()"
KILL = "(()=>{let n=0;for(const e of Z.enemies.slice()){if(e.dead)continue;try{killEnemy(e);n++;}catch(x){}if(n>=6)break;}return Z.enemies.filter(e=>!e.dead).length})()"

async def olc():
    async with async_playwright() as p:
        exe = os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0]
        b = await p.chromium.launch(executable_path=exe, args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await (await b.new_context(viewport={'width': 960, 'height': 540}, locale='tr-TR')).new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.add_init_script("localStorage.setItem('km_ver_seen','qa');")  # sürüm notu dışında hiçbir şey önceden "görüldü" sayılmaz
        await pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/index.html'); await pg.wait_for_timeout(4000)
        ev = lambda c: pg.evaluate('c=>window.__ev(c)', c)
        await ev(HOOK)
        ph = lambda n: ev(f"(()=>{{window.__I15.ph='{n}';return 1}})()")
        await pg.evaluate("()=>{const b=document.querySelector('#bNew');if(b)b.click()}"); await pg.wait_for_timeout(1500)
        await pg.wait_for_selector('#cName', state='visible', timeout=120000); await pg.fill('#cName', 'Ilk')
        await pg.evaluate("()=>document.querySelector('#cGo').click()")
        await pg.wait_for_timeout(45000)                      # açılış sahnesi kendi akışıyla
        await ph('kale'); await ev(SKIP); await pg.wait_for_timeout(2500); await ev(SKIP); await ev(CLEAN)
        await pg.wait_for_timeout(20000)                      # kalede dolaşmadan bekleme
        for f in (1, 2):
            await ph(f'kat{f}'); await ev(f"(()=>{{P.hp=ST.maxHp;enterFloor({f},{f*101});return 1}})()"); await pg.wait_for_timeout(4000)
            for _ in range(8):
                left = await ev(KILL); await pg.wait_for_timeout(2500)
                if not left: break
        out = json.loads(await ev("JSON.stringify(window.__I15.ev)"))
        await b.close()
    return out, errs

def ozet(ev):
    K = ['modal', 'banner', 'msg', 'say', 'tip', 'ntf']; P = ['acilis', 'kale', 'kat1', 'kat2']
    tab = {ph: {k: 0 for k in K} for ph in P}; ch = {ph: 0 for ph in P}; sik = {}
    for e in ev:
        if e['ph'] in tab: tab[e['ph']][e['k']] += 1; ch[e['ph']] += e['n']
        key = e['k'] + ' | ' + e['t'][:60]; sik[key] = sik.get(key, 0) + 1
    return tab, ch, sorted(sik.items(), key=lambda kv: -kv[1])[:15]

async def main():
    ev, errs = await olc()
    tab, ch, sik = ozet(ev)
    toplam = sum(sum(v.values()) for v in tab.values())
    if '--json' in sys.argv: print(json.dumps({'tab': tab, 'ch': ch, 'sik': sik, 'toplam': toplam, 'ev': ev}, ensure_ascii=False, indent=1)); return
    print(f"{'aşama':<8}" + ''.join(f'{k:>8}' for k in tab['acilis']) + f"{'toplam':>8}{'karakter':>10}")
    for ph, v in tab.items(): print(f'{ph:<8}' + ''.join(f'{n:>8}' for n in v.values()) + f'{sum(v.values()):>8}{ch[ph]:>10}')
    print(f'toplam {toplam} · en sık:')
    for k, n in sik: print(f'  {n:>3} × {k}')
    if errs: print('sayfa hatası:', errs[:3])
    if '--taban' in sys.argv: json.dump({'tab': tab, 'toplam': toplam}, open(TABAN, 'w'), ensure_ascii=False, indent=1); print('✔ taban yazıldı')
    elif os.path.exists(TABAN):
        t = json.load(open(TABAN))['toplam']; print(f"{'✔' if toplam <= t else '✘'} ilk15: {toplam} (taban {t})")
        if '--kapi' in sys.argv and toplam > t: sys.exit(1)
asyncio.run(main())
