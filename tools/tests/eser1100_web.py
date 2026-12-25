#!/usr/bin/env python3
"""1100 · Eser bilimi: yasa ve tepki, deney ve gerilim, on iki kaza, kemer ve dövüşte uyanış, zindanda kaide, defter çizelgesi, satış, pencere, kayıt; ?c1100=0 kapatır.
Kullanım: python3 tools/tests/eser1100_web.py [ÇIKTI_KLASÖRÜ]"""
import sys,os,io,re,json,functools,http.server,threading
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
def ac(b,q='',w=844,h=390):
    c=b.new_context(viewport={'width':w,'height':h},service_workers='block');c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1100' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q+'&c1078=1&c1100=1&c1105=1',wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    c,pg,js,ev=ac(b);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'));pg.wait_for_timeout(1500);ev("P.lvl=30;P.maxFloor=30;calcStats();P.gold=1e6;YER1097.S.bek=9999;1")
    ev("DIVAN1099.S.bek=9999;1")
    # --- yasa
    r=J("""const Q=YASA1100,O=[];let ayni=0;for(let k=0;k<200;k++){const Y=Q.yasa(k*13+1);if(new Set(Y.cark).size!==8||new Set(Y.mal.flat()).size!==8||new Set(Y.bic.flat()).size!==12||new Set(Y.iz.map(String)).size!==4)O.push(k);if(k&&String(Y.cark)===String(Q.yasa(k*13-12).cark))ayni++;}
     const Y=Q.yasa(5),x=Q.rast(4),e=Q.eser(Y,x),u=Q.uy(Y,e),i=Y.cark.indexOf(u);const T=[0,1,2,3,4].map(d=>{const q=Object.assign({},e,{g:0,d:[]});return Q.dene(Y,q,Y.cark[(i+d)%8]).t;});const g=Object.assign({},e,{g:5,d:[]}),v=Q.dene(Y,g,Y.cark[(i+1)%8]);return[O.length,ayni,T,v.kaza,g.kir]""");ok('yasa: her kayıtta başka, tutarlı; tepki uzaklıkla azalır, gerilim dolunca dağılır',r==[0,0,[4,3,2,1,0],2,1],r)
    # --- deney
    ev("P.k1100={s:55};1");r=J("""const E=ESER1100,Y=E.yasa(),Q=YASA1100,e=E.al({m:0,b:0,i:0,g:2,d:[],bt:0,be:0},12),u=Q.uy(Y,e);PEN1100.S.no=e.no;PEN1100.ac('tas');const a=[!!E.etk(e),E.uyn(e)];const v=E.deney(e.no,u);return[a,v.t,v.kaza,!!E.etk(e),E.uyn(e)===u,E.rec().n.length,E.fiyat(e)>E.fiyat(Object.assign({},e,{be:0,bt:0}))]""");ok('az gerilimde uyanan eser öğrenilir, kaza olmaz, değerlenir',r==[[False,-1],4,0,True,True,1,True],r)
    # --- on iki kaza
    r=J("""const E=ESER1100,Q=YASA1100,Y=E.yasa(),X=[];for(let t=0;t<12;t++)for(const g of[1,2]){const b=Y.bic.findIndex(q=>q.includes(t)),i=Y.iz.findIndex(z=>Y.bic[b][z[1]]===t);const e=E.al({m:1,b,i,g:4,d:[],bt:0,be:0},9);if(Q.etki(Y,e)!==t){X.push('x'+t);continue;}try{const s=E.kaza(e,g);if(!s||/undefined|NaN/.test(s))X.push(t+':'+s);}catch(q){X.push(t+'!'+q);}E.rec().e=[];DIVAN1099.rec().dv=[];if(YER1097.S.tp)YER1097.bitir();}E.rec().ky=[];E.rec().ka=0;return X""");ok('on iki etkinin iki boy kazası da çalışır',r==[],r)
    r=J("""const E=ESER1100,Y=E.yasa(),b=Y.bic.findIndex(q=>q.includes(9)),i=Y.iz.findIndex(z=>Y.bic[b][z[1]]===9),e=E.al({m:1,b,i,g:5,d:[],bt:0,be:0},9);DIVAN1099.rec().dv=[];E.kaza(e,2);const a=DIVAN1099.rec().dv.some(d=>d.o);DIVAN1099.rec().dv=[];const b2=Y.bic.findIndex(q=>q.includes(7)),i2=Y.iz.findIndex(z=>Y.bic[b2][z[1]]===7),f=E.al({m:1,b:b2,i:i2,g:5,d:[],bt:0,be:0},9);E.kaza(f,2);const c=[!!E.bul(f.no),E.rec().ky.length];E.rec().ky=[];return[a,c]""");ok('yaralayan kaza Divan’a götürür; yer değiştiren eser kuyuya döner',r==[True,[False,1]],r)
    # --- kemer
    r=J("""const E=ESER1100;E.rec().e=[];E.rec().ku=[];const a=E.al({m:0,b:1,i:0,g:1,d:[],bt:0,be:0},9),b=E.al({m:1,b:1,i:0,g:1,d:[],bt:0,be:0},9),c=E.al({m:2,b:1,i:0,g:1,d:[],bt:0,be:0},9);E.tak(a.no);E.tak(b.no);E.tak(c.no);const k=E.rec().ku.slice();E.tak(b.no);const g=P.gold,v=E.sat(a.no);return[k.length,k.includes(a.no),E.rec().ku.length,v>0&&P.gold===g+v,E.rec().e.length]""");ok('kemerde en çok iki; satılınca para gelir',r==[2,False,1,True,2],r)
    # --- pencere
    ev("""{const E=ESER1100,x=YASA1100.rast(9);E.rec().e=[];E.rec().n=[];for(let i=0;i<9;i++){const e=YASA1100.eser(E.yasa(),x);e.b=i%6;e.m=i%4;e.i=(i*3)%4;E.al(e,12);}for(const e of E.rec().e.slice(0,7)){const u=YASA1100.uy(E.yasa(),e),c=E.yasa().cark,k=c.indexOf(u);e.g=0;for(const d of[4,2,1,0]){if(!d)e.g=0;E.deney(e.no,c[(k+d)%8]);}}E.rec().ka=0;PEN1100.S.no=E.rec().e[7].no;PEN1100.ac('tas');}1""");pg.wait_for_timeout(500)
    if OUT:os.makedirs(OUT,exist_ok=True);pg.screenshot(path=f'{OUT}/yatay.png')
    KUT="const K=[...document.querySelectorAll('.es11 *')].filter(e=>!e.closest('.es-tb,.es-r')).map(e=>e.getBoundingClientRect()).filter(q=>q.width),g=document.querySelector('.es11').getBoundingClientRect();return[Math.min(...K.map(q=>q.left)),Math.max(...K.map(q=>q.right)),innerWidth,Math.min(...[...document.querySelectorAll('.es11 .btn,.es-b,.es-k')].map(e=>e.getBoundingClientRect().height)),K.every(q=>q.top>=g.top-1),document.querySelectorAll('.es-b').length]"
    r=J(KUT);ok('yatay telefonda taşma yok, sekiz uyaran dokunulur',r[0]>=0 and r[1]<=r[2] and r[3]>=42 and r[4] and r[5]==8,r)
    pg.locator('.es-b').nth(3).click();pg.wait_for_timeout(250);r=J("return[document.querySelectorAll('.es-l li').length,document.querySelector('.es-sz').textContent.length>5]");ok('uyarana dokununca tepki yazılır',r[0]==1 and r[1] or r==[0,True],r)
    pg.locator('[data-est="def"]').click();pg.wait_for_timeout(300);r=J("return[document.querySelectorAll('.es-tb tbody tr').length,document.querySelectorAll('.es-tb i.p4').length]");ok('defter: denenen her eser bir satır',r[0]>=7 and r[1]>=7,r)
    if OUT:pg.screenshot(path=f'{OUT}/defter.png')
    a=ev("String(ESER1100.rec().cr)");pg.locator('.es-h').nth(0).click();pg.locator('.es-h').nth(5).click();r=J("return ESER1100.rec().cr");ok('sütunlar oyuncunun elinde yer değiştirir',str(a)!=','.join(map(str,r)) and r[0]==5 and r[5]==0,r)
    # --- zindan
    ev("closePanel();P.k1100.bs=9;P.k1100.e=[];P.k1100.ku=[];enterFloor(12,4242);1");pg.wait_for_function("()=>__ev(\"Z.kind==='dungeon'&&MODE==='play'\")&&"+YUK,timeout=240000);pg.wait_for_timeout(1500)
    r=J("const m=ESER1100.S.mz;return[!!m&&m.z===Z,m&&cellAt(Z,m.it.x|0,m.it.z|0),Z.inter.filter(i=>i.kind==='eser1100').length]");ok('katta tek kaide, gerçek zeminde',r==[True,0,1],r)
    ev("document.querySelectorAll('.modal,[id*=dal]').forEach(e=>e.querySelector&&/HANGİ DALA|Hangi dala/i.test(e.textContent)&&(e.querySelector('button,.opt,[data-i]')||e).click());P.hp=9999;P.inv0=1;for(const e of Z.enemies.slice())if(!e.boss){e.dead=true;}Z.enemies.length=0;{const m=ESER1100.S.mz;P.x=m.it.x+1.1;P.z=m.it.z+1;}1");pg.wait_for_timeout(7000)
    if OUT:pg.screenshot(path=f'{OUT}/kaide.png')
    r=J("const m=ESER1100.S.mz;m.it.act();return[m.it.used,ESER1100.rec().e.length,ESER1100.rec().bs]");ok('alınınca çantaya girer',r==[True,1,0],r)
    r=J("""const E=ESER1100,Q=YASA1100,Y=E.yasa(),X=[];E.rec().e=[];for(let t=0;t<12;t++){Z.enemies.length=0;const E2=[0,1,2].map(i=>spawnEnemy(Z,Object.keys(ENEMY)[0],P.x+1.5+i*.6,P.z+(i-1)*.8,0,{})).filter(Boolean);for(const q of E2){q.hp=q.max=1e7;}P.hp=ST.maxHp*.5;P.shield=0;E.S.of=0;E.S.son='phys';const px=P.x,h=E2.map(q=>q.hp),f0=Z.drops?Z.drops.length:0;const b=Y.bic.findIndex(q=>q.includes(t)),i=Y.iz.findIndex(z=>Y.bic[b][z[1]]===t);const x0=E2.map(q=>q.x);try{E.S.ic=1;E.calis({m:0,b,i,g:0,d:[],be:1,bt:1},1);}catch(q){X.push(t+'!'+q);continue;}finally{E.S.ic=0;}
     const v={0:()=>E2.some((q,i)=>q.hp<h[i]),1:()=>P.hp>ST.maxHp*.58,2:()=>E2.some(q=>q.ail.chill>3),3:()=>E2.some((q,i)=>q.x<x0[i]-.05||q.hp<h[i]),4:()=>E2.some((q,i)=>q.hp<h[i]),5:()=>P.shield>ST.maxHp*.13,6:()=>1,7:()=>P.x!==px,8:()=>E2.some(q=>q.ail.frozen>1),9:()=>E2.some(q=>q.ail.vuln>3),10:()=>E.S.of===5,11:()=>E2.filter((q,i)=>q.hp<h[i]).length===3}[t]();if(!v)X.push(t);}Z.enemies.length=0;return[X,P.dead]""");ok('on iki etki dövüşte çalışır',r==[[],False] or r==[[],0] or r==[[],None],r)
    r=J("""const E=ESER1100,Q=YASA1100,Y=E.yasa(),X=[];P.hp=ST.maxHp;for(let u=0;u<8;u++){E.rec().e=[];E.rec().ku=[];const m=Y.mal.findIndex(q=>q.includes(u)),i=Y.iz.findIndex(z=>Y.mal[m][z[0]]===u&&Y.bic[0][z[1]]!=null),e=E.al({m,b:0,i,g:0,d:[],bt:0,be:0},9);E.tak(e.no);E.S.bk={};E.uyan((u+1)%8);const a=e.be;E.uyan(u);if(a||!e.be||e.g!==1)X.push(u);E.uyan(u);if(e.g!==1)X.push('b'+u);}const e=E.rec().e[0];e.g=5;E.S.bk={};const h=P.hp;E.uyan(Q.uy(Y,e));return[X,E.rec().e.length,P.hp<h&&P.hp>0]""");ok('kemerdeki eser yalnız kendi uyaranıyla uyanır, bekleme süresi var; bilinmeyen biriktirir ve patlar',r==[[],0,True],r)
    ev("ESER1100.al({m:0,b:1,i:0,g:1,d:[[0,1]],bt:0,be:0},9);save();1");pg.wait_for_timeout(700);ok('konsol temiz',not js,js[:3])
    pg.reload(wait_until='domcontentloaded',timeout=120000);pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    r=J("SHIP176.pass=1;const d=loadSave()||P,k=d&&d.k1100;return k?[k.s,k.e.length,k.cr[0]]:null");ok('yenileyince eserler ve dizilen sütunlar durur',r==[55,1,5],r);c.close()
    c,pg,js,ev=ac(b,'',390,844);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'));pg.wait_for_timeout(1500);ev("P.k1100={s:55};{const E=ESER1100,x=YASA1100.rast(9);for(let i=0;i<9;i++)E.al(YASA1100.eser(E.yasa(),x),12);}PEN1100.ac('tas');1");pg.wait_for_timeout(600)
    r=J(KUT);ok('dik telefonda taşma yok',r[0]>=0 and r[1]<=r[2] and r[3]>=42 and r[4],r)
    if OUT:pg.screenshot(path=f'{OUT}/dik.png')
    ok('konsol temiz (dik)',not js,js[:3]);c.close()
    c,pg,js,ev=ac(b,'&c1100=0');J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'));pg.wait_for_timeout(1500);r=J("return[ESER1100.on(),!!P.k1100,TOWN.inter.some(i=>i.kind==='eser1100')]");ok('kapalıyken deney taşı yok',r==[False,False,False] and not js,[r,js[:2]]);c.close();b.close()
srv.shutdown();print('eser1100:','TEMİZ' if not hata else 'HATA '+', '.join(hata));sys.exit(1 if hata else 0)
