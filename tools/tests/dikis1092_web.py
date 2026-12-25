#!/usr/bin/env python3
"""1092 · Dikiş: kopan patron uzvu sarılır, katla çürür, masada dikilir; on dört uzvun hüneri ateşlenir, gövde görünür ve kuşam değişince kalır, bedel işler; ?c1092=0 hepsini kapatır.
Kullanım: python3 tools/tests/dikis1092_web.py [ÇIKTI_KLASÖRÜ]"""
import sys,os,io,json,functools,http.server,threading
from playwright.sync_api import sync_playwright
from PIL import Image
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1092' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q,wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    c,pg,js,ev=ac(b);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    # --- taşıma ve dikme
    r=J("P.k1092=null;DIKIS1092.rec();const e={boss:1,rig:{p760:'king'},uz860:{n:2,L:UZUV860.TAB.king.map(d=>({d,kop:1}))}};DIKIS1092.sar(e);const a=P.k1092.c.map(c=>c.u);DIKIS1092.sar(e);const b=P.k1092.c.length;for(let i=0;i<5;i++)DIKIS1092.bozul();const c=P.k1092.c.length;DIKIS1092.bozul();return [a,b,c,P.k1092.c.length]")
    ok('uzuv sarılır, ikinci kez alınmaz, altı katta çürür',r==[['king:armR','king:armL'],2,2,0],r)
    r=J("const u=[];for(const p in UZUV860.TAB)for(const d of UZUV860.TAB[p])u.push(p+':'+d.k);const H=DIKIS1092.HUN;return [Object.keys(H).filter(k=>!DIKIS1092.D860(k)),u.filter(k=>!H[k]&&!k.endsWith('agir')),Object.values(H).filter(h=>[h.a,h.h,h.m].some(x=>x.length!==2||x.some(y=>!y||/[\u2014\u2013]/.test(y)))).length]")
    ok('her kopan uzvun hüneri var, metinler iki dilde',r[0]==[] and r[2]==0 and len([x for x in r[1] if 'agir' not in x])==0,r)
    r=J("P.k1092=null;const R=DIKIS1092.rec();R.c=[{u:'smith:armR',f:5}];calcStats();P.gold=0;const y=DIKIS1092.dik('smith:armR'),m0=ST.maxHp,s0=itemValue(makeGear(5,2)),it=makeGear(9,3),v0=itemValue(it);P.gold=1e7;const z=DIKIS1092.dik('smith:armR');return [y,z,P.k1092.R,P.k1092.c.length,P.gold<1e7,ST.maxHp<m0,itemValue(it)<v0,DIKIS1092.dik('smith:armR')]")
    ok('parasız olmaz; dikilince can ve satış düşer',r==[False,True,'smith:armR',0,True,True,True,False],r)
    # --- masa: gerçek tıklamayla
    ev("P.k1092.c=[{u:'king:armR',f:4},{u:'kok:head',f:2}];P.x=9.9;P.z=29.4;MASA1092.kur();1");pg.wait_for_timeout(5000)
    ok('masa kasabada durur',ev("!!MASA1092.S.g.parent&&TOWN.inter.filter(i=>i.kind==='masa1092').length===1"))
    i=J("const m=TOWN.inter.find(i=>i.kind==='masa1092');m.act();return [m.label,blocked(m.x,m.z,.4)]");pg.wait_for_timeout(800);ok('masaya varılır',i[1] is False,i)
    pg.click('[data-sec92="king:armR"]',timeout=60000);pg.wait_for_timeout(500);ok('onay eskisinin söküleceğini yazar',"sökülür" in (pg.text_content('.dk92u') or ''))
    if OUT:os.makedirs(OUT,exist_ok=True);pg.screenshot(path=f'{OUT}/masa.png')
    pg.click('[data-dik="king:armR"]',timeout=60000);pg.wait_for_function("()=>__ev(\"!MASA1092.S.per&&!document.getElementById('per1092')\")",timeout=60000)
    r=J("return [P.k1092.R,P.k1092.c.map(c=>c.u),isFinite(P.x)&&isFinite(P.z)&&!blocked(P.x,P.z,.3),P.rig.dk92&&P.rig.dk92.M.filter(m=>m.name==='dikis1092'&&m.visible).length]");ok('ameliyat: uzuv takılı, oyuncu ayakta',r==['king:armR',['kok:head'],True,1],r)
    # --- gövde: her uzuv kurulur, gövde değişince yeniden takılır
    r=J("const O=[];for(const u in DIKIS1092.HUN){P.k1092.R=P.k1092.L=P.k1092.B=null;P.k1092[DIKIS1092.HUN[u].y]=u;if(!DIKGV1092.esle(true)||!P.rig.dk92||P.rig.dk92.n!==1){O.push(u);continue;}for(const m of P.rig.dk92.M){const a=m.geometry.attributes.position.array;for(let i=0;i<a.length;i+=7)if(!isFinite(a[i])||Math.abs(a[i])>1.6){O.push(u+' taşkın '+a[i]);break;}}}return [O,DIKGV1092.S.err]");ok('on dört uzuv gövdeye oturur',r==[[],None],r)
    r=J("P.k1092.R='smith:armR';P.k1092.L='bishop:armL';P.k1092.B='kok:head';DIKGV1092.esle(true);const a=P.rig.dk92.n;let y=0;P.rig.kg170.s.traverse(o=>{if(o.isSkinnedMesh&&!o.name.startsWith('dikis1092'))y++;});P.k1092.L=null;DIKGV1092.esle();return [a,P.rig.dk92.n,y>3]");ok('üç uzuv birlikte, değişince yenilenir',r==[3,2,True],r)
    if OUT:pg.wait_for_timeout(1500);pg.screenshot(path=f'{OUT}/govde.png')
    r=J("const o={x:P.x+1,z:P.z+.3};return [DIKIS1092.uzak()>1.5,DIKIS1092.satis()<1]");ok('halk ve esnaf bedeli ister',r==[True,True],r)
    # --- hünerler: gerçek zindanda, gerçek düşmanda
    ev("closePanel&&closePanel();enterFloor(6);1");pg.wait_for_function("()=>__ev(\"Z&&Z.kind==='dungeon'&&MODE==='play'\")&&"+YUK,timeout=240000);pg.wait_for_timeout(1500)
    KUR="const D=DIKIS1092,k=P.k1092;k.R=k.L=k.B=null;D.S.say={};D.S.icd={};P.hp=ST.maxHp;P.dead=false;const E=window.E92=(window.E92||Z.enemies.filter(e=>!e.dead&&!e.ally&&!e.boss).slice(0,5));E.forEach((e,i)=>{e.dead=false;e.max=e.hp=1e7;e.aggro=1;e.inv11=0;e.shieldT=0;e.x=P.x+Math.sin(P.face)*(1.6+i*.35)+(i-2)*.3;e.z=P.z+Math.cos(P.face)*(1.6+i*.35);if(e.ail){e.ail.stunned=0;e.ail.frozen=0;}});const V=n=>{for(let i=0;i<n;i++)ON.fire?ON.fire('hit',E[0],skillInst(P.load[0]),1,false,{}):dealHit(E[0],skillInst(P.load[0]),1,{});},yan=()=>E.slice(1).filter(e=>e.hp<1e7).length;"
    n=ev("Z.enemies.filter(e=>!e.dead&&!e.ally&&!e.boss).length");ok('zindanda denek var',n>=5,n)
    for u,k in (('king:armR',7),('nun:armR',9),('kok:armR',6),('smith:armR',8),('ash_hask:armR',7)):
        r=J(KUR+f"k.R='{u}';V({k-1});const a=yan();V(1);const b=yan(),st=E.filter(e=>e.ail&&e.ail.stunned>0).length;k.R=null;E.forEach(e=>e.hp=1e7);V({k});return [a,b,yan(),st]");ok(f'{u}: {k}. isabette, daha önce değil',r[0]<=r[2] and r[1]>r[2] and (r[3]>1 or u not in('kok:armR','smith:armR')),r)  # r[2]: sınıfın kendi sıçramaları
    r=J(KUR+"k.R='bishop:armR';const sk=skillInst(P.load[0]);const F=()=>{for(const h of D.takili())h.sk&&h.sk();};for(let i=0;i<4;i++)F();const a=yan();F();return [a,yan()]");ok('bishop:armR: beşinci beceride',r[0]==0 and r[1]>0,r)
    r=J(KUR+"k.R='ash_gisli:armR';const x=P.x+Math.sin(P.face)*8,z=P.z+Math.cos(P.face)*8;let e=E[0],a=0;for(const q of [0,.8,1.6,2.4,3.2,4,4.8,5.6]){e.x=P.x+Math.sin(q)*6;e.z=P.z+Math.cos(q)*6;if(blocked(e.x,e.z,.5))continue;D.S.icd={};a=dist(e.x,e.z,P.x,P.z);V(1);if(dist(e.x,e.z,P.x,P.z)<a-2)break;}return [a,dist(e.x,e.z,P.x,P.z)]");ok('ash_gisli:armR: zincir çeker',r[1]<r[0]-2,r)
    r=J(KUR+"k.L='bishop:armL';P.hp=ST.maxHp*.5;const a=P.hp;for(const h of D.takili())h.kill&&h.kill({rar:0});return [(P.hp-a)/ST.maxHp]");ok('bishop:armL: öldürünce can',.015<r[0]<.025,r)
    r=J(KUR+"k.L='ash_hask:armL';const h=D.takili()[0],M=ST.maxHp;return [h.azalt(M*.1)/M,h.azalt(M*.4)/M,h.azalt(M*.4)/M]");ok('ash_hask:armL: ağır vuruşu böler, bekler',[round(x,2) for x in r]==[.1,.2,.4],r)
    r=J(KUR+"k.L='nun:armL';P.hp=ST.maxHp*.8;D.takili()[0].hurt();const a=yan();P.hp=ST.maxHp*.2;D.takili()[0].hurt();return [a,E.filter(e=>e.hp<1e7).length]");ok('nun:armL: yalnız canın azken',r[0]==0 and r[1]>0,r)
    for u,f in (('king:armL','kill'),('smith:armL','hurt')):
        J(KUR+f"k.L='{u}';const h=D.takili()[0];for(let i=0;i<{8 if f=='kill' else 1};i++)h.{f}({{rar:0}});return 1");pg.wait_for_timeout(6000);r=J("return E92.filter(e=>e.hp<1e7).length");ok(f'{u}: gecikmeli vuruş iner',r>0,r)
    r=J(KUR+"k.B='kok:head';P.hp=ST.maxHp*.5;D.S.dolu=T;const a=P.hp;D.takili()[0].dt(1);const b=P.hp;D.S.dolu=T-6;D.takili()[0].dt(1);return [b-a,(P.hp-b)/ST.maxHp]");ok('kok:head: beş saniye sonra yeşerir',r[0]==0 and .012<r[1]<.018,r)
    # --- uçtan uca: gerçek patron, gerçek kopuş, gerçek ölüm
    ev("P.k1092={v:1,c:[],n:0};Z._e92=1;for(const a of ACTS)a.boss='king';enterFloor(50);1");pg.wait_for_function("()=>__ev(\"Z&&!Z._e92&&Z.kind==='dungeon'&&MODE==='play'\")&&"+YUK,timeout=240000);pg.wait_for_timeout(2500)
    ev("const A=Z.arena;if(A){P.x=A.x;P.z=A.z+4;}P.ifr=99;window.__p=1;1")
    try:pg.wait_for_function("()=>__ev(\"!!(Z.bossE&&Z.bossE.uz860)\")",timeout=60000)
    except Exception:pass
    r=J("const B=Z.bossE;if(!B)return ['patron yok',Z.floor,!!Z.boss];B.hp=B.max*.5;UZUV860.kopar(B,B.uz860.L[0]);const n=B.uz860.L.filter(u=>u.kop).length;B.inv11=0;B.hp=0;killEnemy(B,null,{dx:0,dz:1,over:0,el:'phys'});return [n,P.k1092.c,B.rig.p760]")
    ok('gerçek patron ölünce uzvu sarılır',r[0]==1 and len(r[1])==1 and r[1][0]['u'].startswith('king:'),r)
    # --- kalıcılık: kaydet, sayfayı yenile, geri yükle
    ev("P.k1092={v:1,c:[{u:'nun:armL',f:4}],R:'smith:armR',L:null,B:'kok:head',n:2};save();window.__eski=1;1");pg.wait_for_timeout(800)
    r=J("const L=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),v=localStorage.getItem(k);if(v&&v.includes('smith:armR'))L.push(k);}return L");ok('uzuv kayda yazılır',len(r)>0,r)
    pg.reload(wait_until='domcontentloaded',timeout=120000);pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    r=J("SHIP176.pass=1;const d=loadSave();const q=d&&(d.k1092||(d.P&&d.P.k1092))||P&&P.k1092;return q||null");ok('yenileyince uzuv durur',bool(r) and r['R']=='smith:armR' and r['B']=='kok:head' and r['c'][0]['f']==4,r)
    ok('sayfa hatası yok',not js,js[:3]);c.close()
    c,pg,js,ev=ac(b,'&c1092=0');ev("P.k1092={v:1,c:[],R:'king:armR',L:null,B:null,n:1};calcStats();1");pg.wait_for_timeout(2500)
    ok('kapalıyken iz yok',ev("DIKIS1092.say()===0&&!P.rig.dk92&&!MASA1092.S.g&&P.k1092.R==='king:armR'") and not js,js[:3]);b.close()
print('dikis1092:','TEMİZ' if not hata else 'KIRMIZI '+', '.join(hata));sys.exit(1 if hata else 0)
