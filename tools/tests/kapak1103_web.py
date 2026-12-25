#!/usr/bin/env python3
"""1103 · Çelişen anlatılar: beş ağız beş gece, satırlar tutmaz, her gece oynanır ve kasabaya döner, kanıt deftere düşer, mühür tek kez basılır, öbürleri unutur, kale değişir; ?c1103=0 kapatır.
Kullanım: python3 tools/tests/kapak1103_web.py [ÇIKTI_KLASÖRÜ]"""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1103' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q,wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    HAZ="P.lvl=30;P.maxFloor=30;calcStats();P.hp=ST.maxHp;YER1097.S.bek=9999;DIVAN1099.S.bek=9999;window.IL=(s,f)=>{const z=Z;if(!z.an)return 0;for(let i=0;i<s*20&&Z===z&&(!f||!z.an.bit);i++){if(f)f(z,z.an);ARA940.TUR.kapak1103.tik(z,.05);}return 1;};1"
    c,pg,js,ev=ac(b);J=jj(ev);pg.wait_for_timeout(1500);ev(HAZ)
    r=J("""const K=KAPAK1103,s=K.SIRA,ay=[];for(let i=0;i<5;i++){ay.push(new Set(s.map(k=>K.A[k].f[i][0])).size);}return[s.length,ay,s.every(k=>HK29.by[K.A[k].n]),new Set(s.map(k=>K.anlatan(k))).size,K.say(),K.yaz('uyku')]""")
    ok('beş ağız, hiçbir satırda iki cevap aynı değil; dinlemeden yazılamaz',r[0]==5 and r[1]==[5]*5 and r[2] and r[3]==5 and r[4]==0 and not r[5],r)
    GEC="()=>__ev(\"Z.ara940==='kapak1103'&&!!Z.an&&Z.an.t>0\")";DON="()=>__ev('Z===TOWN')"
    def gece(k,oyna,ad):
        ev("P.hp=ST.maxHp;const _n=TOWN.inter.length;window.__n=_n;GECE1103.gir('%s');1"%k);pg.wait_for_function(GEC,timeout=60000);pg.wait_for_timeout(400)
        r0=J("const h=[];IL(1);for(const q of Z.an.K)h.push(!!(q.r.B760&&q.g.parent));return[Z.an.k,Z.enemies.length,h,renderer.info.render.calls]")
        for _ in range(8 if k=='balyoz' else 0):
            if J("IL(2.4,(z,a)=>{P.x=23.5;P.z=25;a.su=0;if(!window.__v&&a.t-(a.nt||-9)<.12){const i=z.inter.find(q=>q.label==='Balyozu indir');if(i){window.__v=1;i.act();}}});window.__v=0;return Z.an.bit||Z.an.vr>=3"):break
            pg.wait_for_timeout(900)
        r1=J(oyna)
        if OUT:pg.wait_for_timeout(500);pg.screenshot(path=f'{OUT}/{k}.png')
        ev("IL(14);1");pg.wait_for_function(DON,timeout=60000);pg.wait_for_timeout(1200)
        r2=J("return[KAPAK1103.rec().g['%s'],P.hp>0,!P.dead,GECE1103.S.err,TOWN.inter.filter(i=>/1103 /.test(i.label||'')).length]"%k)
        ok(ad,r0[0]==k and r0[1]==0 and all(r0[2]) and r1[0]>0 and r2[0] is not None and len(r2[0])>0 and r2[1] and r2[2] and r2[3] is None and r2[4]==0,[r0,r1,r2])
    gece('uyku',"IL(90,(z,a)=>{if(a.pel&&a.t<40){P.x=a.pel.x+1;P.z=a.pel.z;}});return[Z.an.bit,[...Z.an.ev],+Z.an.t.toFixed(1)]",'Vigdis: ateş beklenir, pelerinli görülür')
    gece('balyoz',"IL(6);return[Z.an.bit,[...Z.an.ev],Z.an.vr]",'Hauk: ses gelince vurulur, son vuruş değmez')
    gece('harc',"const z=Z,a=z.an,g=P.gold;for(let i=0;i<5;i++){a.im[i].act();a.yk=0;z.inter.find(q=>q.label==='Arabaya koy').act();}IL(130,()=>{});return[a.bit,[...a.ev],a.n,P.gold-g]",'Ingvar: çuvallar taşınır, kapak şafakta göçer')
    gece('vali',"IL(150,(z,a)=>{P.x=a.er.x-1.2;P.z=a.er.z+1;});return[Z.an.bit,[...Z.an.ev],+Z.an.t.toFixed(1)]",'Halla: ses kuyudan değil Erl\'den gelir')
    gece('delik',"IL(120,(z,a)=>{P.x=23.5;P.z=29.3;if(a.gr<3&&!a.uc&&!a.fz&&Math.abs(a.gu-.5)<.1)z.inter.find(q=>q.label==='Taş at').act();else if(a.gr>=3&&a.sn>0){P.x=a.CO[4].x+1;P.z=a.CO[4].z;}});return[Z.an.bit,[...Z.an.ev],Z.an.gr]",'Grim: taş geri gelir, sayı tutmaz')
    r=J("return[KAPAK1103.say(),renderer.info.memory.geometries]");g0=r[1];ok('beş gece de deftere geçti',r[0]==5,r)
    ev("GECE1103.gir('vali');1");pg.wait_for_function(GEC,timeout=60000);ev("IL(1);GECE1103.cik(Z,0);1");pg.wait_for_function(DON,timeout=60000);pg.wait_for_timeout(1500);r=J("return[renderer.info.memory.geometries,KAPAK1103.say()]");ok('gece bırakılınca iz bırakmaz',r[0]-g0<40 and r[1]==5,[g0,r])
    # --- defter
    KUT="const p=document.querySelector('#panel .kp11'),R=p.getBoundingClientRect(),B=[...p.querySelectorAll('button')].map(b=>b.getBoundingClientRect());return[Math.round(R.left),Math.round(Math.max(R.right,...B.map(q=>q.right))),innerWidth,Math.round(Math.min(...B.map(q=>q.height),99)),p.querySelectorAll('.kp-s').length,[...p.querySelectorAll('*')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2).length]"
    ev("DEF1103.ac();1");pg.wait_for_timeout(700);r=J(KUT);ok('pencere sığar: yatay telefon',r[0]>=0 and r[1]<=r[2] and r[3]>=40 and r[4]==5 and r[5]==0,r)
    pg.set_viewport_size({'width':390,'height':844});pg.wait_for_timeout(1200);r=J(KUT);ok('pencere sığar: dik telefon',r[0]>=0 and r[1]<=r[2] and r[3]>=40 and r[5]==0,r)
    r=J("return[renderer.domElement.style.width,renderer.domElement.clientWidth,innerWidth]");ok('ekran dönünce tuval yeni boyda kurulur',r==['390px',390,390],r)
    if OUT:pg.screenshot(path=f'{OUT}/dik.png')
    pg.set_viewport_size({'width':844,'height':390});pg.wait_for_timeout(1200);r=J("return[renderer.domElement.style.width,innerWidth]");ok('geri dönünce de',r==['844px',844],r)
    ev("document.querySelector('#panel [data-kp=sec][data-k=harc]').click();1");pg.wait_for_timeout(300)
    r=J("const e=document.querySelector('#panel .kp-o'),K=KAPAK1103;const once=[K.pay(),K.kafes(),K.kacak(),K.y()];document.querySelector('#panel [data-kp=yaz]').click();return[!!e,once,K.y(),K.kacak(),K.yaz('uyku'),document.querySelectorAll('#panel .kp-s').length,document.querySelectorAll('#panel [data-kp]').length]")
    ok('mühür basılınca sayfa tek anlatıya iner, geri alınmaz, bedeli işler',r[0] and r[1][:3]==[1,1,1] and not r[1][3] and r[2]=='harc' and r[3]==.75 and not r[4] and r[5]==1 and r[6]==0,r)
    r=J("""closePanel();const o=HK29.by.Vigdis;show29(o);HK29.el.querySelector('[data-kp1103]').click();const t=HK29.el.textContent;close29();const K=KAPAK1103;return[t.includes(K.A.uyku.red[0]),t.includes(K.A.harc.oz[0]),K.izin('ka3'),K.izin('ka2')]""");ok('öbürleri kendi anlattığını hatırlamaz, rivayet yazılana uyar',r==[True,True,False,True],r)
    r=J("const a=JSON.parse(JSON.stringify(serialize()));return[a.k1103&&a.k1103.y,Object.keys(a.k1103.g).length]") if ev("typeof serialize==='function'") else J("return[PERSIST.includes('k1103')&&P.k1103.y,Object.keys(P.k1103.g).length]");ok('kayda geçer',r==['harc',5],r)
    ok('konsol temiz',not js,js[:4]);c.close()
    c,pg,js,ev=ac(b,'&c1103=0');J=jj(ev);r=J("show29(HK29.by.Vigdis);const x=!!HK29.el.querySelector('[data-kp1103]');close29();return[KAPAK1103.on(),x,KAPAK1103.pay(),KAPAK1103.kafes(),KAPAK1103.kacak(),TOWN.inter.some(i=>i.kind==='levha1103')]")
    ok('?c1103=0: düğme, levha ve etki yok',r==[False,False,1,1,1,False],r);ok('kapalıyken konsol temiz',not js,js[:4]);c.close();b.close()
print('TEMİZ' if not hata else 'HATA: '+', '.join(hata));sys.exit(1 if hata else 0)
