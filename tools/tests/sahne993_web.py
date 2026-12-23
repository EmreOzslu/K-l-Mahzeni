#!/usr/bin/env python3
"""993 sahne tasarrufu + 706 netlik tabanı + 708 mürekkep hattı. Kullanım: sahne993_web.py [mob|pc] [kat]
Aynı an elemeyle ve elemesiz çizilir: görüntü aynı olmalı."""
import functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
KOK=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
mob=(sys.argv[1:] or ['mob'])[0]!='pc';kat=int(sys.argv[2]) if len(sys.argv)>2 else 0;hata=[];js=[]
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
    pg.wait_for_timeout(3000)
    HAT="(()=>{let n=0,k=0;P.rig.root.traverseVisible(m=>{if(m.name.startsWith('yg_')){n++;if(m.children.some(c=>c.name==='hat708'))k++}});return __km993().dis>0&&n>3&&n===k})()"
    try:pg.wait_for_function('h=>window.__ev(h)',arg=HAT,timeout=25000)
    except Exception:pass
    s=json.loads(ev("JSON.stringify(__km993())"));ok('sahne katmanı hatasız çalışıyor',s['acik'] and not s['err'],s)
    ok('ekran dışı gruplar eleniyor',s['dis']>0,s['dis'])
    r=json.loads(ev("""(()=>{window.__ciz=true;const gl=renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,al=()=>{const a=new Uint8Array(w*h*4);render(0);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);return a};
     const fark=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>60)n++;return n/(w*h)*100};
     try{al();const a=al(),a2=al();SAHNE993.off=true;scene.updateMatrixWorld(true);const b=al();SAHNE993.off=false;let d=0;for(let i=0;i<a.length;i+=4)d=Math.max(d,a[i]);return JSON.stringify([d,fark(a,a2),fark(a,b),Z.group.children.filter(c=>c._s993&&c._s993.dis&&!c.visible).length])}finally{window.__ciz=false}})()"""))
    ok('kare gerçekten çizildi',r[0]>40,r[0]);ok('elemeli ve elemesiz kare aynı',r[2]<=r[1]+.25,f'fark %{r[2]:.3f} · kendi oynaması %{r[1]:.3f}');ok('çizimden sonra her grup yeniden görünür',r[3]==0)
    m=json.loads(ev("JSON.stringify([__km708(),AKICI706.taban(),renderer.getPixelRatio(),T63.i,localStorage.getItem('km_t63'),FPS486.weak,LOW])"))
    ok('mürekkep hattı kahramanda',m[0]['n']>0 and m[0]['lib']==5 and m[0].get('kah',0)>0,m[0])
    h=json.loads(ev("(()=>{const o=[];P.rig.root.traverseVisible(m=>{if(/^yg_/.test(m.name))o.push([m.name,m.children.some(c=>c.name==='hat708')])});return JSON.stringify(o)})()"))
    ok('her gövde parçasında hat var',len(h)>3 and all(x[1] for x in h),h)
    if not m[5] and not m[6]:ok('geçen oturumdan düşük çözünürlük taşınmadı',m[3]==0 and m[2]>=m[1]-.01,m[1:5])
    ok('sayfa hatası yok',not js,js[:2]);b.close()
print('SONUÇ:','GEÇTİ' if not hata else 'KALDI '+', '.join(hata));sys.exit(bool(hata))
