#!/usr/bin/env python3
"""1024 · Mühür Sütunu: patronu koruyan sütun siyah kutu değil, taş gövde ve turkuaz mühürdür; dövüşte gerçekten yıkılır.
Kullanım: python3 tools/tests/sutun1024_web.py mob|pc [kat] [kapali]"""
import functools, http.server, json, os, sys, threading, time
from playwright.sync_api import sync_playwright
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
mob = (sys.argv[1:] or ['mob'])[0] == 'mob'
kat = int((sys.argv[2:] or ['5'])[0])
KAPALI = '&c1024=0' if 'kapali' in sys.argv else ''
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
    ev("if(!Z.lord)Z.lord={L:LD_LORDS[2],x:P.x,z:P.z,dead:false};bossRoomEnter(Z);1")
    ok('mühürlü mahzen açıldı', bekle("!!Z.lordArena&&MODE==='play'", 25)); kart(); pg.wait_for_timeout(400)
    ev("{const a=Z.arena,d=Math.hypot(P.x-a.x,P.z-a.z)||1;P.x=a.x+(P.x-a.x)/d*(a.r-4);P.z=a.z+(P.z-a.z)/d*(a.r-4)}1")
    ok('patron doğdu', bekle("!!(Z.lord&&Z.lord.e)", 20))
    # oyunun kendi çağrısı: can %70'in altına inince üç sütun
    ev("{const e=Z.lord.e;e.sp=0;e.hp=e.max*.65}1")
    ok('patron sütunları çağırdı', bekle("Z.enemies.filter(e=>e.t==='kulsutun'&&!e.dead).length>=3", 12)); pg.wait_for_timeout(1200)
    g = J("""JSON.stringify((()=>{const L=Z.enemies.filter(e=>e.t==='kulsutun'),e=L[0],w=300,h=300,R=new THREE.WebGLRenderTarget(w,h),c=new THREE.PerspectiveCamera(30,1,.1,60),q=e.rig.root.position,gz=[];
     for(const k of Z.enemies)if(k!==e&&k.rig.root.visible){k.rig.root.visible=false;gz.push(k.rig.root)}const pv=P.rig.root.visible;P.rig.root.visible=false;
     c.position.set(q.x,q.y+5.5,q.z+7);c.lookAt(q.x,q.y+1.2,q.z);c.updateMatrixWorld(true);const cek=()=>{const o=renderer.getRenderTarget();renderer.setRenderTarget(R);renderer.clear();renderer.render(scene,c);const a=new Uint8Array(w*h*4);renderer.readRenderTargetPixels(R,0,0,w,h,a);renderer.setRenderTarget(o);return a};
     cek();const a=cek();const v=e.rig.root.visible;e.rig.root.visible=false;const b=cek();e.rig.root.visible=v;for(const k of gz)k.visible=true;P.rig.root.visible=pv;R.dispose();
     let n=0,koyu=0,tur=0,top=0;for(let i=0;i<a.length;i+=4){if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])<4)continue;n++;const m=Math.max(a[i],a[i+1],a[i+2]);if(m<3)koyu++;top+=m;if(a[i+1]>50&&a[i+2]>40&&a[i]<a[i+1]*.6)tur++;}
     const ag=[];e.rig.root.traverse(m=>{if(m.isMesh&&m.visible&&m.name==='yontu760')ag.push(m.geometry.index.count/3)});return{sayi:L.length,p:L.map(k=>k.rig.p760||''),ag,n,ort:+(top/n).toFixed(1),koyu:+(koyu/n).toFixed(2),tur,hata:YONTU760.S.err||null}})())""")
    if os.environ.get('KM_FOTO'):
        ev("{const e=Z.enemies.find(k=>k.t==='kulsutun'),a=Z.arena,q=e.rig.root.position;P.x=q.x+(a.x-q.x)*.3;P.z=q.z+(a.z-q.z)*.3;for(const b of document.querySelectorAll('button'))if(/Kilitle/.test(b.textContent))b.click()}1"); pg.wait_for_timeout(1500)
        pg.screenshot(path=os.environ['KM_FOTO'])
    if KAPALI:
        ok('anahtar kapatıyor', ev('SUTUN1024.off') and g['tur'] < 20 and 'kulsutun' not in g['p'], g)
    else:
        ok('üçü de yontulmuş sütun', all(p == 'kulsutun' for p in g['p']) and len(g['ag']) == 1 and g['ag'][0] < 6000 and not g['hata'], g)
        ok('siyah değil, mührü turkuaz', g['koyu'] < .35 and g['tur'] > 40, (g['ort'], g['koyu'], g['tur']))
        ev("{const e=Z.enemies.find(k=>k.t==='kulsutun'&&!k.dead);window.__s=e;window.__h0=e.hp;dealHit(e,skillInst('a_hizli'),1,{})}1")
        ok('sütun hasar alıyor', ev("__s.hp<__h0"), ev("[__h0,__s.hp].join()"))
        ev("window.__iv=setInterval(()=>{for(const e of Z.enemies)if(e.t==='kulsutun'&&!e.dead)dealHit(e,skillInst('a_hizli'),500,{})},120);1")
        ok('sütunlar yıkıldı ve sahneden kalktı', bekle("!Z.enemies.some(e=>e.t==='kulsutun'&&!e.dead)&&!__s.rig.root.parent", 25), ev("[Z.enemies.filter(e=>e.t==='kulsutun').length,!!__s.rig.root.parent].join()")); ev("clearInterval(__iv);1")
    ok('konsolda hata yok', not js, js[:3]); b.close()
print('TAMAM' if not bad else f'{bad} KIRMIZI'); sys.exit(bad > 0)
