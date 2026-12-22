import functools,http.server,threading,sys
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='.'));threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    for tar in (sys.argv[1],):
        for ad in ('eski','yeni'):
            html=open(f'/tmp/{ad}.html','rb').read()
            for hal in ('404','bozuk','normal'):
                b=getattr(p,tar).launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] if tar=='chromium' else [])
                try:
                    c=b.new_context(viewport={'width':1024,'height':700},service_workers='block');istek=[]
                    def yol(r,hal=hal,istek=istek,html=html):
                        u=r.request.url
                        if '127.0.0.1' not in u: return r.abort()
                        if u.split('?')[0].endswith('/index.html'): return r.fulfill(body=html,content_type='text/html; charset=utf-8')
                        if 'hask738' in u:
                            istek.append(1)
                            if hal=='404': return r.fulfill(status=404,body='{"error":"not_found"}',content_type='application/json')
                            if hal=='bozuk': return r.fulfill(status=200,body='ses degil',content_type='audio/mpeg')
                        return r.continue_()
                    c.route('**/*',lambda r:yol(r));pg=c.new_page()
                    pg.add_init_script("try{localStorage.setItem('km2set',JSON.stringify({q:'low',sound:true,k21cin:false,startLoad473:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')}catch(e){}")
                    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr',wait_until='domcontentloaded',timeout=60000)
                    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
                    ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
                    pg.mouse.click(5,5);ev("auInit();SET.sound=true;window.SURE=[];voPlay('hask',d=>SURE.push(d));1");pg.wait_for_timeout(2500)
                    ev("voPlay('hask',d=>SURE.push(d));1");pg.wait_for_timeout(1500)
                    kutu=pg.evaluate("()=>[...(window.__errs||[])]");sure=pg.evaluate('()=>window.SURE')
                    pg.evaluate("()=>{Promise.reject(Error('gerçek hata'))}");pg.wait_for_timeout(300)
                    print(tar,ad,hal,'| kutu:',kutu,'| ses süresi:',sure,'| istek:',len(istek),'| gerçek hata görünür:',any('gerçek hata' in x for x in pg.evaluate("()=>window.__errs")),flush=True)
                except Exception as e: print(tar,ad,hal,'KOŞMADI',str(e)[:300].replace('\n',' '),flush=True)
                b.close()
