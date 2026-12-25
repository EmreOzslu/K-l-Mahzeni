#!/usr/bin/env python3
"""1021–1023 · Odanın tek baş ışığı, malzemeye göre parlama, patrondan önce gelen gölge. Gerçek çizimle ölçer.
Kullanım: python3 tools/tests/isik1021_web.py mob|pc [kat] [kapali] [oda|patron] · KARE=yol.png yakın plan malzeme karesini yazar; oda/patron yalnız o yarıyı koşar. `kapali` anahtarların gerçekten kapattığını gösterir."""
import functools, http.server, json, os, sys, threading, time
from playwright.sync_api import sync_playwright
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
mob = (sys.argv[1:] or ['mob'])[0] == 'mob'
kat = int((sys.argv[2:] or ['5'])[0])
ODA, PATRON = 'patron' not in sys.argv, 'oda' not in sys.argv
KAPALI = '&c1021=0&c1022=0&c1023=0' if 'kapali' in sys.argv else ''
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=KOK)); srv.handle_error = lambda *a: None
threading.Thread(target=srv.serve_forever, daemon=True).start()
bad = 0
def ok(ad, v, bilgi=''):
    global bad
    bad += not v; print('✔' if v else '✗', ad, bilgi, flush=True)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
    c = b.new_context(viewport={'width': 851, 'height': 393} if mob else {'width': 800, 'height': 450}, has_touch=mob, is_mobile=mob, service_workers='block',
        **({'user_agent': 'Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 Chrome/124.0 Mobile Safari/537.36'} if mob else {}))
    c.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg = c.new_page(); js = []; pg.on('pageerror', lambda e: js.append(str(e)[:200]))
    pg.on('console', lambda m: js.append(m.text[:200]) if m.type == 'error' and ('onarım' in m.text or 'THREE' in m.text) else None)
    pg.add_init_script("""{const C=WebGL2RenderingContext.prototype;
     const g=C.getProgramParameter;window.__bekle=0;C.getProgramParameter=function(p,k){if(k===0x91B1&&window.__bekle>0)return false;return g.apply(this,arguments);};}""")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr{KAPALI}', wait_until='commit')
    ev = lambda s: pg.evaluate('s=>window.__ev(s)', s); J = lambda s: json.loads(ev(s))
    kart = lambda: pg.wait_for_function("()=>!(document.querySelector('#kmWellLoad297')?.getClientRects().length)", timeout=90000)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'", timeout=90000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")", timeout=90000); kart(); pg.wait_for_timeout(1500)
    ev(f"P.lvl=30;enterFloor({kat});1"); pg.wait_for_function("()=>__ev(\"Z&&Z.kind==='dungeon'\")", timeout=60000); kart(); pg.wait_for_timeout(2500)

    ev("""setInterval(()=>{if(BOON_OPEN){const b=document.querySelector("#boonO .bo-c>*")||document.querySelector("#boonO button");if(b)b.click()}},120);setInterval(()=>{P.hp=9e9;P.dead=false},50);1""")
    ev("Object.defineProperty(FGOV,'lv',{get:()=>0,set(){}});setInterval(()=>{AKICI706.S.s=1},30);1")
    ev("window.DIZ=(L,o)=>{for(const e of Z.enemies)e.rig.root.parent&&e.rig.root.parent.remove(e.rig.root);Z.enemies.length=0;for(let i=0;i<L.length;i++){const e=spawnEnemy(Z,L[i],P.x-2.6+i*5.2/Math.max(1,L.length-1),P.z-2-(i%2)*.8,0,{});if(!e)continue;e.hp=e.max=1e9;e.sp=0;e.cd=1e9;}};1")
    def bekle(kosul, sn):
        t = time.time()
        while time.time() - t < sn:
            if ev(kosul): return True
            pg.wait_for_timeout(120)
        return False
    if KAPALI:
        ok('anahtarlar kapatıyor', ev("BASISIK1021.off&&MALISIK1022.off&&PATRONGOLGE1023.off&&!Z.lights.some(l=>l.o1021)&&!scene.getObjectByName('patron1023')"))
    if ODA and not KAPALI:
        o = J("JSON.stringify((()=>{const o=BASISIK1021.o,z=Z;return{err:BASISIK1021.err,n:o.length,oda:z.rooms.length,tur:o.map(k=>k[1]),kotu:o.filter(([i,t])=>{const L=z.lights.filter(l=>l.oda===i),b=L.filter(l=>l.o1021===2),d=L.filter(l=>l.o1021===1);return t==='fener'?L.some(l=>l.i>.9):b.length!==1||d.some(l=>l.i*2.2>b[0].i)}).length,kor:z.lights.filter(l=>l.o1021&&(z.inter||[]).some(q=>Math.hypot(q.x-l.x,q.z-l.z)<1.3)&&l.i0!=null).length,yap:z.b1021|0}})())")
        ok('her odada tek baş ışık', not o['err'] and o['n'] >= 3 and o['kotu'] == 0, o)
        ok('sandık ve sunak ışığına dokunulmadı', o['kor'] <= 1, o['kor'])
        # malzeme: kapalı → açık → kapalı aynı karede; dünya durur, kendi kıpırtısı taban alınır
        ev("{const f=Z.lights.filter(l=>l.o1021===2&&l.i0).sort((a,b)=>b.i-a.i)[0],r=f&&Z.rooms[f.oda];if(f){const x=r.x+r.w/2-f.x,z=r.y+r.h/2-f.z,d=Math.hypot(x,z)||1,k=Math.min(2.4,d);P.x=f.x+x/d*k;P.z=f.z+z/d*k}}1"); pg.wait_for_timeout(1800)
        m = J("""JSON.stringify((()=>{DIZ(['knight','brute','zombie','caster']);render();const w=480,h=270,R=new THREE.WebGLRenderTarget(w,h),g=renderer.getContext(),au=renderer.autoClear;
         /* doğrudan hedefe çizilir: efekt katmanı ve kare başı kıpırtı yok, fark yalnız malzemeden gelir */
         const cek=v=>{MALISIK1022.U.value.x=v;const o=renderer.getRenderTarget();renderer.autoClear=true;renderer.setRenderTarget(R);renderer.render(scene,camera);const a=new Uint8Array(w*h*4);renderer.readRenderTargetPixels(R,0,0,w,h,a);renderer.setRenderTarget(o);renderer.autoClear=au;return a};cek(1);cek(0);const a=cek(0),b=cek(1),c=cek(0);__km1022(1);R.dispose();
         const t=(p,q)=>{let u=0,d=0;for(let i=0;i<p.length;i+=4){const x=p[i]+p[i+1]+p[i+2]-q[i]-q[i+1]-q[i+2];if(x>9)u++;else if(x<-9)d++;}return[u,d]};const[art,az]=t(b,a),[ga,gz]=t(c,a);return{art,az,ga,gz,n:MALISIK1022.n,hata:g.getError()}})())""")
        ok('malzeme: metal parlar, kumaş ışığı emer', m['art'] > m['ga'] * 3 + 15 and m['az'] > m['gz'] * 3 + 60 and m['n'] > 0 and not m['hata'], m)
        if os.environ.get('KARE'):
            u = ev("""(()=>{const d=renderer.domElement,W=640,H=460,k=document.createElement('canvas');k.width=W*2+10;k.height=H;const x=k.getContext('2d');x.font='bold 18px sans-serif';[0,1].forEach(v=>{__km1022(v);render();render();const s=d.height*.52;x.drawImage(d,d.width*.5-s*.7,d.height*.2,s*1.4,s,v*(W+10),0,W,H);x.fillStyle='#fff';x.fillText(v?'sonra':'önce',v*(W+10)+10,24)});__km1022(1);return k.toDataURL()})()""")
            import base64; open(os.environ['KARE'], 'wb').write(base64.b64decode(u.split(',')[1]))
    if PATRON and not KAPALI:
        # patron: gölge patrondan önce gelir, patron doğunca çekilir, faz değişince geri gelir
        ev("if(!Z.lord)Z.lord={L:LD_LORDS[2],x:P.x,z:P.z,dead:false};bossRoomEnter(Z);1")
        ok('mühürlü mahzen açıldı', bekle("!!Z.lordArena&&MODE==='play'", 25)); kart(); pg.wait_for_timeout(500)
        ev("{const a=Z.arena,d=Math.hypot(P.x-a.x,P.z-a.z)||1;P.x=a.x+(P.x-a.x)/d*(a.r-4);P.z=a.z+(P.z-a.z)/d*(a.r-4)}1")
        ev("window.__g={en:0,once:0};window.__iv=setInterval(()=>{const s=PATRONGOLGE1023;__g.en=Math.max(__g.en,s.op);if(!Z.lord.e&&s.m.visible&&s.op>.2)__g.once=Math.max(__g.once,s.len);if(Z.lordAt57&&!__g.t){__g.t=1;Z.lordAt57+=1200}},16);1")
        ok('patron doğdu', bekle("!!(Z.lord&&Z.lord.e)", 20)); g = J("JSON.stringify([__g,__km1023()])")
        ok('gölge patrondan önce geldi', g[0]['once'] > 5 and not g[1]['err'], g)
        ok('patron belirince gölge çekildi', bekle("!PATRONGOLGE1023.m.visible", 20), ev("JSON.stringify(__km1023())"))
        l = J("JSON.stringify((()=>{const L=[];Z.lord.e.rig.root.traverse(m=>{if(m.material&&m.material.emissive&&!m.userData.own)L.push(m.material.emissiveIntensity)});return[Z.lord.e.m1022|0,PATRONGOLGE1023.uz(Z.lord.e)]})())")
        ok('kat lordunun gövdesi tek renk ışımıyor', l[0] == 1, l)
        ev("{const e=Z.lord.e;e.hp=e.max*.45}1")
        ok('faz değişince gölge geri geldi', bekle("PATRONGOLGE1023.ph===2&&PATRONGOLGE1023.m.visible&&PATRONGOLGE1023.op>.3", 12), ev("JSON.stringify([__km1023(),PATRONGOLGE1023.uz(Z.lord.e)])"))
        ok('gölge sonra yine çekildi', bekle("!PATRONGOLGE1023.m.visible", 20))
        ok('siluet gölgesi sağlam', not J("JSON.stringify(__km1017().err||null)"))
    ok('konsolda hata yok', not js, js[:3]); b.close()
print('TAMAM' if not bad else f'{bad} KIRMIZI'); sys.exit(bad > 0)
