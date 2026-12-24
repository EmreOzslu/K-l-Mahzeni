#!/usr/bin/env python3
"""1017–1020 · Gölge ve malzeme: siluet gölgesi zemini gerçekten karartır, temas lekesi vardır, ön duvarın üstü okunur ve kahraman dibindeyken alçalır,
düşman rengi zeminden ayrılır, uyarı halkası gölgenin üstünde kalır, kat değişince kaynak birikmez. Gerçek çizim yapar (saglik1015 çizimi durdurur).
Kullanım: python3 tools/tests/golge1017_web.py mob|pc [kat]"""
import functools, http.server, json, os, sys, threading
from playwright.sync_api import sync_playwright
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
mob = (sys.argv[1:] or ['mob'])[0] == 'mob'
kat = int((sys.argv[2:] or ['5' if mob else '3'])[0])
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
    c = b.new_context(viewport={'width': 851, 'height': 393} if mob else {'width': 1280, 'height': 720}, has_touch=mob, is_mobile=mob, service_workers='block',
        **({'user_agent': 'Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 Chrome/124.0 Mobile Safari/537.36'} if mob else {}))
    c.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg = c.new_page(); js = []; pg.on('pageerror', lambda e: js.append(str(e)[:200]))
    pg.on('console', lambda m: js.append(m.text[:200]) if m.type == 'error' and ('onarım' in m.text or 'THREE' in m.text) else None)
    pg.add_init_script("""{const C=WebGL2RenderingContext.prototype;
     const g=C.getProgramParameter;window.__bekle=0;C.getProgramParameter=function(p,k){if(k===0x91B1&&window.__bekle>0)return false;return g.apply(this,arguments);};}""")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr', wait_until='commit')
    ev = lambda s: pg.evaluate('s=>window.__ev(s)', s); J = lambda s: json.loads(ev(s))
    kart = lambda: pg.wait_for_function("()=>!(document.querySelector('#kmWellLoad297')?.getClientRects().length)", timeout=90000)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'", timeout=90000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")", timeout=90000); kart(); pg.wait_for_timeout(1500)
    ev(f"P.lvl=30;enterFloor({kat});1"); pg.wait_for_function("()=>__ev(\"Z&&Z.kind==='dungeon'\")", timeout=60000); kart(); pg.wait_for_timeout(2500)

    ev("""setInterval(()=>{if(BOON_OPEN){const b=document.querySelector("#boonO .bo-c>*")||document.querySelector("#boonO button");if(b)b.click()}},120);setInterval(()=>{P.hp=9e9;P.dead=false},50);1""")
    ev("Object.defineProperty(FGOV,'lv',{get:()=>0,set(){}});setInterval(()=>{AKICI706.S.s=1},30);1")
    ev("window.DIZ=(L,o)=>{for(const e of Z.enemies)e.rig.root.parent&&e.rig.root.parent.remove(e.rig.root);Z.enemies.length=0;for(let i=0;i<L.length;i++){const e=spawnEnemy(Z,L[i],P.x-2.6+i*5.2/Math.max(1,L.length-1),P.z-2-(i%2)*.8,0,{});if(!e)continue;e.hp=e.max=1e9;e.sp=0;e.cd=1e9;}};1")
    ev("DIZ(['knight','zombie','brute','caster']);1"); pg.wait_for_timeout(2500)
    ev("""window.G17=(()=>{const g=renderer.getContext(),K=new THREE.Vector3();return{ol(x,y,z,r=14){render();g.bindFramebuffer(g.FRAMEBUFFER,null);const w=g.drawingBufferWidth,h=g.drawingBufferHeight;K.set(x,y,z).project(camera);
     const X=Math.round((K.x*.5+.5)*w)-r,Y=Math.round((K.y*.5+.5)*h)-r,b=new Uint8Array(4*r*r*4);g.readPixels(X,Y,2*r,2*r,g.RGBA,g.UNSIGNED_BYTE,b);const t=[0,0,0];for(let i=0;i<b.length;i+=4)for(let k=0;k<3;k++)t[k]+=b[i+k];return t.map(v=>v/(4*r*r))},
     tum(){render();g.bindFramebuffer(g.FRAMEBUFFER,null);const w=g.drawingBufferWidth,h=g.drawingBufferHeight,W=w>>1,H=h>>1,b=new Uint8Array(W*H*4);g.readPixels(w>>2,h>>2,W,H,g.RGBA,g.UNSIGNED_BYTE,b);return b},
     /* kapalı-açık-kapalı: iki kapalı kare arasında oynayan piksel (alev, toz) sayılmaz. Döner: [kararan, parlayan] payı */
     fark(ac,kapa,e){kapa();G17.tum();const a=G17.tum();ac();G17.tum();const b=G17.tum();kapa();const c=G17.tum();ac();let k=0,p=0,n=0;for(let i=0;i<a.length;i+=4){let s=0;for(let j=0;j<3;j++)s+=Math.abs(a[i+j]-c[i+j]);if(s>9)continue;n++;const d=a[i]+a[i+1]+a[i+2]-b[i]-b[i+1]-b[i+2];if(d>e)k++;else if(d<-e)p++}return[k/n,p/n]}}})();1""")
    d = J("JSON.stringify([__km1017(),TEMAS1018.err,TEMAS1018.n,__km1019(),__km1020(),__km1011()])")
    ok('modüller hatasız açık', d[0]['on'] and d[0]['err'] is None and d[1] is None and d[3]['err'] is None, d[:5])
    ok('siluet gövdeleri çizer', d[0]['govde'] >= 4 and d[0]['grup'] >= 1, d[0]); ok('temas lekesi var', d[2] > 3, d[2]); ok('duvar ve gövde yaması tuttu', d[3]['n'] >= 2 and d[4]['n'] >= 1)
    gur = lambda e: [max(q) for q in zip(*[J(f'JSON.stringify(G17.fark(()=>0,()=>0,{e}))') for _ in range(1)])]  # hiçbir şey değişmezken sahnenin kendi oynaması
    g0 = gur(36); f = J("JSON.stringify(G17.fark(()=>{SILUET1017.yer.layers.mask=1},()=>{SILUET1017.yer.layers.mask=0},36))")
    ok('gölge zemini karartır, hiçbir yeri parlatmaz', f[0] > .012 + g0[0] and f[1] < g0[1] + .004, [[round(v, 4) for v in q] for q in (f, g0)])
    t = J("(()=>{const u=__km1020().guc;return JSON.stringify(G17.fark(()=>__km1020(u),()=>__km1020(0),15))})()")
    ok('tür malzemesi gövdede görünür', sum(t) > .006, [round(v, 4) for v in t])
    r = J("""(()=>{let n=0,k=0;for(const e of Z.enemies)for(const o of e.rig.root.children)if(o.isMesh&&/^(Circle|Ring)/.test(o.geometry.type)&&o.material.transparent){n++;if(o.renderOrder<=2.5)k++}const iz=scene.children.find(o=>o.name==='iz772');if(iz){n++;if(iz.renderOrder<=2.5)k++}return JSON.stringify([n,k])})()""")
    ok('ayak halkası ve uyarı gölgenin üstünde', r[1] == 0, r)
    ev("(()=>{const g=(x,z)=>Z.grid[Math.floor(z)*Z.W+Math.floor(x)];let z=P.z;while([0,2].includes(g(P.x,z+1.1))&&z<P.z+30)z+=.1;window.Z17=z;setInterval(()=>{P.z=z},30)})();1"); pg.wait_for_timeout(2600)
    k = J("JSON.stringify(__km1019().kesit)"); w = J("(()=>{const u=DUVAR1019.U.u19p.value;return JSON.stringify(G17.fark(()=>{u.z=1},()=>{u.z=0},24))})()")
    ok('duvar kahramanın önünde alçalır', k[2] > .9 and sum(w) > .01, [k, [round(v, 4) for v in w]])
    g0 = gur(18); w = J("JSON.stringify(G17.fark(()=>__km1019(1),()=>__km1019(0),18))"); ok('duvar üstü aydınlanır, kararmaz', w[1] > .03 + g0[1] and w[0] < g0[0] + .004, [[round(v, 4) for v in q] for q in (w, g0)])
    m0 = J("JSON.stringify([renderer.info.memory.textures,renderer.info.memory.geometries,renderer.info.programs.length])")
    ev(f"enterFloor({kat});1"); pg.wait_for_timeout(1500); kart(); pg.wait_for_timeout(2500)
    m1 = J("JSON.stringify([renderer.info.memory.textures,renderer.info.memory.geometries,renderer.info.programs.length,__km1017().err,TEMAS1018.err,__km1019().err])")
    ok('kat değişince kaynak birikmez', m1[0] < m0[0] * 1.35 + 20 and m1[3:] == [None] * 3, [m0, m1])
    ev("goTown();1"); pg.wait_for_timeout(1500); kart(); pg.wait_for_timeout(1800)
    ok('kasabada duvar kesiti kapalı, hata yok', J("JSON.stringify([__km1019().kesit[2]<.05,__km1017().err,TEMAS1018.err])") == [True, None, None])
    g = J("JSON.stringify(typeof __hatalar==='function'?__hatalar().map(h=>h.ileti+' @ '+h.yer):[])"); g = [h for h in g if 'Röle' not in h]
    ok('sayfa hatası yok', not js and not g, [js[:3], g[:3]]); b.close()
srv.shutdown(); print('SONUÇ', 'KIRMIZI' if bad else 'YEŞİL'); sys.exit(1 if bad else 0)
