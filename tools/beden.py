#!/usr/bin/env python3
"""Beden ölçümü (V6-01, Beden Anayasası adım 6).

Oyunu tarayıcıda açar; kahraman, kasabadaki isimli NPC'ler, kasaba halkı ve hayvanları, her düşman ve patron türü için
çizilen parçaları sayar:
  çç   çizim çağrısı (kamerada çizilen mesh × malzeme; fps17 birleştirmesinden SONRA, gerçek maliyet)
  üçg  çizilen üçgen
  parça kaynak parça sayısı (birleştirilmeden önceki tasarım parçaları; layer 31'deki asıllar dahil)
  kutu kutu/silindir/kapsül parçası (piyon görüntüsünün kaynağı; Anayasa adım 1: hedef 0)
  ayak en alt noktanın zeminden uzaklığı, cm (+ süzülüyor, - gömülü; |x| > 4 cm kusur)
  askı bağlantı noktası (userData.sock) olmayan aksesuar (userData.acc) sayısı; V6-07'den önce hep 0
Bütçe (docs/fikir/BEDEN_ANAYASA.md) aşılırsa satır kırmızıdır.

  python3 tools/beden.py            ölç, docs/oto/BEDEN.md ve tools/beden_taban.json'a yazma; yalnız rapor
  python3 tools/beden.py --taban    ölç ve tabanı (tools/beden_taban.json) güncelle + docs/oto/BEDEN.md yaz
  python3 tools/beden.py --satir         her ölçüm satırı (taban yazmadan)
  python3 tools/beden.py --foto [ad…]  arketip yakın çekimleri (3/4 ve yan) → qa_out/beden/*.png; --siluet ile kara siluet
  python3 tools/beden.py --kapi     ölç; tabana göre GERİLEME varsa (çç ya da üçgen %10'dan fazla artmış ve bütçe dışı,
                                    kutu sayısı artmış, yeni ayak kusuru) çıkış kodu 1
Gerekenler: playwright, /opt/pw-browsers/chromium-*. Yazılım çizicide yavaştır (~3-5 dk).
"""
import asyncio, functools, glob, http.server, json, os, socketserver, sys, threading

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TABAN = os.path.join(ROOT, 'tools', 'beden_taban.json')
RAPOR = os.path.join(ROOT, 'docs', 'oto', 'BEDEN.md')
BUTCE = {'kahraman': (64, 55000), 'npc': (14, 6000), 'dusman': (8, 3000), 'patron': (24, 12000), 'hayvan': (6, 1500)}  # tavan (BEDEN_ANAYASA, ölçümle)
AYAK = 4  # cm

