#!/usr/bin/env python3
"""Canlı Kuyu (1078), eserler (1100) ve kalıcı mahzen (1105) açık başlar; Ayarlar'dan kapatılınca hiçbir izi kalmaz: gün sayacı ve ona bağlı ilişki ağı, Divan, köyler işler,
   kuyunun dünyası durur; yeniden açılınca kaldığı yerden sürer, kayıt silinmez; ?cNNN=0 kapatır.
python3 tools/tests/sade_baslangic_web.py"""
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
def ac(b,q='',w=480,h=270):
    c=b.new_context(viewport={'width':w,'height':h},service_workers='block');c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or any(k in m.text for k in('1078','1091','1097','1099','1100','1101','1105','1134')) else None)
    pg.add_init_script("window.requestAnimationFrame=cb=>setTimeout(()=>cb(performance.now()),60);window.cancelAnimationFrame=clearTimeout;localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q,wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    def git(pg,ev,f,s):
        ev(f"window.KF=Z;P.ifr=9e9;P.dead=false;P.hp=ST.maxHp;enterFloor({f},{s});1");pg.wait_for_function("()=>__ev('Z!==KF')&&"+YUK,timeout=240000);pg.wait_for_timeout(700);ev("document.querySelectorAll('#atl7,.modal,#dly5').forEach(x=>x.remove());P.ifr=9e9;1")
    c,pg,js,ev=ac(b);J=jj(ev)
    r=J("return[CK1078.dy(),ESER1100.dy(),KALICI1105.on(),SET.k1078===undefined]");ok('üçü varsayılan açık',r==[True]*4,r)
    ev("for(const n of [1078,1100,1105])SET['k'+n]=false;calcStats();1")
    ev("P.lvl=30;P.gold=1e6;P.maxFloor=60;calcStats();P.hp=ST.maxHp;P.atl7={};for(let i=0;i<60;i++)P.atl7[i]='katedral';1")
    r=J("return[CK1078.on(),CK1078.dy(),ESER1100.on(),ESER1100.dy(),KALICI1105.on(),YER1097.on(),DIVAN1099.on(),USTA1134.on()]");ok('üçü kapalı, saat ve bağlı işler açık',r==[True,False,True,False,False,True,True,True],r)
    # kapalıyken elli gün: dünya kıpırdamaz, gün akar, köylerin örtüsü işler, ambar ve öfke yerinde kalır
    r=J("""const C=CK1078,r=C.rec();r.s=7;EKO1078.rec();KAL1078.rec();KON1078.rec();RAK1078.rec();TAR1078.rec();TOR1078.rec();YUZ1091.rec();r.grv=5;r.kul=70;r.mev=1;r.oks=2;r.mur=9;r.ys={kapak:9999,pay5:9999};
     const D=()=>['b','kul','amb','ofk','has','bag','mev','ys','kon','ekp','rak','mur','tor'].map(k=>k+JSON.stringify(r[k])),a=D(),g=r.g,o=r.yz.o,mf=P.maxFloor,f=P.floor;for(let i=1;i<=50;i++){P.floor=60+i;P.maxFloor=60+i;C.tik();}P.floor=f;P.maxFloor=mf;
     ORTU1091.yagis();const kt=ORTU1091.deger();return[D().filter((v,i)=>v!==a[i]).map(v=>v.slice(0,90)),r.g-g,r.yz.o>o,C.S.err,KAL1078.kafesCarp()===(typeof KAPAK1103!=='undefined'?KAPAK1103.kafes():1),KAL1078.pay(),C.yasa('kapak'),CEHRE678.PR.kasaba.hv,kt[0]>.1&&kt[0]<.7]""");ok('elli gün: dünya donuk, gün ve köyler işler, bedel ve yasa etkisiz, yağmur yağmur',r==[[],50,True,{},True,.1,False,'yagmur',True],r)
    # kat: nüfus ayarı, inişçi, sofra, eser, kalıcı iz yok
    say="""const z=Z;return[EKO1078.S.ek+EKO1078.S.ck,z.eko1078||0,EKO1078.S.sofra.length,!!RAK1078.S.o,!!EKP1078.S.e,z.t1100||0,z.inter.filter(i=>/1078|1100/.test(i.kind)).length,KALICI1105.S.v===null,z.enemies.filter(e=>e.rak1078!==undefined||e.dir1078||e.alfa1078||e.kir1105).length]"""
    R=[]
    for i,f in enumerate((12,18,27)):git(pg,ev,f,400+i);R.append(J(say))
    ok('üç kat: hiçbirinin izi yok',all(x==[0,0,0,False,False,0,0,True,0] for x in R),R)
    ev("window.T1=Z.seed;1");git(pg,ev,18,777);r=ev("Z.seed===777");ok('kat her inişte yeniden kurulur',r)
    # pencere: yalnız köyler ve olaylar
    r=J("DEF1078.ac();return[...document.querySelectorAll('[data-ck8]')].map(x=>x.dataset.ck8)");ok('defterde yalnız köyler ve olaylar',r==['yuzey','olay'],r)
    r=J("closePanel();return[...document.querySelectorAll('.ck8u')].length");ev("P.k1100=null;1")
    # Ayarlar'dan aç: düğmeler Kapalı yazar, tıklayınca açılır; kayıt yerinde
    r=J("""const k0=JSON.stringify(P.k1078.b),d=document.createElement('div');d.innerHTML=setHTML();document.body.appendChild(d);const q=n=>d.querySelector(`[data-b950="${n}"]`),y=[1078,1100,1105].map(n=>q(n)&&q(n).textContent),k=q(950).textContent;[1078,1100,1105].forEach(n=>q(n).click());d.remove();
     return[y,k,CK1078.dy(),ESER1100.dy(),KALICI1105.on(),k0===JSON.stringify(P.k1078.b),JSON.parse(localStorage.getItem('km2set')).k1078]""");ok('Ayarlar düğmesi üçünü açar, ayar saklanır, kayıt durur',r==[['Kapalı']*3,'Açık',True,True,True,True,True],r)
    git(pg,ev,33,"undefined");r=J("const r=P.k1078;return[Z.eko1078,Z.t1100,KALICI1105.S.v!==null,(DEF1078.ac(),document.querySelectorAll('[data-ck8]').length)]");ok('açılınca katta çalışır, defter tam',r==[1,1,True,8],r)
    r=J("closePanel();const d=document.createElement('div');d.innerHTML=setHTML();document.body.appendChild(d);[1078,1100,1105].forEach(n=>d.querySelector(`[data-b950=\"${n}\"]`).click());d.remove();return[CK1078.dy(),ESER1100.dy(),KALICI1105.on()]");ok('yeniden kapanır',r==[False]*3,r)
    # elde kalan eser satılır, kemerdeki uyanmaz
    r=J("""const E=ESER1100,x=YASA1100.rast(9),r=E.rec();r.e=[];const e=YASA1100.eser(E.yasa(),x);E.al(e,12);E.tak(e.no);E.S.bk={};for(let u=0;u<8;u++)E.uyan(u);const b=Object.keys(E.S.bk).length,g=P.gold,f=E.sat(e.no);return[b,P.gold-g===f&&f>0,r.e.length,KACAK1101.on()]""");ok('elde kalan eser satılır, kemerde uyanmaz',r==[0,True,0,True],r)
    ok('hata yok',not js,js[:3]);c.close()
    c,pg,js,ev=ac(b,'&c1078=0&c1105=0');r=json.loads(ev("JSON.stringify([CK1078.dy(),ESER1100.dy(),KALICI1105.on()])"));ok('?c1078=0 ile kapanır',r==[False]*3,r)  # eserler günü 1078'in saatinden okur, saatle birlikte durur;c.close();b.close()
srv.shutdown();print('TEMİZ' if not hata else 'HATA: '+', '.join(hata));sys.exit(bool(hata))
