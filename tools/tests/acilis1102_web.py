#!/usr/bin/env python3
"""Açılışın gerçek akışı: adsız başla → gemi → masa → imza → 5 altın + silah → yarıda kapatıp sürdürme → oyuna geçiş.
Çalıştır: python3 tools/tests/acilis1102_web.py   (KM_CHROME ile tarayıcı yolu verilebilir)"""
import functools,http.server,os,sys,threading,time
from pathlib import Path
from playwright.sync_api import sync_playwright
KOK=Path(__file__).resolve().parents[2]
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def copyfile(s,*a):
        try:super().copyfile(*a)
        except OSError:pass
    def do_GET(s):
        if s.path.split('?')[0]!='/index.html':return super().do_GET()
        h=(KOK/'index.html').read_text();i=h.rfind('})();');b=(h[:i]+'window.__ev=c=>eval(c);'+h[i:]).encode()
        s.send_response(200);s.send_header('Content-Type','text/html');s.send_header('Content-Length',str(len(b)));s.end_headers()
        try:s.wfile.write(b)
        except OSError:pass
def main():
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S,directory=str(KOK)));threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as w:
        b=w.chromium.launch(executable_path=os.environ.get('KM_CHROME') or None,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        c=b.new_context(viewport={'width':480,'height':270});p=c.new_page();hata=[]
        p.on('pageerror',lambda e:hata.append(str(e)[:300]));p.on('console',lambda m:hata.append(m.text[:300]) if '1102' in m.text and m.type in('warning','error') else None)
        ev=lambda k:p.evaluate('c=>window.__ev(c)',k)
        def bek(k,sn=150):
            t=time.time()
            while time.time()-t<sn:
                try:
                    if ev(k):return
                except Exception:pass
                p.wait_for_timeout(400)
            raise AssertionError('süre doldu: '+k+' | '+str(ev("JSON.stringify([MODE,P&&P.s1102,LIMAN1102.S.i,LIMAN1102.S.on])"))+' '+str(hata[-3:]))
        def ac():p.goto(f'http://127.0.0.1:{srv.server_port}/index.html');bek("typeof AKIS1102==='object'&&MODE==='title'")
        ac();ev("showCreate(),1");p.wait_for_timeout(900)
        assert ev("getComputedStyle(document.getElementById('cName')).opacity")=='0','ad alanı seçim ekranında görünüyor'
        # 68_guard yeni açılan ekranda ilk dokunuşu yutar: oyuncu gibi geçene dek bas
        bek("(MODE!=='create'||(document.getElementById('cGo').click(),MODE!=='create'))")
        bek("P&&P.s1102&&P.s1102.st==='gemi'&&MODE==='ship176'");assert ev("P.gold")==0 and not ev("!!P.eq.weapon"),'imzadan önce altın/silah var'
        bek("SHIP176.active&&!UI1102.d.querySelector('.gec').hidden");ev("AKIS1102.gec(),1")
        bek("LIMAN1102.S.on&&!!document.querySelector('#senet1102.on')")
        assert ev("P.s1102.st")=='gemi'
        p.fill('#senetAd1102','Emre');p.press('#senetAd1102','Enter')
        bek("P.s1102.st==='yol'");o=ev("JSON.stringify([P.name,P.gold,!!P.eq.weapon])");assert o=='["Emre",5,true]',o
        bek("LIMAN1102.S.i>=LIMAN1102.ix('altin')");p.keyboard.press('Escape');p.wait_for_timeout(500);assert ev("LIMAN1102.S.on"),'yürüyüş ilk karakterde atlanabildi'
        p.reload();bek("typeof AKIS1102==='object'&&MODE==='title'");ev("(document.querySelector('#bCont')).click(),1")
        bek("LIMAN1102.S.on&&LIMAN1102.S.i>=LIMAN1102.ix('yuru')");assert ev("P.gold")==5 and ev("P.name")=='Emre','sürdürünce altın/ad değişti'
        ev("(LIMAN1102.gir(LIMAN1102.ix('hazir')),LIMAN1102.S.u=60,1)");bek("P.s1102.st==='bitti'&&!LIMAN1102.S.on&&MODE==='play'")
        assert not hata,hata
        b.close();print('1102 açılış: gemi, senet, 5 altın, silah, sürdürme ve oyuna geçiş tamam')
if __name__=='__main__':main()