MEAS = r"""(()=>{if(!window.BD6){const V=new THREE.Vector3(),W=new THREE.Vector3();
 window.BD6=function(root){BD6.n=(BD6.n||0)+1;try{LOD99.off=1;for(const r of FPS17.rigs)if(r&&r.lod99){r.root.visible=true;r.lod99=0;}}catch(e){}const camL=camera.layers,rv=root.visible;root.visible=true;/* ayak teması (x/99_canli plant99) yakında her kare çalışır; ölçüm yakın görünümü ölçer */try{const R=FPS17.rigs.find(x=>x.root===root);if(R&&typeof plant99==='function'&&R.fp99!==0)plant99(R,5,false);}catch(e){}/* ekran dışı dondurma (70_perf lodFreeze) kökün matris güncellemesini boşa çıkarır: ölçüm dondurulmuş doğuş pozunu okurdu */if(root.__r5)root.__r5.off5=false;root.updateMatrixWorld(true);
 let dc=0,tri=0,parts=0,prim=0,acc=0,glb=0;const bb=new THREE.Box3(),tb=new THREE.Box3();let any=false;
 root.traverseVisible(o=>{if(!o.isMesh||!o.geometry)return;const g=o.geometry,drawn=o.layers.test(camL);
  const nm=Array.isArray(o.material)?o.material.length:1,pa=g.attributes&&g.attributes.position,pc=pa?pa.count:0;
  const n=Math.round((g.index?g.index.count:pc)/3)*(o.isInstancedMesh?o.count:1);
  const blob=(typeof blobMat!=='undefined'&&o.material===blobMat)||/^(Circle|Plane|Ring)(Buffer)?Geometry$/.test(g.type);
  const ol=o.userData&&o.userData.ol&&!o.userData.sk17;
  if(drawn){dc+=nm;tri+=n;if(window.BD6DBG)(BD6DBG.L||(BD6DBG.L=[])).push((o.userData.sk17?'sk':o.userData.ol?'ol':o.isSkinnedMesh?'glb':'m')+':'+(o.material&&o.material.color?o.material.color.getHexString():'')+':'+n);}
  if(blob||ol)return;
  if(!(o.isSkinnedMesh&&o.userData&&o.userData.sk17)){parts++;if(o.isSkinnedMesh)glb++;if(/^(Box|Cylinder|Capsule)(Buffer)?Geometry$/.test(g.type))prim++;if(o.userData&&o.userData.acc){/* askıda/saplı aksesuar: üst zincirinde soket grubu (userData.sock99) yoksa */let q=o.parent,ok=false;while(q&&q!==root){if(q.userData&&q.userData.sock99){ok=true;break;}q=q.parent;}if(!ok)acc++;}}
  if(!drawn||!pa)return;const m=o.material&&(Array.isArray(o.material)?o.material[0]:o.material);if(m&&m.transparent&&m.opacity<.35)return;
  if(o.isSkinnedMesh){/* kemik matrisleri son ÇİZİMDEN kalır: kamerada çizilmemiş iskelette doğuş (yerden yükselme) pozu okunurdu → güncel poz */if(o.skeleton&&o.skeleton.__bd6!==BD6.n){o.skeleton.__bd6=BD6.n;o.skeleton.update();}const st=Math.max(1,Math.floor(pc/600));for(let i=0;i<pc;i+=st){V.fromBufferAttribute(pa,i);o.boneTransform(i,V);V.applyMatrix4(o.matrixWorld);bb.expandByPoint(V);}any=true;return;}
  /* döndürülmüş parçanın sınır kutusu köşeleri ayağı olduğundan aşağıda gösterir: köşe noktaları örneklenir */if(o.isInstancedMesh){if(!g.boundingBox)g.computeBoundingBox();tb.copy(g.boundingBox).applyMatrix4(o.matrixWorld);bb.union(tb);any=true;return;}const st=Math.max(1,Math.floor(pc/800));for(let i=0;i<pc;i+=st){V.fromBufferAttribute(pa,i).applyMatrix4(o.matrixWorld);bb.expandByPoint(V);}any=true;});
 root.visible=rv;const p=root.getWorldPosition(W),gy=(typeof gY10==='function'?gY10(p.x,p.z):0);
 /* ayak: en alt nokta − kök (model/kalça hatası); kok: kök − arazi (gömülen kök; iskele/basamak üstü pozitif olur, kusur sayılmaz) */return {dc,tri,parts,prim,glb,acc,ayak:any?Math.round((bb.min.y-p.y)*100):null,kok:Math.round((p.y-gy)*100),boy:any?Math.round((bb.max.y-bb.min.y)*100)/100:null};};}return 1})()"""


def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    s = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s, s.server_address[1]


