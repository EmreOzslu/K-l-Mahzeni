#!/usr/bin/env python3
"""V10-A2 · dövüşte sayfa işi: hasar sayısı sayfaya öğe eklemez, gövde :has çapası olmaz. Kullanım: sayfa1012_web.py [mob|pc] [kat]"""
import functools,http.server,json,os,sys,threading,collections
from playwright.sync_api import sync_playwright
KOK=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
mob=(sys.argv[1:] or ['mob'])[0]!='pc';kat=int(sys.argv[2]) if len(sys.argv)>2 else 3;hata=[];js=[]
def ok(ad,s,ek=''):
    print('✔' if s else '✗',ad,ek,flush=True);s or hata.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);kw=dict(viewport={'width':851,'height':393} if mob else {'width':1100,'height':620},has_touch=mob,is_mobile=mob,device_scale_factor=1)
    if mob:kw['user_agent']='Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36'
    c=b.new_context(**kw);c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page();pg.on('pageerror',lambda e:js.append(str(e)[:200]))
    pg.add_init_script("localStorage.setItem('km_t63','5');window.__ciz=false;for(const C of[WebGL2RenderingContext,WebGLRenderingContext])for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const f=C.prototype[k];C.prototype[k]=function(){if(window.__ciz)return f.apply(this,arguments)}}")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr',wait_until='commit');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','Emre',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170?.yb686&&MODE==='play'\")",timeout=60000)
    ev("setInterval(()=>{FGOV.grace=Infinity;P.hp=ST.maxHp;P.ifr=9},150);1")
    if kat:ev(f"P.maxFloor={kat};enterFloor({kat},5);1");pg.wait_for_function("()=>__ev(\"Z.kind==='dungeon'&&MODE==='play'\")",timeout=60000)
    pg.wait_for_timeout(1500);pg.wait_for_function("()=>!(document.querySelector('#kmWellLoad297')?.getClientRects().length)",timeout=60000);pg.wait_for_timeout(1500)
    r=json.loads(ev("""(()=>{const k=[];const gez=R=>{for(const r of R){if(r.selectorText&&r.selectorText.includes(':not(*):has('))k.push(r.selectorText);if(r.cssRules)gez(r.cssRules)}};for(const s of document.styleSheets)try{gez(s.cssRules)}catch(e){}return JSON.stringify([k.length,STIL703.n,STIL703.kalan,STIL703.err||0])})()"""))
    ok('kilitli kural kalmadı, hepsi çevrildi',r[0]==0 and r[1]>=24 and not r[2] and not r[3],r)
    r=json.loads(ev("""(()=>{const n0=document.querySelectorAll('.dn').length;DNS.slice().forEach(n=>n.el.remove());DNS.length=0;dmgNum(P.x,P.z,123,'phys',false);const n=DNS[DNS.length-1],b=n.el.isConnected,s=document.querySelectorAll('.dn').length;n.el.remove();const c=n.el.isConnected;DNS.length=0;
     SET.dnGL12=false;dmgNum(P.x,P.z,77,'phys',false);const e=DNS[DNS.length-1].el,g=e.parentNode===LBL&&e.isConnected;e.remove();const k=e.isConnected;DNS.length=0;delete SET.dnGL12;return JSON.stringify([n0,s,b,c,g,k])})()"""))
    ok('sayı sayfaya girmiyor; remove() ile düşüyor',r[:4]==[0,0,True,False],r);ok('DOM kipinde (dnGL12=false) eski yol çalışıyor',r[4:]==[True,False],r)
    ev("for(let i=0;i<5;i++)dmgNum(P.x+i*.4,P.z,100+i,'phys',i===2);1")
    try:pg.wait_for_function('()=>window.__ev("DN12.act.length>0")',timeout=9000);y=1
    except Exception:y=0
    ok('sayılar ekranda (WebGL)',y)
    pg.wait_for_timeout(2500);ok('süresi dolan sayı bırakılıyor',ev("DN12.act.filter(n=>n.t>1.2).length")==0)
    C=b.new_browser_cdp_session();EV=[];son=[];C.on('Tracing.dataCollected',lambda e:EV.extend(e['value']));C.on('Tracing.tracingComplete',lambda e:son.append(1))
    C.send('Tracing.start',{'traceConfig':{'includedCategories':['devtools.timeline','disabled-by-default-devtools.timeline.invalidationTracking']},'transferMode':'ReportEvents'})
    ev("(()=>{let i=0;const t=setInterval(()=>{dmgNum(P.x+(i%5)*.4,P.z,100+i,'phys',i%4===0);const d=document.createElement('i');LBL.appendChild(d);d.remove();if(++i>30)clearInterval(t)},50)})();1");pg.wait_for_timeout(2500);C.send('Tracing.end')
    while not son:pg.wait_for_timeout(50)
    H=[e for e in EV if e['name']=='ScheduleStyleInvalidationTracking' and e['args']['data'].get('changedPseudo')=='has' and e['args']['data'].get('nodeName','').startswith('BODY')];U=[e['args'].get('elementCount',0) for e in EV if e['name']=='UpdateLayoutTree' and e.get('ph')=='X']
    ok('sayfaya öğe girince gövde baştan hesaplanmıyor',len(U)>3 and not H,f'gövde {len(H)} · hesap {len(U)} · ortalama öğe {sum(U)/max(1,len(U)):.0f}')
    ok('sayfa hatası yok',not js,js[:2]);b.close()
print('SONUÇ:','GEÇTİ' if not hata else 'KALDI '+', '.join(hata));sys.exit(bool(hata))
