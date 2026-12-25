#!/usr/bin/env python3
"""1097 · İlişki ağı: günlük hesap, dağılım, borç, gizli bağ, ölüm, evlerin değişmesi, düğün ve kavganın kalede toplanması, bilgi toplama, pencere, kayıt; ?c1097=0 kapatır.
Kullanım: python3 tools/tests/bag1097_web.py [ÇIKTI_KLASÖRÜ]"""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1097' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr&c1099=0'+q,wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    c,pg,js,ev=ac(b);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'));pg.wait_for_timeout(1500);ev("P.lvl=30;P.maxFloor=30;calcStats();P.gold=1e6;YER1097.S.bek=9999;1")
    # --- hesap: 24 kale, 120 gün
    r=J("""const T={},O2=[],E=[];let ms=0,bz=0;for(let n=0;n<24;n++){const q={s:n*7919+13},O=new Set();let h=n+1;const x=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296;},M=BAG1097.kur({rec:()=>q,kadro:HALK29,olu:()=>O,oldur:a=>O.add(a),yaz(){},altin(){},dokunma:()=>false});M.rec();const t=performance.now();for(let g=1;g<=120;g++)M.gun(g,x);ms+=performance.now()-t;for(const k in q.oz)T[k]=(T[k]||0)+q.oz[k];O2.push(O.size);for(const m of BAG1097.MUAF)if(O.has(m))bz++;for(const k in q.b){const c=q.b[k],[a,b]=k.split('|');if(O.has(a)||O.has(b)||!(c[0]>=-100&&c[0]<=100))bz++;if(c[1]===2&&Object.keys(q.b).some(z=>z!==k&&q.b[z][1]===2&&z.split('|').some(w=>w===a||w===b)))bz++;}E.push(JSON.stringify(q).length);}for(const k in T)T[k]=+(T[k]/24).toFixed(1);return[T,Math.max(...O2),ms/2880,Math.max(...E),bz];""")
    ok('120 günde düğün, ayrılık, iflas, kavga olur; ölüm seyrektir',3<=r[0]['dugun']<=9 and .5<=r[0]['ayri']<=6 and 1<=r[0]['iflas']<=9 and 2<=r[0]['kavga']<=15 and r[0].get('bicak',0)<1.2 and r[1]<=6,r[:2]);ok('çift evlilik yok, geçmişi olanlar ölmez, sayılar sınırda',r[4]==0,r[4]);ok('bir gün 2 ms altında, kayıt 12 KB altında',r[2]<2 and r[3]<12000,r[2:4])
    # --- gerçek kayıtta gün
    ev("P.k1097={s:4242};for(let i=0;i<30;i++)CK1078.tik();1");r=J("const r=YER1097.rec();return[Object.keys(r.b).length,CK1078.S.err,r.ol.length,CK1078.rec().ol.some(o=>/evlendi|ayrıldı|çadırlara|birbirine/.test(o[1]))]");ok('1078 günüyle işler ve Kuyu Defteri’ne yazar',r[0]>60 and not r[1] and r[2]>0 and r[3],r)
    # rastgele günlerde ölen, kaçan geri alınır: sonraki adımlar belli kişileri sahnede ister
    ev("{const H=P.halk721;if(H)H.olu=[];for(const o of HK29.kay721||[])if(!HK29.list.includes(o))HK29.list.push(o);HK29.kay721=[];P.k1094=undefined;const r=YER1097.rec();r.ifl={};r.yas={};r.dg=null;r.kv=null;}1")
    # --- borç
    r=J("""const r=YER1097.rec(),B=YER1097.B,g=CK1078.rec().g;r.bo=[['Bram','Lodin',20,g+5,0]];r.bil['$'+B.key('Bram','Lodin')]=1;PEN1097.S.n='Bram';const a=P.gold,v=r.v.Lodin||0,k=YER1097.kur(20);const e=PEN1097.el('ode','Lodin'),b=r.bo[0].slice();const s=PEN1097.el('sil','@');return[e,a-P.gold===k,b,+(r.v.Lodin-v).toFixed(1),s,r.bo.length,r.min.Bram===g];""");ok('borç üstlenilir, alacak sana geçer, silinirse unutmaz',r[0]==2 and r[1] and r[2][1]=='@' and r[3]>0 and r[4]==2 and r[5]==0 and r[6],r)
    r=J("""const r=YER1097.rec(),B=YER1097.B,g=CK1078.rec().g;r.bo=[['Bram','Lodin',60,g-20,2]];r.v.Bram=0;const q={s:1};for(let i=0;i<1;i++)B.gun(g,()=>.5);YER1097.evler();const a=[!!r.ifl.Bram,HK29.by.Bram.home];r.ifl.Bram=g-20;r.v.Bram=60;B.gun(g+1,()=>.5);YER1097.evler();return[a,!!r.ifl.Bram,HK29.by.Bram.home];""");ok('üçüncü vadede iflas eden çadıra iner, toparlayınca döner',r==[[True,'cadir'],False,'h11'],r)
    # --- gizli bağ
    r=J("""const r=YER1097.rec(),B=YER1097.B,k=B.key;for(const q in r.b)if(/Kaja|Bersi|Vigdis/.test(q))delete r.b[q];r.b[k('Kaja','Bersi')]=[70,4];r.b[k('Bersi','Vigdis')]=[60,2];delete r.bil[k('Kaja','Bersi')];PEN1097.konus('Bersi');const a=!!r.bil[k('Kaja','Bersi')];r.bil[k('Kaja','Bersi')]=1;PEN1097.S.n='Bersi';const e=[PEN1097.el('soyle','Kaja'),PEN1097.el('soyle','Kaja')];return[a,e,r.b[k('Bersi','Vigdis')][0],r.b[k('Kaja','Vigdis')][0],r.b[k('Kaja','Bersi')][1]];""");ok('gizlisini kendisi söylemez; eşine söylenirse iki bağ da yıkılır',r[0] is False and r[1]==[1,2] and r[2]<0 and r[3]<-60 and r[4]==3,r)
    # --- ev, yas, plan
    r=J("""const r=YER1097.rec(),B=YER1097.B,k=B.key;for(const q in r.b)if(/Arne|Inga|Koll/.test(q))delete r.b[q];r.b[k('Arne','Inga')]=[80,2];r.ifl={};r.yas={Koll:['Erna',999]};YER1097.evler();const A=HK29.by.Arne,I=HK29.by.Inga,p=n=>plan29(HK29.by[n],3),t=(L,h)=>L.find(s=>h>=s[0]&&h<s[1])[2],a=t(p('Arne'),20),b=t(p('Inga'),20),y=t(p('Koll'),19);const dz=['Arne','Inga','Koll'].every(n=>{const L=p(n);let e=0;for(const s of L){if(s[0]<e-1e-6)return false;e=s[1];}return e>=23.9;});return[I.home===A.home,Math.hypot(a.x-b.x,a.z-b.z)<1.2,a.a,Math.hypot(y.x-36.5,y.z-33.5)<3,dz];""");ok('evliler aynı evde, akşam yan yana; dul anma yerinde; program çakışmaz',r==[True,True,'talk',True,True],r)
    # --- düğün
    ev("P.x=30;P.z=41;YER1097.topla('dugun','Arne','Inga',200);1");r=J("const t=YER1097.S.tp;return[Object.keys(t.m).length,!!YER1097.S.ag,Object.keys(t.m).every(n=>{const o=HK29.by[n];return Math.hypot(o.x-t.p.x,o.z-t.p.z)<16&&!o.hid})]");ok('düğünde on bir kişi çağrılır, askı kurulur',r==[11,True,True],r)
    pg.wait_for_timeout(4000);r=J("const t=YER1097.S.tp;return Object.keys(t.m).filter(n=>{const o=HK29.by[n],s=t.m[n];return o.m==='wait'||Math.hypot(o.gx-s.x,o.gz-s.z)<2.6}).length");ok('herkesin hedefi düğün yeri',r==11,r)
    J("const t=YER1097.S.tp;for(const n in t.m){const o=HK29.by[n],s=t.m[n];o.x=s.x;o.z=s.z;}return 1");pg.wait_for_timeout(9000);r=J("const t=YER1097.S.tp;return Object.keys(t.m).filter(n=>{const o=HK29.by[n],s=t.m[n];return Math.hypot(o.x-s.x,o.z-s.z)<2.6&&!o.hid}).length");ok('gelen yerinde durur',r==11,r)
    if OUT:os.makedirs(OUT,exist_ok=True);pg.screenshot(path=f'{OUT}/dugun.png')
    r=J("const L=Object.keys(YER1097.S.tp.m);YER1097.bitir();return[!!YER1097.S.ag,YER1097.S.tp,L.every(n=>{const o=HK29.by[n];curSeg29(o,clk29());return !o.plan.some(q=>q[0]===99)||true})]");ok('bitince askı kalkar',r[0] is False and r[1] is None,r)
    # --- kavga
    r=J("""const r=YER1097.rec(),B=YER1097.B,k=B.key('Bram','Sander');r.b[k]=[-70,0,2];r.bg={};YER1097.topla('kavga','Bram','Sander',99);const i=TOWN.inter.find(q=>q.kind==='bag97'),v=!!i,s=r.b[k][0];const m=Math.random;Math.random=()=>0;try{i.act();}finally{Math.random=m;}return[v,s,r.b[k][0],TOWN.inter.some(q=>q.kind==='bag97'),YER1097.S.tp];""");ok('kavgaya girilir, barışırlarsa kin iner',r[0] and r[2]>r[1]+30 and r[3] is False and r[4] is None,r)
    # --- ölüm
    r=J("""const r=YER1097.rec(),B=YER1097.B;const n0=HK29.list.length;r.b[B.key('Nils','Hedda')]=[70,2];P.halk721.olu.push({n:'Nils',f:3,d:[]});HALK721.hide();B.gun(CK1078.rec().g+1,()=>.5);return[r.yas.Hedda&&r.yas.Hedda[0],Object.keys(r.b).some(k=>k.split('|').includes('Nils')),n0-HK29.list.length];""");ok('ölenin bağları kalkar, eşi yas tutar',r==['Nils',False,1],r)
    # --- pencere
    ev("closePanel();{const o=HK29.by.Gunna;HK29.talk=o;show29(o,'Selam.');}1");r=J("const b=document.querySelector('[data-bg97]');if(b)b.click();return[!!b,PANEL,XK,PEN1097.S.n]");ok('konuşma kartından açılır',r==[True,'x','bag1097','Gunna'],r);pg.wait_for_timeout(600)
    ev("{const r=YER1097.rec(),B=YER1097.B,g=CK1078.rec().g,k=B.key;const A=[['Dalla',72,0],['Hauk',64,1],['Bodil',44,0],['Bard',-66,0],['Siv',31,0],['Tobin',-34,0],['Ragna',28,0]];for(const q in r.b)if(q.split('|').includes('Gunna'))delete r.b[q];for(const[n,s,t]of A){r.b[k('Gunna',n)]=[s,t];r.bil[k('Gunna',n)]=1;}r.bo=[['Gunna','Bard',22,g+3,1]];r.bil['$'+k('Gunna','Bard')]=1;PEN1097.S.laf='Kaja ile Bersi geceleri carşının arkasında buluşuyor. Evdekiler bilmiyor.';renderPanel();}1");pg.wait_for_timeout(700)
    KUT="""const g=document.querySelector('.bg97h').getBoundingClientRect(),K=[...document.querySelectorAll('.bg97h .d,.bg97h .m')].map(e=>e.getBoundingClientRect());let c=0;for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++)if(K[i].left<K[j].right-1&&K[j].left<K[i].right-1&&K[i].top<K[j].bottom-1&&K[j].top<K[i].bottom-1)c++;return[K.length,c,Math.round(Math.min(...K.map(k=>k.left))),Math.round(Math.max(...K.map(k=>k.right))),innerWidth,Math.round(Math.max(...K.map(k=>k.bottom))),innerHeight,document.querySelectorAll('[data-bge]').length];"""
    r=J(KUT);ok('yatay telefonda harita: sekiz kutu, çakışma yok, ekranda',r[0]==8 and r[1]==0 and r[2]>=0 and r[3]<=r[4] and r[5]<=r[6]+4 and r[7]>=3,r)
    if OUT:pg.screenshot(path=f'{OUT}/yatay.png')
    pg.locator('[data-bgn="Bard"]').click();pg.wait_for_timeout(300);ok('kutuya dokununca çevresi açılır',ev("PEN1097.S.n")=='Bard')
    ev("save();1");n=ev("Object.keys(P.k1097.b).length");pg.wait_for_timeout(700);ok('konsol temiz',not js,js[:3])
    pg.reload(wait_until='domcontentloaded',timeout=120000);pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    r=J("SHIP176.pass=1;const d=loadSave()||P,k=d&&d.k1097;return k?[Object.keys(k.b).length,k.bo.length]:null");ok('yenileyince ağ durur',bool(r) and r==[n,1],[r,n]);c.close()
    c,pg,js,ev=ac(b,'',390,844);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'));pg.wait_for_timeout(1500);ev("P.lvl=30;P.k1097={s:4242};YER1097.S.bek=9999;for(let i=0;i<20;i++)CK1078.tik();{const r=YER1097.rec();for(const k in r.b)r.bil[k]=1;}PEN1097.ac('Bodil');1");pg.wait_for_timeout(1500)
    r=J(KUT);ok('dik telefonda taşmaz, çakışmaz',r[1]==0 and r[2]>=0 and r[3]<=r[4],r)
    if OUT:pg.screenshot(path=f'{OUT}/dik.png')
    c.close();c,pg,js,ev=ac(b,'&c1097=0');ev("for(let i=0;i<5;i++)CK1078.tik();1");ok('kapalıyken ağ yok',ev("!P.k1097&&!XP.bag1097") is True);b.close()
srv.shutdown();print('bag1097:','HATA '+', '.join(hata) if hata else 'TEMİZ');sys.exit(1 if hata else 0)