async def olc():
    from playwright.async_api import async_playwright
    s, port = serve()
    exe = next(iter(sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))), None)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('KM_CHROME') or exe, args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await (await b.new_context(viewport={'width': 1280, 'height': 720})).new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')")
        await pg.goto(f'http://127.0.0.1:{port}/index.html')
        await pg.wait_for_timeout(4000)
        ev = lambda c: pg.evaluate('c=>window.__ev(c)', c)
        clean = "(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
        await ev(clean)
        await pg.evaluate("()=>document.querySelector('#bNew').click()")
        await pg.wait_for_timeout(1500)
        await pg.wait_for_selector('#cName', state='visible', timeout=120000)
        await pg.fill('#cName', 'Beden')
        await pg.evaluate("()=>document.querySelector('#cGo').click()")
        await pg.locator('#shipIntro176 .shipSkip176').click(timeout=60000)
        await pg.wait_for_timeout(6000)
        await ev(clean)
        await ev("(()=>{try{if(typeof IN27!=='undefined'&&IN27.on)end27();}catch(e){}return 1})()")  # açılış sineması kahramanı ata/tekneye bindirir
        await pg.wait_for_timeout(1500)
        await ev(MEAS)
        rows = []
        town = await ev("""(()=>{const R=[];R.push(['kahraman','kahraman ('+P.cls+')',BD6(P.rig.root)]);
         TOWN.anim.filter(a=>a.t==='npc').forEach((a,i)=>{const p=a.r.root.position;let lb='',bd=2.5;for(const l of TOWN.labels||[]){const d=Math.hypot(l.x-p.x,l.z-p.z);if(d<bd){bd=d;lb=String(l.t||'').replace(/<[^>]*>/g,'').slice(0,18);}}R.push(['npc','NPC #'+i+(lb?' '+lb:''),BD6(a.r.root)]);});
         const seen={};for(const o of TL10.act){if(!o.rig)continue;const k=o.kind;seen[k]=(seen[k]||0)+1;if(seen[k]>3)continue;
          const cat=(k==='dog'||k==='horse'||k==='rat'||k==='raven')?'hayvan':'npc';R.push([cat,'kasaba '+k+' #'+seen[k],BD6(o.rig.root)]);}
         return R})()""")
        rows += [r for r in town if r[0] != 'kahraman']
        # V6-14: sekiz sınıfın hepsi (imza + kahraman105 yeniden birleştirmesi dahil)
        c0 = await ev("(()=>P.cls)()")
        for c in ('sovalye', 'cadi', 'avci', 'rahip', 'arbalet', 'rahibe', 'bekci', 'dansci'):
            await ev(f"(()=>{{P.cls='{c}';buildPlayerRig();return 1}})()")
            await pg.wait_for_timeout(300)
            rows.append(await ev(f"(()=>['kahraman','kahraman ({c})',BD6(P.rig.root)])()"))
        await ev(f"(()=>{{P.cls='{c0}';buildPlayerRig();return 1}})()")
        await ev("(()=>{enterFloor(2,55);return 1})()")
        await pg.wait_for_timeout(5000)
        await ev(clean)
        await ev(MEAS)
        types = await ev("(()=>[Object.keys(ENEMY).filter(k=>!/^(dummy|pvpd)/.test(k)),Object.keys(BOSS)])()")
        batches = [('dusman', t, False) for t in types[0]] + [('patron', t, True) for t in types[1]]
        # ilk tur modelleri (GLB) yükletir, ikinci tur ölçer. Düşmanlar oyuncudan 30 m ötede: saldırı pozu ölçümü bozmasın.
        for tur in (0, 1):
          for i in range(0, len(batches), 12):
              chunk = batches[i:i + 12]
              js = "(()=>{const C=%s;window.BD6S=[];if(!window.BD6P){/* düz ve açık zemin noktaları: duvar/eğim/basamak üstünde ayak ölçümü yanıltır */const L=[],f=(x,z)=>{const g=gY10(x,z);for(const[dx,dz]of[[.7,0],[-.7,0],[0,.7],[0,-.7]])if(Math.abs(gY10(x+dx,z+dz)-g)>.02)return false;return !blocked(x,z,.9);};for(let z=1;z<Z.H-1;z++)for(let x=1;x<Z.W-1;x++){const X=x+.5,Zz=z+.5;if(Math.hypot(X-P.x,Zz-P.z)<14||!f(X,Zz))continue;if(L.every(p=>Math.hypot(p[0]-X,p[1]-Zz)>3.5))L.push([X,Zz]);}window.BD6P=L;}C.forEach((c,j)=>{const q=BD6P[j%%BD6P.length]||[P.x+30,P.z];const e=spawnEnemy(Z,c[1],q[0],q[1],0,c[2]?{boss:1}:{});if(e){e.bd6=1;e.stun=99;BD6S.push([c[0],c[1],e]);}});return BD6S.length})()" % json.dumps(chunk)
              await ev(js)
              for _ in range(30):  # doğuş (yerden yükselme) bitene kadar
                  await pg.wait_for_timeout(700)
                  if await ev("(()=>BD6S.every(([,,e])=>e.rig.root.position.y>=gY10(e.rig.root.position.x,e.rig.root.position.z)-.01))()"):
                      break
              await pg.wait_for_timeout(3000)  # kök zemine çıksa da gövde (kalça) doğuş yükselişini birkaç saniye daha sürdürür
              part = await ev("(()=>{/* patronda dış hat (dövüşte hep açık) ölçüme girsin: zamanlamaya bırakılırsa ölçüm oynar */for(const[,,e]of BD6S)if(e.boss&&!e.olDone&&typeof outline==='function'&&!LOW){outline(e.rig,0x5a0808,.08);e.olDone=1;}const R=BD6S.map(([c,t,e])=>[c,t,BD6(e.rig.root)]);for(const[,,e]of BD6S){e.dead=true;try{Z.group.remove(e.rig.root)}catch(x){}const k=Z.enemies.indexOf(e);if(k>=0)Z.enemies.splice(k,1);}BD6S=[];return R})()")
              if tur: rows += part
        await b.close()
    s.shutdown()
    return rows, errs


