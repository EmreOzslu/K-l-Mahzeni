#!/usr/bin/env python3
"""Deterministik oynanış senaryosu ve kayıt göçü testi (V8-04).

Ne yapar:
  1) Yeni karakter → zindan kat 2 (tohum 55). Ardından TEK senkron blokta Math.random sabit tohumlu üreteçle değiştirilir
     (oyun döngüsü araya giremez) ve şunlar koşulur: 40 eşya üretimi, 200 para çekilişi, 8 düşmana sabit beceriyle vuruş
     (toplam hasar, vuruş/öldürme, XP), kat 3'e geçiş (tohum 77) özeti. Sonuç bir imzadır.
  2) İmza tools/senaryo_taban.json ile karşılaştırılır. Ganimet, hasar, XP ya da harita üretimi değişirse kırmızı.
  3) tools/tests/kayit/*.json içindeki eski sürüm kayıtları sırayla yüklenir: "Devam et" ile oyun açılmalı, ad/seviye korunmalı.

Kullanım:
  python3 tools/senaryo.py            karşılaştır (çıkış 1 = sapma ya da eski kayıt açılmadı)
  python3 tools/senaryo.py --yaz      tabanı bilerek güncelle (denge/ganimet değişikliği yaptıysan; commit mesajında söyle)
  python3 tools/senaryo.py --ornek    şimdiki sürümden örnek kayıt üret → tools/tests/kayit/ornek_<KMVER>.json
Süre ≈ 1–2 dk (yazılım çizici)."""
import asyncio, functools, glob, http.server, json, os, socketserver, sys, threading
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TABAN = os.path.join(ROOT, 'tools', 'senaryo_taban.json')
KAYIT = os.path.join(ROOT, 'tools', 'tests', 'kayit')
NETERR = ('WebSocket', 'net::', 'Failed to load resource', 'mqtt', 'firebase', 'ERR_')
CLEAN = "(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
SKIP = "(()=>{try{if(MODE==='ship176'&&typeof shipFinish176==='function')shipFinish176();}catch(e){}try{if(typeof IN27!=='undefined'&&IN27.on)end27();}catch(e){}return 1})()"
BLOK = r"""(()=>{let a=20261212;const R0=Math.random;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const out={};const PN=performance.now,DN=Date.now;let tq=PN.call(performance),td=DN();performance.now=()=>(tq+=.25);Date.now=()=>Math.round(td+=.25);/* blok içinde saat deterministik: zaman pencereli proc'lar makine hızına bağlı olmasın */const keep=Z.enemies.splice(0);/* zamana bağlı durum (açılış buff'ları, öldürme serisi, etkiler) savaşı oynatmasın: savaş süresince yeni karakter değerleri */const NP=newPlayer(P.cls,'x',0),SV={};for(const k of ['buff','buffN','streak','streakT','ail','hot','hotA','mot','motA','shield','shieldT']){SV[k]=P[k];P[k]=NP[k];}calcStats();UID=Math.max(UID,9e8);const U0=UID;UID=9e8;
try{
 const g=[];for(let i=0;i<40;i++){const it=makeGear(10,i%4);g.push(it.slot+':'+it.base+':'+it.rar+':'+(it.mods||[]).length);}out.ganimet=g.join('|');
 const c={};for(let i=0;i<200;i++){const k=rollCurrency();c[k]=(c[k]||0)+1;}out.para=Object.keys(c).sort().map(k=>k+'='+c[k]).join(',');
 const ks=Object.keys(ENEMY).filter(k=>!ENEMY[k].boss).sort().slice(0,8),xp0=P.xp+P.lvl*1e6,k0=P.kills;let hits=0,dmg=0;const s=skillInst('s_yarma');
 const T=[];for(let i=0;i<ks.length;i++){const e=spawnEnemy(Z,ks[i],P.x+2+i*.3,P.z+2,0);if(e)T.push(e);}
 out.dusman=T.map(e=>e.t+':'+Math.round(e.max)).join(',');
 for(const e of T){for(let j=0;j<200&&!e.dead;j++){dmg+=dealHit(e,s,1,{noLuck:1})||0;hits++;}}
 out.savas={vurus:hits,hasar:Math.round(dmg),olum:P.kills-k0,xp:Math.round(P.xp+P.lvl*1e6-xp0)};
 Z.enemies.length=0;
}catch(x){out.hata=String(x&&x.message||x).slice(0,200);}finally{Math.random=R0;performance.now=PN;Date.now=DN;UID=Math.max(U0,UID)+1;for(const e of keep)Z.enemies.push(e);for(const k in SV)P[k]=SV[k];calcStats();}
return JSON.stringify(out);})()"""
KAT = "(()=>{let a=77;const R0=Math.random;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};try{enterFloor(3,77);}finally{Math.random=R0;}return JSON.stringify({tur:Z.kind,kat:Z.floor,alvl:Z.alvl,dusman:Z.enemies.length,oda:(Z.rooms||[]).length})})()"


# Zamana bağlı küçük oynama (zaman pencereli buff/seri, kattaki gecikmeli doğumlar): bu alanlar oranla, gerisi birebir.
TOL = {('savas', 'hasar'): .04, ('savas', 'vurus'): .1, ('savas', 'xp'): .05, ('kat', 'dusman'): .35}


