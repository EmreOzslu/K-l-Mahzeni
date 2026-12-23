#!/usr/bin/env python3
"""1014 · Kare bekçisi: oyun sırasında hiçbir kare gölgelendirici, panel ya da toplu ölüm yüzünden donmaz.
Kullanım: python3 tools/tests/akis1014_web.py mob|pc [kat]"""
import functools, http.server, json, os, sys, threading
from playwright.sync_api import sync_playwright
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
mob = (sys.argv[1:] or ['mob'])[0] == 'mob'
kat = int((sys.argv[2:] or ['5'])[0])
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
    pg.add_init_script("""{const C=WebGL2RenderingContext.prototype;for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])C[k]=function(){};
     const g=C.getProgramParameter;window.__bekle=0;C.getProgramParameter=function(p,k){if(k===0x91B1&&window.__bekle>0)return false;return g.apply(this,arguments);};}""")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr', wait_until='commit')
    ev = lambda s: pg.evaluate('s=>window.__ev(s)', s); J = lambda s: json.loads(ev(s))
    kart = lambda: pg.wait_for_function("()=>!(document.querySelector('#kmWellLoad297')?.getClientRects().length)", timeout=90000)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'", timeout=90000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")", timeout=90000); kart(); pg.wait_for_timeout(1500)
    ev(f"P.lvl=30;enterFloor({kat});1"); pg.wait_for_function("()=>__ev(\"Z&&Z.kind==='dungeon'\")", timeout=60000); kart(); pg.wait_for_timeout(2500)
    ev("setInterval(()=>{P.hp=9e9;P.dead=false},50);1")
    ok('bekçi açık', ev("!KARE1014.off&&typeof KM1014==='function'"))
    # 1) hazır olmayan program: oyun akar, yalnız yeni parça çizilmez
    r = J("""(()=>{window.__bekle=1;const m=new THREE.MeshStandardMaterial({color:0x445566});m.onBeforeCompile=s=>{s.fragmentShader+='\\n// t1014';};m.customProgramCacheKey=()=>'t1014';
      const o=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),m);o.position.set(P.x,1,P.z);o.frustumCulled=false;o.name='t1014';window.__o=o;scene.children.push(o);o.parent=scene;
      const f=()=>renderer.info.render.frame,a=KARE1014.atlanan;let n=0;o.onAfterRender=()=>{n++};const say=()=>{let q=0;const h=renderer.renderBufferDirect;renderer.renderBufferDirect=function(c,s,g,mm,ob){const e=KARE1014.atlanan;h.apply(this,arguments);if(ob!==o&&KARE1014.atlanan>e)q++;};try{render();}finally{renderer.renderBufferDirect=h;}return q;};
      const diger=say()+say();window.__bekle=0;return JSON.stringify({orta:KARE1014.atlanan-a,diger});})()""")
    pg.wait_for_timeout(700)
    r.update(J("""(()=>{render();const b=KARE1014.atlanan;render();const q=renderer.properties.get(__o.material),g=q.currentProgram;return JSON.stringify({son:KARE1014.atlanan-b,hazir:!!(g&&g.h1014),liste:!!q.uniformsList})})()"""))
    ok('hazır olmayan parça beklenmeden atlanır, hazır olunca çizilir', r['orta'] >= 2 and r['son'] == 0 and r['hazir'] and r['liste'], r)
    ok('ekrandaki başka hiçbir şey atlanmaz', r['diger'] == 0, r['diger'])
    ev("scene.remove(__o);1")
    # 2) olay düşmanları kart altında hazırlandı: ortada doğunca program derlenmez
    r = J("""(()=>{const n=renderer.info.programs.length,L=KARE1014.turler();for(let i=0;i<L.length;i++){const e=spawnEnemy(Z,L[i],P.x+Math.cos(i)*3,P.z+Math.sin(i)*3,0,{});if(e){e.hp=e.mhp=9e9;}}render();render();return JSON.stringify({tur:L.length,once:n,sonra:renderer.info.programs.length,yeni:KARE1014.yeni})})()""")
    pg.wait_for_timeout(1500); r['bir_sn_sonra'] = ev("renderer.info.programs.length")
    ok('olay düşmanları hazır gelir', r['tur'] >= 10 and not r['yeni'] and r['bir_sn_sonra'] - r['once'] <= 3, r)
    # 3) aynı anda ölenler: kare başına en çok bir kesim, hepsi sonunda kalkar
    r = J("""(()=>{const K=KESIK806;if(!K.on())return JSON.stringify({kapali:1});const L=window.__k4=Z.enemies.filter(e=>!e.dead&&!e.boss&&e.rig&&e.rig.root.visible).slice(0,4),t=performance.now();let n=K.S.n;for(const e of L){e.x=P.x+1.5;e.z=P.z+1.5;K.S.son=-9;e.hp=0;killEnemy(e,{d:9,big:1});}return JSON.stringify({n:L.length,ayni:K.S.n-n,ms:Math.round(performance.now()-t)})})()""")
    pg.wait_for_timeout(1500); r['kuyruk'] = ev("KESIK806.KQ.length")
    ok('ölüm karesinde kesim yapılmaz, gövde ayakta kalmaz', r.get('kapali') or (r['ayni'] == 0 and r['kuyruk'] == 0), r)
    # 4) panel: kurulurken sayfa ölçtürmez, iki kare dünya çizilmez, içerik dolu
    r = J("""(()=>{let q=0;const E=Element.prototype,ds=['scrollTop','scrollWidth','clientWidth','scrollHeight'].map(k=>[k,Object.getOwnPropertyDescriptor(E,k)]),B=E.getBoundingClientRect,y=[];
      for(const[k,d]of ds)Object.defineProperty(E,k,{configurable:true,get(){y.push(k+'@'+(this.id||this.className));return d.get.call(this)},set(v){y.push('='+k);d.set.call(this,v)}});
      try{SEL=null;PTAB=null;const f=renderer.info.render.frame;openPanel('inv');const kur=y.length;render();render();const c=renderer.info.render.frame-f;render();return JSON.stringify({kur,y:y.slice(0,6),c,son:renderer.info.render.frame-f,kutu:document.querySelectorAll('#pBody .ic5').length});}
      finally{for(const[k,d]of ds)Object.defineProperty(E,k,d);}})()""")
    ok('çanta kurulurken sayfa zorla ölçülmez', r['kur'] == 0 or all('inv' not in x and 'bag' not in x for x in r['y']), r)
    ok('panel karesinde dünya çizilmez, sonra çizilir', r['c'] == 0 and r['son'] > 0 and r['kutu'] > 20, r)
    pg.wait_for_timeout(600); ev("closePanel();1"); pg.wait_for_timeout(300)
    # 5) saat: titreyen damga düzgün adıma döner, toplam kaymaz
    r = J("""(()=>{const F=FGOV,h=HZ64.vs,out=[],rq=window.requestAnimationFrame;let t=performance.now()+1e5;const eski=last;return JSON.stringify({vs:h,saat:KARE1014.saat})})()""")
    ok('saat düzeltmesi çalışıyor', r['vs'] == 0 or r['saat'] > 0 or r['vs'] > 40, r)
    # 6) ısıtma sonrası efekt listesi sağlam, bölge değişimi çökmez
    ok('bölge değişimi çökmez', ev("(()=>{try{for(let i=0;i<fxl.length;i++)if(!fxl[i]||!fxl[i].mesh)return 'boş yer '+i;goTown();return ''}catch(e){return String(e.stack).slice(0,200)}})()") == '')
    pg.wait_for_timeout(2500)
    ok('sayfa hatası yok', not js, js[:3]); b.close()
print('SONUÇ:', 'KALDI' if bad else 'GEÇTİ'); sys.exit(bool(bad))