FOTO_T = ['ark_agir','ark_cevik','ark_denge','fiend','drowned','imp','ghoul','bomber','leech','spore','smelter','flagell','angel','caster','knight','shade','necro','inquis','huntress','kahraman', 'demirci', 'npc0', 'dizi', 'halk0', 'halk1', 'halk2', 'guard', 'work', 'ref', 'kid', 'dog', 'horse', 'zombie', 'brute', 'cultist', 'archer', 'wolf', 'stag', 'charger', 'hound', 'crawler', 'gravedog', 'king', 'nun', 'kok', 'smith', 'bishop']
CAMJS = r"""(()=>{window.BF6={o:null,a:.6,d:3,h:1.7};updateCamera=function(){const F=BF6,r=F.o;if(!r)return;const p=r.getWorldPosition(new THREE.Vector3());
 let yw=F.yaw||0;if(F.yo){const v=new THREE.Vector3(0,0,1).applyQuaternion(F.yo.getWorldQuaternion(new THREE.Quaternion()));yw=Math.atan2(v.x,v.z);}/* V6-16: canlı yön (dönen aktör) */
 const yaw=yw+F.a,ly=F.ly!=null?F.ly:F.h*.5,cy=F.ly!=null?F.ly+.04:F.h*.62;camera.position.set(p.x+Math.sin(yaw)*F.d,p.y+cy,p.z+Math.cos(yaw)*F.d);camera.lookAt(p.x,p.y+ly,p.z);};
 const st=document.createElement('style');st.textContent='body>*:not(#wrap){visibility:hidden!important}#labels,#hud{display:none!important}';document.head.appendChild(st);return 1})()"""


