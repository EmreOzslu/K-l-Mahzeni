#!/usr/bin/env python3
"""688/690/674: sırtı dönükken çanta açınca karakter ters dönmez; kalkan ve hayalet gövdeyi örtmez; 63 tabanı çözünürlükle korunur.
Kullanım: canta_netlik690.py [sınıf] [kısım: canta,netlik,huzme,taban] [resim ön eki]"""
import base64,functools,http.server,json,pathlib,sys,threading
from playwright.sync_api import sync_playwright
KOK=pathlib.Path(__file__).resolve().parents[2]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(KOK)));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
cls=sys.argv[1] if len(sys.argv)>1 else 'sovalye';KIS=(sys.argv[2] if len(sys.argv)>2 else 'canta,netlik,huzme,taban').split(',');on=sys.argv[3] if len(sys.argv)>3 else '';bad=[]
def ok(ad,k,ek=''): print('✔' if k else '✘',cls,ad,ek,flush=True); k or bad.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,service_workers='block')
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]))
    pg.add_init_script("try{localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')}catch(e){}")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr',wait_until='commit',timeout=60000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);J=lambda s:json.loads(ev('JSON.stringify(%s)'%s))
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev(f"SHIP176.pass=1;intro27Start=d=>{{d&&d();return true}};startGame(newPlayer('{cls}','QA',0),true);1");pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170?.yb686&&MODE==='play'\")",timeout=60000)
    pg.wait_for_function("()=>!(document.querySelector('#kmWellLoad297')?.getClientRects().length)",timeout=120000);pg.wait_for_timeout(1500)
    ev("window.__ciz=true;{const G=renderer.getContext();for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const f=G[k].bind(G);G[k]=(...a)=>{if(__ciz)f(...a)}}}__ciz=false;1")
    def bek(k):
        try:pg.wait_for_function("k=>!!window.__ev(k)",arg=k,timeout=15000)
        except Exception:print('  beklenen olmadı:',k,ev("JSON.stringify([P.shield,P.shieldT,P.dead,P.hp,!!GHZ5,P.uinv,MODE])"))
    if 'netlik' in KIS:
        ev("""window.__cek=()=>{const k=new THREE.PerspectiveCamera(24,1,.1,200),s=Math.sin(P.rig.yaw.rotation.y),z=Math.cos(P.rig.yaw.rotation.y);k.position.set(P.x+s*5.2,2.4,P.z+z*5.2);k.lookAt(P.x,1.1,P.z);k.updateMatrixWorld();const ac=renderer.autoClear;renderer.setRenderTarget(null);renderer.autoClear=true;__ciz=true;renderer.render(scene,k);__ciz=false;renderer.autoClear=ac;return renderer.domElement.toDataURL('image/jpeg',.92)};1""")
        cek=lambda n:on and open(f'{on}{cls}_{n}.jpg','wb').write(base64.b64decode(ev('__cek()').split(',')[1]))
        ev("window.__dok=()=>{const o=[];P.rig.kg170.s.traverse(m=>{if(m.isMesh&&m.visible&&m.name!=='hat708')o.push([m.name,m.material.type,m.material.opacity,m.material.transparent,m.material.emissive?m.material.emissive.getHex():0])});return JSON.stringify(o.sort())};1")
        cek('duz');a=ev('__dok()')
        ev("P.shield=500;P.shieldT=99;P.shieldC=undefined;1");bek('P.shieldM&&P.shieldM.visible&&P.shieldM.userData.n690');ev("visFix16(true);1");pg.wait_for_timeout(700)
        z=J("[P.shieldM.visible,P.shieldM.material.type]");ok('kalkan gövdeyi örtmez',z==[True,'ShaderMaterial'],z);cek('kalkan');ev("P.shield=0;1")
        ev("GHZ5={t:99,pd(){}};ghostVis(true);1");bek('NET690.halka&&NET690.halka.visible');z=J("[NET690.halka.visible,document.body.classList.contains('ghost5')]");g=ev('__dok()');ok('ikinci nefeste gövde aynı kalır',g==a and z==[True,True],[z]+[x for x in zip(json.loads(a),json.loads(g)) if x[0]!=x[1]][:2]);cek('nefes')
        ev("GHZ5=null;ghostVis(false);P.uinv=1.2;UEFF.hayalet.tick(.1);1");ok('görünmez taklada gövde aynı kalır',ev('__dok()')==a);ev("P.uinv=0;1");bek('!NET690.halka.visible');ok('halka söner',not J('NET690.halka.visible'))
    if 'huzme' in KIS:
        ev("enterFloor(2,55);1");pg.wait_for_function("()=>window.__ev(\"Z&&Z.kind==='dungeon'&&MODE==='play'\")",timeout=40000);pg.wait_for_timeout(3000)
        z=J("""(()=>{const W=240,H=112,rt=new THREE.WebGLRenderTarget(W,H),px=new Uint8Array(W*H*4),m=Z.group.children.find(o=>o.geometry===G557.shaft);if(!m)return null;P.x=m.position.x;P.z=m.position.z;
          const r=P.rig.root.position;const k=camera.clone();k.position.set(P.x,r.y+11,P.z+8);k.lookAt(P.x,r.y+1,P.z);k.updateMatrixWorld();const v=new THREE.Vector3(P.x,r.y+1,P.z).project(k),cx=(v.x+1)*W/2|0,cy=(v.y+1)*H/2|0;NET690.k.value.set(P.x,r.y+1,P.z);
          const ol=()=>{__ciz=true;renderer.setRenderTarget(rt);renderer.render(scene,k);renderer.readRenderTargetPixels(rt,0,0,W,H,px);renderer.setRenderTarget(null);__ciz=false;let a=0,n=0;for(let y=-4;y<=4;y++)for(let x=-2;x<=2;x++){const i=((cy+y)*W+cx+x)*4;a+=px[i]+px[i+1]+px[i+2];n+=3}return a/n};
          const a=ol();m.visible=false;const b=ol();m.visible=true;return[+a.toFixed(1),+b.toFixed(1),NET690.n]})()""")
        ok('ışık hüzmesi kahramanı ağartmaz',z and z[0]-z[1]<4,z)
    if 'canta' in KIS:
        en=0;alt=9;ust=-9
        for i,t in enumerate(['KeyW','KeyA','KeyW','KeyD','KeyW']):
            ev("clearInterval(window.__t);window.__t=setInterval(()=>{INP.keys.%s=1},16);1"%t);pg.wait_for_timeout(900);ev("clearInterval(__t);INP.keys.%s=0;1"%t)
            ev("openPanel('inv');1");pg.wait_for_timeout(700);ev(f"Y673.aci={i};hero673(Y673.cv);closePanel();1")
            for _ in range(6):
                pg.wait_for_timeout(120);z=J("(()=>{const r=P.rig,v=new THREE.Vector3();r.kg170.bones.find(e=>e.n==='pelvis').b.getWorldPosition(v);return[Math.max(...[r.yaw,r.kg170.s].map(o=>Math.max(Math.abs(o.rotation.x),Math.abs(o.rotation.z)))),v.y]})()");en=max(en,z[0]);alt=min(alt,z[1]);ust=max(ust,z[1])
        ok('çanta sonrası karakter dik ve yerde',en<.4 and alt>.9 and ust<1.7,[round(en,3),round(alt,2),round(ust,2)])
    if 'taban' in KIS:
        # 706 açıkken tuval hiç yeniden kurulmaz; küçülme sahne ölçeğindedir (takilma995). 674'ün merdiveni 706 kapalıyken yedektir
        w=J("(()=>{const L=[],l=FGOV.lv;for(const v of[0,1,2,3]){FGOV.lv=v;fgApply();L.push(renderer.domElement.width)}FGOV.lv=l;fgApply();return [sabit706(),L]})()");ok('taban: kademe tuvali değiştirmez',w[0] and len(set(w[1]))==1,w)
        ev("SET.net706=false;1")
        r=J("""(()=>{const o={},g=()=>+renderer.getPixelRatio().toFixed(2),ld=T63.tik;let n=performance.now()+1e6;const kos=(fps,k)=>{for(let i=0;i<k;i++){n+=2000;T63.tik(n,fps);}fgApply();return[T63.i,FGOV.lv,g()]};
         const sifir=()=>{T63.i=0;T63.s=1;T63.need=32;T63.up=0;T63.hold=0;FGOV.lv=0;FGOV.grace=0;fgApply()};
         const u=mode132;for(const ultra of[false,true]){mode132=()=>ultra?'ultra':'dengeli';for(const hz of[144,120,90,60]){sifir();HZ64.disp=hz;HZ64.r=0;HZ64.tgt=0;hzPick64();const bas=g();for(let i=0;i<4;i++)hzDown64(n);const h=FGOV.hz,dus=kos(hz>63?55:50,3);const iyi=kos(hz,400);o[(ultra?'ultra ':'')+hz]={bas,hz:h,dus,iyi}}}
         mode132=u;sifir();FGOV.grace=Infinity;return o})()""");ev("delete SET.net706;1")
        for k,z in r.items():
            h=int(k.split()[-1]);ok('taban '+k,(z['hz']>=63 or h==60) and z['dus'][2]<z['bas'] and z['iyi'][2]==z['bas'],z)
    ok('hata yok',not js,js[:3]);b.close()
print('SONUÇ:','HATA '+', '.join(bad) if bad else 'temiz');sys.exit(bool(bad))
