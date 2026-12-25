#!/usr/bin/env python3
"""1136 · Yıl 0 Sondaj: beş bölüm uçtan uca, altıncı kişi, iki final, yarıda bırakma, kaledeki altıncı tas; ?c1136=0 kapatır."""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1136' in m.text else None)
    pg.add_init_script(("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'__L__'}));").replace('__L__','en' if 'lang=en' in q else 'tr'))
    pg.emulate_media(reduced_motion='reduce');pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang='+('en' if 'lang=en' in q else 'tr')+q.replace('&lang=en',''),wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    if not OUT:ev("render=()=>{};window.qa1136Compile=renderer.compile;renderer.compile=()=>{};1")
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};(()=>{const p=newPlayer('sovalye','QA',0);p.intro27=1;p.prolog10=1;startGame(p,true);KAM1087.S.bek=false;})();1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("KAM1087.S.bek=false;FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    c,pg,js,ev=ac(b,w=900,h=560);J=jj(ev);ev("P.gold=5000;P.lvl=12;P.maxFloor=60;calcStats();P.hp=ST.maxHp;P.atl7={};for(let i=0;i<60;i++)P.atl7[i]='katedral';1")
    r=J("const old={b:3,n:2,s:{say:5,ver:0},t:{d:2,n:8}};P.k1135=old;delete P.k1136;const x=SONDAJ1136.rec();const a=x===old&&!('k1135' in P);const snap=JSON.stringify(x);save();const y=loadSave();const b=!!y&&JSON.stringify(y.k1136)===snap;const c=PERSIST.includes('k1136');delete P.k1136;delete P.k1135;return [a,b,c]");ok('eski Sondaj kaydı gerçek save/load ile 1136 alanında korunur',r==[True,True,True],r)
    r=J("const other={model:'kulsoy',n:9};P.k1135=other;delete P.k1136;const x=SONDAJ1136.rec();const a=P.k1135===other&&x!==other&&x.b===0;delete P.k1135;delete P.k1136;return a");ok('başka 1135 kaydı değişmez',r)
    def kata(f):
        ev(f"window.KF=Z;P.ifr=9e9;enterFloor({f})");pg.wait_for_function("()=>__ev('Z!==KF')&&"+YUK,timeout=240000);pg.wait_for_timeout(900);ev("document.querySelectorAll('#atl7,.modal,#dly5').forEach(x=>x.remove());P.ifr=9e9;1")
    YARD="""window.IL=(s,f)=>{for(let i=0;i<s*20&&Z.an&&!Z.cik1136;i++){if(f&&f(Z,Z.an))return 1;ARA940.TUR.sondaj1136.tik(Z,.05);}return 0;};
    window.IT=l=>Z.inter.find(i=>i.label===l&&!i.used);window.GIT=i=>{P.x=i.x+.5;P.z=i.z+.5;};window.KOL=a=>{if(!a.kol&&!a.kolIt.used){GIT(a.kolIt);a.kolIt.act();}};
    window.CORBA=()=>IL(60,(z,a)=>{if(a.tn>=6)return 1;if(!a.yuk){GIT(a.ka);a.ka.act();}else{const t=a.ti.find(i=>!i.used);GIT(t);t.act();}});
    window.TAK=(z,a)=>{const w=.9,h=(a.hedR||5.9);P.x=23.5-Math.sin(w)*h;P.z=23.5+Math.cos(w)*h;};1"""
    ev("SET.ara940=false;"+YARD);R0='window.R0=window.R0||render;render=()=>{};1'
    def gir(n,ilk=False):
        if ilk:ev(f"SAHNE1136.gir({n});1")
        pg.wait_for_function("()=>__ev(\"Z.ara940==='sondaj1136'&&!!Z.an&&Z.an.b===%d&&Z.an.t>0\")"%n,timeout=90000)
    def cek(ad):
        if OUT:ev("render=R0;1");pg.wait_for_timeout(2500);pg.screenshot(path=f'{OUT}/{ad}.png');ev("render=()=>{};1")
    ev(R0)
    r=J("const h=HK29.by.Hollis;show29(h);const b=HK29.el.querySelector('[data-sd1136]');const t=b&&b.textContent;b.click();const c=HK29.el.querySelector('nav [data-sd1136]').textContent;close29();return [t,c]");ok('Hollis anlatmayı önerir',r==['Sondaj günü','Anlat, dinliyorum'],r)
    # 1
    gir(0,True);r=J("IL(8);CORBA();IL(3);const a=Z.an;IL(30,(z,a)=>{KOL(a);return a.ad>=3;});return [a.tn,a.ad,SAHNE1136.kisiS(a),a.E.yad.kol,Z.enemies.length,a.TS.map(m=>m.bos|0)]");ok('altı tas dağıtılır, çarkta altı kişi vardır',r[:5]==[6,3,6,3,0] and r[5][5]==1,r);cek('1_cark')
    r=J("const a=Z.an;let n=0;IL(150,(z,a)=>{a.zorla=a.zs>0?0:1;return a.ad!==3;});a.zorla=0;const h=a.hs|0,k=a.kul,d=a.t|0;IL(14);IL(40,(z,a)=>{const q=['Eyvind','Bersi','Hild','Odd'].map(k=>a.E[k]).find(q=>q.it.label==='Say'&&!q.say);if(q){P.x=q.x+1;P.z=q.z;q.it.act();}return a.ad>=6;});IL(4);const s=a.sy;IT('Beş').act();IL(16);return [h,k>=14,d,s,a.s.say,!!Z.cik1136]");ok('zincir bağırınca durulursa atlamaz; sayım beştir',r[0]==0 and r[1] and r[3:]==[5,5,True],r)
    # 2
    gir(1);r=J("IL(9);IL(60,(z,a)=>{if(a.ad!==1)return a.ad>1;const i=a.im.slice(1).find(i=>!i.used);if(!a.yuk){GIT(a.im[0]);a.im[0].act();}else if(i){GIT(i);i.act();}});IL(4);const a=Z.an;IT('İç').act();IL(12);return [a.kn,a.ad,a.K.filter(q=>q.uyIt).length,SONDAJ1136.rec().b,SAHNE1136.S.z===Z,!!document.querySelector('#sd1136 p').textContent]");ok('su taşınır, gece herkes ayakta uyur; sözler bölüm geçince de sürer',r==[3,4,5,1,True,True],r);cek('2_ruya')
    r=J("const a=Z.an;for(let n=0;n<5;n++){const q=a.K.find(q=>q.uyIt&&!q.uyIt.used);P.x=q.x*.9+2.35;P.z=q.z;q.uyIt.act();IL(2);}IL(4);const v=a.E.yad.g.visible;IT('Dokun').act();IL(14);return [v,a.s.icti,!!Z.cik1136]");ok('beşi uyandırılınca yedinci görünür',r==[True,1,True],r)
    # 3
    gir(2);r=J("IL(9);IL(25,(z,a)=>{if(a.ad===1)KOL(a);return a.ad>=2;});const a=Z.an,n=SAHNE1136.kisiS(a);IL(300,(z,a)=>{a.zorla=1;return a.yak>=1||a.ad>2;});const y=a.yak|0;IL(7,(z,a)=>{a.zorla=0;});return [a.ad,n,y,a.kul<40]");ok('asker yakındayken dönen çark duyulur; Bersi yokken çarkta yine beş kişi',r==[2,5,1,True],r);cek('3_gece')
    r=J("const a=Z.an;const i=IL(400,(z,a)=>{a.zorla=a.yk?0:1;return a.ad>2;});const d=a.t|0;IL(4);return [a.yak,d,!!Z.cik1136]");ok('asker uzaktayken dönülür, kırka inilir',r[0]==1 and r[2],r)
    # 4
    gir(3);r=J("const a=Z.an;IL(12,(z,a)=>{if((a.tk=(a.tk||0)+1)%6===0)a.fi.act();return a.ad>0;});const f=[a.s.el,a.t];IL(40,(z,a)=>a.ad>=3);IL(6);a.fi.act();IL(20,(z,a)=>a.kir>0);const k=[a.kir,a.kf];a.fi.act();IL(30,(z,a)=>{if(a.kf>=39.4&&a.iniyor)a.fi.act();return a.ad>3;});return [f[0],f[1]<8,k,a.ad,a.kf>38&&a.kf<42,a.isK.i>5]");ok('fren tutulur; kırkı aşan fener kırılır, kırkta mavi yanar',r==[0,True,[1,0],4,True,True],r);cek('4_mavi')
    r=J("const a=Z.an;IL(9);IL(60,(z,a)=>{if(a.ad!==5)return a.ad>5;P.x=a.fi.x+.6;P.z=a.fi.z+.5;if(!(a.cek>0))a.fi.act();});const t=a.ta;IL(5);for(const k of['Eyvind','Bersi','Hild','Odd','Tor']){a.E[k].it.act();IL(3);}IL(4);IT('Düğümü çöz').act();IL(14);return [t,a.s.dugum,!!Z.cik1136]");ok('ip takılır, düğümü kimse atmamıştır',r==[3,1,True],r)
    # 5, ip verilmez
    SON="""const a=Z.an;IL(60,(z,a)=>{KOL(a);a.zorla=1;return a.ad>=5;});const n=a.nm;a.zorla=0;IL(20,(z,a)=>a.ad>=7);CORBA();P.x=20;P.z=20;IL(6,(z,a)=>a.ad>=8&&a.tz);const d=a.TS.map(m=>m.bos|0);a.fi.act();IL(10,(z,a)=>!!a.sc);"""
    gir(4);r=J("IL(12,(z,a)=>a.ad>=2);IL(30,(z,a)=>{TAK(z,a);return a.v3;});IL(5,TAK);const a=Z.an;const g=[a.v3,!!IT('İpi ver'),a.E.Eyvind.g.visible];IL(60,(z,a)=>{TAK(z,a);return a.ad>2;});return g.concat(a.ad,a.s.ver,a.kay<3)");ok('ip nefesle tutulur; yanaşana verilmezse çekilir',r==[1,True,True,3,0,True],r);cek('5_ip')
    r=J("IL(12,(z,a)=>a.ad>=4);let m=0;const a=Z.an;IL(80,(z,a)=>{KOL(a);a.zorla=1;m=Math.max(m,SAHNE1136.kisiS(a));return a.ad>=5;});a.zorla=0;const s=[m,a.E.Ak.g.visible];IL(30,(z,a)=>a.ad>=7);CORBA();P.x=20;P.z=20;IL(12,(z,a)=>a.ad>=8&&a.tz);const d=a.TS.map(m=>m.bos|0);a.fi.act();IL(12,(z,a)=>!!a.sc);IT('Altı').act();IL(25);return s.concat([d,a.s.son,!!Z.cik1136])");ok('tek başına başlayan çarkta iki kişi olur; Tor çıkar; altıncı tas bu kez dolu döner',r==[2,True,[1,1,1,1,1,0],6,True],r)
    pg.wait_for_function("()=>__ev('Z===TOWN')",timeout=90000);pg.wait_for_timeout(1500);r=J("const r=SONDAJ1136.rec();TAS1136.kur();return [r.n,r.b,r.s,!!TAS1136.S.m,P.rig.root.visible,TOWN.inter.filter(i=>/1135 /.test(i.label||'')).length,Math.round(TAS1136.S.p.x),Math.round(TAS1136.S.p.z)]");ok('kaleye dönülür, seçimler yazılır, tas kuyu yanında',r[0]==1 and r[1]==0 and r[2]['ver']==0 and r[2]['son']==6 and r[3] and r[4] and r[5]==0,r)
    r=J("const G=CK1078.G.find(g=>g.id==='tas1136'),r=SONDAJ1136.rec();TAS1136.bas();const a=r.t.d;G.fn({}, {},()=>.9);const b=r.t.d;TAS1136.bas();G.fn({}, {},()=>.1);TAS1136.kur();TAS1136.yad(1);const k=!!TAS1136.S.k;G.fn({}, {},()=>.1);TAS1136.yad(0);return [a,b,k,r.t.d,r.t.n,TAS1136.S.err]");ok('doldurulan tas ertesi gün boştur; dolu kalırsa kalede biri dolaşır',r==[1,0,True,0,2,None],r)
    if OUT:ev("P.x=TAS1136.S.p.x+.3;P.z=TAS1136.S.p.z+2.4;SONDAJ1136.rec().t.d=2;TAS1136.yad(1);1");cek('6_kale');ev("SONDAJ1136.rec().t.d=0;TAS1136.yad(0);1")
    # yarıda bırakma ve ipi veren son
    ev("SONDAJ1136.rec().b=4;1");gir(4,True);ev("SAHNE1136.cik(Z,0);1");pg.wait_for_function("()=>__ev('Z===TOWN')",timeout=60000);r=J("return [SONDAJ1136.rec().b,SONDAJ1136.rec().n,P.rig.root.visible]");ok('yarıda bırakılınca bölüm saklanır',r==[4,1,True],r)
    gir(4,True);r=J("IL(12,(z,a)=>a.ad>=2);IL(30,(z,a)=>{TAK(z,a);return a.v3;});IL(4,TAK);const a=Z.an;IT('İpi ver').act();IL(20,(z,a)=>a.ad>2);return [a.s.ver,a.ad,a.E.yad.g.visible]");ok('ip verilirse o tutar',r==[1,3,True],r)
    ok('hata yok',not js and ev("!SAHNE1136.S.err&&!TAS1136.S.err&&!SONDAJ1136.S.err"),[js[:3],ev("[SAHNE1136.S.err,TAS1136.S.err].join('|')")]);c.close()
    if OUT:
        for n,w,h in(('yatay',844,390),('dikey',390,844)):
            c,pg,js,ev=ac(b,'&lang=en',w=w,h=h);J=jj(ev);ev("SET.ara940=false;"+YARD);ev(R0);gir(0,True);ev("IL(8);CORBA();IL(30,(z,a)=>{KOL(a);return a.ad>=3;});1");cek('7_'+n);c.close()
    c,pg,js,ev=ac(b,'&c1136=0');ok('?c1136=0 kapatır',ev("!SONDAJ1136.AK&&!ARA940.TUR.sondaj1136"));c.close();c,pg,js,ev=ac(b,'&c1135=0');ok('1135 bağımsız; Sondaj açık',ev("SONDAJ1136.AK&&!!ARA940.TUR.sondaj1136"));c.close();b.close()
print('TEMİZ' if not hata else 'KIRMIZI: '+', '.join(hata));sys.exit(1 if hata else 0)
