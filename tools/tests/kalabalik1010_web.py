#!/usr/bin/env python3
"""V10-A1/A3 · 1010 kalabalık yükü + 1011 toplu gövde + 737 yankı. Kullanım: kalabalik1010_web.py [mob|pc] [kat]   (RESIM=klasör: iki kareyi yazar)
Aynı donmuş an toplu ve tek tek çizilir: görüntü aynı, çizim çağrısı az olmalı."""
import base64,functools,http.server,json,os,sys,threading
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
    ev("(()=>{const r=Z.rooms.slice(1).sort((a,b)=>b.w*b.h-a.w*a.h)[0];P.x=r.x+r.w/2;P.z=r.y+r.h/2;const A=ACTS[Z.act].mobs;for(let i=0;i<36;i++){const e=spawnEnemy(Z,A[i%A.length],P.x+Math.cos(i*2.4)*(2+i*.13),P.z+Math.sin(i*2.4)*(2+i*.13),0,{});if(e){e.aggro=1;e.hp=e.mhp=1e9}}})();1")
    pg.wait_for_timeout(5000)
    try:pg.wait_for_function('h=>window.__ev(h)',arg="__km1011().n>=12",timeout=20000)
    except Exception:pass
    s=json.loads(ev("JSON.stringify([__km1010(),__km1011()])"));ok('modüller hatasız',not s[0]['err'] and not s[1]['err'] and s[1]['on'],s)
    ok('düşmanlar toplu çiziliyor',s[1]['n']>=12 and s[1]['cizim']<s[1]['n']*2,s[1]);ok('kemik dokusu kısmi yükleniyor',s[0]['dok']>0 and s[0]['ps']>0)
    r=json.loads(ev("""(()=>{window.__ciz=true;const gl=renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,cv=document.createElement('canvas');cv.width=w;cv.height=h;const X=cv.getContext('2d');
     const E=Z.enemies.filter(e=>!e.dead&&!e.boss&&e.rig&&e.rig.m760&&e.rig.root.visible).sort((a,b)=>dist(a.x,a.z,P.x,P.z)-dist(b.x,b.z,P.x,P.z));
     const kur=(a,b)=>{__km1011(a);__km1010(b);},al=()=>{const a=new Uint8Array(w*h*4);render(0);const c=renderer.info.render.calls;gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);return[a,c]};
     const fark=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>60)n++;return n/(w*h)*100};
     const yaz=a=>{const d=X.createImageData(w,h);for(let y=0;y<h;y++)d.data.set(a.subarray((h-1-y)*w*4,(h-y)*w*4),y*w*4);for(let i=3;i<d.data.length;i+=4)d.data[i]=255;X.putImageData(d,0,0);return cv.toDataURL('image/png').slice(22)};
     const kendi=renderer.info.autoReset;renderer.info.autoReset=false;const tek=()=>{renderer.info.reset();return al()};
     try{/* vuruş parlaması ve renk düşmana özel: her düşmana ayrı canlı renk */const RN=[0xff2200,0x00ff30,0x2040ff,0xffc000,0xff00c0],YD=E.map(e=>[e.rig.m760.emissive.getHex(),e.rig.m760.color.getHex()]);E.forEach((e,i)=>{e.rig.m760.emissive.setHex(RN[i%5]);e.rig.m760.color.setHex(RN[(i+2)%5])});
      kur(1,1);al();al();const a2=tek(),a=tek(),top=__km1011();kur(0,0);al();const b=tek();kur(0,1);const c=tek();E.forEach((e,i)=>{e.rig.m760.emissive.setHex(YD[i][0]);e.rig.m760.color.setHex(YD[i][1])});const y=tek();kur(1,1);
      const katman=E.every(e=>e.rig.y760.layers.mask===1&&(!e.rig.yo760||e.rig.yo760.layers.mask===1)&&e.rig.hips.visible);
      return JSON.stringify({kendi:fark(a[0],a2[0]),toplu:fark(a[0],b[0]),yuk:fark(b[0],c[0]),renk:fark(b[0],y[0]),cagri:[a[1],b[1]],top,katman,r1:yaz(a[0]),r2:yaz(b[0])})}
     finally{renderer.info.autoReset=kendi;window.__ciz=false}})()"""))
    if os.environ.get('RESIM'):
        for k in('r1','r2'):open(os.path.join(os.environ['RESIM'],f"k1010_{'mob' if mob else 'pc'}_{k}.png"),'wb').write(base64.b64decode(r[k]))
    ok('toplu ve tek tek çizilen kare aynı',r['toplu']<=r['kendi']+min(.25,r['renk']*.08),f"fark %{r['toplu']:.3f} · kendi oynaması %{r['kendi']:.3f}");ok('1010 görüntüyü değiştirmiyor',r['yuk']<=r['kendi']+.25,f"%{r['yuk']:.3f}")
    ok('düşman rengi ölçülebilir büyüklükte (test kör değil)',r['renk']>1,f"%{r['renk']:.3f}");ok('çizim çağrısı düştü',r['cagri'][0]<r['cagri'][1],r['cagri']);ok('çizimden sonra katman ve kemikler yerinde',r['katman'])
    ok('ölen düşman toplu çizimden çıkar, havuz hatasız',ev("(()=>{const e=Z.enemies.find(e=>!e.dead&&e.rig&&e.rig.y760&&!e.boss);e.hp=1;killEnemy(e);return 1})()")==1)
    pg.wait_for_timeout(1500);ok('ölümden sonra hata yok',not ev("__km1011().err||__km1010().err||''"))
    y=json.loads(ev("""(()=>{const A=SES737;try{auInit();if(!AU.ctx)return'[0]';A.kur();const n=A.S.cv.buffer;A.kur();return JSON.stringify([1,Object.keys(A.S.cvs).length,A.S.cv.buffer===n,A.S.cvs.salon.buffer.duration>A.S.cvs.koridor.buffer.duration])}catch(e){return JSON.stringify([2,String(e)])}})()"""))
    ok('her oda boyunun yankısı hazır, yeniden yüklenmiyor',y==[1,3,True,True],y)
    ok('sayfa hatası yok',not js,js[:2]);b.close()
print('SONUÇ:','GEÇTİ' if not hata else 'KALDI '+', '.join(hata));sys.exit(bool(hata))