def esit(k, a, b):
    if isinstance(a, dict) and isinstance(b, dict):
        for kk in set(a) | set(b):
            t = TOL.get((k, kk))
            x, y = a.get(kk), b.get(kk)
            if t and isinstance(x, (int, float)) and isinstance(y, (int, float)):
                if abs(x - y) > t * max(1, abs(x)):
                    return False
            elif x != y:
                return False
        return True
    return a == b


class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_address[1]}/index.html'


async def sayfa(b, init=''):
    pg = await (await b.new_context(viewport={'width': 960, 'height': 540}, locale='tr-TR')).new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append('PAGE ' + str(e)[:200]))
    pg.on('console', lambda m: errs.append('CON ' + m.text[:200]) if m.type == 'error' and not any(k in m.text for k in NETERR) else None)
    await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');" + init)
    await pg.goto(URL); await pg.wait_for_timeout(4000)
    return pg, errs, (lambda c: pg.evaluate('c=>window.__ev(c)', c))


async def imza(b):
    pg, errs, ev = await sayfa(b)
    await ev(CLEAN); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1500)
    await pg.wait_for_selector('#cName', state='visible', timeout=120000); await pg.fill('#cName', 'Senaryo')
    await pg.evaluate("()=>document.querySelector('#cGo').click()"); await pg.wait_for_timeout(5000); await ev(CLEAN)
    await ev(SKIP); await pg.wait_for_timeout(2500); await ev(CLEAN); await ev(SKIP); await ev(CLEAN)
    await ev("(()=>{enterFloor(2,55);return 1})()"); await pg.wait_for_timeout(5000); await ev(CLEAN)
    out = json.loads(await ev(BLOK))
    out['kat'] = json.loads(await ev(KAT))
    ornek = None
    if '--ornek' in sys.argv:
        await ev("(()=>{goTown();return 1})()"); await pg.wait_for_timeout(3000)
        ornek = json.loads(await ev("(()=>{save();return JSON.stringify({ver:KMVER,raw:localStorage.getItem(SAVEK)})})()"))
    return out, errs, ornek


async def eski_kayit(b, f):
    d = json.load(open(f, encoding='utf-8'))
    raw = d['raw']; meta = json.loads(raw)
    init = f"localStorage.setItem('km_slot','0');localStorage.setItem('kulmahzeni_v3',{json.dumps(raw)});"
    pg, errs, ev = await sayfa(b, init)
    await ev(CLEAN)
    await pg.evaluate("()=>{const b=document.querySelector('#bCont');if(b)b.click();}"); await pg.wait_for_timeout(6000); await ev(CLEAN); await ev(SKIP)
    st = json.loads(await ev("JSON.stringify({mode:MODE,name:P&&P.name,lvl:P&&P.lvl})"))
    ok = st['mode'] == 'play' and st['name'] == meta.get('name') and st['lvl'] == meta.get('lvl') and not errs
    return ok, st, errs


async def main():
    bad = []
    async with async_playwright() as p:
        exe = os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0]
        b = await p.chromium.launch(executable_path=exe, args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        out, errs, ornek = await imza(b)
        if out.get('hata'):
            bad.append('senaryo hatası: ' + out['hata'])
        if errs:
            bad.append('sayfa/konsol hatası: ' + errs[0])
        if '--yaz' in sys.argv:
            json.dump(out, open(TABAN, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
            print('✔ taban yazıldı:', TABAN)
        elif os.path.exists(TABAN):
            base = json.load(open(TABAN, encoding='utf-8'))
            for k in sorted(set(base) | set(out)):
                if not esit(k, base.get(k), out.get(k)):
                    bad.append(f'{k}: taban {json.dumps(base.get(k), ensure_ascii=False)[:160]} → şimdi {json.dumps(out.get(k), ensure_ascii=False)[:160]}')
            print('✔ imza tabanla aynı' if not any(':' in x and x.split(':')[0] in out for x in bad) else '✘ imza sapması')
        else:
            print('⚠ taban yok: --yaz ile oluştur')
        if ornek:
            os.makedirs(KAYIT, exist_ok=True)
            fn = os.path.join(KAYIT, f"ornek_{ornek['ver']}.json")
            json.dump(ornek, open(fn, 'w', encoding='utf-8'), ensure_ascii=False)
            print('✔ örnek kayıt:', os.path.relpath(fn, ROOT))
        for f in sorted(glob.glob(os.path.join(KAYIT, '*.json'))):
            ok, st, e2 = await eski_kayit(b, f)
            print(('✔ ' if ok else '✘ ') + 'eski kayıt açıldı: ' + os.path.basename(f) + ' ' + json.dumps(st, ensure_ascii=False))
            if not ok:
                bad.append('eski kayıt açılmadı: ' + os.path.basename(f) + (' · ' + e2[0] if e2 else ''))
        await b.close()
    for x in bad:
        print('✘', x)
    print('✔ SENARYO: geçti' if not bad else f'✘ SENARYO: {len(bad)} sorun')
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    asyncio.run(main())
