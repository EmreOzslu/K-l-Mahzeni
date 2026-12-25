#!/usr/bin/env python3
"""760 · Düşman gövdeleri bestiyar portresine benziyor mu? Gerçek oyunda dizilir, yakın ve oyun kamerasından çekilir.
Kullanım: portre760_web.py oyun.html çıktı [--onc] [--parca=1/3] [--log]   (--onc: eski sürüm, yalnız görüntü)
--log: kareleri günlüğe küçük JPEG olarak yazar (paket indirilemeyen ortam için)."""
import base64,functools,glob,http.server,io,json,os,sys,threading,time
from playwright.sync_api import sync_playwright
KOK=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));HTML=open(sys.argv[1],'rb').read();OUT=sys.argv[2];ONC='--onc' in sys.argv;LOG='--log' in sys.argv;SAVAS='--savas' in sys.argv;Q=next((a[4:] for a in sys.argv if a.startswith('--q=')),'high');os.makedirs(OUT,exist_ok=True);hata=[]
PC=next((a[8:] for a in sys.argv if a.startswith('--parca=')),'1/1').split('/')
IDS=[x for x in sum(json.load(open(KOK+'/ops/cloudflare/account/bestiary-portfolio.json')),[])];BOS=['king','nun','kok','smith','bishop','ash_hask','ash_gisli']
GR=[BOS[i:i+3] for i in range(0,7,3)]+[IDS[i:i+6] for i in range(0,len(IDS),6)]
GR=[g for i,g in enumerate(GR) if i%int(PC[1])==int(PC[0])-1]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def ok(ad,v,ek=''):
    print('✔' if v else ('·' if ONC else '✘'),ad,ek,flush=True)
    if not v and not ONC: hata.append(ad)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