async def foto(ad):
    """Arketip yakın çekimleri: her varlık 3/4 önden ve yandan; --siluet: kara siluet açık zeminde (okunurluk testi)."""
    from playwright.async_api import async_playwright
    s, port = serve()
    out = os.environ.get('KM_FOTO_OUT') or os.path.join(ROOT, 'qa_out', 'beden'); os.makedirs(out, exist_ok=True)
    acilar = (os.environ.get('KM_FOTO_ACI') or '34,yan,yuz,bel').split(',')  # gorsel.py (V6-16): yalnız 34 + yan
    sil = '--siluet' in sys.argv
    exe = next(iter(sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))), None)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('KM_CHROME') or exe, args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await (await b.new_context(viewport={'width': 520, 'height': 640})).new_page()
        tohum = "Math.random=(()=>{let x=%d;return()=>((x=(x*16807)%%2147483647)/2147483647)})();" % int(os.environ['KM_TOHUM']) if os.environ.get('KM_TOHUM') else ''
        dondur = bool(os.environ.get('KM_DONDUR'))  # gorsel.py (V6-16): çekimde hedefin canlandırması durur, dinlenme duruşuna döner
        await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');" + tohum)
        await pg.goto(f'http://127.0.0.1:{port}/index.html'); await pg.wait_for_timeout(4000)
        ev = lambda c: pg.evaluate('c=>window.__ev(c)', c)
        clean = "(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
        await ev(clean); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1500)
        await pg.wait_for_selector('#cName', state='visible', timeout=120000); await pg.fill('#cName', 'Beden')
        if dondur:  # dinlenme duruşu: iskeletin İLK canlandırmasından hemen önceki yerel dönüşümler (kurulum sonrası tüm ölçek/ek dahil)
            await ev("(()=>{const _a=animRig;animRig=function(r){if(r&&r.frz6)return;if(r&&r.root&&!r.rest6){const R=[];r.root.traverse(o=>{if(o!==r.root&&o!==r.yaw&&!o.isMesh)R.push([o,o.position.clone(),o.quaternion.clone(),o.scale.clone()]);});r.rest6=R;}return _a.apply(this,arguments);};return 1})()")
        await pg.evaluate("()=>document.querySelector('#cGo').click()")
        await pg.locator('#shipIntro176 .shipSkip176').click(timeout=60000)
        await pg.wait_for_timeout(6000); await ev(clean)
        await ev(CAMJS)
        if dondur:  # uzak LOD (99_beden) kasaba ustalarını gizler; çekimde hepsi tam beden
            await ev("(()=>{if(typeof LOD99!=='undefined')LOD99.off=true;return 1})()"); await pg.wait_for_timeout(400)
        if sil:
            await ev("(()=>{BF6.k=new THREE.MeshBasicMaterial({color:0x0b0a09});return 1})()")
        async def shoot(nm, sel, h):
            r = await ev("(()=>{const o=%s;if(!o)return 0;const root=o.root||o;BF6.o=root;BF6.hero=(o===P.rig);BF6.h=%s;BF6.d=%s;BF6.yaw=(o.yaw?o.yaw.rotation.y:0);if(o.st!==undefined){o.st='idle';o.t=99;}return 1})()" % (sel, h, max(2.4, h * 1.9)))
            if not r:
                print('  yok:', nm); return
            # stüdyo: hedef dışındaki her şey gizlenir, nötr ışık + zemin diski (ayak teması görünsün); --siluet: kara malzeme
            # stüdyo: yalnız hedef ve stüdyo katmanı (30) çizilir (kalabalık/duvar kesme sistemleri görünürlüğü her kare değiştirse de),
            # nötr ışık + zemin diski (ayak teması görünsün); --siluet: kara malzeme açık zeminde
            await ev("(()=>{const r=BF6.o,cl=camera.layers.mask;BF6.cl=cl;BF6.L=[];r.traverse(o=>{if((o.layers.mask&cl)&&!o.layers.isEnabled(30)){o.layers.enable(30);BF6.L.push(o);}});"
                     "if(!BF6.st){const G=new THREE.Group();G.add(new THREE.HemisphereLight(0xd9d2ca,0x24201c,.95));const d=new THREE.DirectionalLight(0xfff0dc,1.15);d.position.set(3,6,4);G.add(d);const fl=new THREE.Mesh(new THREE.CircleGeometry(2.2,40),new THREE.MeshLambertMaterial({color:0x3d3731}));fl.rotation.x=-Math.PI/2;G.add(fl);G.traverse(o=>o.layers.set(30));BF6.st=G;BF6.fl=fl;}"
                     "const p=BF6.hero?new THREE.Vector3(P.x,0,P.z):r.getWorldPosition(new THREE.Vector3());BF6.st.position.set(p.x,typeof gY10==='function'?gY10(p.x,p.z)+.002:0,p.z);BF6.fl.scale.setScalar(Math.max(1,BF6.h*.6));BF6.st.children[1].target=r;scene.add(BF6.st);camera.layers.set(30);BF6.bg=scene.background;BF6.fog=scene.fog;scene.fog=null;scene.background=new THREE.Color(%s);"
                     "if(BF6.k)r.traverse(m=>{if(m.isMesh){m.userData.bf6=m.material;m.material=BF6.k}});return 1})()" % ('0xd9d2ca' if sil else '0x1c1815'))
            if os.environ.get('KM_SIL_SADE'):  # gorsel.py (V6-16): zemin diski siluetle aynı koyulukta, ölçüyü bozar
                await ev("(()=>{BF6.fl.visible=false;return 1})()")
            if dondur:
                await ev("(()=>{const o=%s;BF6.yo=o&&o.yaw||null;if(o&&o.rest6){o.frz6=1;window.FRZ6=o;for(const[x,p,q,s]of o.rest6){x.position.copy(p);x.quaternion.copy(q);if(Math.min(s.x,s.y,s.z)>.05)x.scale.copy(s);}o.root.updateMatrixWorld(true);}return 1})()" % sel)
            d0 = max(2.0, h * 1.45)
            for tag, a, d, ly in (('34', .6, d0, 'null'), ('yan', 1.5708, d0, 'null'), ('yuz', .3, .62, h * .9), ('bel', .25, 1.1, h * .52)):
                if tag in ('yuz', 'bel') and (h < 1.3 or h > 2.4): continue
                if tag not in acilar: continue
                await ev("(()=>{BF6.a=%s;BF6.d=%s;BF6.ly=%s;return 1})()" % (a, d, ly)); await pg.wait_for_timeout(1300)
                await pg.screenshot(path=os.path.join(out, f'{nm}_{tag}{"_sil" if sil else ""}.png'))
            await ev("(()=>{BF6.yo=null;if(window.FRZ6){FRZ6.frz6=0;FRZ6=null;}const r=BF6.o;r.traverse(m=>{if(m.isMesh&&m.userData.bf6){m.material=m.userData.bf6;delete m.userData.bf6}});for(const o of BF6.L)o.layers.disable(30);camera.layers.mask=BF6.cl;scene.remove(BF6.st);scene.background=BF6.bg;scene.fog=BF6.fog;return 1})()")
            print('  ✔', nm)
        town = {'kahraman': ('P.rig', 1.8), 'demirci': ("TOWN.anim.filter(a=>a.t==='npc')[0].r", 1.8), 'npc0': ("TOWN.anim.filter(a=>a.t==='npc')[1].r", 1.8)}
        for k in ('guard', 'work', 'ref', 'kid', 'dog', 'horse'):  # gorsel (dondur): hep ilk birey (görünen birey çekimden çekime değişiyordu)
            town[k] = ("(()=>{const L=TL10.act.filter(o=>o.kind==='%s'&&o.rig);let o=%s;if(!o&&L.length){o=L[0];o.x=P.x+2.5;o.z=P.z+2.5;o.root.position.x=o.x;o.root.position.z=o.z;}if(o){o.st='idle';o.t=99;o.root.visible=true;o.rig.root.visible=true;o.rig.lod99=0;%s}return o&&o.rig})()" % (k, 'null' if dondur else 'L.find(o=>o.root&&o.root.visible)', 'o.acc=-1e9;' if dondur else ''), {'dog': .7, 'horse': 2.1, 'kid': 1.2}.get(k, 1.8))
        # dizi: sabit tohumlu 6 yeni beden yan yana (muhafız, işçi, kadın, kapüşonlu, avcı, sade) — aksesuar/soket ve görsel regresyon (V6-07, V6-16)
        town['dizi'] = ("(()=>{if(window.DZ6)return DZ6;const G=new THREE.Group();const D=[[{kind:'guard',k:4,g:'m'},{col:0x3a3e48,skin:0xb08868,helm:0x5a5a62,pads:0x6a6a72}],[{kind:'work',k:3,g:'m',job:'odun'},{col:0x5a4a32,skin:0xc89a78}],"
                        "[{kind:'ref',k:10,g:'f'},{col:0x6a3a3a,skin:0xd0a080}],[{kind:'ref',k:6,g:'m'},{col:0x4a4038,skin:0xb08868,hood:0x3a3228,cloak:0x2e2a36}],[{kind:'ref',k:9,g:'m',job:'avci'},{col:0x3a4a2a,skin:0xa07858}],[{kind:'ref',k:7,g:'m'},{col:0x4a3a5a,skin:0xc89a78}]];"
                        "D.forEach(([h,o],i)=>{BD99.hint=h;const r=buildRig(Object.assign({rig:'hum',eye:0x222222},o));BD99.hint=null;r.root.position.set((i-2.5)*.85,0,0);r.yaw.rotation.y=i%2?.5:-.5;G.add(r.root);animRig(r,.016,{spd:0,act:null,hurt:0,T:1});});"
                        "G.position.set(P.x+3,gY10(P.x+3,P.z+3),P.z+3);scene.add(G);window.DZ6=G;return G})()", 3.4)
        for i in range(3):  # 99_beden halkı (V6-03): oyuncuya en yakın yeni bedenler
            town[f'halk{i}'] = ("(()=>{const L=FPS17.rigs.filter(r=>r.b99&&!r.gm).map(r=>{const e=r.root.matrixWorld.elements;return [Math.hypot(e[12]-P.x,e[14]-P.z),r]}).sort((a,b)=>a[0]-b[0]);return L[%d]&&L[%d][1]})()" % (i, i), 1.8)
        for nm, (sel, h) in town.items():
            if ad and nm not in ad: continue
            await shoot(nm, sel, h)
        foes = [x for x in FOTO_T if x not in town and (not ad or x in ad)]
        if foes:
            await ev("(()=>{enterFloor(2,55);return 1})()"); await pg.wait_for_timeout(5000); await ev(clean)
            await ev(CAMJS)
            if sil: await ev("(()=>{BF6.k=new THREE.MeshBasicMaterial({color:0x0b0a09});return 1})()")
            ARK = {'ark_agir': 'zombie brute smelter bomber leech drowned spore', 'ark_cevik': 'fiend imp ghoul flagell',
                   'ark_denge': 'caster shade necro cultist inquis angel'}  # V6-10 arketip dizileri (görsel regresyon V6-16)
            for t in [x for x in foes if x in ARK]:
                L = ARK[t].split()
                await ev("(()=>{LOD99.off=true;for(const e of Z.enemies)if(e.rig)e.rig.root.visible=false;const L=%s,n=L.length;window.AKE=L.map((t,i)=>{const e=spawnEnemy(Z,t,P.x+30+(i-(n-1)/2)*.95,P.z,0,{});e.stun=99;return e;});return 1})()" % json.dumps(L))
                for _ in range(30):
                    await pg.wait_for_timeout(600)
                    if await ev("(()=>AKE.every(e=>{const r=e.rig.root;return r.position.y>=gY10(r.position.x,r.position.z)-.01}))()"): break
                await pg.wait_for_timeout(800)
                # yerinde (oyun canlandırmaya devam eder): yalnız dizidekiler stüdyo katmanında, kamera dizi ortasındaki işarette
                await ev("(()=>{const cx=AKE.reduce((a,e)=>a+e.rig.root.position.x,0)/AKE.length,cz=P.z;const G=new THREE.Object3D();G.position.set(cx,gY10(cx,cz),cz);scene.add(G);"
                         "for(const e of AKE){e.rig.root.traverse(o=>o.layers.enable(30));if(e.rig.yaw)e.face=.35;}window.AKG=G;return 1})()")
                await shoot(t, 'window.AKG', 2.9)
                await ev("(()=>{scene.remove(AKG);for(const e of AKE){e.dead=true;Z.group.remove(e.rig.root);const k=Z.enemies.indexOf(e);if(k>=0)Z.enemies.splice(k,1);}return 1})()")
            for t in [x for x in foes if x not in ARK]:
                boss = t in ('king', 'nun', 'kok', 'smith', 'bishop')
                await ev("(()=>{if(typeof LOD99!=='undefined')LOD99.off=true;for(const e of Z.enemies)if(e.rig)e.rig.root.visible=false;const e=spawnEnemy(Z,'%s',P.x+30,P.z,0,%s);window.BF6E=e;e.stun=99;return 1})()" % (t, '{boss:1}' if boss else '{}'))
                for _ in range(25):
                    await pg.wait_for_timeout(600)
                    if await ev("(()=>{const r=BF6E.rig.root;return r.position.y>=gY10(r.position.x,r.position.z)-.01})()"): break
                if dondur:  # çerçeve boyu canlı duruştan değil dinlenme duruşundan ölçülsün
                    await ev("(()=>{const o=BF6E.rig;if(o&&o.rest6){o.frz6=1;for(const[x,p,q,s]of o.rest6){x.position.copy(p);x.quaternion.copy(q);if(Math.min(s.x,s.y,s.z)>.05)x.scale.copy(s);}o.root.updateMatrixWorld(true);}return 1})()")
                h = await ev("(()=>{const b=new THREE.Box3().setFromObject(BF6E.rig.root);return Math.max(.8,b.max.y-b.min.y)})()")
                await shoot(t, 'BF6E.rig', round(min(h, 5.5), 2))
                await ev("(()=>{const e=BF6E;e.dead=true;Z.group.remove(e.rig.root);const k=Z.enemies.indexOf(e);if(k>=0)Z.enemies.splice(k,1);return 1})()")
        await b.close()
    s.shutdown()
    print('görüntüler:', out)


