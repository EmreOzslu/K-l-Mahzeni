#!/usr/bin/env python3
"""B30 · ?lang=en ile ana panelleri açar, DOM'da kalan Türkçe karakterli (ğüşıöçĞÜŞİÖÇ) metin düğümlerini listeler.
Kullanım: python3 tools/i18n_audit.py [--tam: metni kesmeden yaz]   (rapor: stdout; çıkış kodu 0)"""
import asyncio, functools, http.server, socketserver, threading, os, glob, re
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT)); threading.Thread(target=s.serve_forever,daemon=True).start()
PANELS=['inv','skill','pas','set','codex','quest','map']
NPCS=['smith','alch','device','occ','wp','tier','stash']
import sys
LIM=1000 if '--tam' in sys.argv else 70
SCAN=("""(()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.nodeValue.trim();if(t.length>1&&/[ğüşıöçĞÜŞİÖÇ]/.test(t)&&n.parentNode&&n.parentNode.offsetParent&&!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))out.push(t.slice(0,LIM));}return [...new Set(out)];})()""").replace("LIM","%d"%LIM)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0],args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'])
        pg=await (await b.new_context(viewport={'width':851,'height':393})).new_page()
        await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');")
        await pg.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html?lang=en'); await pg.wait_for_timeout(4000)
        ev=lambda c: pg.evaluate('c=>window.__ev(c)',c)
        clean="(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
        await ev(clean); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1500)
        await pg.wait_for_selector('#cName',state='visible',timeout=120000); await pg.fill('#cName','QA')
        await pg.evaluate("()=>document.querySelector('#cGo').click()"); await pg.wait_for_timeout(5000)
        seen={}
        for k in ['title']+PANELS+['npc:'+n for n in NPCS]:
            try:
                await ev(clean)
                if k.startswith('npc:'): await ev("(()=>{openNpc('%s');return 1})()"%k[4:])
                elif k!='title': await ev("(()=>{openPanel('%s');return 1})()"%k)
                await pg.wait_for_timeout(700)
                for t in await ev(SCAN): seen.setdefault(t,k)
                # sekmeler: her sekmeyi sırayla aç (yalnız ilk sekme taranıyordu)
                n=await ev("(()=>document.querySelectorAll('#pTabs [data-tab]').length)()") if k!='title' else 0
                for i in range(n or 0):
                    await ev("(()=>{const b=document.querySelectorAll('#pTabs [data-tab]')[%d];if(b)b.click();return 1})()"%i); await pg.wait_for_timeout(400)
                    for t in await ev(SCAN): seen.setdefault(t,k+'/'+str(i))
            except Exception as e: print('! panel',k,str(e)[:80])
        # oyun ekranı: kasaba ve zindan HUD'u, etiketler, bildirimler
        for k,c in (('hud:kasaba',None),('hud:zindan',"(()=>{enterFloor(1,7);return 1})()"),('hud:zindan5',"(()=>{enterFloor(5,9);return 1})()")):
            try:
                await ev(clean)
                if c: await ev(c)
                await pg.wait_for_timeout(3000)
                for t in await ev(SCAN): seen.setdefault(t,k)
            except Exception as e: print('! ekran',k,str(e)[:80])
        print(f'{len(seen)} Türkçe metin kaldı')
        for t,k in seen.items(): print(f'  [{k}] {t}')
        await b.close()
asyncio.run(main())
