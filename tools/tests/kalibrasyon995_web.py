#!/usr/bin/env python3
"""995/1112: kalite kart altında ölçülüp seçilir, oyuncuya sorulmaz; gemi açılışından sonra da kart açılır. Basamak ve hedef sınaması: kalite1112_web.py. Kullanım: kalibrasyon995_web.py [mob|pc]"""
import functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
mob=(sys.argv[1] if len(sys.argv)>1 else 'mob')=='mob';kok=os.environ.get('KM_KOK') or os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));kal=[]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=kok));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
def ok(ad,v,ek=''):
    print('✔' if v else '✗',ad,ek,flush=True)
    if not v:kal.append(ad)
KART="()=>!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);kw=dict(viewport={'width':851,'height':393} if mob else {'width':1280,'height':720},has_touch=mob,is_mobile=mob,device_scale_factor=2 if mob else 1,service_workers='block')
    c=b.new_context(**kw);c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:260]))
    pg.add_init_script("for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced','blitFramebuffer','clear','clearBufferfv','texImage2D_'])if(WebGL2RenderingContext.prototype[k])WebGL2RenderingContext.prototype[k]=function(){};try{if(!localStorage.getItem('km2set'))localStorage.setItem('km2set',JSON.stringify({sound:false,lang:'tr'}))}catch(e){}")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr&c995=1',wait_until='commit');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);J=lambda s:json.loads(ev('JSON.stringify(%s)'%s))
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    # gerçek yol: yeni karakter → gemi → atla
    pg.evaluate("()=>document.querySelector('#bNew').click()");pg.wait_for_selector('#cName',state='visible',timeout=60000);pg.fill('#cName','QA');pg.wait_for_timeout(1200);pg.evaluate("()=>document.querySelector('#cGo').click()")
    pg.wait_for_selector('#shipIntro176 .shipSkip176',state='attached',timeout=60000);pg.wait_for_timeout(500);ev("window.__kart=0;new MutationObserver(()=>{const k=document.querySelector('#kmWellLoad297');if(k&&!k.hidden)__kart++}).observe(document.body,{subtree:true,attributes:true,childList:true});1")
    pg.evaluate("()=>document.querySelector('#shipIntro176 .shipSkip176').click()");pg.wait_for_function("()=>__ev(\"MODE==='play'&&AKICI754.S.toplam>0\")",timeout=60000);pg.wait_for_function(KART,timeout=30000)
    r=J("{kart:__kart,gemi:!!SHIP176.active,in27:!!IN27.on,rig:HK29.list.filter(o=>o.rig).length,asama:AKICI754.S.asama.map(a=>a[0])}")
    ok('gemi açılışından sonra kart açılır, hazırlık tamam, açılış ikinci kez oynamaz',r['kart']>0 and not r['gemi'] and not r['in27'] and 'ayar' in r['asama'] and r['rig']>=20,r)
    ok('kart altında ölçüldü',J("__km1112()")['sure']>0,J("__km1112()"))
    ok('kalite sorusu hiç çıkmaz',not pg.evaluate("()=>!!document.getElementById('hi64')") and 'hi64' not in ev("String(hzNote64)"))
    ok('sayfa hatası yok',not js,js[:3]);b.close()
print('SONUÇ:','GEÇTİ' if not kal else 'KALDI '+', '.join(kal));sys.exit(bool(kal))
