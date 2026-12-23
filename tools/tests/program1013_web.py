#!/usr/bin/env python3
"""V10-A4 · 1013 program birleştirme. Kullanım: program1013_web.py [mob|pc] [kat]   (kat 0 = kasaba; RESIM=klasör: kareleri yazar)
Aynı donmuş an birleştirme açık ve kapalıyken çizilir: görüntü aynı, program sayısı az olmalı."""
import base64,functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
KOK=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
mob=(sys.argv[1:] or ['mob'])[0]!='pc';kat=int(sys.argv[2]) if len(sys.argv)>2 else 3;hata=[];js=[];gl=[]
def ok(ad,s,ek=''):
    print('✔' if s else '✗',ad,ek,flush=True);s or hata.append(ad)
KAR="""(()=>{window.__ciz=true;const gl=renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,cv=document.createElement('canvas');cv.width=w;cv.height=h;const X=cv.getContext('2d');
 const al=()=>{const a=new Uint8Array(w*h*4);render(0);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);return a};
 const fark=(a,b)=>{let n=0,t=0,m=0;for(let i=0;i<a.length;i+=4){const d=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);t+=d;if(d>m)m=d;if(d>12)n++;}return[n/(w*h)*100,t/(w*h),m]};
 const yaz=a=>{const d=X.createImageData(w,h);for(let y=0;y<h;y++)d.data.set(a.subarray((h-1-y)*w*4,(h-y)*w*4),y*w*4);for(let i=3;i<d.data.length;i+=4)d.data[i]=255;X.putImageData(d,0,0);return cv.toDataURL('image/png').split(',')[1]};
 const kur=v=>{__km1013(v);for(const m of __mal)m.needsUpdate=true;};
 try{al();al();const a=al(),a2=al(),n0=renderer.info.programs.length;kur(false);al();const n1=renderer.info.programs.length;const b=al();kur(true);al();const c=al();let ort=0;for(let i=0;i<a.length;i+=4)ort+=a[i]+a[i+1]+a[i+2];
  return JSON.stringify({kendi:fark(a,a2),kapali:fark(a,b),geri:fark(a,c),parlak:ort/(w*h),mal:__mal.size,pr:[n0,n1],r1:yaz(a),r2:yaz(b)})}finally{window.__ciz=false}})()"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);kw=dict(viewport={'width':851,'height':393} if mob else {'width':1100,'height':620},has_touch=mob,is_mobile=mob,device_scale_factor=1)
    if mob:kw['user_agent']='Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36'
    c=b.new_context(**kw);c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page();pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:gl.append(m.text[:300]) if 'THREE.WebGLProgram' in m.text or 'Shader Error' in m.text else None)
    pg.add_init_script("""localStorage.setItem('km_t63','5');window.__ciz=false;for(const C of[WebGL2RenderingContext,WebGLRenderingContext])for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])if(C.prototype[k]){const f=C.prototype[k];C.prototype[k]=function(){if(window.__ciz)return f.apply(this,arguments)}}
     window.__mal=new Set();let f=null;Object.defineProperty(self,'KM1013',{configurable:true,get:()=>f&&((m,p)=>{__mal.add(m);return f(m,p)}),set:v=>{f=v}});{let h=20261223;Math.random=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296}}""")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr',wait_until='commit');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','Emre',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170?.yb686&&MODE==='play'\")",timeout=60000)
    ev("setInterval(()=>{FGOV.grace=Infinity;P.hp=ST.maxHp;P.ifr=9},150);1")
    kart=lambda:(pg.wait_for_timeout(1500),pg.wait_for_function("()=>!(document.querySelector('#kmWellLoad297')?.getClientRects().length)",timeout=60000),pg.wait_for_timeout(1500));kart()
    if kat:
        ev(f"P.maxFloor={kat};enterFloor({kat},5);1");pg.wait_for_function("()=>__ev(\"Z.kind==='dungeon'&&MODE==='play'\")",timeout=60000);kart()
        ev("(()=>{const r=Z.rooms.slice(1).sort((a,b)=>b.w*b.h-a.w*a.h)[0];P.x=r.x+r.w/2;P.z=r.y+r.h/2;const A=ACTS[Z.act].mobs;for(let i=0;i<14;i++)spawnEnemy(Z,A[i%A.length],P.x+Math.cos(i*2.4)*(2+i*.13),P.z+Math.sin(i*2.4)*(2+i*.13),0,{});return 1})()")
    pg.wait_for_timeout(4000);n=ev("renderer.info.programs.length");sinir=165 if kat else 130
    ok(f'program sayısı ≤{sinir}',n<=sinir,n);ok('1013 açık',ev("__km1013().on&&__km1013().yon>0&&__km1013().opak>0"))
    def olc(ad):
        r=json.loads(ev(KAR));k=r['kendi'];f=r['kapali']
        if os.environ.get('RESIM'):
            for q in('r1','r2'):open(os.path.join(os.environ['RESIM'],f"k1013_{'mob' if mob else 'pc'}_{kat}_{ad}_{q}.png"),'wb').write(base64.b64decode(r[q]))
        ok(ad+': kare karanlık değil (test kör değil)',r['parlak']>12,f"{r['parlak']:.1f}")
        ok(ad+': kapalıyken ayrı programlar derlendi (anahtar gerçekten çalışıyor)',r['pr'][1]>r['pr'][0]+20,r['pr'])
        ok(ad+': birleştirme açık ve kapalı aynı',f[0]<=k[0]+.02 and f[1]<=k[1]+.05,f"değişen %{f[0]:.4f} ort {f[1]:.4f} en çok {f[2]} · kendi %{k[0]:.4f} ort {k[1]:.4f} · malzeme {r['mal']}")
    olc('oyun')
    ok('ısıtma efekt listesinde boş yer bırakmıyor',ev('Array.from(fxl).every(f=>f&&f.mesh)'))
    ok('gölgelendirici hatası yok',not gl,gl[:2]);ok('sayfa hatası yok',not js,js[:2]);b.close()
print('SONUÇ:','GEÇTİ' if not hata else 'KALDI '+', '.join(hata));sys.exit(bool(hata))
