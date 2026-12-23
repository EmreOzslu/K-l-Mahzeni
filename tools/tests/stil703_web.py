#!/usr/bin/env python3
"""703 denetimi: çevrilen :has kuralları eskisiyle birebir aynı görünüşü verir mi? Aynı anda iki kural kümesiyle bütün öğelerin hesaplanmış stili karşılaştırılır."""
import functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
KOK=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
FARK="""(()=>{STIL703.yaz();const al=()=>{const o=[];for(const e of document.body.querySelectorAll('*')){if(e.closest('svg')&&e.tagName!=='svg')continue;for(const p of [null,'::before','::after']){const c=getComputedStyle(e,p);if(p&&c.content==='none')continue;if(!p&&c.display==='none'){o.push([e,p,'display:none']);continue;}let s='';for(let i=0;i<c.length;i++)s+=c[i]+':'+c.getPropertyValue(c[i])+';';o.push([e,p,s]);}}return o;};
const y=al();for(const [r,e] of STIL703.R)r.selectorText=e;const x=al();for(const [r,,n] of STIL703.R)r.selectorText=n;const d=[];
for(let i=0;i<x.length;i++)if(x[i][2]!==y[i][2]){const a=x[i][2].split(';'),b=y[i][2].split(';'),f=a.map((v,k)=>v===b[k]?0:v+' → '+b[k]).filter(Boolean);d.push(x[i][0].tagName+'#'+x[i][0].id+'.'+x[i][0].className+(x[i][1]||'')+' '+f.slice(0,3).join(' | '));}
return JSON.stringify({kural:STIL703.R.length,kalan:STIL703.kalan,hata:STIL703.err||0,ogeler:x.length,acik:STIL703.L.filter(o=>o.v).map(o=>o.arg),fark:d.length,ornek:d.slice(0,6)})})()"""
DURUM=[('oyun','1'),('canta',"openPanel('inv')"),('yetenek',"openPanel('skill')"),('ayar',"openPanel('set')"),('kapat','closePanel()'),
 ('diyalog',"document.getElementById('dlg').classList.add('on');1"),('diyalog kapali',"document.getElementById('dlg').classList.remove('on');1"),
 ('olum',"document.getElementById('deadO').classList.remove('hide');1"),('olum kapali',"document.getElementById('deadO').classList.add('hide');1"),('odul',"document.getElementById('boonO').classList.remove('hide');1")]
bad=0
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for w,h,mob in [x for x in ((851,393,True),(1280,720,False)) if len(sys.argv)<2 or sys.argv[1]==('mob' if x[2] else 'pc')]:
        c=b.new_context(viewport={'width':w,'height':h},has_touch=mob,is_mobile=mob,service_workers='block');c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page()
        pg.add_init_script("for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[k]=()=>{};");pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr',wait_until='commit');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
        pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=90000);pg.wait_for_timeout(1500)
        def bak(ad):
            global bad
            r=json.loads(ev(FARK));ok=not r['fark'] and not r['kalan'] and not r['hata'] and r['kural']>=15;bad+=not ok;print('✔' if ok else '✘',f'{w}x{h}',ad,json.dumps(r,ensure_ascii=False)[:900],flush=True)
        bak('giris');pg.evaluate("()=>document.querySelector('#bNew').click()");pg.wait_for_timeout(1500);bak('karakter')
        ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")",timeout=90000);pg.wait_for_timeout(2500)
        for ad,js in DURUM:
            try:ev(js+';1')
            except Exception as e:print('  atlandi',ad,str(e)[:120]);continue
            pg.wait_for_timeout(500);bak(ad)
        c.close()
    b.close()
sys.exit(1 if bad else 0)
