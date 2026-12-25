#!/usr/bin/env python3
"""1112 gerçek sayfada: güçlü/orta/zayıf cihaz × 30/60 kart altı ölçümü, ayar sayfası, hedef değişimi, yeniden açılışta doku kademesi. Kullanım: kalite1112_web.py [mob|pc]"""
import functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
mob=(sys.argv[1] if len(sys.argv)>1 else 'pc')=='mob';kok=os.environ.get('KM_KOK') or os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));kal=[]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def do_GET(self):
        if self.path.split('?')[0]!='/':return super().do_GET()
        h=open(os.path.join(kok,'index.html'),encoding='utf-8').read();i=h.rfind('})();');b=(h[:i]+'window.__ev=c=>eval(c);'+h[i:]).encode()
        self.send_response(200);self.send_header('Content-Type','text/html; charset=utf-8');self.send_header('Content-Length',str(len(b)));self.end_headers();self.wfile.write(b)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=kok));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
def ok(ad,v,ek=''):
    print('✔' if v else '✗',ad,ek,flush=True)
    if not v:kal.append(ad)
GL="for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced','blitFramebuffer','clear','clearBufferfv'])if(WebGL2RenderingContext.prototype[k])WebGL2RenderingContext.prototype[k]=function(){};"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    c=b.new_context(viewport={'width':851,'height':393} if mob else {'width':1280,'height':720},has_touch=mob,is_mobile=mob,device_scale_factor=2.6 if mob else 1,service_workers='block',locale='tr-TR',**({'user_agent':'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'} if mob else {}))
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:260]));pg.on('dialog',lambda d:d.accept())
    pg.add_init_script(GL+"if(!localStorage.getItem('km2set'))localStorage.setItem('km2set',JSON.stringify({sound:false,k21cin:false,startLoad473:false,bat:true,netlik:'pil',q:'low',hz64:'120'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');Object.defineProperty(navigator,'deviceMemory',{value:8});")
    ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);J=lambda s:json.loads(ev('JSON.stringify(%s)'%s))
    def ac():
        pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr&kare=1&c1110=0',wait_until='commit');pg.wait_for_function("()=>typeof __ev==='function'&&typeof __km1112==='function'",timeout=60000)
    ac();r=J("[SET.fps,SET.q,SET.netlik||null,SET.hz64||null,QL,FGOV.hz]");ok('eski ayarlar bir kez çevrilir: pil modu → 30, elle kısılmışlar silinir',r==[30,'auto',None,None,'mid',30],r)
    ev("(()=>{const h=newPlayer('sovalye','QA',0);h.intro27=1;h.prolog10=1;startGame(h,true);})()");pg.wait_for_function("()=>__ev(\"MODE==='play'&&!!Z&&!!P\")",timeout=60000);pg.wait_for_timeout(1500)
    # sahte ekran kartı: maliyet etki kademesi ve gerçek piksel sayısıyla değişir, readPixels beklemesinde ödenir
    ev("window.__n=0;window.__g=0;window.__c=0;window.__sahte=0;{const r=render;render=function(){__n++;if(__sahte){const t=performance.now()+__c;while(performance.now()<t);return;}return r.apply(this,arguments)};const g=WebGL2RenderingContext.prototype,o=g.readPixels;const tam=KALITE1112.oran(0);const F=[1,.8,.62,.5,.46,.42];g.readPixels=function(){const pr=renderer.getPixelRatio()/tam,t=performance.now()+__n*__g*F[FGOV.lv]*(.18+.82*pr*pr);__n=0;while(performance.now()<t);return o.apply(this,arguments)}};FGOV.grace=1e12;1")
    def dene(fps,g):
        ev(f"window.__sahte=1;window.__g={g};KALITE1112.sec({fps});KALITE1112.S.i=0;KARE03.d.b={{}};KARE03.d.s={{}};1");pg.evaluate("async()=>{await window.__ev('KALITE1112.olc(()=>true)')}");pg.evaluate("async()=>{await window.__ev('KALITE1112.olc(()=>true)')}");ev("window.__sahte=0");return J("__km1112()")
    R={}
    for ad,g in(('güçlü',1),('orta',18),('zayıf',36)):
        for fps in(30,60):
            r=R[ad,fps]=dene(fps,g);print('  ',ad,fps,{k:r[k] for k in('hiz','basamak','kalite','oran','sure')},r['olcum'][-1],r['kayit']['t'],flush=True)
    ok('güçlü cihaz: 30’da da 60’ta da en üst basamak',R['güçlü',30]['basamak']==0 and R['güçlü',60]['basamak']==0)
    ok('güçlü cihaz: iki hedefte de sonraki açılış en üst doku',R['güçlü',60]['kayit']['t']=={'30':'high','60':'high'},R['güçlü',60]['kayit']['t'])
    ok('orta cihaz: 30’da en üst, 60’ta ortalara iner',R['orta',30]['basamak']<=1 and 2<=R['orta',60]['basamak']<=9)
    ok('zayıf cihaz: 60’ta 30’dakinden aşağı',R['zayıf',60]['basamak']>R['zayıf',30]['basamak'])
    ok('kare hedefi seçimi izler',all(R[a,f]['hiz']==f for a,f in R))
    ok('çözünürlük gerçekten iner',R['zayıf',60]['oran']<R['güçlü',60]['oran'])
    ok('ölçüm en çok 4 sn',max(r['sure'] for r in R.values())<4000,max(r['sure'] for r in R.values()))
    ev('window.__c=20;1');r=dene(60,1);ok('işlemci dolu, kart boş: çözünürlük kısılmaz',r['basamak']==0,r['olcum']);ev('window.__c=0;1')
    # gerçek döngü: 30 seçilince saniyede ~30 çizim
    dene(60,1);ev("window.__say=()=>new Promise(r=>{const a=KALITE1112.S.kare,t=performance.now();setTimeout(()=>r((KALITE1112.S.kare-a)*1000/(performance.now()-t)),2500)});1")
    ev("KALITE1112.sec(30)");f30=pg.evaluate("()=>window.__say()");ok('30 seçiliyken döngü 30’u aşmaz',f30<=31.5,round(f30,1))
    # ayar sayfası
    ev("openPanel('set')");pg.wait_for_timeout(500);pg.evaluate("()=>document.querySelector('[data-st=\"gorsel\"]').click()");pg.wait_for_timeout(300)
    sat=pg.evaluate("()=>[...document.querySelectorAll('#pBody .pane616>*')].filter(e=>!e.hidden).length");ok('Görüntü sayfası: kare hızı ve iki renk seçimi, başka satır yok',sat==3,sat)
    es=pg.evaluate("()=>document.querySelectorAll('#pBody :is([data-set^=\"q:\"],[data-net132],[data-hz],[data-s6^=\"bat:\"],[data-s6^=\"pre:\"],[data-opt^=\"save:\"],[data-aa10],[data-tx12],[data-fx13],.bat14)').length");ok('eski kalite anahtarları sayfada yok',es==0,es)
    pg.locator('[data-fps1112="60"]').click();pg.wait_for_timeout(200);r=J("[SET.fps,FGOV.hz,JSON.parse(localStorage.getItem('km2set')).fps]");ok('60 düğmesi hemen işler ve saklanır',r==[60,60,60],r)
    ok('seçili düğme işaretli',pg.locator('[data-fps1112="60"]').get_attribute('aria-pressed')=='true');yz=pg.locator('[data-durum1112]').inner_text();ok('durum satırı kaliteyi söyler','Görüntü:' in yz,yz)
    ok('daha iyi doku hazırsa haber verir',pg.locator('[data-uygula1112]').count()==1);ev("KARE03.d.t[60]='high';1")
    with pg.expect_navigation(timeout=60000):pg.locator('[data-uygula1112]').click()
    pg.wait_for_function("()=>typeof __km1112==='function'",timeout=60000);r=J("[QL,HIGH,SET.fps,__km1112().kalite,KALITE1112.S.i]");ok('yeniden açınca en üst doku ve Ultra',r==['high',True,60,'Ultra',0],r)
    ok('sayfa hatası yok',not js,js[:3]);b.close()
print('SONUÇ:','GEÇTİ' if not kal else 'KALDI '+', '.join(kal));sys.exit(bool(kal))
