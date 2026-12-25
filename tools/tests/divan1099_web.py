#!/usr/bin/env python3
"""1099 · Divan: kanıt ve oy hesabı, dava kaynakları, duruşmanın avluda toplanması, hamleler, ceza ve hücre, tezgâhtan aşırma, kaçaklık, pencere, kayıt; ?c1099=0 kapatır.
Kullanım: python3 tools/tests/divan1099_web.py [ÇIKTI_KLASÖRÜ]"""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1099' in m.text or '1097' in m.text or 'divan' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q,wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};(()=>{const p=newPlayer('sovalye','QA',0);p.intro27=1;p.prolog10=1;startGame(p,true);KAM1087.S.bek=false;})();1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    # Divan testi giriş sinemasını değil, oyuncunun açtığı pencereyi ölçer.
    ev("KAM1087.S.bek=false;FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    c,pg,js,ev=ac(b);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'));pg.wait_for_timeout(1500);ev("P.lvl=30;P.maxFloor=30;calcStats();P.gold=1e6;YER1097.S.bek=9999;1")
    # --- hesap: masum ve suçlu arasında gerçek fark, sözün etkisi
    r=J("""const T={},x=Math.random,L=YER1097.B.yas(),bag=DIVAN1099.bagi;for(const t of['hirsiz','yara','cinayet'])for(const d0 of[0,1])for(const e of[0,1,-1])for(let i=0;i<500;i++){const a=L[x()*L.length|0][0],b=L[x()*L.length|0][0];if(a===b)continue;const d={t,s:a,m:b,d:d0,k:DAVA1099.kanit(t,d0,x)};d.y=DAVA1099.yargic(L,d,x);const h=DAVA1099.hukum(d,YER1097.B.B,bag,{hep:-e*.36}),k=d0+'/'+e;(T[k]=T[k]||[0,0]);T[k][0]+=h.c>0;T[k][1]++;}const o={};for(const k in T)o[k]=T[k][0]/T[k][1];return o""");ok('suçlu daha çok mahkûm olur, masum bazen yanar, söz sonucu değiştirir',r['1/0']>.45 and .01<r['0/0']<.3 and r['1/1']<r['1/0']-.1 and r['0/-1']>r['0/0']+.05,{k:round(v,2) for k,v in r.items()})
    ev("P.k1097={s:4242};P.k1099={};for(let i=0;i<4;i++)YER1097.B.gun(CK1078.rec().g+1,Math.random);1")
    # --- duruşma avluda
    r=J("""const d=DIVAN1099.ac('hirsiz','Bersi','Gunna',1,Math.random);P.x=30;P.z=44;const v=DIVAN1099.topla(d);const t=YER1097.S.tp,i=TOWN.inter.find(q=>q.kind==='divan99'&&/Divan/.test(q.label));for(const n in t.m){const o=HK29.by[n],s=t.m[n];o.x=s.x;o.z=s.z;}return[v,d.y.length,new Set(d.y).size,Object.keys(t.m).length,!!i,!d.y.includes('Bersi')&&!d.y.includes('Gunna'),!!DIVAN1099.ac('yara','Bersi','Bram',1,Math.random)]""");ok('üç ayrı yargıç, sanık ve seyirci avluda; aynı kişiye ikinci dava açılmaz',r[0] and r[1]==3 and r[2]==3 and r[3]>=8 and r[4] and r[5] and not r[6],r)
    pg.wait_for_timeout(9000);r=J("const t=YER1097.S.tp;return t?Object.keys(t.m).filter(n=>{const o=HK29.by[n],s=t.m[n];return Math.hypot(o.x-s.x,o.z-s.z)<2.6&&!o.hid}).length+'/'+Object.keys(t.m).length:null");ok('çağrılanlar yerinde kalır',bool(r) and r.split('/')[0]==r.split('/')[1],r)
    if OUT:os.makedirs(OUT,exist_ok=True);pg.screenshot(path=f'{OUT}/durusma.png')
    # --- pencere ve hamleler
    ev("DIVAN1099.S.ds.i.act();1");r=J("return[PANEL,XK,document.querySelectorAll('.dvy li').length,document.querySelectorAll('.v9kn li').length,document.querySelectorAll('[data-dv]').length]");ok('duruşma penceresi: üç yargıç, üç kanıt',r[:4]==['x','divan1099',3,3],r)
    pg.wait_for_function("()=>!document.querySelector('#panel').getAnimations({subtree:true}).some(a=>a.playState==='running'&&a.effect.getTiming().iterations!==Infinity)",timeout=60000)  # açılış animasyonu yavaş makinede 500 ms'de bitmiyor
    if OUT:pg.screenshot(path=f'{OUT}/yatay.png')
    KUT="const g=document.querySelector('.dv99').getBoundingClientRect(),K=[...document.querySelectorAll('.dv99 *')].map(e=>e.getBoundingClientRect()).filter(q=>q.width);if(K.some(q=>q.top<g.top-1))return[-1,0,0,0];return[Math.min(...K.map(q=>q.left)),Math.max(...K.map(q=>q.right)),innerWidth,Math.min(...[...document.querySelectorAll('.dv99 .btn')].map(e=>e.getBoundingClientRect().height))]"
    r=J(KUT);ok('yatay telefonda taşma yok, düğmeler dokunulur',r[0]>=0 and r[1]<=r[2] and r[3]>=40,r)
    pg.locator('[data-dv="leh"]').click();pg.wait_for_timeout(200);r=J("return[PEN1099.S.h,PEN1099.S.taraf,PEN1099.S.ek.hep<0,document.querySelectorAll('.v9lg p').length,!!document.querySelector('[data-dv=\"kefil\"]')]");ok('yanında konuşmak bir hamle, kefillik açılır',r==[1,1,True,1,True],r)
    r=J("const g=P.gold;document.querySelector('[data-dv=\"kefil\"]').click();return[g>P.gold,PEN1099.S.h,PEN1099.S.ek.kefil]");ok('kefillik para alır, hamle biter',r==[True,0,1],r)
    pg.locator('[data-dv="hukum"]').click();pg.wait_for_timeout(4500);r=J("const q=DIVAN1099.rec();return[document.querySelectorAll('.dvy .v9ko,.dvy .v9ak').length,q.dv.length,q.es.length,q.es[0]&&q.es[0].taraf,!!document.querySelector('.v9hk'),DIVAN1099.S.ds]");ok('üç oy taşı sırayla düşer, dava kapanır, avlu dağılır',r==[3,0,1,1,True,None],r)
    if OUT:pg.screenshot(path=f'{OUT}/hukum.png')
    # --- taraflı yargıç
    r=J("""const d=DIVAN1099.ac('hirsiz','Bersi','Gunna',1,Math.random);YER1097.rec().b[YER1097.B.key('Bersi',d.y[0])]=[70,0];const e=d.y[0];PEN1099.ac('dava',d.no);const u=PEN1099.hamle('red',0),a=d.y[0];const v=PEN1099.hamle('red',1);return[u,e!==a,v,d.y.length,new Set(d.y).size]""");ok('taraflı yargıç bir kez değişir',r==[1,True,0,3,3],r)
    # --- cezalar
    r=J("""const V=DIVAN1099,q=V.rec(),R=YER1097.rec();const d=q.dv[0];R.b[YER1097.B.key('Bersi',d.y[0])]=[0,0];V.kapat(d,{o:[1,1,1],k:3,c:3},0,Math.random);YER1097.evler();const o=HK29.by.Bersi,L=plan29(o,3);const t=L.filter(s=>s[2].pl==='meydan'&&s[0]===0&&s[1]===24).length;return[q.tut[0],t,R.b[YER1097.B.key('Bersi',d.y[0])][0]]""");ok('zindan: bütün günü hücrede, oy verenle arası bozulur',r[0]['n']=='Bersi' and r[0]['c']==3 and r[1]==1 and r[2]<=-15,r)
    ev("closePanel();DIVAN1099.gorun();{const o=HK29.by.Bersi,s=plan29(o,3)[0][2];o.x=s.x;o.z=s.z;o.pd=-1;o.seg=-1;P.x=DIVAN1099.S.hu.i.x+.6;P.z=DIVAN1099.S.hu.i.z+2;}1");pg.wait_for_timeout(9000)
    r=J("const o=HK29.by.Bersi,i=DIVAN1099.S.hu.i;return[Math.hypot(o.x-i.x,o.z-(i.z-1.9))<1.3,o.hid,TOWN.inter.includes(i)]");ok('mahkûm hücrenin içinde görünür',r==[True,False,True],r)
    if OUT:pg.screenshot(path=f'{OUT}/hucre.png')
    r=J("DIVAN1099.S.hu.i.act();const b=document.querySelector('[data-dv=\"ode\"]'),g=P.gold;b.click();return[g>P.gold,DIVAN1099.rec().tut.length]");ok('ceza ödenince çıkar',r==[True,0],r)
    r=J("""const V=DIVAN1099,q=V.rec();q.tut.push({n:'Bersi',c:3,b:CK1078.rec().g+4});const A=HK29.list,m=Math.random;const w=A.filter(o=>o.kind==='guard').map(o=>[o,o.hid]);w.forEach(z=>z[0].hid=true);const a=V.kacir('Bersi');const s=P.halk721.olu.some(o=>o.n==='Bersi');P.halk721.olu=P.halk721.olu.filter(o=>o.n!=='Bersi');HALK721.hide();q.tut.push({n:'Gunna',c:3,b:CK1078.rec().g+4});w.forEach(z=>{z[0].hid=false;z[0].x=P.x+1;z[0].z=P.z;});Math.random=()=>.9;const b=V.kacir('Gunna');Math.random=m;w.forEach(z=>z[0].hid=z[1]);return[a,s,b,q.dv.some(d=>d.o)]""");ok('kaçırma: muhafız yoksa olur, varsa sanık sen olursun',r==[True,True,False,True],r)
    # --- oyuncu sanık
    r=J("""const V=DIVAN1099,q=V.rec(),d=q.dv.find(z=>z.o);PEN1099.ac('dava',d.no);const E=[...document.querySelectorAll('.dvs [data-dv]')].map(b=>b.dataset.dv);PEN1099.S.ek.hep=9;PEN1099.hamle('hukum');PEN1099.S.ac=3;renderPanel();const B=[...document.querySelectorAll('.dvs [data-dv]')].map(b=>b.dataset.dv);const g0=CK1078.rec().g;PEN1099.hamle('yat');return[E,B,CK1078.rec().g-g0,q.dv.length]""");ok('oyuncu sanık: itiraf, inkâr; ceza yatılır ve kalede üç gün geçer',r[0]==['itiraf','inkar','hukum'] and r[1]==['yat','para','kac'] and r[2]==3,r)
    r=J("""const V=DIVAN1099,q=V.rec();q.dv=[];q.kac=CK1078.rec().g+5;closePanel();const o=HK29.list.find(o=>o.kind==='guard');const e=[o.hid,o.vis,o.x,o.z];o.hid=false;o.vis=1;o.x=P.x+1;o.z=P.z;const g=P.gold;V.yakala();o.hid=e[0];o.x=e[2];o.z=e[3];return[g>P.gold,q.kac]""");ok('kaçağı muhafız yakalar',r==[True,0],r)
    # --- tezgâh
    r=J("""const V=DIVAN1099,q=V.rec();q.dv=[];q.tz={};q.tut=[];const _v=HK29.list.map(o=>[o,o.x]);HK29.list.forEach(o=>o.x+=500);const g=P.gold;V.cal(0);const a=[P.gold>g,q.tz.gun,q.dv.length];HK29.list.forEach(o=>o.x-=500);const o=HK29.list.find(o=>o.kind!=='guard'&&!o.hid);const e=[o.x,o.z,o.vis];o.x=P.x+1;o.z=P.z;o.vis=1;V.cal(1);const b=q.dv.filter(d=>d.o).length;const it=V.S.tz.map(t=>t.hidden);o.x=e[0];o.z=e[1];o.vis=e[2];return[a,b,it,V.S.tz.length]""");ok('aşırma: gören yoksa cebine, gören varsa Divan’a; dava varken tezgâh kapalı',r[0]==[True,1,0] and r[1]==1 and all(r[2]) and r[3]>=2,r)
    r=J("""const V=DIVAN1099,q=V.rec();q.dv=[];const m=Math.random;let d=null;for(let i=0;i<30&&!d;i++){q.dv=[];q.tz={gun:1};V.gun(CK1078.rec(),CK1078.rec().g+1,Math.random);d=q.dv.find(z=>z.ben);}if(!d)return null;PEN1099.ac('dava',d.no);const v=!!document.querySelector('[data-dv="ben"]');const gv=q.gv;PEN1099.hamle('ben');return[d.d,v,q.dv.length,q.gv>gv]""");ok('senin yerine masum yargılanır; üstlenebilirsin',r==[0,True,0,True],r)
    ev("closePanel();save();1");n=ev("DIVAN1099.rec().es.length");pg.wait_for_timeout(700);ok('konsol temiz',not js,js[:3])
    pg.reload(wait_until='domcontentloaded',timeout=120000);pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    r=J("SHIP176.pass=1;const d=loadSave()||P,k=d&&d.k1099;return k?k.es.length:null");ok('yenileyince kararlar durur',r==n,[r,n]);c.close()
    c,pg,js,ev=ac(b,'',390,844);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'));pg.wait_for_timeout(1500);ev("P.lvl=30;P.gold=1e5;YER1097.S.bek=9999;{const d=DIVAN1099.ac('cinayet','Bersi','Gunna',1,Math.random);PEN1099.ac('dava',d.no);PEN1099.hamle('leh');renderPanel();}1");pg.wait_for_timeout(600)
    r=J(KUT);ok('dik telefonda taşma yok',r[0]>=0 and r[1]<=r[2] and r[3]>=40,r)
    if OUT:pg.screenshot(path=f'{OUT}/dik.png')
    ok('konsol temiz (dik)',not js,js[:3]);c.close()
    # --- 200 gün (sakinleri sahneden eksilttiği için sonda, kendi oturumunda)
    c,pg,js,ev=ac(b);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'));pg.wait_for_timeout(1500);ev('P.lvl=30;P.maxFloor=30;1')
    r=J("""P.k1097={s:4242};P.k1099={};const A={dava:0,ip:0,sur:0,c:[0,0,0,0,0,0]};let n=0;for(let i=0;i<200;i++){CK1078.tik();const q=DIVAN1099.rec();n=q.no;}const q=DIVAN1099.rec();for(const e of q.es)A.c[e.c]++;return[n,A.c,CK1078.S.err,P.halk721.olu.length,q.dv.length<=2,q.es.length<=24]""");ok('200 günde dava doğar ve kapanır, hata yok, kale boşalmaz',8<=r[0]<=45 and sum(r[1])>5 and r[2]=={} and r[3]<=16 and r[4] and r[5],r);c.close()
    c,pg,js,ev=ac(b,'&c1099=0');J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'));pg.wait_for_timeout(1500);r=J("for(let i=0;i<20;i++)CK1078.tik();return[DIVAN1099.on(),!!P.k1099,TOWN.inter.some(i=>i.kind==='divan99')]");ok('kapalıyken Divan yok',r==[False,False,False] and not js,[r,js[:2]]);c.close();b.close()
srv.shutdown();print('divan1099:','TEMİZ' if not hata else 'HATA '+', '.join(hata));sys.exit(1 if hata else 0)
