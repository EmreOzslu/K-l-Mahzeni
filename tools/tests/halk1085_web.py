#!/usr/bin/env python3
"""1085 · Kale halkı: herkes yeni bedende, tek çizim, bütçede; isimliler tanınır; ayakta dururlar; konuşma sürer; ?c1085=0 eski bedene döner.
Kullanım: python3 tools/tests/halk1085_web.py [ÇIKTI_KLASÖRÜ]"""
import sys,os,json,functools,http.server,threading
from playwright.sync_api import sync_playwright
KOK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');OUT=sys.argv[1] if len(sys.argv)>1 else None;hata=[]
def ok(ad,v,ek=''):
    print('✔' if v else '✘',ad,ek,flush=True)
    if not v:hata.append(ad)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
YUK="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
def ac(b,q=''):
    c=b.new_context(viewport={'width':900,'height':500},service_workers='block');c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1085' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q,wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    c,pg,js,ev=ac(b)
    ev("for(const o of HK29.list)if(o.root&&!o.rig){rig29(o);if(!o.wantVis)o.root.visible=false;}1")# uzaktakiler normalde yaklaşınca kurulur
    pg.wait_for_function("()=>__ev(\"ESNAF1085.liste().length===0\")",timeout=120000)
    s=json.loads(ev("JSON.stringify([HALK1085.S,ESNAF1085.S])"));ok('hata yok',not s[0]['hata'] and not s[1]['err'],s[0])
    L=json.loads(ev("""JSON.stringify(HK29.list.filter(o=>o.rig).map(o=>o.rig).concat(TOWN.anim.filter(a=>a.t==='npc'&&a.r&&a.r.h1085).map(a=>a.r)).map(r=>{let n=0;r.root.traverse(m=>{if(m.isMesh&&m.material&&m.material.type!=='MeshBasicMaterial'&&!m.userData.h76&&!m.userData.noOl&&!m.p635)n++;});return[r.h1085&&r.h1085.o.n,r.y760?r.y760.geometry.index.count/3:0,n]}))"""))
    ok('herkes yeni bedende',len(L)>60 and all(x[0] and x[1] for x in L),[len(L),[x for x in L if not x[0]][:4]])
    ok('üçgen bütçesi',max(x[1] for x in L)<=6000,max(L,key=lambda x:x[1]))
    nan=json.loads(ev("JSON.stringify(HK29.list.filter(o=>o.rig).map(o=>o.rig).concat(TOWN.anim.filter(a=>a.r&&a.r.h1085).map(a=>a.r)).filter(r=>r.y760.geometry.attributes.position.array.some(x=>x!==x)).map(r=>r.h1085.o.n))"));ok('bozuk köşe yok',not nan,nan)
    ad=set(s[1]['ad']);ist={'garrod','wenna','morwen','ziska','halvard','brann','ilka','rurik','holt','svala','bjorvek','vesla','signe','sigrun','velkren','rhovan','mord','lenna','rillik','kell','aric','kerrick','edrun','dorn','vardek','ysolt','myrwen'}
    ok('isimliler giyindi',ist<=ad,sorted(ist-ad))
    # sağlam: kemikler sonlu, kimse yere çökmüyor (dua eden hariç)
    ev("P.x=30;P.z=40;1");pg.wait_for_timeout(5000)
    bas=json.loads(ev("""JSON.stringify(HK29.list.filter(o=>o.rig&&o.rig.root.visible&&o.a!=='pray').map(o=>{const N=o.rig.B760.N,h=N.head,v=new THREE.Vector3();h.updateWorldMatrix(true,false);v.setFromMatrixPosition(h.matrixWorld);return[o.n,o.kind,+(v.y/o.rig.root.scale.y).toFixed(2)]}))"""))
    ok('görünenler ayakta',len(bas)>2 and all(x[2] is not None and x[2]>(.8 if x[1]=='kid' else 1.15) for x in bas),bas[:6])
    # konuşma: isimliye git, konuş
    d=ev("(()=>{const i=TOWN.inter.find(i=>i.kind==='npc'&&/Garrod/.test(i.label));P.x=i.x;P.z=i.z+1.2;return !!i})()");pg.wait_for_timeout(2500)
    ok('isimli hareketleniyor',ev("(()=>{const o=TOWN.anim.find(a=>a.r&&a.r.h1085&&a.r.h1085.o.n==='garrod').r.h1085.o;return o.tp>0&&isFinite(o.tp)})()"),d)
    if OUT:os.makedirs(OUT,exist_ok=True);pg.screenshot(path=f'{OUT}/kasaba.png')
    ok('sayfa hatası yok',not js,js[:3]);c.close()
    c,pg,js,ev=ac(b,'&c1085=0');pg.wait_for_timeout(2000)
    ok('kapatılınca eski beden',ev("HK29.list.some(o=>o.rig)&&!HK29.list.some(o=>o.rig&&o.rig.h1085)") and not js,js[:3]);b.close()
print('halk1085:','TEMİZ' if not hata else 'KIRMIZI '+', '.join(hata));sys.exit(1 if hata else 0)
