"""628 · Görsel kabul hattı (P100 ilk dilim): şehir + Mahzen 1-5, iki sınıf, sabit tohum/açı.
Kullanım: python3 tools/tests/sanat628_web.py OYUN.html CIKTI_KLASORU [--b64]
Her nokta için: JPEG (aynı görüntünün 640x360 gri tonu ayrıca), çizim çağrısı, üçgen, render() süresi p50/p95/p99 (ms).
Yazılım çizici (swiftshader): süreler yalnız aynı makinedeki önce/sonra için göreli; cihaz ölçümü DEĞİL.
--b64: görüntüleri log'a '@@IMG ad base64' satırı olarak da yazar (artifact kotası dolu olduğunda kanıt yolu)."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import base64, io, json, os, sys, threading
from playwright.sync_api import sync_playwright
from PIL import Image

root = Path(__file__).resolve().parents[2]
game = Path(sys.argv[1]).read_text()
out = Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
B64 = '--b64' in sys.argv
ONLY = os.getenv('KM628_ONLY', '')  # ör. "t,1,5"
SEED = 4242
W, H = 851, 393

class Hd(SimpleHTTPRequestHandler):
    def log_message(self, *_): pass
    def copyfile(self, *a):
        try: super().copyfile(*a)
        except (BrokenPipeError, ConnectionResetError): pass

args = ['--autoplay-policy=no-user-gesture-required', '--no-sandbox', '--no-zygote', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
opt = {'args': args}
if os.getenv('KM_CHROMIUM'): opt['executable_path'] = os.environ['KM_CHROMIUM']
end = game.rfind('})();'); page_html = game[:end] + "window.Q628=s=>eval(s);" + game[end:]
metrics = []

def emit(name, png):
    im = Image.open(io.BytesIO(png)).convert('RGB')
    im.save(out / f'{name}.jpg', quality=72)
    g = im.resize((640, int(640 * im.height / im.width))).convert('L')
    g.save(out / f'{name}_gri640.jpg', quality=70)
    if B64:
        buf = io.BytesIO(); im.resize((640, int(640 * im.height / im.width))).save(buf, 'JPEG', quality=60)
        print('@@IMG', name, base64.b64encode(buf.getvalue()).decode(), flush=True)

SHOT = """(n=>{updateCamera(0,true);camera.updateMatrixWorld();const t=[];let calls=0,tri=0;renderer.info.autoReset=false;
 for(let i=0;i<4;i++)drawRest628();
 for(let i=0;i<n;i++){renderer.info.reset();const a=performance.now();drawRest628();t.push(performance.now()-a);calls=renderer.info.render.calls;tri=renderer.info.render.triangles;}
 t.sort((a,b)=>a-b);const q=p=>+t[Math.min(t.length-1,Math.floor(p*t.length))].toFixed(2);
 return {p50:q(.5),p95:q(.95),p99:q(.99),max:+t[t.length-1].toFixed(2),calls,tri,geo:renderer.info.memory.geometries,tex:renderer.info.memory.textures};})"""

with ThreadingHTTPServer(('127.0.0.1', 0), partial(Hd, directory=root)) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    with pw.chromium.launch(**opt) as browser:
        for cls in ['sovalye', 'cadi']:
            ctx = browser.new_context(viewport={'width': W, 'height': H}, has_touch=True, is_mobile=True, service_workers='block')
            ctx.route_web_socket('**/*', lambda _: None)
            ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(url) else r.abort())
            p = ctx.new_page(); errors = []; p.on('pageerror', lambda e: errors.append(str(e)))
            p.route(url + '?lang=tr', lambda r: r.fulfill(body=page_html, content_type='text/html; charset=utf-8'))
            p.add_init_script("""Math.random=(()=>{let s=628;return()=>(s=(s*16807)%2147483647)/2147483647})();
             localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
             Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
            p.goto(url + '?lang=tr', wait_until='domcontentloaded', timeout=60000)
            p.wait_for_function("()=>typeof Q628==='function'", timeout=60000)
            ev = lambda s: p.evaluate('s=>Q628(s)', s)
            ready = lambda e, t=30000: p.wait_for_function("s=>Q628(s)", arg=e, polling=100, timeout=t)
            ev("window.drawRest628=render;render=()=>{};true")
            p.locator('#bNew').click(timeout=20000)
            ev(f"SELCLS='{cls}';renderCreate();true")
            p.locator('#cName').fill('Kanit ' + cls)
            ev("SHIP176&&(SHIP176.pass=1);true")
            p.locator('#cGo').evaluate('el=>el.onclick()')
            ready("MODE==='play'&&Z===TOWN", 40000)
            ev("SET.k21cin=false;P.ifr=1e9;P.hp=P.mhp||P.hp;P.intro27=1;P.prolog10=1;true")
            for _ in range(8):  # gemi/liman girişi (intro27) atlanır; kanıt aynı sabit şehir karesinden alınır
                if not ev("typeof IN27!=='undefined'&&IN27.on"): break
                ev("try{IN27.legend&&document.querySelector('.lg27 button')?.click();end27()}catch(e){};true"); p.wait_for_timeout(600)
            print('sinif', cls, '=', ev("P.cls||P.klass||(P.c&&P.c.id)||'?'"), flush=True)
            p.wait_for_timeout(2500)
            def spot(name, x, z, face=None):
                ev("typeof IN27!=='undefined'&&IN27.on&&end27();true")
                try: p.wait_for_function("()=>{const c=document.getElementById('kmWellLoad297');return !c||c.hidden}", timeout=15000)
                except Exception: ev("(()=>{const c=document.getElementById('kmWellLoad297');if(c)c.hidden=true;return true})()"); print('yukleme karti zorla gizlendi', name, flush=True)
                ev(f"P.x={x};P.z={z};{'P.face='+str(face)+';' if face is not None else ''}true")
                p.wait_for_timeout(700)
                ev("Z&&(Z.vq80=1);typeof modalClose==='function'&&modalClose();document.getElementById('atl7')?.remove();const b=document.getElementById('boonO');if(b&&!b.classList.contains('hide')){b.classList.add('hide');BOON_OPEN=false};true")  # yalnız kanıt: ruh seçimi atlanır  # 80_faz5 Kül Kasası sorusu kareyi örtmesin
                m = ev(SHOT + "(16)"); m.update(name=f'{cls}_{name}', cls=cls, at=[round(x, 2), round(z, 2)])
                metrics.append(m); print('@@M', json.dumps(m, ensure_ascii=False), flush=True)
                emit(f'{cls}_{name}', p.screenshot(type='png', timeout=90000, animations='disabled'))
            if not ONLY or 't' in ONLY.split(','):
                if cls == 'sovalye':
                    print('@@TOWN', json.dumps(ev("TOWN.inter.map(i=>[i.kind,i.id||i.npc||i.n||'',+i.x.toFixed(1),+i.z.toFixed(1)])"), ensure_ascii=False), flush=True)
                spot('sehir_giris', 30, 32.8)
                for ad, k in [('kuyu', 'xs_kuyu'), ('demirci', 'smith'), ('simya', 'alch'), ('ahir', 'stab'), ('portal', 'portal')]:
                    xz = ev(f"(()=>{{const i=TOWN.inter.find(i=>i.kind==='{k}'||i.id==='{k}'||i.npc==='{k}'||i.n==='{k}');return i?[i.x,i.z+3]:null}})()")
                    if xz: spot('sehir_' + ad, *xz)
            if not ONLY or 's' in ONLY.split(','):  # P061 sınaması: eski tohumda "Sisli" ruh hali (açık gri boşluk)
                ev(f"enterFloor(3,{SEED});true"); ready("Z.kind==='dungeon'&&Z.floor===3", 40000)
                ev("P.ifr=1e9;for(const e of Z.enemies||[])e.stun=1e9;true"); p.wait_for_timeout(2500)
                print('@@FLOOR', 'sisli', json.dumps(ev("({mood:Z.mood?Z.mood.n:null,fog:scene.fog.color.getHexString(),bg:scene.background.getHexString(),kind:Z.kind,x628:typeof S628==='undefined'?null:[on628('bos'),dun628(),XTICK.some(f=>String(f).includes('cap628')),+(.2126*scene.fog.color.r+.7152*scene.fog.color.g+.0722*scene.fog.color.b).toFixed(3)]})")), flush=True)
                rm = ev("(()=>{const r=Z.rooms||[];const m=r[Math.floor(r.length/2)];return m?[m.cx+.5,m.cy+.5]:null})()")
                if rm: spot('m3_sisli', *rm)
            if cls == 'sovalye' and (not ONLY or 'd' in ONLY.split(',')):  # P058-060 taban: derin katların sessiz kareleri
                for f in ((20, 41) if ONLY == 'd' else (8, 12, 20, 27, 34, 37, 41, 45, 49)):
                    ev(f"SET.s628derin=true;enterFloor({f},{SEED + f});true")
                    ready(f"Z.kind==='dungeon'&&Z.floor==={f}", 40000)
                    ev("P.ifr=1e9;for(const e of Z.enemies||[])e.stun=1e9;true"); p.wait_for_timeout(2200)
                    INF = "({tema:Z.reg9&&Z.reg9.T?Z.reg9.T.n:null,biyom:(typeof biomeOf==='function'&&biomeOf(Z))?biomeOf(Z).n:null,lay:Z.layout||null,big:!!Z.big9,mood:Z.mood?Z.mood.n:null,fog:scene.fog.color.getHexString(),hemi:hemi.color.getHexString(),hi:+hemi.intensity.toFixed(2),start:[+Z.start.x.toFixed(1),+Z.start.z.toFixed(1)],mobs:(Z.enemies||[]).length})"
                    ENV = "applyEnv(Z);if(typeof LB10!=='undefined'){LB10.t=1;LB10.old=null};true"  # render boşta: 99f_light10 geçişi önceki katta asılı kalmasın
                    ev(ENV); info = ev(INF)
                    rm = ev("(()=>{const r=Z.rooms||[];const m=r[Math.floor(r.length/2)];return m?[m.cx+.5,m.cy+.5]:null})()")
                    if rm: spot(f'd{f}_orta', *rm)  # kat geçişinden sonraki ilk kare kararıyor; bu kare atılabilir
                    for mod in ((False, True) if f > 30 else (None,)):  # 31+ : aynı sahnede 628 derin kapalı/açık, yalnız ortam yeniden uygulanır
                        ek = '' if mod is None else ('_acik' if mod else '_kapali')
                        if mod is not None: ev(f"if(window.__s628)Z.mood=__s628.derinMood(Z.floor,Z.seed,{'true' if mod else 'false'});" + ENV)  # aynı sahne, yalnız ruh hali seçimi
                        info = ev(INF); info['derin628'] = mod
                        print('@@DERIN', f, json.dumps(info, ensure_ascii=False), flush=True)
                        spot(f'd{f}_giris{ek}', *info['start'])
                    if f == 20:  # P059: karede üstten görünen yüksek düz yüzeyler hangi katmana ait
                        RAY = r'''(()=>{try{const rc=new THREE.Raycaster(),v=new THREE.Vector2(),acc={};camera.updateMatrixWorld();
                          for(let i=0;i<48;i++)for(let j=0;j<28;j++){v.set(-1+(i+.5)/24,-1+(j+.5)/14);rc.setFromCamera(v,camera);
                           const h=rc.intersectObjects(scene.children,true)[0];if(!h||!h.face)continue;
                           const nm=h.face.normal.clone().transformDirection(h.object.matrixWorld);if(nm.y<.85||h.point.y<.4)continue;
                           let o=h.object,yol=[];for(let q=o;q&&q!==scene&&yol.length<4;q=q.parent)yol.push(q.name||q.type);
                           const m=Array.isArray(o.material)?o.material[0]:o.material;const ACT=ACTMAT[Z.act]||{};
                           const k=[o.type,o.geometry&&o.geometry.type,m&&m.type,m&&m.color?m.color.getHexString():'-',m&&m.emissive?m.emissive.getHexString():'-',!!(m&&m.map),m===ACT.cap?'CAP':m===ACT.wall?'WALL':'',o.userData&&Object.keys(o.userData).join('+'),yol.join('<')].join('|');
                           const a=acc[k]||(acc[k]={n:0,y:0});a.n++;a.y+=h.point.y;}
                          return Object.entries(acc).sort((a,b)=>b[1].n-a[1].n).slice(0,8).map(([k,a])=>k+' n='+a.n+' y='+(a.y/a.n).toFixed(2));}catch(e){return 'hata '+e}})()'''
                        print('@@RAY', f, json.dumps(ev(RAY), ensure_ascii=False), flush=True)
                        # tanı: malzemeyi çizdirmeden (colorWrite) kare; görünürlük bayrağını 99zzz_perf12 her karede yeniden yazıyor
                        print('@@MAT', f, json.dumps(ev("(()=>{const M=ACTMAT[Z.act];const d=m=>m?{t:m.type,c:m.color.getHexString(),obc:m.onBeforeCompile?String(m.onBeforeCompile).slice(0,240):null,vc:m.vertexColors,map:m.map&&m.map.name,ver:m.version}:null;return {cap:d(M.cap),wall:d(M.wall),fl:d(M.floor&&M.floor[0])};})()"), ensure_ascii=False), flush=True)
                        for nm in ('cap', 'wall'):
                            ev(f"(ACTMAT[Z.act].{nm}.colorWrite=false,ACTMAT[Z.act].{nm}.depthWrite=false,true)")
                            spot(f'd{f}_yok_{nm}', *info['start'])
                            ev(f"(ACTMAT[Z.act].{nm}.colorWrite=true,ACTMAT[Z.act].{nm}.depthWrite=true,true)")
                    if f in (8, 20, 27, 41):  # P059 duvar üstü: aynı sahnede yalnız üst taş örnek rengi
                        for mod in (False, True):
                            dv = ev(f"(SET.s628duvar={'true' if mod else 'false'},window.__s628&&__s628.duvar?__s628.duvar({'true' if mod else 'false'}):null)")
                            print('@@DUVAR', f, mod, json.dumps(dv, ensure_ascii=False), flush=True)
                            spot(f"d{f}_duvar_{'acik' if mod else 'kapali'}", *info['start'])
                        if f == 20:  # tanı: katsayı taraması ve parlama payı (yalnız kanıt, oyuna girmez)
                            print('@@SPEC', f, json.dumps(ev("(()=>{const m=ACTMAT[Z.act].cap;return {sp:m.specular&&m.specular.getHexString(),sh:m.shininess,ei:m.emissiveIntensity,tm:renderer.toneMapping,te:renderer.toneMappingExposure};})()"), ensure_ascii=False), flush=True)
                            ev("(__s628.duvar(false),__s628.dv.tani=1,true)")
                            for kk in (.25, .08):
                                ev(f"(()=>{{const m=ACTMAT[Z.act].cap;m.color.setHex(m.userData.s628b).multiplyScalar({kk});return true;}})()")
                                spot(f'd{f}_duvar_k{int(kk*100)}', *info['start'])
                            ev("(()=>{const m=ACTMAT[Z.act].cap;m.userData.sp628=m.specular.getHex();m.specular.setHex(0);m.color.setHex(m.userData.s628b);m.emissive.setHex(0);return true;})()")
                            spot(f'd{f}_duvar_spec0', *info['start'])
                            ev("(()=>{const m=ACTMAT[Z.act].cap;m.specular.setHex(m.userData.sp628);m.emissive.setHex(m.userData.s628e);m.userData.s628k=null;__s628.dv.tani=0;return true;})()")
            for f in range(1, 6):
                if ONLY and str(f) not in ONLY.split(','): continue
                ev(f"enterFloor({f},{SEED + f});true")
                ready(f"Z.kind==='dungeon'&&Z.floor==={f}", 40000)
                ev("P.ifr=1e9;for(const e of Z.enemies||[])e.stun=1e9;true")
                p.wait_for_timeout(2000)
                info = ev("({W:Z.W,H:Z.H,rooms:(Z.rooms||[]).length,boss:!!Z.boss,hand:!!(window.isHand557&&isHand557(Z)),start:[+Z.start.x.toFixed(1),+Z.start.z.toFixed(1)],exit:Z.exitIt?[+Z.exitIt.x.toFixed(1),+Z.exitIt.z.toFixed(1)]:null,mobs:(Z.enemies||[]).length,mood:Z.mood?Z.mood.n:null,fog:scene.fog.color.getHexString(),bg:scene.background.getHexString()})")
                print('@@FLOOR', f, json.dumps(info), flush=True)
                spot(f'm{f}_giris', info['start'][0], info['start'][1])
                rm = ev("(()=>{const r=Z.rooms||[];const m=r[Math.floor(r.length/2)];return m?[m.cx+.5,m.cy+.5]:null})()")
                if rm: spot(f'm{f}_orta', *rm)
                if info['exit']: spot(f'm{f}_cikis', info['exit'][0], info['exit'][1] + 2.5)
                if f == 4:  # P056: aynı tohumla kat yeniden kurulur, 628 kan kapalı/açık; yanına bir düşman ateş havuzu (main'de ikisi de taban)
                    for mod in (False, True):
                        ev(f"SET.s628kan={'true' if mod else 'false'};enterFloor(4,{SEED + 4});true")
                        ready("Z.kind==='dungeon'&&Z.floor===4", 40000)
                        ev("P.ifr=1e9;for(const e of Z.enemies||[])e.stun=1e9;true"); p.wait_for_timeout(1500)
                        sx, sz = ev("[Z.start.x,Z.start.z]")
                        ev(f"hazard({{x:{sx}+.4,z:{sz}-3.6,r:1.3,t:40,s:0,mult:0,own:'e',kind:'fire'}});true")
                        print('@@KAN', cls, mod, json.dumps(ev("(()=>{const L=Z.decals.filter(d=>TEX.blood.includes(d.m.material.map));return {n:L.length,op:[...new Set(L.map(d=>+d.m.material.opacity.toFixed(3)))].slice(0,6)}})()")), flush=True)
                        spot('m4_kan_' + ('acik' if mod else 'kapali'), sx, sz)
                        vs = p.viewport_size or {'width': 1280, 'height': 720}
                        emit(f"{cls}_m4_kan_yakin_{'acik' if mod else 'kapali'}", p.screenshot(type='png', clip={'x': vs['width'] * .25, 'y': vs['height'] * .2, 'width': vs['width'] * .5, 'height': vs['height'] * .5}))
                if f == 5:  # P057: Kat Lordu mahzeni; mühür çizgisinin dışında kalınır (mühür/boss tetiklenmez)
                    if ev("!!(Z.lord&&!Z.lord.dead)"):
                        ev("bossRoomEnter(Z);true")
                        try:
                            ready("Z.lordArena===1&&!!Z.arena", 40000)
                            ev("P.ifr=1e9;true"); p.wait_for_timeout(1500)
                            ar = ev("(()=>{const a=Z.arena,s=Z.rooms[0];let dx=s.cx+.5-a.x,dz=s.cy+.5-a.z;const d=Math.hypot(dx,dz)||1;return {a:[a.x,a.z,a.r],s:[s.cx+.5,s.cy+.5],u:[dx/d,dz/d],x628:!!Z.s628esik}})()")
                            print('@@ARENA', json.dumps(ar), flush=True)
                            (ax, az, r), (ux, uz) = ar['a'], ar['u']
                            for mod in (False, True):
                                ev(f"SET.s628esik={'true' if mod else 'false'};true")
                                spot('m5_esik_' + ('acik' if mod else 'kapali'), ax + ux * (r + .3), az + uz * (r + .3))
                            spot('m5_arena_giris', *ar['s'])
                            print('@@ARENA_SON', json.dumps(ev("({sealed:!!Z.sealed,lordE:!!(Z.lord&&Z.lord.e),wait:Z.lordWait})")), flush=True)
                        except Exception as e:
                            print('@@ERR arena', cls, str(e)[:200], flush=True)
                if f == 1:  # ses yoklaması: 4 sn yürüyüş, başlayan ses kaynağı ve adım çağrısı sayımı (ses cihazı ölçümü DEĞİL)
                    ev(f"P.x={info['start'][0]};P.z={info['start'][1]};SET.sound=true;try{{auInit()}}catch(e){{}};window.A628={{n:0}};"
                       "for(const C of [AudioBufferSourceNode,OscillatorNode]){const pr=C.prototype;if(pr.s628)continue;const o=pr.start;pr.s628=1;"
                       "pr.start=function(){A628.n++;return o.apply(this,arguments)}};"
                       "typeof S628!=='undefined'&&(S628.n={step:0,adim:0,katman:0});window.X628=[P.x,P.z];true")
                    for mod in (False, True):  # aynı sayfada 628 adim kapalı/açık; main'de ikisi de taban
                        ev(f"P.x={info['start'][0]};P.z={info['start'][1]};SET.s628adim={'true' if mod else 'false'};window.X628=[P.x,P.z];typeof S628!=='undefined'&&(S628.n={{step:0,adim:0,katman:0}});true")
                        p.wait_for_timeout(500); ev("A628.n=0;true")
                        p.keyboard.down('KeyW'); p.wait_for_timeout(4000); p.keyboard.up('KeyW')
                        r = ev("({ctx:AU.ctx?AU.ctx.state:null,kaynak:A628.n,yol:+Math.hypot(P.x-X628[0],P.z-X628[1]).toFixed(2),s628:typeof S628!=='undefined'?S628.n:null})")
                        r['adim628'] = mod
                        print('@@SES', cls, json.dumps(r), flush=True)
            if errors: print('@@ERR', cls, errors[:5], flush=True)
            ctx.close()
(out / 'metrics.json').write_text(json.dumps(metrics, ensure_ascii=False, indent=1))
print('bitti', len(metrics), 'nokta', flush=True)