def renk(s, kirmizi):
    return f'\033[31m{s}\033[0m' if kirmizi and sys.stdout.isatty() else s


def asim(cat, m):
    dc, tri = BUTCE[cat]
    return m['dc'] > dc or m['tri'] > tri


def ayak_kusur(m):
    return (m['ayak'] is not None and abs(m['ayak']) > AYAK) or (m.get('kok') is not None and m['kok'] < -AYAK)


def rapor(rows):
    L = ['# Beden ölçümü (otomatik: `python3 tools/beden.py --taban`)', '',
         'Çizim çağrısı ve üçgen fps17 birleştirmesinden sonraki gerçek değerdir; parça/kutu tasarım parçalarıdır. '
         'Ayak: en alt noktanın zeminden yüksekliği (cm). Bütçe: `docs/fikir/BEDEN_ANAYASA.md`. ✘ = bütçe dışı.', '']
    for cat in ('kahraman', 'npc', 'hayvan', 'dusman', 'patron'):
        R = [r for r in rows if r[0] == cat]
        if not R:
            continue
        dc, tri = BUTCE[cat]
        n = len(R)
        avg = lambda k: round(sum(r[2][k] for r in R) / n, 1)
        L += [f'## {cat} · bütçe ≤ {dc} çç, ≤ {tri} üçgen · {n} örnek · ort. çç {avg("dc")}, üçg {avg("tri")}, kutu {avg("prim")}', '',
              '| varlık | çç | üçg | parça | kutu | ayak cm | boy m | |', '|---|---|---|---|---|---|---|---|']
        for c, nm, m in R:
            bad = ('✘ bütçe ' if asim(c, m) else '') + ('✘ ayak' if ayak_kusur(m) else '')
            L.append(f"| {nm} | {m['dc']} | {m['tri']} | {m['parts']} | {m['prim']} | {m['ayak']} | {m['boy']} | {bad} |")
        L.append('')
    return '\n'.join(L) + '\n'


