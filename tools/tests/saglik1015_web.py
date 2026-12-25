#!/usr/bin/env python3
"""1015 · Sağlık: üçgen uzamaz, düşman görünmez kalmaz, kalite dövüşten sonra çabuk döner, panel arkası sağlamdır.
Bot 45 sn oynar (ışınlanma, takılma, panel, toplu ölüm, patron). Kullanım: python3 tools/tests/saglik1015_web.py mob|pc [kat] [kapali]
`kapali`: düzeltmeler kapalıyken testin gerçekten kırmızı yandığını gösterir.
Tohum: botun bütün zarları tek tohumdan gelir ve ilk satırda yazar. Kırmızı koşu `KM_TOHUM=<sayı>` ile aynı seçimlerle yinelenir (kare zamanı makineye göre oynar, birebir film değildir)."""
import functools, http.server, json, os, random, sys, threading
from playwright.sync_api import sync_playwright
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
mob = (sys.argv[1:] or ['mob'])[0] == 'mob'
kat = int((sys.argv[2:] or ['5'])[0])
KAPALI = '&c1015=0' if 'kapali' in sys.argv else ''
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=KOK)); srv.handle_error = lambda *a: None
threading.Thread(target=srv.serve_forever, daemon=True).start()
TOHUM = int(os.environ.get('KM_TOHUM') or random.randrange(1, 2**31)); print('tohum', TOHUM, flush=True)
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
    # tek tohum: sayfanın Math.random'ı (mulberry32)
    pg.add_init_script("{let a=%d;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}" % TOHUM)
    pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr{KAPALI}', wait_until='commit')
    ev = lambda s: pg.evaluate('s=>window.__ev(s)', s); J = lambda s: json.loads(ev(s))
    kart = lambda: pg.wait_for_function("()=>!(document.querySelector('#kmWellLoad297')?.getClientRects().length)", timeout=90000)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'", timeout=90000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")", timeout=90000); kart(); pg.wait_for_timeout(1500)
    ev(f"P.lvl=30;enterFloor({kat});1"); pg.wait_for_function("()=>__ev(\"Z&&Z.kind==='dungeon'\")", timeout=60000); kart(); pg.wait_for_timeout(2500)
    ev("setInterval(()=>{P.hp=9e9;P.dead=false},50);1")
    ev("setInterval(()=>{if(BOON_OPEN){const b=document.querySelector('#boonO .bo-c>*');if(b)b.click()}},120);1")
    print('düzeltmeler', 'KAPALI' if KAPALI else 'açık')
    # 1) aynı türden 30 düşman: çizilen örnek sayısı
    n = J("""(()=>{for(const e of Z.enemies)e.rig.root.parent&&e.rig.root.parent.remove(e.rig.root);Z.enemies.length=0;const gl=renderer.getContext(),d=gl.drawElementsInstanced,o=[];
      const koy=n=>{for(let i=0;i<n;i++){const e=spawnEnemy(Z,'zombie',P.x+Math.cos(i*2.4)*(1+i*.1),P.z+Math.sin(i*2.4)*(1+i*.1),0,{});e.hp=e.max=1e9;}};
      const say=()=>{render();const g=scene.children.find(c=>c.name==='govde1011'&&c.visible);if(!g)return[0,0];const k=g.geometry.index.count;let c=0,golge=false;const _r=renderer.setRenderTarget;renderer.setRenderTarget=function(t){golge=!!(t&&typeof SILUET1017!=='undefined'&&t===SILUET1017.RT);return _r.apply(this,arguments)};gl.drawElementsInstanced=function(m,a,t,f,n){if(a===k&&!golge)c=Math.max(c,n)};render();gl.drawElementsInstanced=d;renderer.setRenderTarget=_r;return[c,g.geometry.instanceCount]};
      koy(6);o.push(say());koy(24);o.push(say());for(const e of Z.enemies)e.rig.root.parent.remove(e.rig.root);Z.enemies.length=0;return JSON.stringify(o)})()""")
    ok('aynı türden 30 düşmanın hepsi çizilir', n[1][1] >= 20 and n[1][0] == n[1][1], n)
    # 2) diz çöken patrondan uzaklaş: duruş birikmez
    ev("P.bag971=null;window.E9=spawnEnemy(Z,'smith',P.x+2,P.z,3,{boss:true});E9.hp=E9.max=1e6;1"); pg.wait_for_function("()=>__ev('!!E9.kur971&&BAG971.uygun(E9)')", timeout=15000)
    ev("E9.hp=0;window.Q9KON=[P.x,P.z];1"); pg.wait_for_timeout(1200); ev("const r=Z.rooms.reduce((a,b)=>Math.hypot(b.cx-P.x,b.cy-P.z)>Math.hypot(a.cx-P.x,a.cy-P.z)?b:a);P.x=r.cx+.5;P.z=r.cy+.5;1"); pg.wait_for_timeout(2500)
    d = J("JSON.stringify([!!E9.diz971,E9.rig.hips.position.y,E9.rig.base.hipY,!!E9.rig.off5])")
    ok('uzaktaki diz çöken patronun gövdesi yerinde', d[0] and d[3] and -.1 < d[2] - d[1] < .6, d); ev("P.x=Q9KON[0];P.z=Q9KON[1];E9.hp=-1;1")
    # 3) bot
    ev("""window.UC={};window.KAC=0;window.YER=0;window.YERK=[];window.KARE=0;window.DIS=[];window.DISN=0;XTICK.push(()=>KARE++);window.SAP=new WeakMap();window.yokla9=ad=>{const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),A=[a,b,c];KAC++;scene.updateMatrixWorld();
      for(const e of Z.enemies){const r=e.rig;if(!r||r.off5||!r.root.visible||!r.root.parent)continue;
       /* 993 ekran dışındaki gövdeyi o kare çizmez ve matrisini bilerek bekletir; ölçülecek şey, elenenin gerçekten ekran dışında olması */
       if(!e.dead&&r.root._s993&&r.root._s993.dis){DISN++;SAP.delete(e);b.set(e.x,1,e.z).project(camera);if(Math.abs(b.x)<.97&&Math.abs(b.y)<.97&&Math.abs(b.z)<1&&DIS.length<6)DIS.push([e.t,ad,+b.x.toFixed(2),+b.y.toFixed(2)]);continue;}
       if(!e.dead){const m=r.root.matrixWorld.elements,s=Math.hypot(m[12]-e.x,m[14]-e.z);/* ışınlanan düşmanın gövdesi bir sonraki oyun karesinde yerine geçer; yavaş makinede arada kare olmayabilir. Hata, en az 3 oyun karesi boyunca süren ayrılıktır */
        if(s<1.2){SAP.delete(e);if(s>YER&&YER<1.2)YER=s;}else{const q=SAP.get(e);if(!q)SAP.set(e,[KARE,ad]);else if(KARE-q[0]>=3){if(YERK.length<6)YERK.push([e.t,!!e.boss,q[1],ad,KARE-q[0],+s.toFixed(1),r.root.parent===Z.group]);if(s>YER)YER=s;}else window.ANLIK=[e.t,!!e.boss,q[1],ad,KARE-q[0],+s.toFixed(1)];}}
       const L=[];r.root.traverse(o=>{if(o.isSkinnedMesh&&o.visible&&o.geometry.index&&!/^hat|h$/.test(o.name))L.push(o)});
       for(const y of L){const g=y.geometry,p=g.attributes.position,ix=g.index.array;let mx=0,mi=0;for(let i=0;i+2<ix.length;i+=9){for(let k=0;k<3;k++){A[k].fromBufferAttribute(p,ix[i+k]);y.boneTransform(ix[i+k],A[k]);A[k].applyMatrix4(y.matrixWorld);}const q=Math.max(a.distanceTo(b),b.distanceTo(c));if(!(q<=mx)){mx=q;mi=i;}}
        if(!(mx<Math.max(2.8,(e.d.sc||1)*1.9)))/* rahibenin eteği canlıyken de 2 m kenarlı (boyu 2,1 kat) */{const k=e.t+(e.boss?'*':'')+(e.dead?' ölü':'');if(!UC[k]||!(UC[k][0]>mx)){const sk=g.attributes.skinIndex,N=r.B760?r.B760.N:{};UC[k]=[+mx.toFixed(1),ad,y.name,e.dead?+(+e.dead).toFixed(2):0,[...new Set([0,1,2].map(q=>{const o=y.skeleton.bones[sk.getX(ix[mi+q])];o.getWorldPosition(a);let z=o;while(z&&z!==r.root)z=z.parent;return (Object.keys(N).find(n=>N[n]===o)||o.name||'?')+(z?'':' KOPUK')+' '+[a.x-e.x,a.y,a.z-e.z].map(v=>v.toFixed(1)).join(',')+' ölçek '+o.scale.x.toFixed(3)}))]];}}}}};1""")
    A = [("ışınlan","const r=Z.rooms[(Math.random()*Z.rooms.length)|0];P.x=r.cx+.5;P.z=r.cy+.5"),("takılma","const t=performance.now();while(performance.now()-t<350);"),("panel","openPanel('inv')"),("kapa","closePanel()"),
      ("sürü","if(Z.enemies.length<70)for(let i=0;i<9;i++)spawnEnemy(Z,['zombie','knight','bomber','caster','brute','ghoul'][i%6],P.x+Math.cos(i)*2,P.z+Math.sin(i)*2,0,{aggro:1})"),
      ("öldür","for(const e of Z.enemies.filter(e=>!e.dead&&!e.boss).sort((a,b)=>dist(a.x,a.z,P.x,P.z)-dist(b.x,b.z,P.x,P.z)).slice(0,7)){e.hp=1;dealHit(e,skillInst(P.load[0]),50,{big:1})}"),("vur","useSkill(1)"),("yuvarlan","doRoll()"),("vur2","useSkill(3)"),
      ("patron","const L=Object.keys(BOSS);window.__b=(window.__b|0)+1;if(__b<8)spawnEnemy(Z,L[__b%L.length],P.x+2,P.z+2,3,{boss:true,aggro:1})"),("patron vur","for(const e of Z.enemies)if(e.boss&&!e.dead){e.hp-=e.max*.2;dealHit(e,skillInst(P.load[0]),1,{big:1})}")]
    import time; t0 = time.time(); i = 0; ha = {}
    while time.time() - t0 < 45:
        ad, k = A[i % len(A)]; i += 1
        h = ev("(()=>{try{%s}catch(e){return String(e.stack).slice(0,160)}return ''})()" % k)
        if h: ha[ad] = h
        pg.wait_for_timeout(80); ev(f"yokla9('{ad}');1"); pg.wait_for_timeout(110); ev(f"yokla9('{ad}');1")
    u = J("JSON.stringify(UC)"); ok('hiçbir üçgen uzamaz', not u, f'{i} adım {u}')
    ok('görünen düşman bulunduğu yerde çizilir', ev("YER") < 1.2, [round(ev("YER"), 2), J('JSON.stringify([YERK,window.ANLIK||0])')]); ok('ekrandaki hiçbir düşman elenmez', ev('DIS.length') == 0, [ev('DISN'), J('JSON.stringify(DIS)')]); ok('bot eylemleri hatasız', not ha, ha)
    if not KAPALI:
        s = J("JSON.stringify(__km1015())"); ok('bekçi çalıştı, onarıma iş düşmedi', s['kapi'] > 100 and s['onarim'] == 0 and not s['err'], s)
        # 4) kalite: dövüş bitince
        ev("closePanel();for(const e of Z.enemies)e.rig.root.parent&&e.rig.root.parent.remove(e.rig.root);Z.enemies.length=0;for(const[o,k,v]of[[AKICI706.S,'cpu',5],[AKICI706.S,'gpu',0],[AKICI706.S,'ema',16.7],[FGOV,'ema',16.7]])Object.defineProperty(o,k,{configurable:true,get:()=>v,set(){}});FGOV.lv=5;FGOV.lockUp=0;FGOV.need=45;FGOV.good=0;SAGLIK1015.ceza=0;window.T9=performance.now();window.G9=0;setInterval(()=>{if(!G9&&FGOV.lv===0)G9=performance.now()-T9},100);1")
        pg.wait_for_timeout(9000); g = ev("G9"); ok('kalite dövüşten sonra 9 sn içinde en alttan en üste döner', 0 < g < 9000, round(g)); ev("FGOV.lv=3;FGOV.lockUp=0;FGOV.good=0;SAGLIK1015.dustu(performance.now());1"); pg.wait_for_timeout(4000)
        ok('yükselince hemen düştüyse acele etmez', ev("FGOV.lv") == 3, ev("FGOV.lv"))
        # 5) panel arkası
        f0 = ev("SAGLIK1015.foto"); ev("openPanel('inv');1"); 
        try: pg.wait_for_function("()=>__ev(\"document.querySelector('#foto1015')?.style.display==='block'\")", timeout=20000)
        except Exception: pass
        f = J("JSON.stringify([SAGLIK1015.foto,document.querySelector('#foto1015')?.style.display||'',PANEL995.S.atla])"); ev("closePanel();1"); pg.wait_for_timeout(300)
        ok('panel arkasında sağlam kare, kapanınca kalkar', f[0] > f0 and f[1] == 'block' and f[2] > 0 and ev("document.querySelector('#foto1015').style.display") == 'none', f)
    h9 = J('JSON.stringify(__hatalar())'); print('  hata defteri:', len(h9), 'tür', [(q['n'], q['ileti'][:70]) for q in h9[:8]])
    ok('sessiz hata her karede tekrarlamıyor', all(q['n'] < 400 for q in h9), [q for q in h9 if q['n'] >= 400][:3])
    ok('sayfa hatası yok', not js, js[:3]); b.close()
print('PASS' if not bad else f'{bad} HATA · yinele: KM_TOHUM={TOHUM} python3 tools/tests/saglik1015_web.py ' + ' '.join(sys.argv[1:])); sys.exit(bad > 0)
