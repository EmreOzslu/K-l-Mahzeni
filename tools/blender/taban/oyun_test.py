#!/usr/bin/env python3
"""686 referans beden: iki sınıfta yeni gövde takılır, eski taban çizilmez, eşya giyilince doğru parça değişir. Kullanım: oyun_test.py [resim ön eki] [sınıf,…] [sahne,…]
sahne: dur,arka,yuz,kos,vur,zirh,kask,yarat"""
import functools,http.server,json,pathlib,sys,threading,base64
from playwright.sync_api import sync_playwright
KOK=pathlib.Path(__file__).resolve().parents[3]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(KOK)));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
on=sys.argv[1] if len(sys.argv)>1 else '';SN=(sys.argv[2] if len(sys.argv)>2 else 'cadi,sovalye').split(',');SH=(sys.argv[3] if len(sys.argv)>3 else 'dur,kos,zirh').split(',')
bad=[]
def ok(ad,k,ek=''): print('✔' if k else '✘',ad,ek,flush=True); k or bad.append(ad)
CEK="""(()=>{const B=window.__b686={};B.c=new THREE.PerspectiveCamera(30,1,.05,200);B.g=new THREE.Group();const L=(h,i,x,y,z)=>{const l=new THREE.DirectionalLight(h,i);l.position.set(x,y,z);B.g.add(l);B.g.add(l.target)};
 L(0xffdcb0,1.5,2.2,3,2.6);L(0x9fb4c8,.45,-3,2,.5);L(0xffc890,.6,-1,2.5,-3);B.g.add(new THREE.HemisphereLight(0xc8b8a0,0x40342a,.5));B.g.visible=false;scene.add(B.g);
 window.__cek=(a,h,d,f,en)=>{const r=P.rig,c=B.c;c.fov=f;c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();const p=new THREE.Vector3();r.root.getWorldPosition(p);const q=r.yaw.getWorldQuaternion(new THREE.Quaternion()),v=new THREE.Vector3(Math.sin(a),0,Math.cos(a)).applyQuaternion(q);
 if(h<0)r.kg170.s.traverse(o=>{if(o.isBone&&o.name==='head')h=o.getWorldPosition(new THREE.Vector3()).y-p.y+.09});c.position.set(p.x+v.x*d,p.y+h+(en||0),p.z+v.z*d);c.lookAt(p.x,p.y+h,p.z);B.g.position.copy(p);B.g.rotation.y=Math.atan2(v.x,v.z);let k=r.root;while(k.parent!==scene)k=k.parent;const S=[],bg=scene.background,fo=scene.fog,sh=[];
 for(const o of scene.children)if(o!==k&&o!==B.g&&o.visible){o.visible=false;S.push(o)}k.traverse(o=>{if(o.visible&&(o.isSprite||o.isPoints||o.isLight||(o.isMesh&&o.material&&o.material.blending===THREE.AdditiveBlending))){o.visible=false;sh.push(o)}});
 scene.visible=true;B.g.visible=true;B.g.updateMatrixWorld(true);scene.background=new THREE.Color(0x2a2622);scene.fog=null;const te=renderer.toneMappingExposure;renderer.toneMappingExposure=1;renderer.setRenderTarget(null);renderer.render(scene,c);const u=renderer.domElement.toDataURL('image/jpeg',.92);
 renderer.toneMappingExposure=te;scene.background=bg;scene.fog=fo;B.g.visible=false;for(const o of S.concat(sh))o.visible=true;scene.visible=false;return u};scene.visible=false;return 1})()"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for cls in SN:
        c=b.new_context(viewport={'width':600,'height':600},service_workers='block')
        c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if m.type in('error','warning') and ('yb686' in m.text or 'sovalye170' in m.text or 'Shader' in m.text) else None)
        pg.add_init_script("try{localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')}catch(e){}")
        pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr&c678=0',wait_until='commit',timeout=60000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);J=lambda s:json.loads(ev('JSON.stringify(%s)'%s))
        def cek(ad,a=.45,h=1.08,d=6.2,f=24,en=.3):
            if on:open(f'{on}{cls}_{ad}.jpg','wb').write(base64.b64decode(ev(f'__cek({a},{h},{d},{f},{en})').split(',')[1]))
        pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
        ev(f"SHIP176.pass=1;intro27Start=d=>{{d&&d();return true}};startGame(newPlayer('{cls}','QA',0),true);1");pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&MODE==='play'\")",timeout=90000);pg.wait_for_timeout(1500);ev(CEK)
        d=J('__yb686()');q=d['p'];ok(cls+' yeni gövde takılı',d['acik'] and q.get('yg_base') and q.get('yg_govde') and q.get('yg_etek') and q.get('yg_cizme') and q.get('yg_eldiven') and q.get('yg_sac'),d);ok(cls+' eski taban çizilmiyor',not any(v for k,v in q.items() if k.startswith(('kg_base','kg_start','kg_shoes','kg_armor'))))
        ok(cls+' ölçek ve ayak',J("(()=>{const K=P.rig.kg170,b=new THREE.Box3().setFromObject(K.yb686.yg_base);return b.max.y-b.min.y>.5})()"))
        if 'dur' in SH:cek('dur',.35,1.12);cek('dur2',-.7,1.12)
        if 'arka' in SH:cek('arka',3.6)
        if 'yuz' in SH:cek('yuz',.3,-1,1.5,18,.0)
        if 'kos' in SH:
            pg.keyboard.down('d')
            for i in range(3):pg.wait_for_timeout(700);cek(f'kos{i}',[1.1,-.6,2.6][i])
            pg.keyboard.up('d');pg.wait_for_timeout(500)
        if 'vur' in SH:
            for i in range(3):
                pg.keyboard.down(' ');pg.wait_for_timeout([250,450,650][i]);cek(f'vur{i}',.6);pg.keyboard.up(' ')
        if 'zirh' in SH:
            ev("(()=>{for(const s of ['armor','gloves','boots','belt']){let it=null;for(let i=0;i<400&&!(it&&it.slot===s);i++)it=makeGear(20,2);if(it){it.unid=0;it.cls=undefined;P.eq[s]=it}}calcStats();return 1})()");pg.wait_for_timeout(1800);cek('zirh',.5);cek('zirh_arka',3.6);
            # 689: plaka takımı kıyafetin üstüne giyilir; eski kaplamalar (kg_*) çizilmez
            pg.wait_for_function("c=>__ev(`ZIRH689.C['${c}']?.st===2`)",arg=cls,timeout=20000);pg.wait_for_timeout(1500);z=J("(()=>{const K=P.rig.kg170,g=o=>{if(!o||!o.layers.mask)return false;for(let q=o;q&&q!==K.s;q=q.parent)if(!q.visible)return false;return true},e={},y=[];for(const k of['armor','gloves','boots','belt'])e[k]=g(K.parts['kg_'+k]);K.s.traverse(o=>{if(o.isSkinnedMesh&&/689|zirh/.test(o.name)&&g(o))y.push(o.name)});return{eski:e,yeni:y,beden:g(K.yb686.yg_base)}})()");cek('zirh',.5);cek('zirh_arka',3.6);ok(cls+' plaka takımı giyilir, eski kaplama çizilmez',not any(z['eski'].values()) and len(z['yeni'])>=4 and z['beden'],z)
        if 'kask' in SH:
            ev("(()=>{let it=null;for(let i=0;i<600&&!(it&&it.slot==='helm');i++)it=makeGear(20,2);it.unid=0;it.cls=undefined;P.eq.helm=it;calcStats();return 1})()");pg.wait_for_timeout(1500);cek('kask',.4,-1,2.2,20,.05)
        ok(cls+' hata yok',not js,js[:3]);c.close()
    b.close()
print('SONUÇ:','temiz' if not bad else 'HATA '+', '.join(bad));sys.exit(bool(bad))