def main():
    if '--foto' in sys.argv:
        asyncio.run(foto([a for a in sys.argv[1:] if not a.startswith('--')])); return
    rows, errs = asyncio.run(olc())
    if errs:
        print('sayfa hataları:', *errs[:5], sep='\n  ')
    tot = {}
    for c, nm, m in rows:
        t = tot.setdefault(c, [0, 0, 0, 0, 0])
        t[0] += 1; t[1] += asim(c, m); t[2] += ayak_kusur(m); t[3] += m['prim']; t[4] += m['dc']
    for c, (n, a, f, pr, dc) in tot.items():
        print(renk(f'{c:9s} {n:3d} örnek · bütçe dışı {a:3d} · ayak kusuru {f:3d} · ort. kutu {pr / n:5.1f} · ort. çç {dc / n:4.1f}', a > 0))
    if '--satir' in sys.argv:  # her satır (taban yazmadan): kategori, ad, çç, üçgen, ayak, boy
        for c, nm, m in rows: print(f'  {c:8s} {nm:34s} çç {m["dc"]:3d} · üçg {m["tri"]:6d} · ayak {m["ayak"]} · boy {m["boy"]}' + ('  ✘ bütçe' if asim(c, m) else '') + ('  ✘ ayak' if ayak_kusur(m) else ''))
    if '--ayak' in sys.argv:  # yalnız ayak kusurlu satırlar (cm: en alt nokta − zemin)
        for c, nm, m in rows:
            if ayak_kusur(m): print(f'  {c:8s} {nm:34s} ayak {m["ayak"]} cm · kök {m.get("kok")} cm · boy {m["boy"]}')
    if '--taban' in sys.argv:
        json.dump({nm: m for c, nm, m in rows}, open(TABAN, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
        open(RAPOR, 'w', encoding='utf-8').write(rapor(rows))
        print('✔ taban ve docs/oto/BEDEN.md güncellendi')
    if '--kapi' in sys.argv:
        if not os.path.exists(TABAN):
            print('✘ taban yok: önce python3 tools/beden.py --taban'); sys.exit(1)
        T = json.load(open(TABAN, encoding='utf-8'))
        # Kategori ortalamasıyla karşılaştırılır: bazı türler doğuşta rastgele model/varyant seçer, tek satır gürültülüdür.
        bad = []
        for cat in BUTCE:
            R = [(nm, m) for c, nm, m in rows if c == cat and nm in T]
            if not R:
                continue
            n = len(R)
            cur = {k: sum(m[k] for _, m in R) / n for k in ('dc', 'tri', 'prim')}
            old = {k: sum(T[nm][k] for nm, _ in R) / n for k in ('dc', 'tri', 'prim')}
            fc = sum(ayak_kusur(m) for _, m in R); fo = sum(ayak_kusur(T[nm]) for nm, _ in R)
            if cur['dc'] > old['dc'] * 1.08 + .3: bad.append(f'{cat}: ort. çizim çağrısı {old["dc"]:.1f}→{cur["dc"]:.1f}')
            if cur['tri'] > old['tri'] * 1.12 + 50: bad.append(f'{cat}: ort. üçgen {old["tri"]:.0f}→{cur["tri"]:.0f}')
            if cur['prim'] > old['prim'] + .6: bad.append(f'{cat}: ort. kutu parça {old["prim"]:.1f}→{cur["prim"]:.1f}')
            if fc > fo + max(2, n // 10): bad.append(f'{cat}: ayak kusuru {fo}→{fc}')
        for c, nm, m in rows:  # Anayasa adım 3: aksesuar bağlantı noktasında (V6-07)
            if m.get('acc'): bad.append(f'{nm}: soketsiz (askıda/saplı) aksesuar {m["acc"]}')
        if bad:
            print('✘ beden kapısı: gerileme', *bad[:20], sep='\n  '); sys.exit(1)
        print('✔ beden kapısı: gerileme yok')


if __name__ == '__main__':
    main()
