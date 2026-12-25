#!/usr/bin/env python3
"""1101 · Kaçakçılık: ortağın hesabı, ihanetin üç türü, santaj, rüşvet, muhafızın bakışı, taşıma, yakalanma, pencere, kayıt; ?c1101=0 kapatır.
Kullanım: python3 tools/tests/kacak1101_web.py [ÇIKTI_KLASÖRÜ]"""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1101' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q+'&c1078=1&c1100=1&c1105=1',wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    HAZ="P.lvl=30;P.maxFloor=30;calcStats();P.gold=1e6;YER1097.S.bek=9999;DIVAN1099.S.bek=9999;P.k1100={s:55};P.k1101={s:5};{const E=ESER1100,x=YASA1100.rast(9);for(let i=0;i<9;i++)E.al(YASA1100.eser(E.yasa(),x),40);}1"
    c,pg,js,ev=ac(b);J=jj(ev);pg.wait_for_timeout(1500);ev(HAZ)
    # --- hesap
    r=J("""const O=ORTAK1101,A=KACAK1101.uygun(),e=(h,o,p,y)=>O.egilim(h,o,p,y,15);let a=0,k=0,s=0;const x=YASA1100.rast(3);for(const h of A){if(e(h,{},40,1)>e(h,{},10,1))a++;if(e(h,{},25,3)<e(h,{},25,1))k++;if(e(h,{n:3},25,1)>e(h,{},25,1))s++;}
      const iyi=A.slice().sort((q,w)=>e(w,{},25,1)-e(q,{},25,1)),say=(h)=>{let n=0;for(let i=0;i<300;i++)if(O.sonuc(h,{},25,1,15,x).t!=='tamam')n++;return n/300;};const t=O.talep(5,3),z={b:t.b,m:t.m};return[A.length,a,k,s,say(iyi[0]),say(iyi[iyi.length-1]),O.carpan(z,t),O.carpan({b:(t.b+1)%6,m:(t.m+1)%4},t),O.yuz(50,0),O.yuz(-30,0),A.some(h=>h[2]==='guard'||h[4]==='kacak')]""")
    ok('pay güven verir, büyük yük ayartır, ortak geçmiş bağlar',r[0]>30 and r[1]==r[0] and r[2]==r[0] and r[3]==r[0],r[:4]);ok('güvenilir satmaz, aç gözlü satar; yüzü bunu gösterir',r[4]<.05 and r[5]>.6 and r[8]==0 and r[9]==3,r[4:10]);ok('limanın aradığı iki katına yakın eder',abs(r[6]-2.36)<.01 and abs(r[7]-1.18)<.01,r[6:8]);ok('muhafız ve kaçak ortak olmaz',not r[10])
    # --- ortak
    r=J("""const K=KACAK1101,E=ESER1100,x=YASA1100.rast(7),n0=E.rec().e.length,A=K.adaylar(),n=A[0][0],g0=P.gold,i=K.ver(n,[1,2],30);const X=[A.length,E.rec().e.length===n0-2,i.g-K.gun(),K.adaylar().some(h=>h[0]===n)];const o=ORTAK1101.sonuc;ORTAK1101.sonuc=()=>({t:'tamam',e:9});K.rec().ku=0;const t=K.sonuc(i,()=>.9);X.push(t,P.gold-g0===i.f-Math.round(i.f*.3),K.ork(n).n,K.rec().is.length);
      const B=K.uygun().filter(h=>!BAG1097.MUAF.includes(h[0])&&!K.ork(h[0]).n).slice(0,4).map(h=>h[0]),S={};
      ORTAK1101.sonuc=()=>({t:'kacar',e:-9});let j=K.ver(B[0],[3],10);K.sonuc(j,()=>.9);S.kacar=[HALK721.rec().olu.some(q=>q.n===B[0]&&q.k97===2),!!K.ork(B[0]).y,K.uygun().some(h=>h[0]===B[0])];
      ORTAK1101.sonuc=()=>({t:'soyler',e:-9});DIVAN1099.rec().dv=[];j=K.ver(B[1],[4],10);K.sonuc(j,()=>.9);S.soyler=DIVAN1099.rec().dv.map(d=>[d.t,d.s,d.o,d.k.length]);DIVAN1099.rec().dv=[];
      ORTAK1101.sonuc=()=>({t:'santaj',e:-9});j=K.ver(B[2],[5],10);K.sonuc(j,()=>.9);const m=K.rec().sn[0].m;g1=P.gold;S.san=[K.rec().sn.length,K.santaj(B[2],'ode',()=>.9),g1-P.gold===m,K.rec().sn.length];
      j=K.ver(B[3],[6],10);ORTAK1101.sonuc=o;K.rec().ku=100;S.ara=[K.sonuc(j,()=>.1),DIVAN1099.rec().dv.map(d=>d.s)[0]===B[3]];DIVAN1099.rec().dv=[];return[X,S]""".replace('g1=P.gold','const g1=P.gold'))
    X,S=r;ok('yük verilir, iki gün sürer, payı ayrılır',X==[5,True,2,False,'tamam',True,1,0],X);ok('kaçan kaleden gider ve bir daha ortak olmaz',S['kacar']==[True,True,False],S['kacar']);ok('söyleyen seni Divan\'a çıkarır',S['soyler']==[['hirsiz','@',1,3]],S['soyler']);ok('santaj ödenince kapanır',S['san']==[1,'odendi',True,0],S['san']);ok('kuşku yüksekken kapıda aranır, yargılanan taşıyandır',S['ara']==['arandi',True],S['ara'])
    r=J("""const K=KACAK1101,O=[];for(const[k,x,g]of[['red',.9,50],['red',.1,50],['once',.1,80],['once',.9,20]]){DIVAN1099.rec().dv=[];DIVAN1099.rec().tut=[];DIVAN1099.rec().gv=g;const n=K.uygun()[2][0];K.rec().sn=[{n,m:50,g:K.gun()+3}];O.push([K.santaj(n,k,()=>x),DIVAN1099.rec().dv.map(d=>d.s==='@'?'@':d.s===n)]);}DIVAN1099.rec().dv=[];DIVAN1099.rec().tut=[];K.rec().sn=[];return O""")
    ok('red: ya susar ya söyler; önce gidenin sözü tartılır',r==[['sustu',[]],['soyledi',['@']],['o',[True]],['sen',['@']]],r)
    r=J("""const K=KACAK1101;K.rec().ku=0;const g=P.gold,M=K.muhafizlar(),a=K.rusvet(M[0][0],()=>.01),b=K.rusvet(M[1][0],()=>.94);const X=[a,b,g-P.gold===YER1097.kur(26),K.rec().ku,M.length];K.gunluk(0,K.gun()+6,()=>.9);X.push(Object.keys(K.rec().ru).length);return X""");ok('muhafız alır ya da geri iter; beş gün sonra unutur',r[0]=='aldi' and r[1]=='almadi' and r[2] and r[3]==9 and r[4]>=5 and r[5]==0,r)
    # --- taşıma
    r=J("""const K=KACAK1101;K.rec().ku=0;P.k1100={s:55};const x=YASA1100.rast(9);for(let i=0;i<9;i++)ESER1100.al(YASA1100.eser(ESER1100.yasa(),x),40);if(YER1097.S.tp)YER1097.bitir();P.x=45;P.z=22;const v=K.basla([1,2]);const g=K.S.g;return[v,g&&g.M.length,ESER1100.rec().e.length,YER1097.S.tp&&YER1097.S.tp.tur,!!GUIDE,TOWN.inter.some(i=>i.kind==='kacak1101'),!!document.getElementById('kc1101')]""")
    ok('yük sırtta: devriye, iz ve gösterge hazır',r[0]==1 and r[1]>=4 and r[2]==7 and r[3]=='kacak' and r[4] and r[5] and r[6],r)
    r=J("""const K=KACAK1101,g=K.S.g,n=g.M[0],o=HK29.by[n],L=losClear;const ps=[P.x,P.z],rig=o.rig;const kon=HK29.list.map(q=>[q,q.x,q.z]);for(const q of HK29.list)if(q!==o&&g.M.includes(q.n)){q.x=-90;q.z=-90;}o.x=45;o.z=24;o.hid=false;o.rig={yaw:{rotation:{y:0}}};const O=[];for(const[x,z,ro]of[[45,28,0],[45,20,0],[45,20,.2],[49,24,0],[45,33.5,0]]){P.x=x;P.z=z;P.roll=ro;g.gz=0;K.gor(.05);O.push(+g.gz.toFixed(3));}P.roll=0;K.rec().ru[n]=K.gun()+5;P.x=45;P.z=28;g.gz=0;K.gor(.05);O.push(g.gz);delete K.rec().ru[n];o.rig=rig;for(const[q,x,z]of kon){q.x=x;q.z=z;}P.x=ps[0];P.z=ps[1];g.gz=0;return O""")
    ok('önünü görür, arkasını ve yanını görmez; yuvarlanmayı duyar; menzili biter; parasını alan görmez',r[0]>.03 and r[1]==0 and r[2]>.03 and r[3]==0 and r[4]==0 and r[5]==0,r)
    r=J("const K=KACAK1101,g=P.gold,f=K.S.g.f;K.teslim();return[P.gold-g===f,!K.S.g,!TOWN.inter.some(i=>i.kind==='kacak1101'),!document.getElementById('kc1101'),!YER1097.S.tp,!GUIDE]");ok('rıhtımda yük paraya döner, sahne toplanır',all(r),r)
    r=J("const K=KACAK1101;DIVAN1099.rec().dv=[];const a=K.basla([3]),n=K.S.g.M[0];K.S.g.gz=.99;K.yakalan(n);const X=[a,ESER1100.bul(3)==null,DIVAN1099.rec().dv.map(d=>d.s),!K.S.g];DIVAN1099.rec().dv=[];const e=ESER1100.rec().e.length,v=K.basla([4,5]);K.birak();X.push(v,ESER1100.rec().e.length===e);return X");ok('yakalanınca yük gider, Divan çağırır; vazgeçince yük döner',r==[1,True,['@'],True,1,True],r)
    r=J("const K=KACAK1101,v=K.basla([4]);YER1097.bitir();return[v]");pg.wait_for_timeout(1500);r=J("return[!KACAK1101.S.g,!!ESER1100.bul(4)]");ok('sahne dışarıdan kapanırsa yük geri döner',r==[True,True],r)
    # --- pencere
    ev("PEN1100.ac('tas');1");pg.wait_for_timeout(500);r=J("const a=document.querySelector('[data-kca]');if(a)a.click();return[!!a,PANEL,XK,PEN1101.S.sec.length]");ok('deney taşından açılır, seçili eser gelir',r==[True,'x','kacak1101',1],r)
    KUT="const p=document.querySelector('#panel .kc11'),R=p.getBoundingClientRect(),B=[...p.querySelectorAll('button')].map(b=>b.getBoundingClientRect());return[Math.round(R.left),Math.round(Math.max(R.right,...B.map(q=>q.right))),innerWidth,Math.round(Math.min(...B.map(q=>q.height))),B.length,!/undefined|NaN|—/.test(p.innerText)]"
    for y in('ben','ort','muh'):
        pg.click(f'#panel [data-kc=yol][data-a={y}]');pg.wait_for_timeout(250);r=J(KUT);ok(f'pencere sığar: {y}',r[0]>=0 and r[1]<=r[2] and r[3]>=42 and r[5],r)
        if OUT:pg.wait_for_timeout(1500);pg.screenshot(path=f'{OUT}/{y}.png')
    pg.click('#panel [data-kc=yol][data-a=ort]');pg.click('#panel [data-kc=pay][data-n="40"]');pg.click('#panel [data-kc=ver]');pg.wait_for_timeout(300);r=J("return[KACAK1101.rec().is.length,KACAK1101.rec().is[0].pay,!!document.querySelector('#panel .kc-z')]");ok('pencereden yük verilir',r==[1,40,True],r)
    ev("save();1");pg.wait_for_timeout(600);ok('konsol temiz',not js,js[:3])
    pg.reload(wait_until='domcontentloaded',timeout=120000);pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    r=J("SHIP176.pass=1;const d=loadSave()||P,k=d&&d.k1101;return k?[k.s,k.is.length]:null");ok('yenileyince yoldaki yük durur',r==[5,1],r);c.close()
    c,pg,js,ev=ac(b,'',390,844);J=jj(ev);pg.wait_for_timeout(1500);ev(HAZ+";PEN1101.ac(1);PEN1101.S.yol='ort';renderPanel();1");pg.wait_for_timeout(1800);r=J(KUT);ok('dik telefonda taşma yok',r[0]>=0 and r[1]<=r[2] and r[3]>=42 and r[5],r)
    if OUT:pg.screenshot(path=f'{OUT}/dik.png')
    ok('konsol temiz (dik)',not js,js[:3]);c.close()
    c,pg,js,ev=ac(b,'&c1101=0');J=jj(ev);pg.wait_for_timeout(1500);ev("P.lvl=30;P.maxFloor=30;P.k1100={s:55};ESER1100.al(YASA1100.eser(ESER1100.yasa(),YASA1100.rast(9)),40);PEN1100.ac('tas');1");pg.wait_for_timeout(400);r=J("return[KACAK1101.on(),!!P.k1101,!!document.querySelector('[data-kca]')]");ok('c1101=0 kapatır',r==[False,False,False],r);c.close();b.close()
srv.shutdown();print('kacak1101:','TEMİZ' if not hata else 'HATA '+', '.join(hata));sys.exit(1 if hata else 0)
