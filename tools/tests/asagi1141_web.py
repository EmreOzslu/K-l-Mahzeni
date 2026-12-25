#!/usr/bin/env python3
"""1141 · Aşağı Şehir: ip, iki bedenli sokak, silah indirme, kaçış, öldürme, çan ve nöbet, sayman ve üç karar, kararın mahzendeki izi, ölümün iptali; ?c1141=0 kapatır."""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1141' in m.text else None)
    pg.add_init_script(("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'__L__'}));").replace('__L__','en' if 'lang=en' in q else 'tr'))
    pg.emulate_media(reduced_motion='reduce');pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang='+('en' if 'lang=en' in q else 'tr')+q.replace('&lang=en',''),wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};(()=>{const p=newPlayer('sovalye','QA',0);p.intro27=1;p.prolog10=1;startGame(p,true);KAM1087.S.bek=false;})();1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("KAM1087.S.bek=false;FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    c,pg,js,ev=ac(b,w=900,h=560);J=jj(ev)
    ev("window.R0=window.R0||render;render=()=>{};SET.ara940=false;P.lvl=20;P.petUnl=1;P.bk=Object.assign(P.bk||{},{zombie:412,archer:188,wraith:95,golem:41,hound:120});calcStats();P.hp=ST.maxHp;window.IL=n=>{for(let i=0;i<n;i++)SOKAK1141.tik(Z,.1);};1")
    def cek(ad):
        if OUT:ev("render=R0;1");pg.wait_for_timeout(2500);pg.screenshot(path=f'{OUT}/{ad}.png');ev("render=()=>{};1")
    def gir():
        ev("SOKAK1141.gir();1");pg.wait_for_function("()=>__ev('SOKAK1141.burda()&&!SOKAK1141.S.wip')",timeout=60000)
    def don():pg.wait_for_function("()=>__ev('Z===TOWN&&!SOKAK1141.S.z')",timeout=60000)
    r=J("P.maxFloor=8;IZ1141.kale();const a=!!IZ1141.S.m;P.maxFloor=30;IZ1141.kale();return [a,!!IZ1141.S.m,IZ1141.S.it.label,TOWN.inter.includes(IZ1141.S.it)]");ok('ip ancak 20. kattan sonra sarkar',r[0]==False and r[1] and r[3],r)
    gir();pg.wait_for_timeout(2500)
    r=J("const a=Z.an;return [a.H.length,Z.enemies.length,Z.enemies.every(e=>!e.aggro),P.pet,a.bug.length,a.S.e.hp===a.S.e.max,document.querySelector('#in1141').hidden]");ok('on bir sakin ve sayman yaratık bedeniyle, saldırmadan durur',r==[11,12,True,False,0,True,False],r);cek('1_yaratik')
    r=J("const z=Z,o=[];for(const q of Z.an.H){const yol=[];for(const y of q.d.yl.concat([q.d.kp]))if(cellAt(z,Math.floor(y[0]),Math.floor(y[1]))!==0)yol.push(y);if(yol.length)o.push([q.d.n,yol]);}return o");ok('her uğrak ve kapı yürünür yerde',r==[],r)
    r=J("const a=Z.an,q=a.H[0];q.don=0;q.dur='gez';q.ic=0;const e=q.e;P.x=q.x;P.z=q.z+2;IL(1);const d=q.don>0;IL(12);const k=q.dur;IL(110);const i=q.ic;P.x=30;P.z=59;return [d,k,!!i,Z.enemies.includes(e),q.es.visible]");ok('görünce donar, kaçar, eve girer',r[0] and r[1]=='kac' and r[2] and not r[3] and not r[4],r)
    r=J("const a=Z.an;IL(3);const ok=SOKAK1141.indir(true);IL(8);return [ok,a.indi,Z.enemies.length,a.H.filter(q=>q.ic||q.h).length,a.S.h.g.visible,P.k1141.gor,P.rig.weapon?1:0]");ok('silah inince sokakta düşman kalmaz, insan durur',r[:3]==[True,True,0] and r[3]==11 and r[4] and r[5]==1,r)
    pg.keyboard.press('KeyH');r=J("const a=Z.an.indi;SOKAK1141.indir(true);const s=ON.first?ON.first('skillYerine',0):null;return [a,s,Z.an.indi,Z.enemies.length>0]");ok('H tuşu ve saldırı silahı kaldırır, vuruş gitmez',r[0]==False and r[1]==False and r[2]==False and r[3],r)
    r=J("SOKAK1141.indir(true);const a=Z.an,q=a.H.find(q=>q.d.ek);q.ic=0;q.h.g.visible=true;a.L.length=0;P.hp=1;SOKAK1141.konus(q);const h=P.hp>ST.maxHp*.2,s=a.L.length;P.hp=5;SOKAK1141.konus(q);return [h,s,P.hp,P.k1141.et]");ok('Solvei bir kez ekmek verir',r==[True,1,5,1],r)
    r=J("const L=ASAGI1141.liste();return [L.top,L.L.length,L.L[0].n,L.L.every(q=>q.ad&&q.is&&q.tur)]");ok('sayfa gerçek öldürme sayılarını yazar',r[1]>=5 and r[2]==412 and r[3] and r[0]>=856,r)
    r=J("P.x=30;P.z=10.4;Z.an.L.length=0;Z.an.sy=0;IL(3);const n=Z.an.L.length;openX('asagi1141');const B=[...document.querySelectorAll('#panel [data-s1]')].map(x=>[x.dataset.s1,x.disabled]);return [n>0||Z.an.so>0,B,document.querySelector('#panel .sy-l b').textContent]");ok('sayman konuşur, üç karar açık',r[0] and [q[1] for q in r[1]]==[False,False,False,False,True],r);cek('2_sayman')
    r=J("const s=IZ1141.sec('sayfa');openX('asagi1141');IZ1141.sec('saat');IZ1141.sec('tamam');return [s,P.k1141.as,P.k1141.k,Z.an.can,PANEL]");ok('sayfa ve saat kararı kayda yazılır, çan çalmaz',r==[2,1,'saat',0,None],r)
    r=J("const a=Z.an,ol=a.H.filter(q=>!q.ic)[1];SOKAK1141.indir(false);const e=ol.e,h0=e.hp;a.vz=null;const pk={};for(const k of ELS)pk[k]=0;pk.phys=30;dealHit(e,{key:'x',crit:0,pk},1);const kor=e.hp===h0&&!e.dead;a.vz=a.t;e.hp=0;killEnemy(e);return [kor,a.bug,P.k1141.ol,ol.ol,ol.es.visible,+a.kr.toFixed(2)>=.45]");ok('kendiliğinden vuruş öldürmez, elinle vurursan ölür ve adı yazılır',r[0] and len(r[1])==1 and len(r[2])==1 and r[3]==1 and r[4] and r[5],r)
    r=J("const a=Z.an;a.sk=0;a.kr=1;IL(1);const n=a.N.length,g=Z.enemies.filter(e=>e.as1141.nb).length;IL(3);return [a.can,n,g,a.N.every(q=>q.e)]");ok('korku dolunca çan, dört nöbetçi',r==[1,4,4,True],r);cek('3_nobet')
    r=J("const a=Z.an;P.x=30;P.z=33;SOKAK1141.indir(true);IL(130);const d=a.N.map(q=>Math.round(Math.hypot(q.h.x-P.x,q.h.z-P.z)*10)/10);P.x=30;P.z=10.4;a.sy=0;IL(3);const c=a.can;IL(5);return [d,c,a.can]");ok('silah inerse nöbet çevreler, sayman dağıtır',all(q<5 for q in r[0]) and r[2]==0,r)
    ev("P.hp=0;P.ifr=0;playerDie();1");don();pg.wait_for_timeout(1500);r=J("return [P.dead,P.hp>0,P.pet,P.k1141.k,TOWN===Z,document.querySelector('#in1141').hidden,P.deaths||0]");ok('şehirde ölüm iptal, kaleye dönüş, evcil ruh geri',r[0] in(False,None,0) and r[1] and r[2] and r[4] and r[5],r)
    gir();r=J("const a=Z.an;return [a.H.length,P.k1141.g,a.G.R.filter(q=>q.ol).length||a.G.R.filter(q=>!q.f&&!q.kt&&q.h===0).length]");ok('ölen geri gelmez, evi karanlık',r==[10,2,1],r)
    ev("SOKAK1141.cik(Z,'');1");don()
    def in_(k,f,b=1):
        ev(f"P.k1141.k='{k}';P.ifr=99;window.__oz=Z;enterFloor({f},4242);1");pg.wait_for_function(f"()=>__ev('Z!==window.__oz&&Z.floor==={f}&&Z.enemies.length>0&&!!Z.k1141==={'true' if b else 'false'}')",timeout=60000)
    in_('',7);n0=ev("Z.enemies.length")
    in_('saat',7);r=J("const D=IZ1141.S.D;return [D.n,D.M.length,Z.enemies.length,IZ1141.S.err]");r2=J("const o=IZ1141.S.D.M[0];P.hp=ST.maxHp*.3;const h=P.hp;P.x=o.x;P.z=o.z;IZ1141.mahzen(.05);const y=P.hp>h;const hp=P.hp;P.ifr=0;IZ1141.tas(Z);return [y,IZ1141.S.D.M.length]")
    ok('saat: üçte biri inmez, ekmek kalır ve iyileştirir',3<=r[0] and abs(r[2]-(n0-r[0]))<=2 and 0<r[1]<=8 and r[3] is None and r2==[True,r[1]-1],[n0,r,r2])
    in_('ad',7);r=J("const L=Z.enemies.filter(IZ1141.sade),e=L.find(q=>!ASAGI1141.beast(q.t)),n=Z.enemies.length,b=P.k1141.bi|0,x=P.xp+P.lvl*1e6,ad=L.slice(0,3).map(q=>q.name);IZ1141.git(e);return [ad,Z.enemies.length-n,(P.k1141.bi|0)-b,P.xp+P.lvl*1e6>x]");ok('ad: düşmanın adı var, silahını bırakan gider, deneyim gelir',len(r[0])==3 and all(', ' in q for q in r[0]) and r[1:]==[-1,1,True],r)
    in_('liste',8);r=J("const D=IZ1141.S.D,e=Z.enemies.find(q=>IZ1141.sade(q));e.aggro=false;const C={m:1},c={m:1};ON.emit('preHit',e,{},C);ON.emit('preHit',e,{},c);return [D.n,Z.enemies.filter(q=>q.noc41).length,+(C.m/c.m).toFixed(2)]");ok('liste: nöbetçi üçlüsü, yalnız ilk vuruş ağır',r==[3,3,1.5],r)
    ev("P.ret=null;switchZone(TOWN,TOWN.start);1");pg.wait_for_timeout(1500);r=J("IZ1141.kale();return [SOKAK1141.gir(),IZ1141.S.it.label]");ok('liste: ip kesik, inilemez',r[0]==False and 'Kesik' in r[1],r)
    r=J("P.k1141.k='saat';show29(HK29.by.Asger);const q=HK29.el.querySelector('[data-as1141]');q.click();const t=HK29.el.textContent;close29();show29(HK29.by.Asger);const y=!HK29.el.querySelector('[data-as1141]');close29();return [/toplam tutuyor/.test(t),P.k1141.as,y]");ok('Asger sayfayı bir kez alır',r==[True,2,True],r)
    r=J("save();const o=JSON.parse(localStorage.getItem(SAVEK));return [o.k1141.k,o.k1141.ol.length,o.k1141.as]");ok('kayıtta durur',r==['saat',1,2],r)
    ok('hata yok',not js and ev("!SOKAK1141.S.err&&!IZ1141.S.err&&!ARA940.S.hata"),[js[:3],ev("[SOKAK1141.S.err,IZ1141.S.err,ARA940.S.hata].join('|')")]);c.close()
    if OUT:
        for n,w,h in(('yatay',844,390),('dikey',390,844)):
            c,pg,js,ev=ac(b,'&lang=en',w=w,h=h,dok=True);ev("window.R0=window.R0||render;render=()=>{};P.maxFloor=30;P.lvl=20;P.bk={zombie:412,archer:188,wraith:95};calcStats();P.hp=ST.maxHp;window.IL=n=>{for(let i=0;i<n;i++)SOKAK1141.tik(Z,.1);};1");gir();ev("P.x=24;P.z=43.4;SOKAK1141.indir(true);IL(10);1");cek('4_sokak_'+n);ev("P.x=30;P.z=10.4;IL(3);openX('asagi1141');1");cek('5_sayfa_'+n);c.close()
    c,pg,js,ev=ac(b,'&c1141=0');ok('?c1141=0 kapatır',ev("P.maxFloor=40,!ASAGI1141.AK&&!ASAGI1141.hak()&&!XP.asagi1141&&!SOKAK1141.gir()"));c.close();b.close()
print('TEMİZ' if not hata else 'KIRMIZI: '+', '.join(hata));sys.exit(1 if hata else 0)