INIT="""{let s=77;Math.random=()=>{s=Math.imul(s,48271)>>>0;s^=s>>>15;return(s>>>0)/4294967296};}
localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');localStorage.setItem('km2set',JSON.stringify({q:'%Q%',sound:false,k21cin:false,lang:'tr'}));
{const n=performance.now.bind(performance);window.__vt=null;performance.now0=n;performance.now=()=>window.__vt==null?n():window.__vt;const r=window.requestAnimationFrame.bind(window);window.__dur=0;window.__cb=[];window.requestAnimationFrame=c=>window.__dur?(window.__cb.push(c),0):r(c);}"""
INIT=INIT.replace("%Q%",Q)
KUR="""(()=>{const G=window;
/* 1014 kare bekçisi derlenmeyen malzemeyi çizmez; sanal saat durduğu için hiç bitmezdi ve patron karede görünmezdi */self.KM1014=p=>{p.h1014=1;return false;};
G.adim=n=>{const R0=render;render=()=>{};try{for(let i=0;i<n;i++){__vt+=33;__cb.length=0;loop(__vt);}}finally{render=R0;}__cb.length=0;return 1;};
G.temiz=()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){}BOON_OPEN=false;MODE='play';P.dead=false;P.hp=ST.maxHp;};
G.bos=()=>{for(const e of Z.enemies){e.dead=9;e.rig&&scene.traverse&&(e.rig.root.visible=false,e.rig.root.parent&&e.rig.root.parent.remove(e.rig.root));}Z.enemies.length=0;};
G.diz=(ids,ara)=>{bos();const n=ids.length;ids.forEach((t,i)=>{const x=orta[0]+(i-(n-1)/2)*ara,z=orta[1]-1.2;let e;
 if(t==='ash_hask'||t==='ash_gisli'){e=spawnEnemy(Z,t==='ash_hask'?'brute':'knight',x,z,2);if(e){e.k557=t==='ash_hask'?1:2;e.guard=1;e.name=t==='ash_hask'?'Kapı Bekçisi Hask':'Çıkrıkçı Gisli';BESTIARY635.apply(e);e.rig.root.scale.setScalar(1.35);}}
 else e=spawnEnemy(Z,t,x,z,0,BOSS[t]?{boss:true}:{});if(!e)return;e.rise=e.rise35=0;e.rise10=null;e.x=x;e.z=z;e.qa=t;e.spd=0;e.cd=99;});
 for(let k=0;k<14;k++){for(const e of Z.enemies){e.cd=99;e.act=null;e.aggro=0;}adim(1);}
 for(const e of Z.enemies){const i=ids.indexOf(e.qa);e.rig.root.position.set(orta[0]+(i-(n-1)/2)*ara,0,orta[1]-1.2);e.rig.yaw.rotation.y=.45;}
 for(const e of Z.enemies)if(!e.qa){e.rig.root.visible=false;e.rig.root.parent&&e.rig.root.parent.remove(e.rig.root);}Z.enemies=Z.enemies.filter(e=>e.qa);
 return Z.enemies.map(e=>[e.qa,e.rig.p760||e.rig.bestiary635||'']);};
G.yakin=(ids,ara,boy)=>{const n=ids.length,w=ara*n;const a=camera.aspect,f=camera.fov;let d=Math.max(w/a,boy*1.25)/2/Math.tan(f*Math.PI/360);
 const pr=P.rig.root.visible;P.rig.root.visible=false;const p0=camera.position.clone(),q0=camera.quaternion.clone();camera.position.set(orta[0],boy*.5+d*.30,orta[1]-1.2+d*.95);camera.lookAt(orta[0],boy*.47,orta[1]-1.2);camera.updateMatrixWorld();render();camera.position.copy(p0);camera.quaternion.copy(q0);P.rig.root.visible=pr;return 1;};
return 1})()"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    c=b.new_context(viewport={'width':1100,'height':500},service_workers='block')
    c.route('**/*',lambda r:r.abort() if '127.0.0.1' not in r.request.url else (r.fulfill(body=HTML,content_type='text/html; charset=utf-8') if r.request.url.split('?')[0].endswith('/index.html') else r.continue_()))
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:300]));pg.on('console',lambda m:js.append(m.type+': '+m.text[:500]) if (m.type in('error','warning') and any(k in m.text for k in ('760','Bestiyar','WebGLProgram','shader'))) else None)
    pg.add_init_script(INIT);pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr',wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+W,timeout=120000)
    ev("FGOV.grace=Infinity;ON.add('die',()=>true,9999,'qa');P.lvl=12;calcStats();P.atl7={};for(let i=0;i<20;i++)P.atl7[i]='katedral';enterFloor(3,7);1")
    pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===3\")&&"+W,timeout=120000);pg.wait_for_timeout(3500)
    ev('window.__dur=1,1');pg.wait_for_timeout(1000);ev(KUR)
    ev("__vt=performance.now();temiz();bos();adim(3);{let q=null,en=-1;for(let y=4;y<Z.H-4;y++)for(let x=7;x<Z.W-7;x++){let n=0;for(let i=-6;i<=6;i++)for(let j=-3;j<=3;j++)if(cellAt(Z,x+i,y+j)===0&&!blocked(x+i+.5,y+j+.5,.45))n+=Math.abs(i)<5?2:1;if(n>en){en=n;q=[x+.5,y+.5];}}window.orta=q;P.x=q[0];P.z=q[1]+1.6;}adim(30);document.querySelector('#hud')?.classList.add('hide');1")
    pg.add_style_tag(content='#hud,.lbl,#zone,[id*=yuk],[class*=yuk],[class*=toast],#banner,#msgs,#lootlog,#ctx,#bb,#bpc12,.dn,#kat750,#kar752{visibility:hidden!important}')
    say=0
    def cek(ad):
        global say
        y=f'{OUT}/{ad}.jpg';pg.screenshot(path=y,type='jpeg',quality=80,timeout=90000);say+=1
        if LOG:
            v=base64.b64encode(open(y,'rb').read()).decode()
            for i in range(0,len(v),6000): print(f'@@{ad}@@{v[i:i+6000]}',flush=True)
    if SAVAS:
        GR=[]
        r=ev("temiz();diz(['zombie','knight','wolf','golem','necro','wraith'],2.3);Z.enemies.forEach((e,i)=>{if(i<4)outline(e.rig,[0x5a8cff,0xffc040,0xff7a2a,0xffc040][i],.07);});Z.enemies.map(e=>[e.qa,!!e.rig.yo760])");ok('seçkin dış hattı',all(x[1] for x in r[:4]),str(r))
        ev("yakin(Z.enemies.map(e=>e.qa),2.3,2.4)");cek('savas_seckin_yakin');ev('render();1');cek('savas_seckin_oyun')
        r=ev("temiz();diz(['zombie','brute','drowned','golem','fiend','archer'],2.3);{const E=Z.enemies;E[0].rig.armL.visible=false;E[1].rig.head.visible=false;E[2].rig.armR.visible=false;for(const m of E[3].rig.mats)if(m.emissive)m.emissive.setHex(0xffffff);for(let i=0;i<3;i++)animRig(E[i].rig,.016,{T:9,spd:0,act:null,actT:0,actDur:.8,hurt:0});}Z.enemies.map(e=>[e.qa,e.rig.armL.scale.x,e.rig.head.scale.x,e.rig.armR.scale.x])");ok('kopan uzuv küçülür',r[0][1]<.01 and r[1][2]<.01 and r[2][3]<.01,str(r))
        ev("yakin(Z.enemies.map(e=>e.qa),2.3,2.4)");cek('savas_uzuv_yakin')
        r=ev("(()=>{const t=Z.enemies[0].rig,v=[];for(const n of['armL','armR','head'])t[n].traverse(o=>{if(o.name==='vekil760')v.push([n,o.geometry.index.count/3]);});return v})()");ok('uzuv vekilleri',len(r)==3,str(r))
        r=ev("temiz();diz(['zombie','knight','wolf','golem','necro','serpent12'],2.3);const L7=Z.enemies.slice();L7.forEach((e,i)=>{e.hp=1;killEnemy(e,null,{dx:1,dz:.3,force:1+i%2});});const y7=[];for(let k=0;k<4;k++){adim(5);y7.push(L7.map(e=>+(e.dead||0).toFixed(2)));}y7");print('ölüm',r,flush=True)
        ev("yakin(['a','a','a','a','a','a'],2.3,2.4)");cek('savas_olum_yakin');ev('render();1');cek('savas_olum_oyun')
        r=ev("adim(60);[YONTU760.S.n,YONTU760.S.hata,YONTU760.S.err,+YONTU760.S.uret.toFixed(0),YONTU760.GEO.size]");ok('yontu hatasız',r[1]==0,str(r))
        for kat,act in((2,0),(12,1),(25,2)):
            try:
                ev(f"window.__dur=0;__vt=null;temiz();requestAnimationFrame(loop);enterFloor({kat},{kat*7});1")
                pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={kat}\")&&"+W,timeout=90000);pg.wait_for_timeout(1500)
                ev('window.__dur=1,1');pg.wait_for_timeout(400);ev('__vt=performance.now();1')
            except Exception as e: ok(f'kat {kat}',False,str(e)[:200]);continue
            r=ev("adim(20);temiz();[Z.floor,Z.enemies.length,Z.enemies.filter(e=>e.rig&&e.rig.p760).length,Z.enemies.filter(e=>e.rig&&!e.rig.p760).map(e=>[e.t,e.name,!!e.rig.gm,e.dead,e.rig.bestiary635,e.rig.kind]),YONTU760.S.hata]");ok('kat doğumu',r[4]==0 and r[2]>0,str(r))
            ev("{let b=null,m=1e9;for(const e of Z.enemies){let n=0;for(const f of Z.enemies)if(Math.hypot(e.x-f.x,e.z-f.z)<7)n++;if(-n<m){m=-n;b=e;}}P.x=b.x;P.z=b.z+3.5;temiz();adim(24);}render();1");cek(f'savas_kat{kat}_oyun')
    if '--hiz' in sys.argv:
        GR=[];R=[]
        ev('''window.kur60=yeni=>{SET.portre760=yeni;temiz();bos();const ks=Object.keys(ENEMY).filter(k=>YONTU760.TAR.has(k));for(let i=0;i<60;i++){const a=i*2.4,r=2+(i%6)*.8;const e=spawnEnemy(Z,ks[(i*7)%ks.length],orta[0]+Math.cos(a)*r,orta[1]+Math.sin(a)*r,i%9===0?2:0);if(e){e.rise=e.rise35=0;e.rise10=null;e.cd=99;e.spd=0;}}for(const e of Z.enemies)e.d=Object.assign({},e.d);adim(8);render();return[Z.enemies.length,renderer.info.render.calls,renderer.info.render.triangles];};
         window.olc=n=>{const gl=renderer.getContext(),px=new Uint8Array(4),R0=render;let js=0,ciz=0;for(let i=0;i<n;i++){__vt+=33;__cb.length=0;render=()=>{};let t=performance.now0();loop(__vt);js+=performance.now0()-t;render=R0;t=performance.now0();render();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);ciz+=performance.now0()-t;}return[+(js/n).toFixed(1),+(ciz/n).toFixed(1)];};1''')
        for tur in range(3):
            for y in(0,1):
                k=ev(f"kur60(!!{y})");o=ev("olc(8)");R.append((y,k,o));print('yeni' if y else 'eski','düşman/çağrı/üçgen',k,'JS ms, çizim ms',o,flush=True)
        for y in(0,1):
            L=sorted(o[0] for a,k,o in R if a==y);C=sorted(o[1] for a,k,o in R if a==y);print('ORTANCA','yeni' if y else 'eski','JS',L[1],'çizim',C[1],flush=True)
    if '--ton' in sys.argv:
        GR=[]
        for g,ara,boy in((['knight','cultist','treant','angel','lavahound12','hound'],2.3,2.4),(['king','smith','bishop'],4.6,5)):
            ev(f"temiz();diz({json.dumps(g)},{ara})")
            for i,t in enumerate(([.235,1.12,1.08,2],[.20,1.2,1.12,3.2],[.28,1.0,1.1,2.2])):
                ev(f"YONTU760.U.value.set({t[0]},{t[1]},{t[2]},{t[3]});yakin({json.dumps(g)},{ara},{boy})");cek(f'ton{i}_{g[0]}_yakin');ev('render();1');cek(f'ton{i}_{g[0]}_oyun')
    if '--patron' in sys.argv:   # her patron tek başına, aynı kamerada önce yeni sonra eski gövde
        GR=[]
        for t in BOS:
            for y in(1,0):
                r=ev(f"SET.portre760={'true' if y else 'false'};temiz();diz(['{t}'],4)");ok(f"patron {t} {'yeni' if y else 'eski'}",len(r)==1 and (not y or bool(r[0][1])),str(r))
                if y: ev("{const e=Z.enemies[0],v=new THREE.Vector3();e.rig.root.updateMatrixWorld(true);e.rig.head.getWorldPosition(v);window.boy7=Math.max(2.5,v.y*1.3);}boy7")
                ev(f"yakin(['{t}'],Math.min(4,boy7),boy7*1.25)");cek(f"tek{'1' if y else '0'}_{t}")
                if y and not t.startswith('ash_'):   # 1079: can düşünce beden değişir (üç evre)
                    q=ev("[.45,.15].map(h=>{const e=Z.enemies[0];e.hp=e.max*h;for(let k=0;k<70;k++){P.hp=ST.maxHp;e.cd=99;e.act=null;adim(1);}const v=e.rig.v79||{};return[+(v.iki||0).toFixed(2),+(v.uc||0).toFixed(2)];}).concat([[BEDEN1079.S.err],(()=>{const e=Z.enemies[0],m0=e.rig.m79;(e.baff=e.baff||[]).push('ofke');e.enr=0;for(let k=0,s=0;k<60&&s<3;k++){P.hp=ST.maxHp;e.hp=e.max*.15;e.cd=99;e.act=null;adim(1);if(e.enr)s++;}const m=e.rig.y760.material;return[e.enr,e.rig.o79||0,m===m0?1:0,m.emissive.getHex()];})()])")
                    ok(f"patron {t} öfkede kendi renginde",q[3]==[1,1,1,0],str(q[3]))
                    ok(f"patron {t} evreleri",q[0][0]>.85 and q[0][1]<.05 and q[1][1]>.85 and not q[2][0],str(q))
    for g in GR:
        bs=g[0] in BOS;ara=4.6 if bs else 2.3;boy=5 if bs else 2.4;t0=time.time()
        try: r=ev(f"temiz();diz({json.dumps(g)},{ara})")
        except Exception as e: ok('dizildi '+g[0],False,str(e)[:300]);continue
        ok('dizildi '+' '.join(g),len(r)==len(g) and (ONC or all(x[1] for x in r)),str([x[1] for x in r]))
        ad=('patron_' if bs else 'dusman_')+g[0]
        ev(f"yakin({json.dumps(g)},{ara},{boy})");cek(ad+'_yakin')
        ev("render();1");cek(ad+'_oyun');print(f'{time.time()-t0:.1f} sn',ev("renderer.info.render.calls+' çizim '+renderer.info.render.triangles+' üçgen'"),flush=True)
    ok('JS hatası yok',not js,str(js[:4]));b.close()
print('portre760:',say,'kare','SORUN '+', '.join(hata) if hata else 'temiz');sys.exit(1 if hata else 0)
