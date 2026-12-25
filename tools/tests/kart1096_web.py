#!/usr/bin/env python3
"""1096 · Kuyu Başı: kurallar, rakip zekâsı, yüzler, masa akışı, deste, bahis, imza kartı, kayıt, telefon yerleşimi; ?c1096=0 kapatır.
Kullanım: python3 tools/tests/kart1096_web.py [ÇIKTI_KLASÖRÜ]"""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1096' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q,wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    c,pg,js,ev=ac(b);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    # --- kurallar
    r=J("""const M=KM1096,T=M.TEMEL.concat(M.TEMEL.slice(1,7)),k=()=>{const s=M.yeni(T,T,5,0);s.t.fill(null);return s;},c=(k,s,o)=>Object.assign({k,s,p:M.K[k].p,h:M.K[k].h,m:M.K[k].h,y:M.K[k].y||null,z:0,ye:0,a:0,ze:0,bu:0},o||{});const O={};
      let s=k();s.t[0]=c('zombie',0,{ye:1});M.bitir(s);O.ilk=s.t[0]&&s.t[0].k;s=k();s.t[0]=c('imp',0,{ye:1});M.bitir(s);O.kos=s.t[1]&&s.t[1].k;
      s=k();s.t[2]=c('ghoul',0);M.bitir(s);O.uc=[s.o[1].ip,!!s.t[3]];s=k();s.t[3]=c('ghoul',0);M.bitir(s);O.kes=s.o[1].ip;
      s=k();s.t[1]=c('fiend',0);s.t[2]=c('drowned',1);M.bitir(s);O.vur=[s.t[1].h,s.t[2].h];s=k();s.t[1]=c('fiend',0);s.t[2]=c('knight',1,{z:1});M.bitir(s);O.zirh=[s.t[2].h,s.t[2].z];
      s=k();s.t[1]=c('crawler',0);s.t[2]=c('drowned',1);M.bitir(s);O.zehir=s.t[2].ze;s=k();s.t[0]=c('wraith',0);s.t[1]=c('drowned',1);M.bitir(s);O.gecer=!!(s.t[2]&&s.t[2].k==='wraith');
      s=k();s.t[0]=c('gargoyle',0);M.bitir(s);O.duvar=!!s.t[0];s=k();s.o[0].el=['_halat'];s.o[0].ip=6;M.oyna(s,0,-1);O.halat=s.o[0].ip;s=k();s.o[0].el=['_cokuntu'];s.o[0].kor=1;O.pahali=M.oyna(s,0,2);
      s=k();s.o[0].de=[];s.o[0].at=['imp','imp'];s.sira=1;M.bitir(s);O.karis=[s.o[0].de.length,s.o[0].at.length];return O;""")
    ok('yürüyüş: yeni kart bekler, koşan yürür',r['ilk']=='zombie' and r['kos']=='imp',r)
    ok('uçtaki kart gücü kadar, rakip yarısındaki bir düğüm keser',r['kes']==7 and r['uc'][1],[r['kes'],r['uc']])
    ok('vuruş karşılıklı, zırh ilk yarayı yutar',r['vur']==[2,3] and r['zirh']==[3,0],[r['vur'],r['zirh']])
    ok('zehir, geçiş, duvar, halat, pahalı kart, atığın dönüşü',r['zehir']==1 and r['gecer'] and r['duvar'] and r['halat']==9 and r['pahali'] is False and r['karis'][1]==0,r)
    r=J("""const M=KM1096,T=MASA1096.R[3].d;let hata=0,uz=0,w=0,N=24;for(let g=0;g<N;g++){const s=M.yeni(T,T,g*97+3,g&1);s.iz=0;let n=0;while(s.bit==null&&n++<500){const h=s.sira?M.zeka(s,.5):M.usta(s,4);if(h){if(!M.oyna(s,h[0],h[1])){hata++;break;}}else M.bitir(s);for(const o of s.o)if(o.kor<0||o.ip<0||o.ip>M.IP||o.el.length>7)hata++;const top=s.o.reduce((a,o)=>a+o.el.length+o.de.length+o.at.length,0)+s.t.filter(c=>c&&!c.le).length;if(top!==32)hata++;}if(s.bit==null)uz++;if(s.bit===0)w++;}return[hata,uz,w,N];""")
    ok('24 elde kural bozulmaz, kart kaybolmaz, her el biter',r[0]==0 and r[1]==0,r);ok('usta acemiden iyi oynar',r[2]>=r[3]*.55,r)
    r=J("""const M=KM1096;const s=M.yeni(MASA1096.R[0].d,MASA1096.R[1].d,77,1),q=M.kopya(s);q.o[0].el=['golem','angel','magmaw'].slice(0,s.o[0].el.length);return[M.zeka(s,1.9),M.zeka(q,1.9)];""");ok('rakip elini görmez',r[0]==r[1],r)
    r=J("return MASA1096.R.map(q=>[q.n,KM1096.denet(q.d),q.d.length,HALK29.some(h=>h[0]===q.n)])");ok('altı rakip kalenin sakini, desteleri geçerli',len(r)==6 and all(x[1] and x[2]==16 and x[3] for x in r),r)
    # --- masa
    pg.wait_for_timeout(1500);ev("P.lvl=30;calcStats();P.gold=9000;P.k1096=null;P.bk={wolf:6};openX('tav');1");pg.wait_for_selector('[data-kmt=a]',timeout=20000);pg.click('[data-kmt=a]');pg.wait_for_selector('.km96r article',timeout=15000)
    r=J("return[document.querySelectorAll('.km96r article').length,document.querySelectorAll('.km96r article:not(.kap) [data-kmo]').length,MASA1096.acik('wolf'),MASA1096.acik('angel'),MASA1096.oturur(1)]");ok('Taverna sekmesinden açılır; yalnız sıradaki rakip oynar, 5 öldürme kartı açar',r==[6,2,True,False,False],r)
    ev("MASA1096.S.hiz=.02;1");pg.locator('.km96r [data-kmo]').first.click();pg.wait_for_selector('.km96.o',timeout=15000);r=J("const r=MASA1096.rec();return[r.m.b,P.gold,r.bg.Gunna,r.m.s.o[0].el.length>=3]");ok('bahis yatar, el dağıtılır',r[0]>=25 and r[1]==9000-r[0] and r[2]==1 and r[3],r);bah=r[0]
    ev("window.__b=async f=>{for(let i=0;i<300&&!f();i++)await new Promise(r=>setTimeout(r,100));return f();};1")
    pg.wait_for_function("()=>__ev('!MASA1096.S.oy&&MASA1096.rec().m.s.sira===0')",timeout=60000)
    ev("{const s=MASA1096.rec().m.s;s.o[0].el=['imp','zombie','_halat'];s.o[0].kor=4;s.t.fill(null);MASA1096.ac(2);}1");pg.wait_for_selector('[data-kme="0"]');pg.click('[data-kme="0"]');n=pg.locator('.km96b .h.hd').count();pg.locator('.km96b .h.hd button').first.click()
    pg.wait_for_function("()=>__ev('!MASA1096.S.oy')",timeout=30000);r=J("const s=MASA1096.rec().m.s;return[s.t[0]&&s.t[0].k,s.o[0].kor,s.o[0].el.length]");ok('kart seçilir, üç galeri yanar, dokunulan yere konur',n==3 and r==['imp',3,2],[n,r])
    for _ in range(40):
        pg.wait_for_timeout(250)
        if ev("!KP1096.S.on"):break
    r=J("return[document.querySelectorAll('.km96.o [data-kyuz]').length,document.querySelectorAll('.km96.o [data-kyuz] canvas').length,KP1096.S.err,TOWN.enemies.length]");ok('kart yüzleri gerçek modelden çizilir, kalede yaratık kalmaz',r[0]==r[1]>0 and r[2]=={} and r[3]==0,r)
    KUT="""const g=document.querySelector('#pBody').getBoundingClientRect(),K=[...document.querySelectorAll('.km96.o [data-kme],.km96.o [data-km],.km96b .h')].map(e=>e.getBoundingClientRect());return[Math.round(Math.max(...K.map(k=>k.bottom))),innerHeight,Math.round(Math.max(...K.map(k=>k.right))),innerWidth,Math.round(Math.min(...[...document.querySelectorAll('.km96b .h')].map(e=>e.getBoundingClientRect().height))),Math.round(Math.min(...[...document.querySelectorAll('.km96.o [data-kme]')].map(e=>e.getBoundingClientRect().height)))];"""
    r=J(KUT);ok('yatay telefonda masa tek ekrana sığar',r[0]<=r[1] and r[2]<=r[3] and r[4]>=40 and r[5]>=70,r)
    if OUT:os.makedirs(OUT,exist_ok=True);pg.screenshot(path=f'{OUT}/yatay.png')
    pg.click('.km96.o [data-km=bitir]');pg.wait_for_function("()=>__ev('!MASA1096.S.oy&&MASA1096.rec().m.s.sira===0')",timeout=60000);r=J("const s=MASA1096.rec().m.s;return[s.n,s.bit]");ok('tur biter, rakip oynar, sıra döner',r[0]>=3 and r[1] is None,r)
    # --- kazanma
    ev("{const s=MASA1096.rec().m.s;s.t.fill(null);s.t[3]={k:'golem',s:0,p:30,h:9,m:9,y:null,z:0,ye:0,a:0,ze:0,bu:0,no:999};MASA1096.ac(2);}1");pg.click('.km96.o [data-km=bitir]');pg.wait_for_selector('.km96s',timeout=30000)
    r=J("const r=MASA1096.rec();return[r.y.Gunna,P.gold,MASA1096.acik('caster'),MASA1096.oturur(1),r.g]");ok('yenince bahis iki kat döner, imza kartı ve sıradaki rakip açılır',r==[1,9000+bah,True,True,1],r)
    if OUT:pg.wait_for_timeout(500);pg.screenshot(path=f'{OUT}/son.png')
    pg.click('.km96s [data-km=kapat]');ev("MASA1096.ac(1);1");pg.wait_for_selector('.km96.d');r=J("document.querySelector('[data-kmk=imp]').click();document.querySelector('[data-kmd=\"imp,-1\"]').click();const a=MASA1096.rec().d.length,b=MASA1096.basla(0,0);MASA1096.S.ac=1;renderPanel();document.querySelector('[data-km=doldur]').click();return[a,b,MASA1096.rec().d.length,KM1096.denet(MASA1096.rec().d)]");ok('eksik desteyle oturulmaz, tamamlama 16 yapar',r==[15,False,16,True],r)
    ev("closePanel();{const o={n:'Hauk',title:'Eser avcısı',job:'avci',kind:'work',sta:'kaz',k:1};HK29.talk=o;show29(o,'Selam.');}1");r=J("const b=document.querySelector('[data-km96]');if(b)b.click();return[!!b,PANEL,XK]");ok('oyuncu sakinin konuşma kartından da açılır',r==[True,'x','kart1096'],r)
    ev("MASA1096.basla(1,0);save();1");n=ev("MASA1096.rec().m.s.o[0].de.length");pg.wait_for_timeout(700);ok('konsol temiz',not js,js[:3])
    pg.reload(wait_until='domcontentloaded',timeout=120000);pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    r=J("SHIP176.pass=1;const d=loadSave()||P,k=d&&d.k1096;return k?[k.y.Gunna,k.d.length,k.m&&k.m.r,k.m&&k.m.s.o[0].de.length]:null");ok('yenileyince deste ve yarım el durur',bool(r) and r[:3]==[1,16,1] and r[3]<=n,r);c.close()
    # --- dik telefon
    c,pg,js,ev=ac(b,'',390,844);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'));pg.wait_for_timeout(1500);ev("P.lvl=30;P.k1096=null;P.gold=900;MASA1096.S.hiz=.02;MASA1096.basla(0,0);MASA1096.ac(2);1");pg.wait_for_function("()=>__ev('!MASA1096.S.oy&&MASA1096.rec().m.s.sira===0')",timeout=60000);pg.wait_for_timeout(6000)
    r=J(KUT);ok('dik telefonda sığar',r[0]<=r[1] and r[2]<=r[3] and r[4]>=60,r)
    if OUT:pg.screenshot(path=f'{OUT}/dik.png');ev("MASA1096.ac(0);1");pg.wait_for_timeout(1500);pg.screenshot(path=f'{OUT}/dik_r.png')
    c.close();c,pg,js,ev=ac(b,'&c1096=0');ok('kapalıyken pencere yok',ev("!XP.kart1096&&!MASA1096.AK") is True);b.close()
srv.shutdown();print('kart1096:','HATA '+', '.join(hata) if hata else 'TEMİZ');sys.exit(1 if hata else 0)
