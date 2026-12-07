#!/usr/bin/env python3
"""Görsel regresyon: arayüzün (3B sahne gizlenir) sabit durumlarda ekran görüntüsünü alır, referansla piksel piksel karşılaştırır.
Durumlar: kasaba HUD'u, açık paneller (inv, set, skills, pas), zindan HUD'u. Görünümler: android-yatay, masaustu.
  python3 tools/gorsel.py --ref     → referansı (yeniden) çek  (bir değişiklikten ÖNCE çalıştır)
  python3 tools/gorsel.py           → karşılaştır: değişen piksel oranı + fark görüntüsü (kırmızı = değişen)
Referans ve farklar depoya girmez: ~/.cache/km-gorsel/ (KM_GORSEL ile değişir). Eşik: durum başına %2,5 (zindan, aynı tohumla bile ~%1,4 oynar) (KM_ESIK).
Canlı sayılar (altın, süre, FPS) küçük farklar üretir; asıl aranan, kayan/kaybolan/üst üste binen panellerdir."""
import asyncio, functools, http.server, os, socketserver, sys, threading, glob
import numpy as np
from PIL import Image
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.environ.get('KM_GORSEL') or os.path.expanduser('~/.cache/km-gorsel')
ESIK=float(os.environ.get('KM_ESIK','2.5'))
REF='--ref' in sys.argv
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT)); threading.Thread(target=s.serve_forever,daemon=True).start()
UA='Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36'
VIEWS=[('android-yatay',851,393,True,UA),('masaustu',1366,768,False,None)]
HIDE="""(()=>{let st=document.getElementById('gv');if(!st){st=document.createElement('style');st.id='gv';document.head.appendChild(st);}
st.textContent='canvas{visibility:hidden!important}*{animation:none!important;transition:none!important;caret-color:transparent!important}#fps,#kmver,.dmg,.msg,.ll,#lootlog,#bark10,#minimap,#mm{visibility:hidden!important}';return 1})()"""
def cmp(a,b,dst):
    A=np.asarray(Image.open(a).convert('RGB'),dtype=np.int16);B=np.asarray(Image.open(b).convert('RGB'),dtype=np.int16)
    if A.shape!=B.shape: return 100.0
    m=(np.abs(A-B).max(axis=2)>28);p=float(m.mean()*100)
    if p>0:
        v=(B*.35).astype(np.uint8);v[m]=[255,40,40];Image.fromarray(v).save(dst)
    return p
async def main():
    bad=0
    async with async_playwright() as p:
        exe=os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0]
        b=await p.chromium.launch(executable_path=exe,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        for nm,W,H,mob,ua in VIEWS:
            d=os.path.join(OUT,nm);os.makedirs(d,exist_ok=True)
            ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,user_agent=ua)
            pg=await ctx.new_page()
            await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');Math.random=(()=>{let x=12345;return()=>((x=(x*16807)%2147483647)/2147483647)})();")
            await pg.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html'); await pg.wait_for_timeout(3500)
            ev=lambda c: pg.evaluate('c=>window.__ev(c)',c)
            clean="(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor,#soft64,#hi64').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
            await ev(clean); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1200)
            await pg.wait_for_selector('#cName',state='visible',timeout=120000); await pg.fill('#cName','QA')
            await pg.evaluate("()=>document.querySelector('#cGo').click()"); await pg.wait_for_timeout(4500); await ev(clean)
            await ev("(()=>{try{if(typeof IN27!=='undefined'&&IN27.on)end27();}catch(e){}return 1})()"); await pg.wait_for_timeout(1800); await ev(clean)
            rows=[]
            async def shot(tag):
                await ev(HIDE); await pg.wait_for_timeout(500)
                f=os.path.join(d,tag+('.png' if REF else '.yeni.png')); await pg.screenshot(path=f)
                if REF: rows.append((tag,None)); return
                r=os.path.join(d,tag+'.png')
                if not os.path.exists(r): rows.append((tag,'referans yok')); return
                rows.append((tag,cmp(r,f,os.path.join(d,tag+'.fark.png'))))
            await shot('kasaba')
            for k in ('inv','set','skills','pas'):
                await ev(f"(()=>{{try{{PTAB=null;openPanel('{k}')}}catch(e){{}}return 1}})()"); await shot('panel-'+k); await ev("(()=>{try{closePanel()}catch(e){}return 1})()")
            await ev("(()=>{enterFloor(1,11);return 1})()"); await pg.wait_for_timeout(5000); await ev(clean)
            await shot('zindan')
            for tag,v in rows:
                if v is None: print(f"  {nm:14s} {tag:14s} referans kaydedildi"); continue
                if isinstance(v,str): print(f"  {nm:14s} {tag:14s} {v} (önce --ref)"); continue
                ok=v<=ESIK; bad+=0 if ok else 1
                print(f"{'✔' if ok else '✘'} {nm:14s} {tag:14s} değişen %{v:.2f}"+('' if ok else f"  → {os.path.join(d,tag+'.fark.png')}"))
            await ctx.close()
        await b.close()
    print(f"klasör: {OUT}")
    sys.exit(1 if bad else 0)
asyncio.run(main())
