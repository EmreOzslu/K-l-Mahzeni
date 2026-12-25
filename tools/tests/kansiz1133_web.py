#!/usr/bin/env python3
"""1133 · Kansız iniş: takas ve ahit kuralları, tuşların ikinci yüzü, kimse yara almaz, sakinleşme, taş, kül, patronu dinleme, bedel, kat sayımı, son.
Kullanım: python3 tools/tests/kansiz1133_web.py [ÇIKTI_KLASÖRÜ]"""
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
def ac(b,q='',w=844,h=390,dok=False):
    c=b.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=dok);c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1133' in m.text else None)
    pg.add_init_script(("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'__L__'}));").replace('__L__','en' if 'lang=en' in q else 'tr'))
    pg.emulate_media(reduced_motion='reduce');pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang='+('en' if 'lang=en' in q else 'tr')+q.replace('&lang=en',''),wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};(()=>{const p=newPlayer('sovalye','QA',0);p.intro27=1;p.prolog10=1;startGame(p,true);KAM1087.S.bek=false;})();1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("KAM1087.S.bek=false;FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    c,pg,js,ev=ac(b,w=900,h=560);J=jj(ev);ev("P.gold=5000;P.lvl=12;P.maxFloor=60;calcStats();P.hp=ST.maxHp;P.atl7={};for(let i=0;i<60;i++)P.atl7[i]='katedral';1")
    def kata(f):
        ev(f"window.KF=Z;P.ifr=9e9;enterFloor({f})");pg.wait_for_function("()=>__ev('Z!==KF')&&"+YUK,timeout=240000);pg.wait_for_timeout(900);ev("document.querySelectorAll('#atl7,.modal,#dly5').forEach(x=>x.remove());P.ifr=9e9;1")
    r=J("""const A=AHIT1133,F=A.F,FK=A.FK;const ds=[];let k='tuz';for(let i=0;i<6;i++){ds.push(k);const f=FK.find(f=>F[f].is===k);k=F[f].ver;}return [k,new Set(ds).size,FK.every(f=>F[F[f].ra].ra===f)]""");ok('altı malın döngüsü kapalı, rakipler çift',r==['tuz',6,True],r)
    r=J("""const A=AHIT1133;A.bagla();const r=A.rec();r.t={tuz:9};const L=[];for(let i=0;i<5;i++)L.push(A.takas('les',0,1).ahit);const red=A.takas('hayvan',0,1).k,var_=A.takas('les',0,1).k,s=A.soz('hayvan',1);r.t={};const yok=A.takas('kemik',1,1);const s1=A.soz('kemik',2),s2=A.soz('cuppe',2),s3=A.soz('tas',2);r.t={ip:1};const az=A.takas('kemik',0,3).k;r.t={ip:2};const od=A.takas('kemik',0,3);const v=A.vade(6);const g=A.menzil(r,'cuppe',0),z=A.menzil(r,'cuppe',1);return [L,red,var_,s,yok.k,yok.n,s1,s2,s3,az,od.od,v,g>7,z<g,r.g.cuppe]""")
    ok('beş takas bir ahit; rakip almaz; söz tutulmazsa aile iz sürer',r==[[0,0,0,0,1],'red','var',0,'yok',2,1,1,0,'yok',1,['cuppe'],True,True,0],r)
    r=J("""const A=AHIT1133,r=A.rec();const x=[A.gecti(2),A.gecti(1),A.gecti(1),A.gecti(2)];for(let i=3;i<=17;i++)A.gecti(i);const k=r.kat;A.coz();const y=r.kat;A.bagla();r.t={tuz:12};return [x,k,y,A.koy(r,'et',1),r.a.length]""");ok('katlar sırayla sayılır, çözülünce son onluğa iner, torba dolar',r==[[0,1,0,1],17,10,0,1],r)
    ev("P.k1133=null;AHIT1133.bagla();P.k1133.t={tuz:2,ip:2,demir:2,kor:2,mum:2,et:2};1");kata(1)
    r=J("const S=EL1133.S;return [S.err&&S.err.stack,S.mal.length,document.body.classList.contains('k1133'),document.querySelectorAll('#slots .fi1133').length,P.rig.weapon.visible,(CALL=100,SURET696.hazir&&SURET696.hazir()),(CALL=0)]");ok('katta mal var, beş tuşun yüzü değişti, kılıç elde değil',r[0] is None and r[1]>=3 and r[2] and r[3]==5 and r[4]==False,r)
    r=J("""const L=Z.enemies.filter(e=>!e.boss&&!e.dead&&e.rar<2);let k=0;for(const e of L){const h=e.hp;for(let i=0;i<4;i++)dealHit(e,minionInst('skelW'),1e5,{});if(e.dead||e.hp<h-.01)k++;}for(const e of L){e.aggro=false;e.act=null;}return [k,L.length>20,P.k1133.ka]""");ok('bağlıyken kimse yara almaz',r==[0,True,0],r)
    r=J("""const e=Z.enemies.find(e=>!e.boss&&e.rar<2&&AHIT1133.aile(e)==='les'),p=freeSpot(Z,e.x+1.2,e.z);P.x=p.x;P.z=p.z;window.E1=e;const x=P.xp+P.lvl*1e6;P.busy=0;const v=useSkill(1),r=P.k1133;const a=EL1133.S.h;EL1133.S.err;const h0=P.hp;P.ifr=0;for(const o of Z.enemies)if(!o.s1133)o.aggro=false;enemyHitPlayer(e,50,'phys','attack');const h1=P.hp;P.ifr=9e9;return [v,e.s1133,r.t.tuz,r.t.ip,r.g.les,h0===h1,P.xp+P.lvl*1e6>x]""");ok('tuz verilen leş geçit verir, artık vuramaz',r==[True,1,1,3,1,True,True],r)
    r=J("""const L=Z.enemies.filter(e=>!e.boss&&!e.s1133&&!e.dead),e=L[0];const p=freeSpot(Z,e.x+6,e.z);P.x=p.x;P.z=p.z;e.aggro=true;e.act='swing';e.x=P.x+2;e.z=P.z;P.busy=0;EL1133.S.cd[3]=0;const v=useSkill(3);const k=[e.aggro,e.act];const ms=ST.move;P.busy=0;EL1133.S.cd[2]=0;useSkill(2);const s=[EL1133.S.sin,ST.move<ms*.75];P.busy=0;EL1133.S.cd[2]=0;useSkill(2);return [v,k,s,Math.abs(ST.move-ms)<.01]""");ok('kül izini kaybettirir, sinince yavaşlar',r==[True,[False,None],[1,True],True],r)
    r=J("""const S=EL1133.S;for(const o of Z.enemies){o.k33=null;if(!o.s1133)o.aggro=false;}P.busy=0;S.cd[0]=0;const v=useSkill(0),o=S.tas[0];return [v,!!o]""");
    ev("window.R0=window.R0||render;render=()=>{};1")
    for _ in range(40):
        pg.wait_for_timeout(500);r2=J("const o=EL1133.S.tas[0];return o?[+o.t.toFixed(2),+o.d.toFixed(2),o.y||0,T]:null")
        if r2 is None or r2[2]==1:break
    ev("render=R0;1")
    q=J("return [EL1133.S.err&&EL1133.S.err.stack,EL1133.S.tas.length?EL1133.S.tas[0].y||0:1]");ok('taş uçar, düşer',r==[True,True] and q==[None,1],[r,q,r2])
    if OUT:
        ev("(()=>{const e=Z.enemies.find(e=>!e.boss&&!e.s1133&&!e.dead),p=freeSpot(Z,e.x+2.4,e.z+1.2);P.x=p.x;P.z=p.z;})()");pg.wait_for_timeout(2600);pg.screenshot(path=f'{OUT}/0_kat.png')
    # söz ver
    r=J("const e=Z.enemies.find(e=>!e.boss&&!e.s1133&&!e.dead&&e.rar<2);const p=freeSpot(Z,e.x+1.3,e.z);P.x=p.x;P.z=p.z;P.busy=0;EL1133.S.cd[4]=0;const v=useSkill(4);return [v,P.k1133.bo.length,P.k1133.bo[0]&&P.k1133.bo[0].k]");ok('söz verilir, vadesi üç kat',r==[True,1,4],r)
    kata(2);r=J("return [P.k1133.kat,P.k1133.en]");ok('2. kata inince 1. kat sayılır',r==[1,1],r)
    # lord
    ev("P.k1133.kat=4;P.k1133.t={kor:3,tuz:3,mum:3};1");kata(5);ev("if(!Z.lord.door)lordSpawn(Z);window.KF=Z;bossRoomEnter(Z);1");pg.wait_for_function("()=>__ev('Z!==KF')",timeout=120000);ev("P.x=Z.arena.x+2;P.z=Z.arena.z+3;P.ifr=9e9;1")
    def dinle():
        ev("window.R0=window.R0||render;render=()=>{};1")
        pg.wait_for_function("()=>__ev(\"Z.enemies.some(e=>e.boss&&!e.dead)\")",timeout=240000);pg.wait_for_timeout(2500)
        for _ in range(320):
            r=J("P.ifr=9e9;const e=Z.enemies.find(e=>e.boss&&!e.dead);if(!e)return 'yok';window.B1=e;P.x=e.x+1.6;P.z=e.z+1.4;const D=EL1133.S.D;if(D&&D.e===e&&!D.son)for(let i=0;i<30;i++){D.vr=0;if(D.w<=0){D.ea='x';e.act=null;}EL1133.dinle(e,.05);}return PANEL==='x'?XK:PANEL||(D&&D.n)")
            if r=='bedel1133':ev('render=R0;1');return r
            pg.wait_for_timeout(700)
        return r
    r=dinle();q=J("const S=EL1133.S;return [S.D&&S.D.n,B1.dead,B1.hp>0,S.pz&&S.pz.bd,S.err&&S.err.stack,P.dead,P.bag971,Z.enemies.length]");ok('lord üç sözden sonra bedel ister, canı durur',r=='bedel1133' and q[0]==3 and q[1]==0 and q[2] and q[3] and q[3]['k']=='mal',[r,q]);pg.wait_for_timeout(900)
    if OUT:ev("document.querySelectorAll('.modal').forEach(x=>x.remove());1");pg.wait_for_timeout(1500);pg.screenshot(path=f'{OUT}/1_bedel.png')
    ev("render=()=>{};document.querySelector('#panel [data-bd=ver]').click();1");pg.wait_for_timeout(2500);r=J("return [B1.dead>0,PANEL,P.k1133.t.kor,P.k1133.ka,!!P.bag971,EL1133.S.err]");ok('bedel ödenince lord bağışlanır',r==[True,None,0,0,True,None],r)
    # The actual exit timer starts only after unsealing; a slow test browser may not
    # execute the unseal/portal frame during two fixed 2.5-second sleeps.
    pg.wait_for_function("()=>__ev(\"Z.exitDone&&Z.inter.some(i=>/exit/.test(i.pk||''))\")",timeout=90000)
    r=J("return Z.inter.filter(i=>/exit/.test(i.pk||'')).length");ok('çıkış açılır',r>=1,r)
    kata(6);r=J("return P.k1133.kat");ok('lord katı da sayılır',r==5,r)
    # 50
    ev("P.k1133.kat=49;window.AD0=P.name;1");kata(50);ev("if(Z.arena){P.x=Z.arena.x+2;P.z=Z.arena.z+3;}1");r=dinle();q=J("return [EL1133.S.pz&&EL1133.S.pz.bd.k,B1.t,!!document.querySelector('#panel [data-bd=can]')]");ok('ellinci katın bedeli addır',r=='bedel1133' and q[0]=='ad' and not q[2],[r,q]);pg.wait_for_timeout(900)
    ev("render=()=>{};document.querySelector('#panel [data-bd=ver]').click();1")
    ev('render=()=>{};1')
    for _ in range(120):
        if ev("PANEL==='x'&&XK==='son1133'"):break
        pg.wait_for_timeout(700)
    ev("render=R0;1");r=J("return [XK,P.name,P.k1133.bit,P.k1133.kat,P.k1133.ad===AD0]");ok('son yazısı gelir, ad aşağıda kalır',r==['son1133','Adsız',1,50,True],r);pg.wait_for_timeout(800)
    if OUT:ev("document.querySelectorAll('.modal').forEach(x=>x.remove());1");pg.wait_for_timeout(1500);pg.screenshot(path=f'{OUT}/2_son.png')
    ev("closePanel();P.k1133.a=['les'];AHIT1133.coz();calcStats();window.KF=Z;switchZone(TOWN,{x:30,z:33})");pg.wait_for_timeout(1500);kata(3);pg.wait_for_timeout(1500)
    r=J("""const L=Z.enemies.filter(e=>!e.boss&&AHIT1133.aile(e)==='les'&&!e.dead);if(!L.length)return 'yok';const s=L.every(e=>e.s1133&&!e.aggro),e=L.find(e=>e.rar<2)||L[0];dealHit(e,minionInst('skelW'),1e7,{});return [s,e.dead>0,P.k1133.a.length,P.rig.weapon.visible,document.body.classList.contains('k1133')]""");ok('kılıç eldeyken ahit sürer, birini öldürünce bozulur',r==[True,True,0,True,False],r)
    ok('hata yok',not js and ev("!EL1133.S.err&&!YER1133.S.err"),js[:3]);c.close()
    if OUT:
        for n,w,h in(('yatay',844,390),('dikey',390,844)):
            c,pg,js,ev=ac(b,'&lang=en',w=w,h=h);ev("P.gold=5000;AHIT1133.bagla();P.k1133.g={les:3,kemik:5};P.k1133.a=['kemik'];P.k1133.bo=[{f:'les',k:8}];P.k1133.kat=12;openX('ahit1133')");pg.wait_for_timeout(2500);pg.screenshot(path=f'{OUT}/3_{n}.png');r=pg.evaluate("()=>{const p=document.querySelector('#panel .ah');return [p.scrollWidth-p.clientWidth,Math.round(document.querySelector('#panel').getBoundingClientRect().top)]}");ok(f'{n} taşma yok',r[0]<=1 and r[1]>=0,r);c.close()
    c,pg,js,ev=ac(b,'&c1133=0');ok('?c1133=0 kapatır',ev("!AHIT1133.on()&&!XP.ahit1133&&!PERSIST.includes('k1133')"));c.close();b.close()
print('TEMİZ' if not hata else 'KIRMIZI: '+', '.join(hata));sys.exit(1 if hata else 0)
